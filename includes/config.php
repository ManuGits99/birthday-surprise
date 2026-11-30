<?php
define('SITE_ACCESS', true);

$scriptDir = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME']));
$basePath = preg_replace('#/(includes|assets)(/.*)?$#', '', $scriptDir);

define('BASE_URL', rtrim($basePath, '/'));
define('SITE_NAME', 'Birthday Delivery');
define('BIRTHDAY_AUDIO_PATH', 'assets/audio/happy-birthday.mp3');

$birthday = [
    'name' => 'Kritika',
    'audio_url' => BIRTHDAY_AUDIO_PATH,
    'wishes' => [
        'health' => [
            'title' => 'Health',
            'icon' => '❤️',
            'message' => 'Hamesha healthy raho, apna khayal rakho aur tumhari life mein medicines se zyada chocolates ho!',
        ],
        'wealth' => [
            'title' => 'Wealth',
            'icon' => '💰',
            'message' => 'Itni success mile ki shopping karte waqt price tag dekhne ki zarurat hi na pade!',
        ],
        'happiness' => [
            'title' => 'Happiness',
            'icon' => '😊',
            'message' => 'Tumhare chehre ki smile kabhi kam na ho, aur zindagi tumhe har woh khushi de jo tum deserve karti ho!',
        ],
    ],
    'balloons' => [
        [
            'color' => 'pink',
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'Too Sweet to Handle 🎂',
            'title' => 'Too Sweet to Handle 🎂',
            'note' => 'Zindagi mein aise hi chhote-chhote moments aate rahein, aur tumhari smile har saal aur bhi khoobsurat hoti rahe.',
        ],
        [
            'color' => 'yellow',
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'Pretty in Pink 🎀',
            'title' => 'Pretty in Pink 🎀',
            'note' => 'Waise toh pink colour accha hai, par tumne pehen kar uski bhi beauty badha di. Nazar na lage madam ji!',
        ],
        [
            'color' => 'purple',
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'A pink birthday cake with glowing candles',
            'title' => 'Simplicity mein beauty 👸',
            'note' => 'If we each take a slice from opposite sides, nobody can tell how much we’ve eaten. Probably.',
        ],
        [
            'color' => 'purple',
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'A favourite photo of Kritika',
            'title' => 'Smile mein magic 🤗',
            'note' => 'A moment I wanted to keep right here.',
        ],
    ],
];

$privatePhotosConfig = __DIR__ . '/private-photos.php';
if (is_file($privatePhotosConfig)) {
    require $privatePhotosConfig;
}
