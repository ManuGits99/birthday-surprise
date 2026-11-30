const confettiCanvas = document.querySelector('#confetti-canvas');
const confettiContext = confettiCanvas?.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const confettiColors = ['#4b267d', '#e53665', '#ff905c', '#ffc12c', '#118578', '#fff8ed'];
let confettiFrame;

function clearConfetti() {
    window.cancelAnimationFrame(confettiFrame);
    confettiContext?.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiFrame = undefined;
}

function celebrate(source, particleCount) {
    if (!confettiContext || reducedMotion.matches) {
        return;
    }

    clearConfetti();
    const { width, height } = confettiCanvas.getBoundingClientRect();
    if (!width || !height) {
        return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const canvasWidth = Math.round(width * pixelRatio);
    const canvasHeight = Math.round(height * pixelRatio);
    if (confettiCanvas.width !== canvasWidth || confettiCanvas.height !== canvasHeight) {
        confettiCanvas.width = canvasWidth;
        confettiCanvas.height = canvasHeight;
    }

    confettiContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const bounds = source.getBoundingClientRect();
    const originX = Math.min(width * 0.88, Math.max(width * 0.12, bounds.left + bounds.width / 2));
    const originY = Math.min(height * 0.8, Math.max(height * 0.25, bounds.top + bounds.height / 2));
    const spread = Math.min(width, 540);
    const particles = Array.from({ length: particleCount }, (_, index) => ({
        horizontalSpeed: (Math.random() - 0.5) * spread,
        verticalSpeed: -170 - Math.random() * 260,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 11,
        size: 4 + Math.random() * 7,
        color: confettiColors[index % confettiColors.length],
    }));

    const start = performance.now();
    const duration = 1.1;

    function animate(now) {
        const age = Math.max(0, (now - start) / 1000);
        confettiContext.clearRect(0, 0, width, height);
        if (age >= duration || reducedMotion.matches) {
            confettiFrame = undefined;
            return;
        }

        confettiContext.globalAlpha = Math.min(1, (duration - age) / 0.38);
        for (const particle of particles) {
            confettiContext.save();
            confettiContext.translate(
                originX + particle.horizontalSpeed * age,
                originY + particle.verticalSpeed * age + 300 * age ** 2,
            );
            confettiContext.rotate(particle.rotation + particle.spin * age);
            confettiContext.fillStyle = particle.color;
            confettiContext.fillRect(0, 0, particle.size, particle.size * 0.55);
            confettiContext.restore();
        }

        confettiFrame = window.requestAnimationFrame(animate);
    }

    confettiFrame = window.requestAnimationFrame(animate);
}

const giftStage = document.querySelector('[data-stage="gift"]');
const balloonStage = document.querySelector('[data-stage="balloons"]');
const finaleStage = document.querySelector('[data-stage="finale"]');
const stages = [giftStage, balloonStage, finaleStage];

const unwrapButton = giftStage.querySelector('[data-unlock]');
const giftBox = giftStage.querySelector('[data-gift-box]');
const balloonCards = Array.from(balloonStage.querySelectorAll('[data-balloon-card]'), (card) => ({
    card,
    button: card.querySelector('[data-balloon]'),
    note: card.querySelector('[data-balloon-note]'),
}));
const popCount = balloonStage.querySelector('[data-pop-count]');
const finaleButton = balloonStage.querySelector('[data-unlock-finale]');
const wishButton = finaleStage.querySelector('[data-blow-candles]');
const cake = finaleStage.querySelector('[data-cake]');
const letter = finaleStage.querySelector('[data-finale-letter]');
const letterHeading = letter.querySelector('[data-letter-heading]');
const finaleStatus = finaleStage.querySelector('[data-finale-status]');
const restartButton = finaleStage.querySelector('[data-restart]');
const songPlayer = letter.querySelector('[data-song-player]');
const playSongButton = songPlayer.querySelector('[data-play-song]');
const soundToggle = document.querySelector('[data-sound-toggle]');
const soundState = soundToggle.querySelector('[data-sound-state]');
const sound = typeof birthdaySound === 'undefined' ? null : birthdaySound;
let soundEnabled = true;
let songObserver;
let songFrame;
let popped = 0;

soundToggle.hidden = false;

function stopObservingSong() {
    songObserver?.disconnect();
    songObserver = undefined;
}

function playBirthdaySong() {
    stopObservingSong();
    if (songFrame || letter.hidden || !soundEnabled) {
        return;
    }

    songFrame = document.createElement('iframe');
    songFrame.title = 'Happy Birthday song by infobells';
    songFrame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    songFrame.allowFullscreen = true;
    songFrame.referrerPolicy = 'strict-origin-when-cross-origin';
    songFrame.src = songPlayer.dataset.songSrc;
    songPlayer.appendChild(songFrame);
    if (document.activeElement === playSongButton) {
        songFrame.focus({ preventScroll: true });
    }
    playSongButton.hidden = true;
}

function queueBirthdaySong() {
    if (!soundEnabled || letter.hidden || songFrame || songObserver || !window.IntersectionObserver) {
        return;
    }

    songObserver = new window.IntersectionObserver((entries, observer) => {
        if (observer === songObserver && entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= .55)) {
            playBirthdaySong();
        }
    }, { threshold: .55 });
    songObserver.observe(songPlayer);
}

function stopBirthdaySong() {
    stopObservingSong();
    songFrame?.remove();
    songFrame = undefined;
    playSongButton.hidden = false;
}

function setSoundEnabled(enabled) {
    soundEnabled = enabled;
    sound?.setEnabled(enabled);
    soundToggle.setAttribute('aria-pressed', String(enabled));
    soundState.textContent = enabled ? 'on' : 'off';
    if (!enabled) {
        stopBirthdaySong();
    }
}

function playGameSound(effect, variation) {
    if (soundEnabled && sound?.supported) {
        sound.unlock();
        sound.play(effect, variation);
    }
}

soundToggle.addEventListener('click', () => {
    setSoundEnabled(!soundEnabled);
    if (soundEnabled) {
        sound?.unlock();
        if (unwrapButton.disabled && !wishButton.disabled) {
            sound?.startMusic();
        }
        queueBirthdaySong();
    }
});

function showStage(activeStage) {
    for (const stage of stages) {
        stage.hidden = stage !== activeStage;
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    activeStage.querySelector('[data-stage-heading]').focus({ preventScroll: true });
}

function updateBalloonProgress() {
    popCount.textContent = `${popped} of ${balloonCards.length} popped`;
    finaleButton.hidden = popped !== balloonCards.length;
}

unwrapButton.addEventListener('click', () => {
    if (unwrapButton.disabled) {
        return;
    }

    unwrapButton.disabled = true;
    playGameSound('unwrap');
    if (soundEnabled) {
        sound?.startMusic();
    }

    if (reducedMotion.matches) {
        showStage(balloonStage);
        return;
    }

    giftBox.classList.add('is-opening');
    celebrate(giftBox, 74);
    window.setTimeout(() => showStage(balloonStage), 640);
});

for (const { card, button, note } of balloonCards) {
    button.addEventListener('click', () => {
        if (button.hidden) {
            return;
        }

        button.hidden = true;
        note.hidden = false;
        card.classList.add('is-popped');
        playGameSound('pop', popped);
        popped += 1;
        updateBalloonProgress();
        note.focus();
        celebrate(note, 23);
    });
}

finaleButton.addEventListener('click', () => {
    if (popped === balloonCards.length) {
        showStage(finaleStage);
    }
});

wishButton.addEventListener('click', () => {
    if (wishButton.disabled) {
        return;
    }

    wishButton.disabled = true;
    sound?.stopMusic();
    playGameSound('wish');
    cake.classList.add('is-blown-out');
    finaleStatus.textContent = 'Wish made. Happy birthday!';
    celebrate(cake, 89);

    function revealLetter() {
        wishButton.hidden = true;
        letter.hidden = false;
        letterHeading.focus({ preventScroll: true });
        letter.scrollIntoView({ block: 'start', behavior: 'instant' });
        queueBirthdaySong();
    }

    if (reducedMotion.matches) {
        revealLetter();
    } else {
        window.setTimeout(revealLetter, 650);
    }
});

playSongButton.addEventListener('click', () => {
    if (letter.hidden) {
        return;
    }

    if (!soundEnabled) {
        setSoundEnabled(true);
    }
    playBirthdaySong();
});

restartButton.addEventListener('click', () => {
    clearConfetti();
    sound?.stopAll();
    stopBirthdaySong();
    unwrapButton.disabled = false;
    giftBox.classList.remove('is-opening');
    for (const { card, button, note } of balloonCards) {
        card.classList.remove('is-popped');
        button.hidden = false;
        note.hidden = true;
    }
    popped = 0;
    updateBalloonProgress();

    cake.classList.remove('is-blown-out');
    wishButton.disabled = false;
    wishButton.hidden = false;
    letter.hidden = true;
    finaleStatus.textContent = '';
    showStage(giftStage);
});
