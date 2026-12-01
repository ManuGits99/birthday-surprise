<?php
require __DIR__ . '/includes/config.php';
require __DIR__ . '/includes/functions.php';

// Always revalidate the HTML so a normal load never serves a stale page
// (the versioned CSS/JS/video stay cached). Without this, browsers kept
// showing the old page and the fix only appeared after a hard refresh.
header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');

$entryCandles = [
    'wide' => [[11.34, 47.90], [13.47, 48.06], [15.08, 46.79], [17.23, 48.03], [19.37, 48.03]],
    'tall' => [[41.37, 79.26], [46.24, 79.50], [49.84, 79.24], [55.88, 79.44]],
];
$confettiLanes = [4, 9, 14, 19, 24, 30, 36, 43, 57, 64, 70, 76, 81, 86, 91, 96];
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
    <title>A Little Surprise</title>
    <link rel="stylesheet" href="<?= e(asset('assets/css/entry.css')) ?>">
    <script src="<?= e(asset('assets/js/entry.js')) ?>" defer></script>
</head>
<body class="entry-page entry-page--birthday">
    <div class="entry-atmosphere" aria-hidden="true">
        <video class="entry-background-video" loop muted autoplay playsinline preload="auto" poster="<?= e(url('assets/images/birthday-party-wide.webp')) ?>" data-background-video>
            <source media="(max-aspect-ratio: 4/5)" src="<?= e(asset('assets/videos/happy-birthday-kritika-portrait.mp4')) ?>" type="video/mp4">
            <source src="<?= e(asset('assets/videos/happy-birthday-kritika.mp4')) ?>" type="video/mp4">
        </video>
        <div class="entry-scene">
            <div class="entry-balloon-sway entry-balloon-sway--left"></div>
            <div class="entry-balloon-sway entry-balloon-sway--right"></div>
            <?php foreach ($entryCandles as $layout => $candles): ?>
                <div class="entry-candles entry-candles--<?= $layout ?>">
                    <?php foreach ($candles as $index => [$x, $y]): ?>
                        <span class="entry-candle-glow" style="--candle-x: <?= $x ?>%; --candle-y: <?= $y ?>%; --candle-index: <?= $index ?>"></span>
                    <?php endforeach; ?>
                </div>
            <?php endforeach; ?>
        </div>
        <div class="entry-confetti">
            <?php foreach ($confettiLanes as $index => $x): ?>
                <span class="entry-confetti-piece" style="--confetti-x: <?= $x ?>%; --confetti-index: <?= $index ?>"></span>
            <?php endforeach; ?>
        </div>
    </div>
    <section class="entry-intro" data-entry-intro role="dialog" aria-modal="true" aria-labelledby="intro-title">
        <div class="entry-intro__panel">
            <span class="entry-intro__emoji" aria-hidden="true">🎉</span>
            <h1 id="intro-title"><strong>Kritika!</strong></h1>
            <p>Suprise wait kar raha hai tera andar. 😁</p>
            <button class="entry-intro__start" type="button" data-entry-start><span aria-hidden="true">♥</span> Button Daba</button>
        </div>
    </section>
    <main class="entry-card" aria-labelledby="entry-title" hidden>
        <div class="entry-copy">
            <span class="entry-mark" aria-hidden="true">
                <img src="<?= e(url('assets/images/heart-animation-transparent.gif')) ?>" width="480" height="418" alt="">
            </span>
            <h1 id="entry-title">Hey! Kritika</h1>
            <p class="entry-message">I have a surprise for you inside.</p>
            <p class="entry-question" id="entry-question">Want to see it?</p>
        </div>

        <div class="choice-area" role="group" aria-labelledby="entry-question" data-choice-area>
            <a class="entry-button answer-yes" href="<?= e(url('surprise.php')) ?>" data-yes-answer>Yes</a>
            <button class="entry-button answer-no" type="button" data-no-answer>No</button>
        </div>
    </main>
    <iframe class="entry-surprise-frame" data-surprise-frame title="Birthday surprise" hidden></iframe>
    <audio src="<?= e(url('assets\audio\yay-click.mp3')) ?>" preload="auto" data-yes-sound></audio>
</body>
</html>
