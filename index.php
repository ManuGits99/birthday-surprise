<?php
require __DIR__ . '/includes/config.php';
require __DIR__ . '/includes/functions.php';

// Always revalidate the HTML so a normal load never serves a stale page.
header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');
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
    <link rel="stylesheet" href="<?= e(asset('assets/css/responsive.css')) ?>">
    <!-- Prefetch the entry background video during the intro so it is cached and
         plays instantly once the next page loads (mobile uses the portrait file). -->
    <link rel="prefetch" as="video" type="video/mp4" media="(max-aspect-ratio: 4/5)" href="<?= e(asset('assets/videos/happy-birthday-kritika-portrait.mp4')) ?>">
    <link rel="prefetch" as="video" type="video/mp4" media="(min-aspect-ratio: 4/5)" href="<?= e(asset('assets/videos/happy-birthday-kritika.mp4')) ?>">
</head>
<body class="entry-page entry-page--birthday intro-page">
    <section class="entry-intro entry-intro--page" role="dialog" aria-modal="true" aria-labelledby="intro-title">
        <div class="entry-intro__panel">
            <span class="entry-intro__emoji" aria-hidden="true">🎉</span>
            <h1 id="intro-title"><strong>Kritika!</strong></h1>
            <p>Suprise wait kar raha hai tera andar. 😁</p>
            <a class="entry-intro__start" href="<?= e(url('entry.php')) ?>"><span aria-hidden="true">♥</span> Button Daba</a>
        </div>
    </section>
</body>
</html>
