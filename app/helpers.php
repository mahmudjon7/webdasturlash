<?php
/* Kichik yordamchi funksiyalar (sahifalarda qisqa yozish uchun). */
declare(strict_types=1);

/** HTML'ga chiqarishdan oldin matnni xavfsiz qilish (XSS'dan himoya). */
function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Boshqa sahifaga yo'naltirish va skriptni to'xtatish. */
function redirect(string $url): void
{
    header('Location: ' . $url);
    exit;
}

/** Formadan kelgan qiymatni qayta ko'rsatish uchun (xato bo'lsa maydon bo'shab qolmasin). */
function old(array $data, string $key, string $default = ''): string
{
    return e(isset($data[$key]) ? (string) $data[$key] : $default);
}

/** "2 soat oldin" ko'rinishidagi vaqt. */
function time_ago(string $datetime): string
{
    $diff = time() - strtotime($datetime);
    if ($diff < 3600) {
        return max(1, intdiv($diff, 60)) . ' daqiqa oldin';
    }
    if ($diff < 86400) {
        return intdiv($diff, 3600) . ' soat oldin';
    }
    $days = intdiv($diff, 86400);
    if ($days === 1) {
        return 'Kecha';
    }
    if ($days < 7) {
        return $days . ' kun oldin';
    }
    return intdiv($days, 7) . ' hafta oldin';
}
