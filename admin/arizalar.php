<?php
/* Arizalar ro'yxati (CRUD: Read) — holat va vakansiya bo'yicha filtr. */
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';
require __DIR__ . '/_layout.php';

use App\Catalog;
use App\Core\Auth;
use App\Models\Application;
use App\Models\Vacancy;

Auth::requireLogin();

$status = (string) ($_GET['status'] ?? '');
if (!isset(Catalog::STATUSES[$status])) {
    $status = '';
}
$vacancyId = (int) ($_GET['vacancy'] ?? 0);
$vacancy = $vacancyId > 0 ? Vacancy::find($vacancyId) : null;

$rows = Application::search($status, $vacancyId);
$counts = Application::countByStatus();

admin_header('Arizalar', 'arizalar');
?>
<div class="head">
  <h1>Arizalar <span class="muted" style="font-size:.6em"><?= count($rows) ?></span></h1>
  <?php if ($vacancy): ?>
    <span class="muted">Vakansiya: <b><?= e($vacancy['title']) ?></b> · <a href="arizalar.php">barchasini ko'rish</a></span>
  <?php endif; ?>
</div>

<div class="filters">
  <?php $base = $vacancyId ? 'vacancy=' . $vacancyId . '&' : ''; ?>
  <a class="btn btn--sm <?= $status === '' ? 'btn--primary' : '' ?>" href="arizalar.php?<?= $base ?>">Barchasi</a>
  <?php foreach (Catalog::STATUSES as $key => $label): ?>
    <a class="btn btn--sm <?= $status === $key ? 'btn--primary' : '' ?>" href="arizalar.php?<?= $base ?>status=<?= $key ?>">
      <?= e($label) ?> <span class="muted"><?= $counts[$key] ?? 0 ?></span>
    </a>
  <?php endforeach; ?>
</div>

<div class="card">
  <?php if (!$rows): ?>
    <p class="empty">Bu filtr bo'yicha ariza yo'q.</p>
  <?php else: ?>
  <div class="table-wrap"><table>
    <thead><tr><th>Nomzod</th><th>Aloqa</th><th>Vakansiya</th><th>Holat</th><th>Sana</th><th></th></tr></thead>
    <tbody>
    <?php foreach ($rows as $a): ?>
      <tr>
        <td><b><?= e($a['full_name']) ?></b></td>
        <td><?= e($a['phone']) ?><br><span class="muted"><?= e($a['email']) ?></span></td>
        <td><?= e($a['vacancy_title']) ?><br><span class="muted"><?= e($a['company_name']) ?></span></td>
        <td><span class="badge badge--<?= e($a['status']) ?>"><?= e(Catalog::STATUSES[$a['status']]) ?></span></td>
        <td class="muted"><?= e(date('d.m.Y H:i', strtotime($a['created_at']))) ?></td>
        <td><div class="row-actions">
          <a class="btn btn--sm" href="ariza.php?id=<?= (int) $a['id'] ?>">Ko'rish</a>
          <?= delete_button('ariza-ochir.php', (int) $a['id'], "Ariza o'chirilsinmi?") ?>
        </div></td>
      </tr>
    <?php endforeach; ?>
    </tbody>
  </table></div>
  <?php endif; ?>
</div>
<?php admin_footer();
