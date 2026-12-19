<?php
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';
require __DIR__ . '/_layout.php';

use App\Catalog;
use App\Core\Auth;
use App\Models\Application;
use App\Models\Subscriber;
use App\Models\Vacancy;

Auth::requireLogin();

$byStatus = Application::countByStatus();
$latest = array_slice(Application::search(), 0, 6);

admin_header('Bosh sahifa', 'index');
?>
<div class="head">
  <h1>Xush kelibsiz, <?= e(Auth::name()) ?></h1>
  <a class="btn btn--primary" href="vakansiya.php">+ Yangi vakansiya</a>
</div>

<div class="stats">
  <a class="stat" href="vakansiyalar.php"><small>Faol vakansiyalar</small><b><?= Vacancy::countActive() ?></b><span class="muted">jami <?= Vacancy::count() ?></span></a>
  <a class="stat" href="arizalar.php"><small>Barcha arizalar</small><b><?= Application::count() ?></b></a>
  <a class="stat" href="arizalar.php?status=yangi"><small>Yangi arizalar</small><b><?= $byStatus['yangi'] ?? 0 ?></b></a>
  <a class="stat" href="obunachilar.php"><small>Obunachilar</small><b><?= Subscriber::count() ?></b></a>
</div>

<div class="card">
  <div class="head"><h2 style="margin:0">So'nggi arizalar</h2><a href="arizalar.php">Barchasi →</a></div>
  <?php if (!$latest): ?>
    <p class="empty">Hozircha ariza yo'q.</p>
  <?php else: ?>
    <div class="table-wrap"><table>
      <thead><tr><th>Nomzod</th><th>Vakansiya</th><th>Holat</th><th>Sana</th></tr></thead>
      <tbody>
      <?php foreach ($latest as $a): ?>
        <tr>
          <td><a href="ariza.php?id=<?= (int) $a['id'] ?>"><?= e($a['full_name']) ?></a></td>
          <td><?= e($a['vacancy_title']) ?> <span class="muted">· <?= e($a['company_name']) ?></span></td>
          <td><span class="badge badge--<?= e($a['status']) ?>"><?= e(Catalog::STATUSES[$a['status']]) ?></span></td>
          <td class="muted"><?= e(time_ago($a['created_at'])) ?></td>
        </tr>
      <?php endforeach; ?>
      </tbody>
    </table></div>
  <?php endif; ?>
</div>
<?php admin_footer();
