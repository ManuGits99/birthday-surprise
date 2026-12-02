<?php
define('SITE_ACCESS', true);

$scriptDir = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME']));
$basePath = preg_replace('#/(includes|assets)(/.*)?$#', '', $scriptDir);

define('BASE_URL', rtrim($basePath, '/'));
define('BIRTHDAY_AUDIO_PATH', 'assets/audio/happy-birthday.mp3');

$birthday = [
    'name' => 'Kritika',
    'audio_url' => BIRTHDAY_AUDIO_PATH,
    'wishes' => [
        'health' => [
            'title' => 'Health',
            'icon' => '❤️',
            'message' => 'Hamesha healthy raho, apna khayal rakho aur life mein chocolates aur khushiyan dono plenty milti rahein! 🍫',
        ],
        'wealth' => [
            'title' => 'Wealth',
            'icon' => '💰',
            'message' => 'Itni success mile ki shopping karte waqt price tag dekhna optional ho jaye! 😄',
        ],
        'happiness' => [
            'title' => 'Happiness',
            'icon' => '😊',
            'message' => 'Hamesha khush raho, smile karte raho aur life mein woh sab mile jo tum truly deserve karti ho. ✨',
        ],
    ],
    'balloons' => [
        [
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'Just Being You ✨',
            'title' => 'Just Being You ✨',
            'note' => 'Bas aise hi hasti rehna aur apni simple si vibe se sabka din better banati rehna. Happy Birthday, dost! 🎉',
        ],
        [
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'Little You, Big Smile 🧸',
            'title' => 'Little You, Big Smile 🧸',
            'note' => 'Chhoti si smile se lekar aaj tak—tumhari cuteness aur positivity same hi hai. Hamesha khush rehna, friend! 🌸',
        ],
        [
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'A pink birthday cake with glowing candles',
            'title' => 'Simplicity mein beauty 👸',
            'note' => 'If we each take a slice from opposite sides, nobody can tell how much we’ve eaten. Probably.',
        ],
        [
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
