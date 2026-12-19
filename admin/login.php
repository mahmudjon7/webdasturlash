<?php
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';
require __DIR__ . '/_layout.php';

use App\Core\Auth;
use App\Core\Csrf;

if (Auth::check()) {
    redirect('index.php');
}

$error = '';
$username = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    Csrf::verifyOrFail();
    $username = trim((string) ($_POST['username'] ?? ''));
    $password = (string) ($_POST['password'] ?? '');

    if (Auth::attempt($username, $password)) {
        redirect('index.php');
    }
    $error = "Login yoki parol noto'g'ri.";
}

admin_header('Kirish');
?>
<div class="wrap--narrow" style="max-width:420px;margin:40px auto 0">
  <div class="card">
    <h1>Admin panel</h1>
    <p class="muted">Vakansiya va arizalarni boshqarish uchun kiring.</p>
    <?php if ($error): ?><div class="alert alert--error"><?= e($error) ?></div><?php endif; ?>
    <form class="form" method="post" action="login.php">
      <?= Csrf::field() ?>
      <div class="field">
        <label for="username">Login</label>
        <input id="username" name="username" value="<?= e($username) ?>" autocomplete="username" required autofocus>
      </div>
      <div class="field">
        <label for="password">Parol</label>
        <input id="password" name="password" type="password" autocomplete="current-password" required>
      </div>
      <button class="btn btn--primary btn--block" type="submit">Kirish</button>
    </form>
  </div>
</div>
<?php admin_footer();
