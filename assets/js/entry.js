(() => {
    const choiceArea = document.querySelector('[data-choice-area]');
    const yesButton = choiceArea?.querySelector('[data-yes-answer]');
    const entryCard = document.querySelector('.entry-card');
    const surpriseFrame = document.querySelector('[data-surprise-frame]');
    const yesSound = document.querySelector('[data-yes-sound]');
    const backgroundVideo = document.querySelector('[data-background-video]');
    const entryIntro = document.querySelector('[data-entry-intro]');
    const entryStart = document.querySelector('[data-entry-start]');
    let backgroundVideoHasAudio = false;

    // Keep the scene alive on the intro screen: play muted right away so the
    // real frames (balloons, cake, puppy, cloud message) show instead of the
    // static poster. Sound is turned on later on the first interaction.
    function kickBackgroundVideo() {
        if (!backgroundVideo || backgroundVideoHasAudio) return;
        backgroundVideo.muted = true;
        backgroundVideo.play().catch(() => {});
    }
    kickBackgroundVideo();
    // Also re-start after a back/forward (bfcache) restore, where the video
    // can come back paused and the script does not run again.
    window.addEventListener('pageshow', kickBackgroundVideo);

    function stopBackgroundVideo() {
        if (!backgroundVideo) return;
        backgroundVideo.pause();
        backgroundVideo.currentTime = 0;
    }

    function startBackgroundVideo() {
        if (!backgroundVideo) return;
        backgroundVideoHasAudio = true;
        backgroundVideo.muted = false;
        backgroundVideo.volume = .55;
        backgroundVideo.play().catch(() => {});
    }

    entryStart?.addEventListener('click', () => {
        startBackgroundVideo();
        if (entryIntro) entryIntro.hidden = true;
        if (entryCard) entryCard.hidden = false;
        yesButton?.focus({ preventScroll: true });
    });

    if (yesButton && entryCard && surpriseFrame && yesSound) {
        const yesLabel = yesButton.textContent;

        function showSurprise() {
            stopBackgroundVideo();
            surpriseFrame.hidden = false;
            surpriseFrame.classList.remove('is-ready');
            surpriseFrame.addEventListener('load', () => {
                if (!window.history.state?.birthdaySurprise) return;
                entryCard.hidden = true;
                surpriseFrame.classList.add('is-ready');
                document.title = 'Pick a Card | Birthday Surprise';
            }, { once: true });
            surpriseFrame.src = yesButton.href;
        }

        function showEntry() {
            surpriseFrame.classList.remove('is-ready');
            surpriseFrame.hidden = true;
            surpriseFrame.removeAttribute('src');
            entryCard.hidden = false;
            yesButton.textContent = yesLabel;
            yesButton.removeAttribute('aria-busy');
            document.title = 'A Little Surprise';
            startBackgroundVideo();
        }

        yesButton.addEventListener('click', (event) => {
            if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            if (yesButton.hasAttribute('aria-busy')) return;

            yesButton.setAttribute('aria-busy', 'true');
            yesButton.textContent = 'Opening…';
            yesSound.pause();
            yesSound.currentTime = 0;
            yesSound.play().catch((error) => {
                console.warn('Could not play the opening sound.', error);
            });
            window.history.pushState({ birthdaySurprise: true }, '', yesButton.href);
            showSurprise();
        });

        window.addEventListener('popstate', (event) => {
            if (event.state?.birthdaySurprise) {
                showSurprise();
            } else {
                showEntry();
            }
        });
    }

    const noButton = choiceArea?.querySelector('[data-no-answer]');
    if (!noButton) return;

    const desktopSpots = ['lower-left', 'middle-right', 'middle-left', 'lower-right'];
    const mobileSpots = ['middle-right', 'middle-left'];
    let nextSpot = 0;

    function moveNoButton() {
        const spots = window.matchMedia('(max-width: 30rem)').matches ? mobileSpots : desktopSpots;
        if (nextSpot >= spots.length) nextSpot = 0;
        choiceArea.dataset.noSpot = spots[nextSpot];
        nextSpot = (nextSpot + 1) % spots.length;
    }

    noButton.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse') {
            startBackgroundVideo();
            moveNoButton();
        }
    });

    noButton.addEventListener('click', (event) => {
        if (event.detail > 0 && (!event.pointerType || event.pointerType === 'mouse')) {
            // Ignore clicks aimed at the previous spot after a mouse dodge.
            const { left, right, top, bottom } = noButton.getBoundingClientRect();
            if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) return;
        }

        startBackgroundVideo();
        moveNoButton();
    });
})();
