<?php
/*
 * Vakansiya formasi (CRUD: Create + Update).
 *   vakansiya.php        -> yangi vakansiya qo'shish
 *   vakansiya.php?id=5   -> 5-vakansiyani tahrirlash
 */
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';
require __DIR__ . '/_layout.php';

use App\Catalog;
use App\Core\Auth;
use App\Core\Csrf;
use App\Core\Flash;
use App\Forms\VacancyForm;
use App\Models\Company;
use App\Models\Vacancy;

Auth::requireLogin();

$id = (int) ($_GET['id'] ?? 0);
$isEdit = $id > 0;
$vacancy = $isEdit ? Vacancy::find($id) : null;

if ($isEdit && !$vacancy) {
    Flash::set('Vakansiya topilmadi.', 'error');
    redirect('vakansiyalar.php');
}

// Forma boshlang'ich qiymatlari: tahrirlashda bazadan, yangisida standart
$input = $vacancy ?? ['variant' => 'std', 'is_active' => 1, 'type' => "To'liq stavka", 'location' => 'Toshkent'];
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    Csrf::verifyOrFail();
    $input = $_POST;
    $form = new VacancyForm($input);
    if ($form->validate()) {
        if ($isEdit) {
            Vacancy::update($id, $form->data());
            Flash::set('Vakansiya saqlandi.');
        } else {
            $id = Vacancy::create($form->data());
            Flash::set("Yangi vakansiya qo'shildi.");
        }
        redirect('vakansiyalar.php');
    }
    $errors = $form->errors();
}

$err = fn (string $f): string => isset($errors[$f]) ? '<span class="err">' . e($errors[$f]) . '</span>' : '';
$cls = fn (string $f): string => isset($errors[$f]) ? ' has-error' : '';
$sel = fn (string $f, string $val): string => (string) ($input[$f] ?? '') === $val ? 'selected' : '';

admin_header($isEdit ? 'Vakansiyani tahrirlash' : 'Yangi vakansiya', 'vakansiyalar');
?>
<div class="head">
  <h1><?= $isEdit ? 'Vakansiyani tahrirlash' : 'Yangi vakansiya' ?></h1>
  <a class="btn" href="vakansiyalar.php">← Ro'yxatga qaytish</a>
</div>

<?php if ($errors): ?><div class="alert alert--error">Formada xatolar bor. Qizil maydonlarni tekshiring.</div><?php endif; ?>

<form class="card form" method="post" novalidate>
  <?= Csrf::field() ?>

  <div class="grid-2">
    <div class="field<?= $cls('title') ?>">
      <label for="title">Lavozim</label>
      <input id="title" name="title" value="<?= old($input, 'title') ?>" placeholder="Frontend Developer" required>
      <?= $err('title') ?>
    </div>
    <div class="field<?= $cls('company_id') ?>">
      <label for="company_id">Kompaniya</label>
      <select id="company_id" name="company_id" required>
        <option value="">— tanlang —</option>
        <?php foreach (Company::options() as $cid => $cname): ?>
          <option value="<?= (int) $cid ?>" <?= $sel('company_id', (string) $cid) ?>><?= e($cname) ?></option>
        <?php endforeach; ?>
      </select>
      <?= $err('company_id') ?>
    </div>
  </div>

  <div class="grid-3">
    <div class="field<?= $cls('category') ?>">
      <label for="category">Yo'nalish</label>
      <select id="category" name="category">
        <option value="">— tanlang —</option>
        <?php foreach (Catalog::CATEGORIES as $key => $name): ?>
          <option value="<?= $key ?>" <?= $sel('category', $key) ?>><?= e($name) ?></option>
        <?php endforeach; ?>
      </select>
      <?= $err('category') ?>
    </div>
    <div class="field<?= $cls('location') ?>">
      <label for="location">Hudud</label>
      <select id="location" name="location">
        <?php foreach (Catalog::LOCATIONS as $loc): ?>
          <option value="<?= e($loc) ?>" <?= $sel('location', $loc) ?>><?= e($loc) ?></option>
        <?php endforeach; ?>
      </select>
      <?= $err('location') ?>
    </div>
    <div class="field<?= $cls('type') ?>">
      <label for="type">Ish turi</label>
      <select id="type" name="type">
        <?php foreach (Catalog::TYPES as $t): ?>
          <option value="<?= e($t) ?>" <?= $sel('type', $t) ?>><?= e($t) ?></option>
        <?php endforeach; ?>
      </select>
      <?= $err('type') ?>
    </div>
  </div>

  <div class="grid-3">
    <div class="field<?= $cls('salary') ?>">
      <label for="salary">Maosh <small>(so'm / oyiga)</small></label>
      <input id="salary" name="salary" value="<?= old($input, 'salary') ?>" placeholder="8–12 mln">
      <?= $err('salary') ?>
    </div>
    <div class="field<?= $cls('level') ?>">
      <label for="level">Tajriba</label>
      <input id="level" name="level" value="<?= old($input, 'level') ?>" placeholder="2+ yil">
      <?= $err('level') ?>
    </div>
    <div class="field<?= $cls('variant') ?>">
      <label for="variant">Saytdagi karta</label>
      <select id="variant" name="variant">
        <?php foreach (Catalog::VARIANTS as $key => $name): ?>
          <option value="<?= $key ?>" <?= $sel('variant', $key) ?>><?= e($name) ?></option>
        <?php endforeach; ?>
      </select>
      <?= $err('variant') ?>
    </div>
  </div>

  <div class="field<?= $cls('description') ?>">
    <label for="description">Vakansiya haqida</label>
    <textarea id="description" name="description" placeholder="Jamoa, vazifalar va sharoitlar haqida qisqacha..."><?= old($input, 'description') ?></textarea>
    <?= $err('description') ?>
  </div>

  <div class="grid-2">
    <div class="field<?= $cls('skills') ?>">
      <label for="skills">Ko'nikmalar <small>(vergul bilan)</small></label>
      <input id="skills" name="skills" value="<?= old($input, 'skills') ?>" placeholder="React, TypeScript, Git">
      <?= $err('skills') ?>
    </div>
    <div class="field<?= $cls('keywords') ?>">
      <label for="keywords">Qidiruv so'zlari <small>(ixtiyoriy)</small></label>
      <input id="keywords" name="keywords" value="<?= old($input, 'keywords') ?>" placeholder="frontend dasturchi react">
      <span class="hint">Saytdagi qidiruv shu so'zlar bo'yicha ham topadi.</span>
      <?= $err('keywords') ?>
    </div>
  </div>

  <div class="checks">
    <label class="check"><input type="checkbox" name="is_active" value="1" <?= !empty($input['is_active']) ? 'checked' : '' ?>> <span>Saytda ko'rinsin (faol)</span></label>
    <label class="check"><input type="checkbox" name="is_hot" value="1" <?= !empty($input['is_hot']) ? 'checked' : '' ?>> <span>"Shoshilinch" belgisi</span></label>
  </div>

  <div class="actions">
    <button class="btn btn--primary btn--lg" type="submit"><?= $isEdit ? 'Saqlash' : "Qo'shish" ?></button>
    <a class="btn" href="vakansiyalar.php">Bekor qilish</a>
  </div>
</form>
<?php admin_footer();
