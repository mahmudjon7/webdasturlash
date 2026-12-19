<?php
/*
 * Vakansiyaga ariza yuborish — server formasi.
 *   GET  ariza.php?id=5   -> forma
 *   POST ariza.php?id=5   -> tekshirish, bazaga yozish, so'ng qayta yo'naltirish (PRG)
 */
declare(strict_types=1);

require __DIR__ . '/app/bootstrap.php';

use App\Core\Csrf;
use App\Core\Flash;
use App\Forms\ApplicationForm;
use App\Models\Vacancy;

$id = (int) ($_GET['id'] ?? 0);
$vacancy = $id > 0 ? Vacancy::findWithCompany($id) : null;

if (!$vacancy || !$vacancy['is_active']) {
    http_response_code(404);
    $notFound = true;
}

$errors = [];
$input = [];

if (empty($notFound) && $_SERVER['REQUEST_METHOD'] === 'POST') {
    Csrf::verifyOrFail();
    $input = $_POST;
    $form = new ApplicationForm($input, $id);
    if ($form->validate()) {
        $form->save();
        Flash::set('Arizangiz qabul qilindi! Kompaniya javob berganda siz bilan bog\'lanadi.');
        // Post/Redirect/Get: sahifa yangilansa forma qayta yuborilmaydi
        redirect('ariza.php?id=' . $id . '&yuborildi=1');
    }
    $errors = $form->errors();
}

$flash = Flash::get();
$sent = isset($_GET['yuborildi']) && $flash;

/** Maydon atrofidagi xato klassi va xabari */
$err = fn (string $f): string => isset($errors[$f]) ? '<span class="err">' . e($errors[$f]) . '</span>' : '';
$cls = fn (string $f): string => isset($errors[$f]) ? ' has-error' : '';
?>
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= empty($notFound) ? 'Ariza: ' . e($vacancy['title']) : 'Vakansiya topilmadi' ?> — ISH TOP</title>
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/panel.css">
</head>
<body>
<header class="bar">
  <div class="wrap bar__in">
    <a class="logo" href="index.php">ISH <b>TOP</b></a>
    <nav class="nav"><a href="index.php#vakansiyalar">Vakansiyalar</a></nav>
  </div>
</header>

<main>
  <div class="wrap wrap--narrow">
  <?php if (!empty($notFound)): ?>
    <div class="card">
      <h1>Vakansiya topilmadi</h1>
      <p class="muted">Bu vakansiya yopilgan yoki o'chirilgan bo'lishi mumkin.</p>
      <a class="btn btn--primary" href="index.php#vakansiyalar">Boshqa vakansiyalarni ko'rish</a>
    </div>
  <?php else: ?>
    <div class="card">
      <div class="job-sum">
        <span class="job-sum__logo" style="background: <?= e($vacancy['company_color']) ?>"><?= e($vacancy['company_short']) ?></span>
        <div>
          <p class="muted" style="margin:0"><?= e($vacancy['company_name']) ?></p>
          <h1 style="margin:0"><?= e($vacancy['title']) ?></h1>
          <div class="chips">
            <span class="badge"><?= e($vacancy['location']) ?></span>
            <span class="badge"><?= e($vacancy['type']) ?></span>
            <span class="badge"><?= e($vacancy['salary']) ?> so'm</span>
            <span class="badge"><?= e($vacancy['level']) ?></span>
          </div>
        </div>
      </div>

      <?php if ($sent): ?>
        <div class="alert alert--ok"><?= e($flash['message']) ?></div>
        <div class="actions">
          <a class="btn btn--primary" href="index.php#vakansiyalar">Vakansiyalarga qaytish</a>
        </div>
      <?php else: ?>
        <?php if ($errors): ?>
          <div class="alert alert--error">Formada xatolar bor. Qizil maydonlarni tekshiring.</div>
        <?php endif; ?>

        <form class="form" method="post" action="ariza.php?id=<?= $id ?>" novalidate>
          <?= Csrf::field() ?>

          <div class="field<?= $cls('full_name') ?>">
            <label for="full_name">Ism va familiya</label>
            <input id="full_name" name="full_name" value="<?= old($input, 'full_name') ?>" autocomplete="name" required>
            <?= $err('full_name') ?>
          </div>

          <div class="grid-2">
            <div class="field<?= $cls('phone') ?>">
              <label for="phone">Telefon</label>
              <input id="phone" name="phone" type="tel" value="<?= old($input, 'phone') ?>" placeholder="+998 90 123 45 67" autocomplete="tel" required>
              <?= $err('phone') ?>
            </div>
            <div class="field<?= $cls('email') ?>">
              <label for="email">Elektron pochta</label>
              <input id="email" name="email" type="email" value="<?= old($input, 'email') ?>" placeholder="ism@example.com" autocomplete="email" required>
              <?= $err('email') ?>
            </div>
          </div>

          <div class="field<?= $cls('cover_letter') ?>">
            <label for="cover_letter">Qisqacha o'zingiz haqingizda <small>(ixtiyoriy)</small></label>
            <textarea id="cover_letter" name="cover_letter" maxlength="2000" placeholder="Tajribangiz, ko'nikmalaringiz va nega aynan shu vakansiya..."><?= old($input, 'cover_letter') ?></textarea>
            <?= $err('cover_letter') ?>
          </div>

          <div class="field<?= $cls('agree') ?>">
            <label class="check">
              <input type="checkbox" name="agree" value="1" <?= !empty($input['agree']) ? 'checked' : '' ?>>
              <span>Ma'lumotlarim ushbu kompaniyaga yuborilishiga roziman</span>
            </label>
            <?= $err('agree') ?>
          </div>

          <div class="actions">
            <button class="btn btn--primary btn--lg" type="submit">Ariza yuborish</button>
            <a class="btn" href="index.php#vakansiyalar">Bekor qilish</a>
          </div>
        </form>
      <?php endif; ?>
    </div>
  <?php endif; ?>
  </div>
</main>
</body>
</html>
