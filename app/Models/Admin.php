<?php
declare(strict_types=1);

namespace App\Models;

class Admin extends Model
{
    protected static string $table = 'admins';
    protected static array $fillable = ['username', 'password_hash'];

    public static function findByUsername(string $username): ?array
    {
        $stmt = static::db()->prepare('SELECT * FROM admins WHERE username = ?');
        $stmt->execute([$username]);
        return $stmt->fetch() ?: null;
    }
}
