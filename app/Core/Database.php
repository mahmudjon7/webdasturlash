<?php
declare(strict_types=1);

namespace App\Core;

use PDO;

/**
 * MySQL'ga bitta ulanish (Singleton).
 * Butun dastur davomida faqat bitta PDO obyekti ishlatiladi.
 */
final class Database
{
    private static ?PDO $pdo = null;
    private static array $config = [];

    private function __construct()
    {
        // Tashqaridan "new Database()" qilib bo'lmaydi
    }

    public static function configure(array $config): void
    {
        self::$config = $config;
    }

    public static function connection(): PDO
    {
        if (self::$pdo === null) {
            $c = self::$config;
            $dsn = sprintf(
                'mysql:host=%s;port=%d;dbname=%s;charset=%s',
                $c['host'],
                (int) $c['port'],
                $c['name'],
                $c['charset'] ?? 'utf8mb4'
            );
            self::$pdo = new PDO($dsn, $c['user'], $c['password'], [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // xato bo'lsa istisno
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,       // natija massiv ko'rinishida
                PDO::ATTR_EMULATE_PREPARES   => false,                  // haqiqiy prepared statement
            ]);
            // Masalan "+05:00" — NOW() va TIMESTAMP ustunlari PHP bilan bir xil vaqtni bersin
            self::$pdo->prepare('SET time_zone = ?')->execute([$c['timezone'] ?? '+05:00']);
        }
        return self::$pdo;
    }
}
