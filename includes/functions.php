<?php
if(!defined('SITE_ACCESS')) exit('Direct access not allowed.');

function url($path=''){
    return BASE_URL.'/'.ltrim($path,'/');
}

// Same as url() but appends ?v=<file modified time> so browsers/CDN
// fetch a fresh copy whenever the file changes (cache busting).
function asset($path){
    $rel = ltrim($path, '/');
    $file = dirname(__DIR__).'/'.$rel;
    $link = url($path);
    if (is_file($file)) {
        $link .= (strpos($link, '?') === false ? '?' : '&').'v='.filemtime($file);
    }
    return $link;
}

function e($value){
    return htmlspecialchars((string)$value,ENT_QUOTES,'UTF-8');
}
?>