<?php
/*
 * Saytning PHP versiyasi.
 * index.html ni o'zgartirmasdan oladi va js/data.js dan keyin bazadagi
 * vakansiyalar va kompaniyalarni ulaydi. Shu sabab:
 *   - GitHub Pages'da index.html demo ma'lumot bilan ishlayveradi;
 *   - PHP serverda (OpenServer) index.php haqiqiy MySQL ma'lumotini ko'rsatadi.
 */
declare(strict_types=1);

require __DIR__ . '/app/bootstrap.php';

use App\Core\Csrf;
use App\Models\Company;
use App\Models\Vacancy;

$html = file_get_contents(__DIR__ . '/index.html');

try {
    $jobs = array_map([Vacancy::class, 'toFront'], Vacancy::active());
    $companies = array_map(fn (array $c) => [
        'id'       => $c['slug'],
        'name'     => $c['name'],
        'short'    => $c['short'],
        'color'    => $c['color'],
        'sector'   => $c['sector'],
        'city'     => $c['city'],
        'verified' => (bool) $c['verified'],
    ], Company::all('id ASC'));

    $payload = [
        'jobs'      => $jobs,
        'companies' => $companies,
        'api'       => [
            'apply'     => 'ariza.php',
            'subscribe' => 'api/subscribe.php',
            'csrf'      => Csrf::token(),
        ],
    ];
    // JS o'chiq bo'lsa ham obuna formasi ishlasin: oddiy POST forma + CSRF
    $html = str_replace(
        '<form class="newsletter" id="newsletter" novalidate>',
        '<form class="newsletter" id="newsletter" method="post" action="api/subscribe.php" novalidate>' . Csrf::field(),
        $html
    );
    if (isset($_SESSION['newsletter'])) {
        $payload['api']['newsletter'] = $_SESSION['newsletter'];
        unset($_SESSION['newsletter']);
    }

    $json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);

    $inject = '<script src="js/data.js"></script>' . "\n"
        . '<script>(function (S) { var D = window.ISHTOP_DATA; D.jobs = S.jobs; D.companies = S.companies; window.ISHTOP_API = S.api; })(' . $json . ');</script>';
    $html = str_replace('<script src="js/data.js"></script>', $inject, $html);
} catch (PDOException $e) {
    // Baza ishlamasa ham sayt ochiladi (demo ma'lumot bilan), xato faqat logga yoziladi
    error_log('ISH TOP: bazaga ulanib bo\'lmadi: ' . $e->getMessage());
}

echo $html;
