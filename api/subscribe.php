<?php
/*
 * POST api/subscribe.php  { email, _csrf }
 * Yangiliklarga obuna. JS (AJAX) orqali chaqirilsa JSON qaytaradi,
 * oddiy forma orqali yuborilsa bosh sahifaga qaytaradi.
 */
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';

use App\Core\Csrf;
use App\Core\Validator;
use App\Models\Subscriber;

$isAjax = ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') === 'XMLHttpRequest';

function respond(bool $ok, string $message, int $code, bool $isAjax): void
{
    if ($isAjax) {
        http_response_code($code);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    } else {
        $_SESSION['newsletter'] = ['ok' => $ok, 'message' => $message];
        header('Location: ../index.php#newsletter');
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(false, 'Faqat POST so\'rov qabul qilinadi.', 405, true);
}

if (!Csrf::check($_POST['_csrf'] ?? null)) {
    respond(false, "Sahifa eskirgan. Sahifani yangilab, qayta urinib ko'ring.", 419, $isAjax);
}

$v = (new Validator($_POST))
    ->required('email', 'Elektron pochtangizni kiriting.')
    ->email('email', "Elektron pochta manzili noto'g'ri.")
    ->max('email', 160, 'Elektron pochta juda uzun.');

if ($v->fails()) {
    respond(false, $v->errors()['email'], 422, $isAjax);
}

$email = mb_strtolower($v->get('email'));

try {
    if (Subscriber::existsEmail($email)) {
        respond(true, 'Siz allaqachon obuna bo\'lgansiz — ' . $email, 200, $isAjax);
    }
    Subscriber::create(['email' => $email]);
} catch (PDOException $e) {
    error_log('ISH TOP subscribe: ' . $e->getMessage());
    respond(false, "Serverda xatolik. Birozdan keyin qayta urinib ko'ring.", 500, $isAjax);
}

respond(true, 'Rahmat! ' . $email . ' manzili obunaga qo\'shildi.', 201, $isAjax);
