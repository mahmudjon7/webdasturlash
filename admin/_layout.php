<?php
/* Admin sahifalarining umumiy tepa va pastki qismi. */
declare(strict_types=1);

use App\Core\Auth;
use App\Core\Csrf;
use App\Core\Flash;

function admin_header(string $title, string $active = ''): void
{
    $links = [
        'index'       => ['index.php', 'Bosh sahifa'],
        'vakansiyalar' => ['vakansiyalar.php', 'Vakansiyalar'],
        'arizalar'    => ['arizalar.php', 'Arizalar'],
        'obunachilar' => ['obunachilar.php', 'Obunachilar'],
    ];
    $flash = Flash::get();
    ?>
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title><?= e($title) ?> — ISH TOP admin</title>
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../css/panel.css">
</head>
<body>
<header class="bar">
  <div class="wrap bar__in">
    <a class="logo" href="index.php">ISH <b>TOP</b> <span class="muted" style="font-size:13px">admin</span></a>
    <?php if (Auth::check()): ?>
      <nav class="nav">
        <?php foreach ($links as $key => [$href, $label]): ?>
          <a href="<?= $href ?>" class="<?= $key === $active ? 'is-active' : '' ?>"><?= $label ?></a>
        <?php endforeach; ?>
      </nav>
      <div class="bar__user">
        <a href="../index.php" target="_blank">Saytni ochish ↗</a>
        <span><?= e(Auth::name()) ?></span>
        <form class="inline" method="post" action="logout.php">
          <?= Csrf::field() ?>
          <button class="btn btn--sm" type="submit">Chiqish</button>
        </form>
      </div>
    <?php endif; ?>
  </div>
</header>
<main>
  <div class="wrap">
    <?php if ($flash): ?>
      <div class="alert alert--<?= $flash['type'] === 'error' ? 'error' : 'ok' ?>"><?= e($flash['message']) ?></div>
    <?php endif; ?>
    <?php
}

function admin_footer(): void
{
    ?>
  </div>
</main>
</body>
</html>
    <?php
}

/** O'chirish tugmasi: POST forma + CSRF + tasdiqlash oynasi. */
function delete_button(string $action, int $id, string $confirm): string
{
    return '<form class="inline" method="post" action="' . e($action) . '" onsubmit="return confirm(\'' . e($confirm) . '\')">'
        . Csrf::field()
        . '<input type="hidden" name="id" value="' . $id . '">'
        . '<button class="btn btn--sm btn--danger" type="submit">O\'chirish</button></form>';
}
