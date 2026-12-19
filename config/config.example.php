<?php
/*
 * Sozlamalar namunasi.
 * Shu faylni nusxalab, nomini config.php qiling va o'z ma'lumotlaringizni yozing:
 *   copy config\config.example.php config\config.php
 * config.php git'ga yuklanmaydi (.gitignore), parollar maxfiy qoladi.
 */
return [
    'db' => [
        'host'     => '127.0.0.1',
        'port'     => 3306,
        'name'     => 'ishtop',
        'user'     => 'root',
        'password' => '',          // OpenServer'da odatda bo'sh yoki "root"
        'charset'  => 'utf8mb4',
    ],
    'app' => [
        'name'  => 'ISH TOP',
        'debug'    => true,              // haqiqiy serverda false qiling
        'timezone' => 'Asia/Tashkent',
    ],
];
