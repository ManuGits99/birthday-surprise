<?php
define('SITE_ACCESS', true);

$scriptDir = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME']));
$basePath = preg_replace('#/(includes|assets)(/.*)?$#', '', $scriptDir);

define('BASE_URL', rtrim($basePath, '/'));
define('SITE_NAME', 'Birthday Delivery');
define('BIRTHDAY_AUDIO_PATH', 'assets/audio/happy-birthday.mp3');

$birthday = [
    'name' => 'Kritika',
    'intro' => 'I hid a few things in this box. Go on, open it.',
    'song_video_id' => '_z-1fTlSDF0',
    'audio_url' => BIRTHDAY_AUDIO_PATH,
    'wishes' => [
        'health' => [
            'title' => 'Health',
            'icon' => '❤️',
            'message' => 'May you stay healthy, sleep well, and have the energy to do the things you love.',
        ],
        'wealth' => [
            'title' => 'Wealth',
            'icon' => '💰',
            'message' => 'May your hard work bring you good opportunities, financial peace, and the freedom to enjoy what you earn.',
        ],
        'happiness' => [
            'title' => 'Happiness',
            'icon' => '😊',
            'message' => 'May you laugh often, spend time with the people you love, and have more days you wish you could replay.',
        ],
    ],
    'balloons' => [
        [
            'color' => 'pink',
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'Two cups of coffee on a café table',
            'title' => 'The “quick” coffee',
            'note' => 'One coffee turned into three hours. The waiter started stacking chairs around us.',
        ],
        [
            'color' => 'yellow',
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'A pink sunset over a distant city skyline',
            'title' => 'Our best wrong turn',
            'note' => 'Got lost, found this sunset, and decided we’d meant to go there all along.',
        ],
        [
            'color' => 'purple',
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'A pink birthday cake with glowing candles',
            'title' => 'Cake math',
            'note' => 'If we each take a slice from opposite sides, nobody can tell how much we’ve eaten. Probably.',
        ],
        [
            'color' => 'purple',
            'image' => 'assets/images/memory-placeholder.svg',
            'width' => 800,
            'height' => 1000,
            'alt' => 'A favourite photo of Kritika',
            'title' => 'A beautiful memory',
            'note' => 'A moment I wanted to keep right here.',
        ],
    ],
    'letter' => [
        'I love that “let’s do something simple” with you usually turns into a story we’re still telling weeks later.',
        'I hope this year gives you more days you wish you could replay, more people who get your jokes, and cake worth going back for.',
        'I’m really glad I get to be your friend.',
    ],
    'signature' => 'Your partner in bad plans',
];
