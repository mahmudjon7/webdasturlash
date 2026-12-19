<?php
declare(strict_types=1);

namespace App\Core;

/**
 * CSRF himoyasi: har bir POST formada yashirin token bo'ladi.
 * Begona sayt foydalanuvchi nomidan forma yubora olmasligi uchun.
 */
final class Csrf
{
    public static function token(): string
    {
        if (empty($_SESSION['csrf'])) {
            $_SESSION['csrf'] = bin2hex(random_bytes(32));
        }
        return $_SESSION['csrf'];
    }

    /** Formaga qo'yiladigan yashirin maydon. */
    public static function field(): string
    {
        return '<input type="hidden" name="_csrf" value="' . self::token() . '">';
    }

    public static function check(?string $token): bool
    {
        return is_string($token) && !empty($_SESSION['csrf']) && hash_equals($_SESSION['csrf'], $token);
    }

    /** Token noto'g'ri bo'lsa so'rovni to'xtatadi. */
    public static function verifyOrFail(): void
    {
        if (!self::check($_POST['_csrf'] ?? null)) {
            http_response_code(419);
            exit("Sahifa eskirgan. Orqaga qaytib, sahifani yangilang va qayta urinib ko'ring.");
        }
    }
}
