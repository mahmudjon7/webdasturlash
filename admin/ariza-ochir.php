<?php
/* Arizani o'chirish (CRUD: Delete). Faqat POST + CSRF. */
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';

use App\Core\Auth;
use App\Core\Csrf;
use App\Core\Flash;
use App\Models\Application;

Auth::requireLogin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect('arizalar.php');
}
Csrf::verifyOrFail();

if (Application::delete((int) ($_POST['id'] ?? 0))) {
    Flash::set("Ariza o'chirildi.");
} else {
    Flash::set('Ariza topilmadi.', 'error');
}
redirect('arizalar.php');
