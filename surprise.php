<?php
require __DIR__ . '/includes/config.php';
require __DIR__ . '/includes/functions.php';

$memoryCards = array_slice($birthday['balloons'], 0, 2);
$finalePhotoCards = array_slice($birthday['balloons'], 2, 2);
$audioUrl = $birthday['audio_url'];
$heartBlastUrl = url('assets/images/heart-blast-transparent.gif');

if (PHP_SAPI === 'cli-server' && $audioUrl === BIRTHDAY_AUDIO_PATH) {
    $audioUrl = url('birthday-audio.php');
}
?>
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="theme-color" content="#fae1ec">
    <title>Pick a Card | Birthday Surprise</title>
    <link rel="stylesheet" href="<?= e(url('assets/css/entry.css')) ?>">
    <link rel="stylesheet" href="<?= e(url('assets/css/surprise.css')) ?>">
    <script src="<?= e(url('assets/js/audio.js')) ?>" defer></script>
    <script src="<?= e(url('assets/js/surprise.js')) ?>" defer></script>
</head>
<body class="surprise-page">
    <main class="surprise-shell" aria-labelledby="surprise-title">
        <header class="surprise-heading">
            <h1 id="surprise-title">Pick a card</h1>
            <p>You can open them in any order.</p>
        </header>

        <div class="reveal-grid">
            <?php foreach ($memoryCards as $index => $card): ?>
                <?php $memoryNumber = $index + 1; ?>
                <article class="reveal-card reveal-card--memory" data-reveal-card>
                    <div class="reveal-flipper" data-reveal-flipper>
                        <button class="reveal-face reveal-front" type="button" data-reveal-front aria-expanded="false" aria-controls="memory-back-<?= $memoryNumber ?>">
                            <span class="reveal-mark" aria-hidden="true"><?= $index === 0 ? '☕' : '🌇' ?></span>
                            <span class="reveal-name">Memory <?= $memoryNumber ?></span>
                            <span class="reveal-action">Reveal card</span>
                        </button>
                        <div class="reveal-back" id="memory-back-<?= $memoryNumber ?>" data-reveal-back hidden>
                            <figure class="reveal-memory">
                                <img src="<?= e(url($card['image'])) ?>" alt="<?= e($card['alt']) ?>" width="<?= e($card['width']) ?>" height="<?= e($card['height']) ?>" decoding="async">
                                <figcaption>
                                    <strong><?= e($card['title']) ?></strong>
                                    <p><?= e($card['note']) ?></p>
                                </figcaption>
                            </figure>
                            <button class="reveal-action reveal-return" type="button" aria-label="Flip back Memory <?= $memoryNumber ?>" data-flip-back>Flip back</button>
                        </div>
                    </div>
                </article>
            <?php endforeach; ?>

            <article class="reveal-card reveal-card--cake">
                <button class="reveal-face" type="button" aria-labelledby="cake-reveal-label cake-card-label" aria-haspopup="dialog" aria-controls="birthday-finale" data-reveal-cake>
                    <span class="reveal-mark" aria-hidden="true">🎂</span>
                    <span class="reveal-name" id="cake-card-label">Birthday finale</span>
                    <span class="reveal-action" id="cake-reveal-label">Reveal card</span>
                </button>
            </article>
        </div>
    </main>

    <dialog id="birthday-finale" class="cake-finale" aria-labelledby="finale-title">
        <div class="finale-particles" data-finale-particles aria-hidden="true"></div>
        <section class="cake-stage">
            <button class="finale-dismiss" type="button" aria-label="Close birthday finale" data-close-cake autofocus>
                <span class="finale-dismiss-icon" aria-hidden="true"></span>
            </button>

            <div class="cake-stage-content">
                <h2 id="finale-title">Happy Birthday <?= e($birthday['name']) ?>!</h2>
                <img class="cake-photo" src="<?= e(url('assets/images/birthday-cake.webp')) ?>" alt="Pink birthday cake with glowing candles" width="960" height="1200" decoding="async">

                <?php foreach ($finalePhotoCards as $index => $card): ?>
                    <figure class="finale-polaroid finale-polaroid--<?= $index === 0 ? 'left' : 'right' ?>">
                        <span class="finale-balloon" aria-hidden="true"></span>
                        <span class="finale-balloon-string" aria-hidden="true"></span>
                        <div class="finale-photo-print">
                            <img src="<?= e(url($card['image'])) ?>" alt="<?= e($card['alt']) ?>" width="<?= e($card['width']) ?>" height="<?= e($card['height']) ?>" decoding="async">
                            <span class="finale-photo-caption"><?= e($card['title']) ?></span>
                        </div>
                    </figure>
                <?php endforeach; ?>
            </div>
            <audio data-birthday-audio data-src="<?= e($audioUrl) ?>" preload="none" loop></audio>
        </section>

        <div class="finale-wishes-access" data-wishes-access hidden>
            <button class="finale-wishes-notice" type="button" data-wishes-notice aria-haspopup="dialog" aria-controls="birthday-wishes">
                <img class="finale-wishes-icon" src="<?= e($heartBlastUrl) ?>" width="480" height="480" alt="">
                <span>
                    <strong>I have a message for you</strong>
                    <span class="finale-wishes-notice-action">Open message</span>
                </span>
                <span class="finale-wishes-arrow" aria-hidden="true">›</span>
            </button>
            <button class="finale-wishes-launcher" type="button" data-wishes-launcher aria-haspopup="dialog" aria-controls="birthday-wishes">
                <span aria-hidden="true">✉︎</span>
                Birthday wishes
            </button>
        </div>
        <div class="finale-wishes-status" data-wishes-status role="status"></div>
    </dialog>

    <dialog id="birthday-wishes" class="wishes-dialog" aria-labelledby="wishes-title">
        <header class="wishes-header">
            <h2 id="wishes-title">Three wishes for <?= e($birthday['name']) ?></h2>
            <button class="wishes-dismiss" type="button" aria-label="Close birthday wishes" data-close-wishes autofocus>
                <span class="finale-dismiss-icon" aria-hidden="true"></span>
            </button>
        </header>

        <div class="wishes-grid">
            <?php foreach ($birthday['wishes'] as $wishType => $wish): ?>
                <article class="reveal-card wish-card--<?= e($wishType) ?>" data-reveal-card>
                    <div class="reveal-flipper" data-reveal-flipper>
                        <button class="reveal-face reveal-front" type="button" data-reveal-front aria-expanded="false" aria-controls="wish-back-<?= e($wishType) ?>">
                            <span class="reveal-mark" aria-hidden="true"><?= e($wish['icon']) ?></span>
                            <span class="reveal-name"><?= e($wish['title']) ?></span>
                            <span class="reveal-action">Reveal card</span>
                        </button>
                        <div class="reveal-back wish-back" id="wish-back-<?= e($wishType) ?>" data-reveal-back tabindex="-1" hidden>
                            <div class="wish-back-heading">
                                <img class="wish-back-icon" src="<?= e($heartBlastUrl) ?>" width="480" height="480" alt="">
                                <h3 class="reveal-name"><?= e($wish['title']) ?></h3>
                            </div>
                            <p class="wish-message"><?= e($wish['message']) ?></p>
                        </div>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>
    </dialog>
</body>
</html>
