<?php
/* Yangiliklarga obuna bo'lganlar ro'yxati va o'chirish. */
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';
require __DIR__ . '/_layout.php';

use App\Core\Auth;
use App\Core\Csrf;
use App\Core\Flash;
use App\Models\Subscriber;

Auth::requireLogin();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    Csrf::verifyOrFail();
    if (Subscriber::delete((int) ($_POST['id'] ?? 0))) {
        Flash::set("Obunachi o'chirildi.");
    }
    redirect('obunachilar.php');
}

$rows = Subscriber::all('created_at DESC');

admin_header('Obunachilar', 'obunachilar');
?>
<div class="head">
  <h1>Obunachilar <span class="muted" style="font-size:.6em"><?= count($rows) ?></span></h1>
</div>

<div class="card">
  <?php if (!$rows): ?>
    <p class="empty">Hozircha obunachi yo'q. Saytning pastidagi forma orqali obuna bo'lish mumkin.</p>
  <?php else: ?>
  <div class="table-wrap"><table>
    <thead><tr><th>#</th><th>Elektron pochta</th><th>Sana</th><th></th></tr></thead>
    <tbody>
    <?php foreach ($rows as $s): ?>
      <tr>
        <td class="muted"><?= (int) $s['id'] ?></td>
        <td><?= e($s['email']) ?></td>
        <td class="muted"><?= e(date('d.m.Y H:i', strtotime($s['created_at']))) ?></td>
        <td><div class="row-actions"><?= delete_button('obunachilar.php', (int) $s['id'], "Obunachi o'chirilsinmi?") ?></div></td>
      </tr>
    <?php endforeach; ?>
    </tbody>
  </table></div>
  <?php endif; ?>
</div>
<?php admin_footer();
