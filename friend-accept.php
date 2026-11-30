<?php
// Sends a Telegram notification when the friend request is accepted.
// Open this file directly in a browser to self-test (it also sends the message).
header('Content-Type: application/json');

$diag = [
    'ok'           => false,
    'config_found' => false,
    'curl'         => function_exists('curl_init'),
    'allow_url'    => (bool) ini_get('allow_url_fopen'),
    'openssl'      => extension_loaded('openssl'),
    'method'       => null,
    'telegram'     => null,
    'error'        => null,
];

$configFile = __DIR__ . '/includes/private-config.php';
if (!is_file($configFile)) {
    $diag['error'] = 'private-config.php missing';
    echo json_encode($diag);
    exit;
}
$diag['config_found'] = true;

$config = require $configFile;
$token  = $config['telegram_bot_token'] ?? '';
$chatId = $config['telegram_chat_id'] ?? '';
if ($token === '' || $chatId === '') {
    $diag['error'] = 'token or chat id empty';
    echo json_encode($diag);
    exit;
}

$text = "💖 Kritika ne 'Yes' kiya — friend request accept ho gayi! 🎉\n" . date('d M Y, h:i A');
$url  = "https://api.telegram.org/bot{$token}/sendMessage";
$body = http_build_query(['chat_id' => $chatId, 'text' => $text]);

if (function_exists('curl_init')) {
    $diag['method'] = 'curl';
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => $body,
        CURLOPT_TIMEOUT        => 12,
        CURLOPT_SSL_VERIFYPEER => false, // tolerate missing CA bundle on local dev
    ]);
    $res  = curl_exec($ch);
    if ($res === false) {
        $diag['error'] = 'curl: ' . curl_error($ch);
    } else {
        $diag['telegram'] = json_decode($res, true);
        $diag['ok'] = strpos($res, '"ok":true') !== false;
    }
    curl_close($ch);
} else {
    $diag['method'] = 'stream';
    $context = stream_context_create(['http' => [
        'method'  => 'POST',
        'header'  => 'Content-Type: application/x-www-form-urlencoded',
        'content' => $body,
        'timeout' => 12,
    ], 'ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]);
    $res = @file_get_contents($url, false, $context);
    if ($res === false) {
        $diag['error'] = 'file_get_contents failed (openssl/allow_url_fopen?)';
    } else {
        $diag['telegram'] = json_decode($res, true);
        $diag['ok'] = strpos($res, '"ok":true') !== false;
    }
}

echo json_encode($diag);
