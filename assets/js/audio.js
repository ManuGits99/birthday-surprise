const birthdaySound = (() => {
    const Context = window.AudioContext || window.webkitAudioContext;
    const musicVoices = new Set();
    const effectVoices = new Set();
    const halfBeat = 60 / 112 / 2;
    const musicBars = [
        { chord: [48, 55, 64], lead: [72, null, 76, 79, null, 76, 74, null] },
        { chord: [45, 52, 60], lead: [72, null, 69, null, 72, 76, null, 79] },
        { chord: [41, 48, 57], lead: [77, null, 76, 72, null, 69, 72, null] },
        { chord: [43, 50, 59], lead: [74, null, 71, null, 67, 69, null, 71] },
        { chord: [48, 55, 64], lead: [76, null, 79, 84, null, 79, 76, null] },
        { chord: [45, 52, 60], lead: [81, null, 76, null, 72, 76, null, 79] },
        { chord: [41, 48, 57], lead: [77, null, 72, 74, null, 76, 77, null] },
        { chord: [43, 50, 59], lead: [79, null, 74, null, 71, null, 74, null] },
    ];
    let context;
    let master;
    let enabled = true;
    let musicRequested = false;
    let musicTimer;
    let musicStep = 0;
    let nextMusicTime = 0;

    function pitch(midiNote) {
        return 440 * 2 ** ((midiNote - 69) / 12);
    }

    function tone(voices, time, duration, frequency, level, shape = 'sine', glideTo = frequency) {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const voice = { oscillator, gain };
        const end = time + duration;

        oscillator.type = shape;
        oscillator.frequency.setValueAtTime(frequency, time);
        if (glideTo !== frequency) {
            oscillator.frequency.exponentialRampToValueAtTime(glideTo, end);
        }

        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(level, time + Math.min(.017, duration / 5));
        gain.gain.exponentialRampToValueAtTime(.0001, end);
        oscillator.connect(gain);
        gain.connect(master);

        voices.add(voice);
        oscillator.onended = () => {
            voices.delete(voice);
            oscillator.disconnect();
            gain.disconnect();
        };
        oscillator.start(time);
        oscillator.stop(end + .015);
    }

    function chime(voices, time, midiNote, duration, level) {
        tone(voices, time, duration, pitch(midiNote), level, 'triangle');
        tone(voices, time, duration * .40, pitch(midiNote + 12), level * .18);
    }

    function releaseVoices(voices) {
        if (voices.size === 0) return;

        const now = context.currentTime;
        for (const { oscillator, gain } of voices) {
            gain.gain.cancelScheduledValues(now);
            gain.gain.setTargetAtTime(0, now, .006);
            oscillator.stop(now + .032);
        }
        voices.clear();
    }

    function scheduleMusic() {
        const now = context.currentTime;
        if (nextMusicTime < now) nextMusicTime = now + .03;

        while (nextMusicTime < now + .18) {
            const step = musicStep % 8;
            const { chord, lead } = musicBars[Math.floor(musicStep / 8)];
            const time = nextMusicTime;

            if (step === 0 || step === 4) {
                tone(musicVoices, time, .54, pitch(chord[step === 0 ? 0 : 1]), .045);
            }
            if (step === 3 || step === 6) {
                tone(musicVoices, time, .31, pitch(chord[2]), .023, 'triangle');
            }
            if (lead[step] !== null) {
                chime(musicVoices, time, lead[step], .42, .041);
            }

            musicStep = (musicStep + 1) % (musicBars.length * 8);
            nextMusicTime += halfBeat;
        }
    }

    function updateMusicTimer() {
        if (musicRequested && context.state === 'running') {
            if (musicTimer === undefined) {
                scheduleMusic();
                musicTimer = window.setInterval(scheduleMusic, 80);
            }
        } else if (musicTimer !== undefined) {
            window.clearInterval(musicTimer);
            musicTimer = undefined;
        }
    }

    function unlock() {
        if (!Context || !enabled) return;

        try {
            if (!context) {
                context = new Context();
                master = context.createGain();
                master.gain.value = .76;
                master.connect(context.destination);
                context.onstatechange = updateMusicTimer;
            }
            if (context.state !== 'running') {
                Promise.resolve(context.resume()).then(updateMusicTimer, () => {});
            }
        } catch {
            // The birthday flow remains usable if audio is blocked by the browser.
        }
    }

    function startMusic() {
        if (!master || !enabled || musicRequested) return;

        musicRequested = true;
        musicStep = 0;
        nextMusicTime = context.currentTime + .55;
        updateMusicTimer();
    }

    function stopMusic() {
        musicRequested = false;
        if (context) updateMusicTimer();
        releaseVoices(musicVoices);
    }

    function stopAll() {
        stopMusic();
        releaseVoices(effectVoices);
    }

    function setEnabled(value) {
        enabled = value;
        if (master) {
            master.gain.setTargetAtTime(enabled ? .76 : 0, context.currentTime, .012);
        }
        if (!enabled) stopAll();
    }

    function play(effect, variation = 0) {
        if (!master || !enabled || context.state === 'closed') return;

        const time = context.currentTime + .016;
        releaseVoices(effectVoices);
        switch (effect) {
            case 'notification':
                if (context.state !== 'running') break;
                chime(effectVoices, time, 79, .20, .085);
                chime(effectVoices, time + .085, 84, .32, .11);
                break;
            case 'unwrap':
                [60, 67, 72, 79].forEach((midiNote, index) => {
                    chime(effectVoices, time + index * .086, midiNote, .34, .113);
                });
                break;
            case 'pop': {
                const frequency = [322, 382, 456][variation] ?? 322;
                tone(effectVoices, time, .105, frequency, .20, 'triangle', 86);
                tone(effectVoices, time, .040, frequency * 3, .063, 'sine', 178);
                tone(effectVoices, time + .060, .19, frequency * 2, .043);
                break;
            }
            case 'wish':
                tone(effectVoices, time, .29, 610, .064, 'sine', 122);
                [72, 76, 83].forEach((midiNote, index) => {
                    chime(effectVoices, time + .105 + index * .105, midiNote, .39, .095);
                });
                break;
        }
    }

    return { supported: Boolean(Context), unlock, setEnabled, startMusic, stopMusic, play, stopAll };
})();
