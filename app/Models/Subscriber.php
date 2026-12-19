<?php
declare(strict_types=1);

namespace App\Models;

class Subscriber extends Model
{
    protected static string $table = 'subscribers';
    protected static array $fillable = ['email'];

    public static function existsEmail(string $email): bool
    {
        $stmt = static::db()->prepare('SELECT 1 FROM subscribers WHERE email = ?');
        $stmt->execute([$email]);
        return (bool) $stmt->fetchColumn();
    }
}
