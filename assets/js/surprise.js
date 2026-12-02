(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pendingSpins = new WeakMap();

    function spinCard(card, finish, turns) {
        if (pendingSpins.has(card)) return;
        if (reducedMotion.matches || typeof card.animate !== 'function') {
            finish();
            return;
        }

        const spin = card.animate([
            { transform: 'perspective(1150px) rotateY(0deg)' },
            { transform: `perspective(1150px) rotateY(${turns * 360}deg)` },
        ], { duration: turns * 550, easing: 'ease-in-out' });
        pendingSpins.set(card, spin);

        spin.finished.then(() => {
            if (pendingSpins.get(card) !== spin) return;
            pendingSpins.delete(card);
            finish();
        }, () => {
            if (pendingSpins.get(card) === spin) pendingSpins.delete(card);
        });
    }

    const wishes = document.querySelector('#birthday-wishes');
    const wishCards = [];
    const memoryCards = [...document.querySelectorAll('.reveal-card--memory')];
    const openedMemoryCards = new Set();
    const revealButton = document.querySelector('[data-reveal-cake]');
    const cakeCard = document.querySelector('[data-cake-card]');
    const cakeAction = document.querySelector('[data-cake-action]');

    function updateCakeUnlock() {
        const unlocked = memoryCards.length > 0 && openedMemoryCards.size === memoryCards.length;
        cakeCard?.classList.toggle('is-unlocked', unlocked);
        if (cakeAction) cakeAction.textContent = unlocked ? 'Reveal card' : 'Open karo pehle baaki cards😊';
        return unlocked;
    }

    updateCakeUnlock();

    for (const card of document.querySelectorAll('[data-reveal-card]')) {
        const flipper = card.querySelector('[data-reveal-flipper]');
        const front = card.querySelector('[data-reveal-front]');
        const back = card.querySelector('[data-reveal-back]');
        const flipBack = card.querySelector('[data-flip-back]');
        if (!flipper || !front || !back) continue;
        const isWishCard = wishes?.contains(card);

        function showCardFace(flipped, transferFocus = true) {
            const activeFace = flipped ? back : front;
            const inactiveFace = flipped ? front : back;
            const activeControl = flipped ? (flipBack ?? back) : front;
            const moveFocus = transferFocus && inactiveFace.contains(document.activeElement);

            front.setAttribute('aria-expanded', String(flipped));
            activeFace.hidden = false;
            inactiveFace.hidden = true;
            if (moveFocus) activeControl.focus({ preventScroll: true });
        }

        function turnCard(flipped, turns) {
            spinCard(flipper, () => {
                if (isWishCard && !wishes.open) return;
                showCardFace(flipped);
                if (memoryCards.includes(card)) {
                    if (flipped) {
                        openedMemoryCards.add(card);
                    } else {
                        openedMemoryCards.delete(card);
                    }
                    updateCakeUnlock();
                }
            }, turns);
        }

        front.addEventListener('click', () => {
            if (typeof birthdaySound !== 'undefined') {
                birthdaySound.unlock();
                birthdaySound.play(isWishCard ? 'wish' : 'pop');
            }
            turnCard(true, 2);
        });
        flipBack?.addEventListener('click', () => {
            if (typeof birthdaySound !== 'undefined') {
                birthdaySound.unlock();
                birthdaySound.play('pop', 1);
            }
            turnCard(false, 1);
        });

        if (isWishCard) {
            const cancelSpin = () => {
                const spin = pendingSpins.get(flipper);
                pendingSpins.delete(flipper);
                spin?.cancel();
            };
            wishCards.push({
                element: card,
                cancelSpin,
                isRevealed() {
                    return !back.hidden;
                },
                closeWithSpin() {
                    cancelSpin();
                    spinCard(flipper, () => {
                        if (wishes.open) showCardFace(false);
                    }, 1);
                },
                reset(transferFocus = false) {
                    cancelSpin();
                    showCardFace(false, transferFocus);
                },
            });
        }
    }

    const finale = document.querySelector('#birthday-finale');
    if (!revealButton || !finale) return;

    const finaleLockDialog = document.querySelector('#finale-lock-dialog');
    const closeFinaleLockButton = finaleLockDialog?.querySelector('[data-close-finale-lock]');

    const particles = finale.querySelector('[data-finale-particles]');
    if (particles) {
        const groups = [
            {
                kind: 'confetti',
                lanes: [3, 6, 10, 14, 17, 21, 25, 29, 33, 37, 42, 47, 52, 57, 62, 67, 71, 75, 78, 82, 85, 88, 91, 94, 97],
                size: 5, sizeVariation: 6, duration: 5, durationVariation: 4,
                colors: ['#ffce7e', '#ff99b6', '#c4a2ff', '#ff777f', '#fff0b1'],
            },
            {
                kind: 'heart', lanes: [5, 13, 22, 32, 65, 77, 87, 95],
                size: 13, sizeVariation: 15, duration: 7, durationVariation: 5,
                colors: ['#ff385e', '#ed284b', '#ff536c'],
            },
            {
                kind: 'balloon', lanes: [7, 17, 28, 72, 84, 94],
                size: 23, sizeVariation: 20, duration: 12, durationVariation: 6,
                colors: ['#ee729f', '#dcb084', '#a987ed', '#f58ab2', '#b497ee', '#f47e85'],
            },
        ];
        const fragment = document.createDocumentFragment();

        for (const group of groups) {
            group.lanes.forEach((lane, index) => {
                const particle = document.createElement('span');
                const duration = group.duration + Math.random() * group.durationVariation;
                const size = group.size + Math.round(Math.random() * group.sizeVariation);
                const sway = (index % 2 ? -1 : 1) * (12 + Math.round(Math.random() * 26));
                particle.className = `finale-particle finale-particle--${group.kind}`;
                particle.style.setProperty('--particle-x', `${lane}%`);
                particle.style.setProperty('--particle-size', size);
                particle.style.setProperty('--particle-color', group.colors[index % group.colors.length]);
                particle.style.setProperty('--particle-sway', `${sway}px`);
                particle.style.setProperty('--particle-duration', `${duration.toFixed(2)}s`);
                particle.style.setProperty('--particle-delay', `${(-duration * Math.random()).toFixed(2)}s`);
                fragment.append(particle);
            });
        }

        const fireworks = [
            { x: 17, y: 14, delay: 0, color: '#ffd58f', scale: 1 },
            { x: 82, y: 13, delay: 140, color: '#ff89b8', scale: 1.08 },
            { x: 34, y: 9, delay: 390, color: '#d5b5ff', scale: .68 },
            { x: 69, y: 19, delay: 620, color: '#ffad97', scale: .8 },
            { x: 11, y: 22, delay: 900, color: '#ffa4cc', scale: .76 },
            { x: 88, y: 22, delay: 1120, color: '#ffe191', scale: .84 },
        ];

        for (const { x, y, delay, color, scale } of fireworks) {
            const burst = document.createElement('span');
            burst.className = 'finale-firework';
            burst.style.setProperty('--firework-x', `${x}%`);
            burst.style.setProperty('--firework-y', `${y}%`);
            burst.style.setProperty('--firework-delay', `${delay}ms`);
            burst.style.setProperty('--firework-color', color);
            burst.style.setProperty('--firework-scale', scale);

            const sparkCount = 24;
            for (let index = 0; index < sparkCount; index++) {
                const spark = document.createElement('span');
                const angle = index * 360 / sparkCount + Math.random() * 6;
                const reach = index % 3 === 0 ? 24 + Math.random() * 12 : 38 + Math.random() * 12;
                spark.className = 'finale-firework-spark';
                spark.style.setProperty('--spark-angle', `${angle}deg`);
                spark.style.setProperty('--spark-reach', `${reach}%`);
                burst.append(spark);
            }

            fragment.append(burst);
        }

        particles.append(fragment);
    }

    const closeWishesButton = wishes?.querySelector('[data-close-wishes]');
    const wishesAccess = finale.querySelector('[data-wishes-access]');
    const wishesNotice = wishesAccess?.querySelector('[data-wishes-notice]');
    const wishesLauncher = wishesAccess?.querySelector('[data-wishes-launcher]');
    const wishesStatus = finale.querySelector('[data-wishes-status]');
    const photoViewer = finale.querySelector('[data-photo-viewer]');
    const photoViewerImage = photoViewer?.querySelector('[data-photo-viewer-image]');
    const photoViewerCaption = photoViewer?.querySelector('[data-photo-viewer-caption]');
    const closePhotoViewerButton = photoViewer?.querySelector('[data-close-photo-viewer]');
    const soundEffects = typeof birthdaySound === 'undefined' ? null : birthdaySound;
    const audio = finale.querySelector('[data-birthday-audio]');
    const audioSource = audio?.dataset.src?.trim();
    const hasAudio = Boolean(audioSource && audioSource !== '#');
    let activeFinaleRun;
    let photoTrigger;

    // Warm up the birthday song well before the finale so it is already
    // buffered and starts instantly when the finale opens. Without this the
    // file only begins downloading at open time and the song starts a few
    // seconds late on mobile.
    if (hasAudio) {
        audio.preload = 'auto';
        audio.src = audioSource;
        // Buffer immediately for desktop / Android (they fetch on load).
        audio.load();
        // iOS only fetches media during a user gesture, so trigger another
        // load on the first interaction to make sure it is buffered by the
        // time the visitor reaches the finale.
        const warmUpAudio = () => audio.load();
        document.addEventListener('pointerdown', warmUpAudio, { once: true });
        document.addEventListener('keydown', warmUpAudio, { once: true });
    }

    function closePhotoViewer(restoreFocus = true) {
        if (!photoViewer || photoViewer.hidden) return;
        photoViewer.hidden = true;
        if (photoViewerImage) {
            photoViewerImage.removeAttribute('src');
            photoViewerImage.alt = '';
        }
        if (restoreFocus) photoTrigger?.focus({ preventScroll: true });
        photoTrigger = undefined;
    }

    for (const photoCard of finale.querySelectorAll('[data-finale-photo]')) {
        photoCard.addEventListener('click', () => {
            const image = photoCard.querySelector('img');
            if (!photoViewer || !photoViewerImage || !image) return;
            photoTrigger = photoCard;
            photoViewerImage.src = image.currentSrc || image.src;
            photoViewerImage.alt = image.alt;
            if (photoViewerCaption) photoViewerCaption.textContent = photoCard.querySelector('.finale-photo-caption')?.textContent ?? '';
            photoViewer.hidden = false;
            closePhotoViewerButton?.focus({ preventScroll: true });
        });
    }

    wishes?.addEventListener('close', () => {
        for (const card of wishCards) card.cancelSpin();
    });

    function scheduleWishesNotice(run) {
        if (!wishes || !wishesAccess) return;

        for (const card of wishCards) card.reset();

        const arrivals = [...finale.querySelectorAll('.finale-polaroid')]
            .flatMap((polaroid) => polaroid.getAnimations?.() ?? [])
            .filter((animation) => animation.animationName === 'finale-photo-rise')
            .map((animation) => animation.finished);

        Promise.allSettled(arrivals).then(() => {
            if (run !== activeFinaleRun || !finale.open) return;

            run.wishesTimer = window.setTimeout(() => {
                if (run !== activeFinaleRun || !finale.open) return;
                wishesAccess.hidden = false;
                if (wishesStatus) wishesStatus.textContent = 'I have a message for you. Birthday wishes are ready to open.';
                soundEffects?.play('notification');
            }, 2200);
        });
    }

    function openWishes() {
        if (!wishes || wishes.open || !finale.open || wishesAccess.hidden) return;
        if (wishesNotice) wishesNotice.hidden = true;
        wishesLauncher?.focus({ preventScroll: true });
        wishes.showModal();
    }

    function resetFinale() {
        if (!activeFinaleRun) return;

        closePhotoViewer(false);
        window.clearTimeout(activeFinaleRun.wishesTimer);
        activeFinaleRun = undefined;
        if (wishes?.open) wishes.close();
        if (wishesAccess) wishesAccess.hidden = true;
        if (wishesNotice) wishesNotice.hidden = false;
        if (wishesStatus) wishesStatus.textContent = '';
        soundEffects?.stopAll();

        if (hasAudio) {
            audio.pause();
            audio.currentTime = 0;
        }
    }

    function closeFinale() {
        resetFinale();
        finale.close();
    }

    revealButton.addEventListener('click', () => {
        if (!updateCakeUnlock()) {
            soundEffects?.unlock();
            soundEffects?.play('pop', 2);
            finaleLockDialog?.showModal();
            return;
        }
        if (finale.open) return;

        soundEffects?.unlock();
        soundEffects?.play('unwrap');
        resetFinale();
        revealButton.focus({ preventScroll: true });
        finale.showModal();
        const run = {};
        activeFinaleRun = run;
        if (hasAudio) {
            if (!audio.hasAttribute('src')) audio.src = audioSource;
            audio.play().catch(() => {});
        }
        if (wishesAccess) soundEffects?.unlock();
        scheduleWishesNotice(run);
    });

    wishesNotice?.addEventListener('click', openWishes);
    wishesLauncher?.addEventListener('click', openWishes);
    closeWishesButton?.addEventListener('click', () => {
        wishes.close();
        openFriendRequest();
    });
    closeFinaleLockButton?.addEventListener('click', () => finaleLockDialog?.close());
    // Friend-request popup: shown after the birthday-wishes popup is closed.
    const friendDialog = document.querySelector('[data-friend-dialog]');
    const friendAsk = friendDialog?.querySelector('[data-friend-ask]');
    const friendThanks = friendDialog?.querySelector('[data-friend-thanks]');
    const friendYes = friendDialog?.querySelector('[data-friend-yes]');
    const friendNo = friendDialog?.querySelector('[data-friend-no]');
    const friendDone = friendDialog?.querySelector('[data-friend-done]');
    const friendType = friendDialog?.querySelector('[data-friend-type]');
    const friendTypeLines = [
        'Ab hum friends hain, forever 😁',
        'friends, forever & always 🙌',
        'Once Again, Happy Birthday 🥳',
    ];
    let friendAccepted = false;
    let noDodgeUntil = 0;
    let typeTimer;

    function stopTyping() {
        window.clearTimeout(typeTimer);
        typeTimer = undefined;
    }

    function startTyping() {
        if (!friendType) return;
        stopTyping();
        let line = 0;
        let count = 0;
        let deleting = false;
        const tick = () => {
            const chars = Array.from(friendTypeLines[line]);
            if (!deleting) {
                count += 1;
                friendType.textContent = chars.slice(0, count).join('');
                if (count >= chars.length) {
                    deleting = true;
                    typeTimer = window.setTimeout(tick, 1500);
                    return;
                }
                typeTimer = window.setTimeout(tick, 70);
            } else {
                count -= 1;
                friendType.textContent = chars.slice(0, Math.max(0, count)).join('');
                if (count <= 0) {
                    deleting = false;
                    line = (line + 1) % friendTypeLines.length;
                    typeTimer = window.setTimeout(tick, 400);
                    return;
                }
                typeTimer = window.setTimeout(tick, 38);
            }
        };
        friendType.textContent = '';
        tick();
    }

    function dodgeNo(event) {
        if (!friendNo) return;
        const viewport = window.visualViewport;
        const viewportLeft = viewport?.offsetLeft ?? 0;
        const viewportTop = viewport?.offsetTop ?? 0;
        const viewportWidth = viewport?.width ?? window.innerWidth;
        const viewportHeight = viewport?.height ?? window.innerHeight;
        const pad = 14;
        const maxLeft = Math.max(viewportLeft + pad, viewportLeft + viewportWidth - friendNo.offsetWidth - pad);
        const maxTop = Math.max(viewportTop + pad, viewportTop + viewportHeight - friendNo.offsetHeight - pad);
        let left = viewportLeft + pad + Math.random() * (maxLeft - viewportLeft - pad);
        let top = viewportTop + pad + Math.random() * (maxTop - viewportTop - pad);

        // Keep the next spot away from the pointer so the button visibly dodges it.
        if (event && 'clientX' in event) {
            const tooClose = Math.abs(left - event.clientX) < friendNo.offsetWidth * 1.5
                && Math.abs(top - event.clientY) < friendNo.offsetHeight * 2;
            if (tooClose) {
                left = left < viewportLeft + viewportWidth / 2 ? maxLeft : viewportLeft + pad;
                top = top < viewportTop + viewportHeight / 2 ? maxTop : viewportTop + pad;
            }
        }
        friendNo.classList.add('is-dodging');
        friendNo.style.left = `${left}px`;
        friendNo.style.top = `${top}px`;
    }

    function openFriendRequest() {
        if (!friendDialog) { closeFinale(); return; }
        if (friendDialog.open) return;
        friendAccepted = false;
        stopTyping();
        if (friendThanks) friendThanks.hidden = true;
        if (friendAsk) friendAsk.hidden = false;
        if (friendNo) {
            friendNo.classList.remove('is-dodging');
            friendNo.style.left = '';
            friendNo.style.top = '';
        }
        friendDialog.showModal();
        friendYes?.focus({ preventScroll: true });
    }

    friendNo?.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse') dodgeNo(event);
    });
    friendNo?.addEventListener('pointerdown', (event) => {
        // On touch screens, moving the button during pointerdown can otherwise
        // send the following click to the Yes button underneath its old position.
        noDodgeUntil = Date.now() + 900;
        event.preventDefault();
        event.stopPropagation();
        dodgeNo(event);
    });
    friendNo?.addEventListener('focus', dodgeNo);
    friendNo?.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        noDodgeUntil = Date.now() + 900;
        dodgeNo(event);
    });

    // Capture a stray post-touch click before it reaches Yes after No has moved.
    friendDialog?.addEventListener('click', (event) => {
        if (Date.now() < noDodgeUntil) {
            event.preventDefault();
            event.stopImmediatePropagation();
        }
    }, true);

    friendYes?.addEventListener('click', () => {
        friendAccepted = true;
        if (friendAsk) friendAsk.hidden = true;
        if (friendThanks) friendThanks.hidden = false;
        friendDone?.focus({ preventScroll: true });
        soundEffects?.play('notification');
        startTyping();

        // Notify the sender (fire-and-forget).
        const acceptUrl = friendDialog?.dataset.acceptUrl;
        if (acceptUrl && !friendDialog.dataset.notified) {
            friendDialog.dataset.notified = '1';
            fetch(acceptUrl, { method: 'POST', keepalive: true }).catch(() => {});
        }
    });

    friendDone?.addEventListener('click', () => {
        stopTyping();
        window.location.assign(friendDialog?.dataset.homeUrl || 'index.php');
    });

    friendDialog?.addEventListener('close', stopTyping);

    // Don't let Escape dismiss the question until she answers.
    friendDialog?.addEventListener('cancel', (event) => {
        if (!friendAccepted) event.preventDefault();
    });

    closePhotoViewerButton?.addEventListener('click', () => closePhotoViewer());
    photoViewer?.addEventListener('click', (event) => {
        if (event.target === photoViewer) closePhotoViewer();
    });
    finale.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && photoViewer && !photoViewer.hidden) {
            event.preventDefault();
            event.stopPropagation();
            closePhotoViewer();
        }
    });
    finale.addEventListener('cancel', (event) => {
        event.preventDefault();
        closeFinale();
    });
    finale.addEventListener('close', () => {
        if (!finale.open) resetFinale();
    });
    window.addEventListener('pagehide', closeFinale);
})();
