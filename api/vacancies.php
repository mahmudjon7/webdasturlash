<?php
/*
 * GET api/vacancies.php  — faol vakansiyalar ro'yxati (JSON).
 * Masalan mobil ilova yoki boshqa sayt uchun.
 */
declare(strict_types=1);

require dirname(__DIR__) . '/app/bootstrap.php';

use App\Models\Vacancy;

header('Content-Type: application/json; charset=utf-8');

try {
    $jobs = array_map([Vacancy::class, 'toFront'], Vacancy::active());
    echo json_encode(['ok' => true, 'count' => count($jobs), 'data' => $jobs], JSON_UNESCAPED_UNICODE);
} catch (PDOException $e) {
    error_log('ISH TOP api/vacancies: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Serverda xatolik'], JSON_UNESCAPED_UNICODE);
}
