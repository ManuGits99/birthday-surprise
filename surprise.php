<?php
require __DIR__ . '/includes/config.php';
require __DIR__ . '/includes/functions.php';

$memoryCards = array_slice($birthday['balloons'], 0, 2);
$finalePhotoCards = array_slice($birthday['balloons'], 2, 2);
$audioUrl = $birthday['audio_url'];
$heartBlastUrl = url('assets/images/heart-blast-transparent.gif');
$movingHeartUrl = url('assets/images/heart-moving-transparent.webp');
$dogDanceUrl = url('assets/images/dog-dance-transparent.webp');
$moneyMoveUrl = url('assets/images/money-move-transparent.webp');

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
    <meta name="robots" content="noindex, nofollow">
    <link rel="icon" type="image/png" href="<?= e(url('assets/images/happy-birthday-kritika-favicon.png')) ?>">
    <link rel="apple-touch-icon" href="<?= e(url('assets/images/happy-birthday-kritika-favicon.png')) ?>">
    <title>Pick a Card | Birthday Surprise</title>
    <link rel="stylesheet" href="<?= e(asset('assets/css/entry.css')) ?>">
    <link rel="stylesheet" href="<?= e(asset('assets/css/surprise.css')) ?>">
    <script src="<?= e(asset('assets/js/audio.js')) ?>" defer></script>
    <script src="<?= e(asset('assets/js/surprise.js')) ?>" defer></script>
</head>
<body class="surprise-page">
    <main class="surprise-shell" aria-labelledby="surprise-title">
        <header class="surprise-heading">
            <h1 id="surprise-title">Ek card choose karo</h1>
            <p>Inn dono cards ko open kar fir finale unlock hoga.</p>
        </header>

        <div class="reveal-grid">
            <?php foreach ($memoryCards as $index => $card): ?>
                <?php $memoryNumber = $index + 1; ?>
                <article class="reveal-card reveal-card--memory" data-reveal-card>
                    <div class="reveal-flipper" data-reveal-flipper>
                        <button class="reveal-face reveal-front" type="button" data-reveal-front aria-expanded="false" aria-controls="memory-back-<?= $memoryNumber ?>">
                            <span class="reveal-mark" aria-hidden="true"><?= $index === 0 ? '🤗' : '😛' ?></span>
                            <span class="reveal-name">Memory <?= $memoryNumber ?></span>
                            <span class="reveal-action">Open karo</span>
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

            <article class="reveal-card reveal-card--cake" data-cake-card>
                <button class="reveal-face" type="button" aria-labelledby="cake-reveal-label cake-card-label" aria-haspopup="dialog" aria-controls="birthday-finale" data-reveal-cake>
                    <span class="reveal-mark" aria-hidden="true">🎂</span>
                    <span class="reveal-name" id="cake-card-label">Birthday Surprise Card</span>
                    <span class="reveal-action" id="cake-reveal-label" data-cake-action>Aise direct nahi, pehle dono cards open karo 😁!</span>
                </button>
            </article>
        </div>
    </main>

    <dialog id="finale-lock-dialog" class="finale-lock-dialog" aria-labelledby="finale-lock-title">
        <div class="finale-lock-content">
            <span class="finale-lock-emoji" aria-hidden="true">😁</span>
            <h2 id="finale-lock-title">Bas thoda aur!</h2>
            <p>Itna open karo tumhara suprise khul jayega.</p>
            <button class="reveal-action" type="button" data-close-finale-lock>Got it</button>
        </div>
    </dialog>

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
                    <button class="finale-polaroid finale-polaroid--<?= $index === 0 ? 'left' : 'right' ?>" type="button" data-finale-photo aria-label="Open <?= e($card['title']) ?> photo">
                        <span class="finale-balloon" aria-hidden="true"></span>
                        <span class="finale-balloon-string" aria-hidden="true"></span>
                        <div class="finale-photo-print">
                            <img src="<?= e(url($card['image'])) ?>" alt="<?= e($card['alt']) ?>" width="<?= e($card['width']) ?>" height="<?= e($card['height']) ?>" decoding="async">
                            <span class="finale-photo-caption"><?= e($card['title']) ?></span>
                        </div>
                    </button>
                <?php endforeach; ?>
            </div>
            <audio data-birthday-audio data-src="<?= e($audioUrl) ?>" preload="none" loop></audio>
        </section>

        <section class="finale-photo-viewer" data-photo-viewer role="dialog" aria-modal="true" aria-labelledby="photo-viewer-title" hidden>
            <button class="finale-dismiss finale-photo-viewer-close" type="button" aria-label="Close photo" data-close-photo-viewer>
                <span class="finale-dismiss-icon" aria-hidden="true"></span>
            </button>
            <div class="finale-photo-viewer-content">
                <img data-photo-viewer-image src="" alt="" width="1200" height="1600">
                <p id="photo-viewer-title" data-photo-viewer-caption></p>
            </div>
        </section>

        <div class="finale-wishes-access" data-wishes-access hidden>
            <button class="finale-wishes-notice" type="button" data-wishes-notice aria-haspopup="dialog" aria-controls="birthday-wishes">
                <img class="finale-wishes-icon" src="<?= e($heartBlastUrl) ?>" width="480" height="480" alt="">
                <span>
                    <strong>Tumhare liye ek message hai!</strong>
                    <span class="finale-wishes-notice-action">Open message</span>
                </span>
                <span class="finale-wishes-arrow" aria-hidden="true">›</span>
            </button>
            <button class="finale-wishes-launcher" type="button" data-wishes-launcher aria-haspopup="dialog" aria-controls="birthday-wishes">
                <span aria-hidden="true">😊</span>
                Birthday Message
            </button>
        </div>
        <div class="finale-wishes-status" data-wishes-status role="status"></div>
    </dialog>

    <dialog id="birthday-wishes" class="wishes-dialog" aria-labelledby="wishes-title">
        <header class="wishes-header">
            <h2 id="wishes-title">Three  wishes  for  you</h2>
            <button class="wishes-dismiss" type="button" aria-label="Close birthday wishes" data-close-wishes autofocus>
                <span class="finale-dismiss-icon" aria-hidden="true"></span>
            </button>
        </header>

        <div class="wishes-grid">
            <?php foreach ($birthday['wishes'] as $wishType => $wish): ?>
                <article class="reveal-card wish-card--<?= e($wishType) ?>" data-reveal-card>
                    <div class="reveal-flipper" data-reveal-flipper>
                        <button class="reveal-face reveal-front" type="button" data-reveal-front aria-expanded="false" aria-controls="wish-back-<?= e($wishType) ?>">
                            <span class="reveal-mark" aria-hidden="true">
                                <?php if ($wishType === 'health'): ?>
                                    <img class="wish-front-heart" src="<?= e($movingHeartUrl) ?>" width="450" height="450" alt="">
                                <?php elseif ($wishType === 'wealth'): ?>
                                    <img class="wish-front-money" src="<?= e($moneyMoveUrl) ?>" width="480" height="336" alt="">
                                <?php elseif ($wishType === 'happiness'): ?>
                                    <img class="wish-front-dog" src="<?= e($dogDanceUrl) ?>" width="360" height="360" alt="">
                                <?php else: ?>
                                    <?= e($wish['icon']) ?>
                                <?php endif; ?>
                            </span>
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

    <dialog id="friend-request" class="friend-dialog" aria-labelledby="friend-title" data-friend-dialog data-accept-url="<?= e(url('friend-accept.php')) ?>" data-home-url="<?= e(url('index.php')) ?>">
        <div class="friend-ask" data-friend-ask>
            <span class="friend-emoji" aria-hidden="true">👉👈</span>
            <h2 id="friend-title">Kya tum meri friend banogi?</h2>
            <div class="friend-choices">
                <button class="friend-yes" type="button" data-friend-yes>Yes</button>
                <button class="friend-no" type="button" data-friend-no>No</button>
            </div>
        </div>
        <div class="friend-thanks" data-friend-thanks hidden>
            <span class="friend-emoji" aria-hidden="true">😊</span>
            <h2>Thank you for accepting! 💖</h2>
            <p class="friend-type" data-friend-type aria-live="polite">Ab hum friends hain 😛</p>
            <button class="friend-done" type="button" data-friend-done>Close</button>
        </div>
    </dialog>
</body>
</html>
