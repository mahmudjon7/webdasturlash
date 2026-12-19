<?php
/* Vakansiyalar ro'yxati (CRUD: Read) */
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';
require __DIR__ . '/_layout.php';

use App\Catalog;
use App\Core\Auth;
use App\Models\Vacancy;

Auth::requireLogin();

$q = trim((string) ($_GET['q'] ?? ''));
$category = (string) ($_GET['category'] ?? '');
if (!isset(Catalog::CATEGORIES[$category])) {
    $category = '';
}
$rows = Vacancy::search($q, $category);

admin_header('Vakansiyalar', 'vakansiyalar');
?>
<div class="head">
  <h1>Vakansiyalar <span class="muted" style="font-size:.6em"><?= count($rows) ?></span></h1>
  <a class="btn btn--primary" href="vakansiya.php">+ Yangi vakansiya</a>
</div>

<form class="filters" method="get">
  <input type="search" name="q" value="<?= e($q) ?>" placeholder="Lavozim yoki kompaniya...">
  <select name="category">
    <option value="">Barcha yo'nalishlar</option>
    <?php foreach (Catalog::CATEGORIES as $key => $name): ?>
      <option value="<?= $key ?>" <?= $key === $category ? 'selected' : '' ?>><?= e($name) ?></option>
    <?php endforeach; ?>
  </select>
  <button class="btn" type="submit">Qidirish</button>
  <?php if ($q !== '' || $category !== ''): ?><a class="btn" href="vakansiyalar.php">Tozalash</a><?php endif; ?>
</form>

<div class="card">
  <?php if (!$rows): ?>
    <p class="empty">Vakansiya topilmadi.</p>
  <?php else: ?>
  <div class="table-wrap"><table>
    <thead><tr><th>Lavozim</th><th>Kompaniya</th><th>Hudud</th><th>Maosh</th><th>Arizalar</th><th>Holat</th><th></th></tr></thead>
    <tbody>
    <?php foreach ($rows as $v): ?>
      <tr>
        <td>
          <b><?= e($v['title']) ?></b><?= $v['is_hot'] ? ' <span class="badge badge--rad">Shoshilinch</span>' : '' ?><br>
          <span class="muted"><?= e(Catalog::CATEGORIES[$v['category']] ?? $v['category']) ?> · <?= e($v['type']) ?></span>
        </td>
        <td><?= e($v['company_name']) ?></td>
        <td><?= e($v['location']) ?></td>
        <td><?= e($v['salary']) ?></td>
        <td><a href="arizalar.php?vacancy=<?= (int) $v['id'] ?>"><?= (int) $v['applications_count'] ?> ta</a></td>
        <td><?= $v['is_active'] ? '<span class="badge badge--on">Faol</span>' : '<span class="badge badge--off">Yopiq</span>' ?></td>
        <td><div class="row-actions">
          <a class="btn btn--sm" href="vakansiya.php?id=<?= (int) $v['id'] ?>">Tahrirlash</a>
          <?= delete_button('vakansiya-ochir.php', (int) $v['id'], "Vakansiya va unga kelgan barcha arizalar o'chiriladi. Davom etasizmi?") ?>
        </div></td>
      </tr>
    <?php endforeach; ?>
    </tbody>
  </table></div>
  <?php endif; ?>
</div>
<?php admin_footer();
