<?php
/* Bitta arizani ko'rish va holatini o'zgartirish (CRUD: Read + Update). */
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';
require __DIR__ . '/_layout.php';

use App\Catalog;
use App\Core\Auth;
use App\Core\Csrf;
use App\Core\Flash;
use App\Core\Validator;
use App\Models\Application;

Auth::requireLogin();

$id = (int) ($_GET['id'] ?? 0);
$app = Application::findFull($id);
if (!$app) {
    Flash::set('Ariza topilmadi.', 'error');
    redirect('arizalar.php');
}

$errors = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    Csrf::verifyOrFail();
    $v = (new Validator($_POST))
        ->in('status', array_keys(Catalog::STATUSES), 'Holatni tanlang')
        ->max('admin_note', 500, 'Izoh 500 belgidan oshmasin');
    if (!$v->fails()) {
        $note = $v->get('admin_note');
        Application::update($id, ['status' => $v->get('status'), 'admin_note' => $note === '' ? null : $note]);
        Flash::set('Ariza holati yangilandi.');
        redirect('ariza.php?id=' . $id);
    }
    $errors = $v->errors();
    $app = array_merge($app, array_intersect_key($_POST, ['status' => 1, 'admin_note' => 1]));
}

admin_header('Ariza #' . $id, 'arizalar');
?>
<div class="head">
  <h1><?= e($app['full_name']) ?></h1>
  <a class="btn" href="arizalar.php">← Arizalarga qaytish</a>
</div>

<div class="card">
  <dl class="dl">
    <dt>Vakansiya</dt><dd><a href="vakansiya.php?id=<?= (int) $app['vacancy_id'] ?>"><?= e($app['vacancy_title']) ?></a> · <?= e($app['company_name']) ?></dd>
    <dt>Telefon</dt><dd><a href="tel:<?= e($app['phone']) ?>"><?= e($app['phone']) ?></a></dd>
    <dt>Elektron pochta</dt><dd><a href="mailto:<?= e($app['email']) ?>"><?= e($app['email']) ?></a></dd>
    <dt>Yuborilgan</dt><dd><?= e(date('d.m.Y H:i', strtotime($app['created_at']))) ?> <span class="muted">(<?= e(time_ago($app['created_at'])) ?>)</span></dd>
    <dt>Holat</dt><dd><span class="badge badge--<?= e($app['status']) ?>"><?= e(Catalog::STATUSES[$app['status']] ?? $app['status']) ?></span></dd>
  </dl>
  <h3 style="margin-top:24px">Nomzod xati</h3>
  <?php if ($app['cover_letter']): ?>
    <p class="letter"><?= e($app['cover_letter']) ?></p>
  <?php else: ?>
    <p class="muted">Nomzod xat yozmagan.</p>
  <?php endif; ?>
</div>

<form class="card form" method="post">
  <?= Csrf::field() ?>
  <h2 style="margin:0">Holatni o'zgartirish</h2>
  <div class="grid-2">
    <div class="field<?= isset($errors['status']) ? ' has-error' : '' ?>">
      <label for="status">Holat</label>
      <select id="status" name="status">
        <?php foreach (Catalog::STATUSES as $key => $label): ?>
          <option value="<?= $key ?>" <?= $app['status'] === $key ? 'selected' : '' ?>><?= e($label) ?></option>
        <?php endforeach; ?>
      </select>
      <?php if (isset($errors['status'])): ?><span class="err"><?= e($errors['status']) ?></span><?php endif; ?>
    </div>
    <div class="field<?= isset($errors['admin_note']) ? ' has-error' : '' ?>">
      <label for="admin_note">Ichki izoh <small>(nomzodga ko'rinmaydi)</small></label>
      <input id="admin_note" name="admin_note" value="<?= e($app['admin_note'] ?? '') ?>" maxlength="500" placeholder="Masalan: dushanba 10:00 da suhbat">
      <?php if (isset($errors['admin_note'])): ?><span class="err"><?= e($errors['admin_note']) ?></span><?php endif; ?>
    </div>
  </div>
  <div class="actions">
    <button class="btn btn--primary" type="submit">Saqlash</button>
  </div>
</form>

<div class="actions" style="margin-top:20px">
  <?= delete_button('ariza-ochir.php', $id, "Ariza butunlay o'chirilsinmi?") ?>
</div>
<?php admin_footer();
