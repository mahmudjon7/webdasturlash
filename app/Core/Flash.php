<?php
declare(strict_types=1);

namespace App\Core;

/**
 * Bir martalik xabar: amal bajarilgach keyingi sahifada bir marta ko'rinadi
 * ("Vakansiya saqlandi" kabi). Post/Redirect/Get usuli bilan ishlatiladi.
 */
final class Flash
{
    public static function set(string $message, string $type = 'ok'): void
    {
        $_SESSION['flash'] = ['message' => $message, 'type' => $type];
    }

    public static function get(): ?array
    {
        $flash = $_SESSION['flash'] ?? null;
        unset($_SESSION['flash']);
        return $flash;
    }
}
