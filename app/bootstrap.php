<?php
/*
 * Har bir PHP sahifa boshida ulanadigan fayl:
 *  - klasslarni avtomatik yuklash (autoload)
 *  - sozlamalarni o'qish
 *  - sessiyani xavfsiz boshlash
 */
declare(strict_types=1);

define('BASE_PATH', dirname(__DIR__));

// App\Core\Database  ->  app/Core/Database.php
spl_autoload_register(function (string $class): void {
    $prefix = 'App\\';
    if (strncmp($class, $prefix, strlen($prefix)) !== 0) {
        return;
    }
    $file = __DIR__ . '/' . str_replace('\\', '/', substr($class, strlen($prefix))) . '.php';
    if (is_file($file)) {
        require $file;
    }
});

$configFile = BASE_PATH . '/config/config.php';
if (!is_file($configFile)) {
    http_response_code(500);
    exit('config/config.php topilmadi. config/config.example.php dan nusxa oling.');
}
$config = require $configFile;

// PHP va MySQL bir xil vaqt zonasida ishlasin ("2 soat oldin" to'g'ri chiqishi uchun)
date_default_timezone_set($config['app']['timezone'] ?? 'Asia/Tashkent');
App\Core\Database::configure($config['db'] + ['timezone' => date('P')]);

$debug = !empty($config['app']['debug']);
ini_set('display_errors', $debug ? '1' : '0');
error_reporting(E_ALL);

if (session_status() === PHP_SESSION_NONE) {
    session_start([
        'cookie_httponly' => true,
        'cookie_samesite' => 'Lax',
        'use_strict_mode' => true,
    ]);
}

require __DIR__ . '/helpers.php';
