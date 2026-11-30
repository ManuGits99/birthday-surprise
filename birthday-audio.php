<?php
// PHP's development server sends a full file even for byte-range requests.
if (PHP_SAPI !== 'cli-server') {
    http_response_code(404);
    exit;
}

require __DIR__ . '/includes/config.php';

$method = $_SERVER['REQUEST_METHOD'];
if ($method !== 'GET' && $method !== 'HEAD') {
    header('Allow: GET, HEAD');
    http_response_code(405);
    exit;
}

$audio = @fopen(__DIR__ . '/' . BIRTHDAY_AUDIO_PATH, 'rb');
if ($audio === false) {
    http_response_code(404);
    exit;
}

$size = fstat($audio)['size'];
$start = 0;
$end = $size - 1;
$range = trim($_SERVER['HTTP_RANGE'] ?? '');
$hasByteRange = $method === 'GET'
    && !isset($_SERVER['HTTP_IF_RANGE'])
    && preg_match('/^bytes=(\d*)-(\d*)$/iD', $range, $matches)
    && ($matches[1] !== '' || $matches[2] !== '');

header('Content-Type: audio/mpeg');
header('Accept-Ranges: bytes');

if ($hasByteRange) {
    if ($matches[1] === '') {
        $start = $size - min($size, (int) $matches[2]);
    } else {
        $start = (int) $matches[1];
        if ($matches[2] !== '') {
            $end = min($end, (int) $matches[2]);
        }
    }

    if ($start > $end || $start >= $size) {
        http_response_code(416);
        header("Content-Range: bytes */$size");
        header('Content-Length: 0');
        fclose($audio);
        exit;
    }

    http_response_code(206);
    header("Content-Range: bytes $start-$end/$size");
}

$length = $end - $start + 1;
header('Content-Length: ' . $length);
if ($method === 'GET' && $length > 0) {
    stream_copy_to_stream($audio, fopen('php://output', 'wb'), $length, $start);
}
fclose($audio);
