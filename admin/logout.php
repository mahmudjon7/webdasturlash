<?php
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';

use App\Core\Auth;
use App\Core\Csrf;

// Chiqish faqat POST + CSRF bilan (begona havola orqali chiqarib yuborib bo'lmasin)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    Csrf::verifyOrFail();
    Auth::logout();
}
redirect('login.php');
