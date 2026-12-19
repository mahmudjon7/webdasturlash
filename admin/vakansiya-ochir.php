<?php
/* Vakansiyani o'chirish (CRUD: Delete). Faqat POST + CSRF. */
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';

use App\Core\Auth;
use App\Core\Csrf;
use App\Core\Flash;
use App\Models\Vacancy;

Auth::requireLogin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect('vakansiyalar.php');
}
Csrf::verifyOrFail();

// Unga tegishli arizalar ham o'chadi (bazada ON DELETE CASCADE)
if (Vacancy::delete((int) ($_POST['id'] ?? 0))) {
    Flash::set("Vakansiya o'chirildi.");
} else {
    Flash::set('Vakansiya topilmadi.', 'error');
}
redirect('vakansiyalar.php');
