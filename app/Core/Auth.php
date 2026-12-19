<?php
declare(strict_types=1);

namespace App\Core;

use App\Models\Admin;

/** Admin panelga kirish / chiqish. */
final class Auth
{
    public static function attempt(string $username, string $password): bool
    {
        $admin = Admin::findByUsername($username);
        if (!$admin || !password_verify($password, $admin['password_hash'])) {
            return false;
        }
        session_regenerate_id(true); // sessiyani o'g'irlashdan himoya
        $_SESSION['admin_id'] = (int) $admin['id'];
        $_SESSION['admin_name'] = $admin['username'];
        return true;
    }

    public static function check(): bool
    {
        return !empty($_SESSION['admin_id']);
    }

    public static function name(): string
    {
        return $_SESSION['admin_name'] ?? '';
    }

    /** Kirmagan bo'lsa login sahifasiga yuboradi. */
    public static function requireLogin(): void
    {
        if (!self::check()) {
            header('Location: login.php');
            exit;
        }
    }

    public static function logout(): void
    {
        $_SESSION = [];
        session_regenerate_id(true);
    }
}
