<?php
declare(strict_types=1);

namespace App\Models;

use App\Core\Database;
use PDO;

/**
 * Barcha modellar uchun umumiy (abstrakt) klass.
 * CRUD amallari shu yerda bir marta yozilgan, merosxo'r klasslar
 * faqat jadval nomi va ruxsat etilgan ustunlarni beradi.
 *
 *  C — create()   R — find(), all()   U — update()   D — delete()
 */
abstract class Model
{
    /** Jadval nomi, masalan "vacancies" */
    protected static string $table = '';

    /** Formadan yozishga ruxsat berilgan ustunlar (boshqasi e'tiborsiz qoladi) */
    protected static array $fillable = [];

    protected static function db(): PDO
    {
        return Database::connection();
    }

    public static function find(int $id): ?array
    {
        $stmt = static::db()->prepare('SELECT * FROM ' . static::$table . ' WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public static function all(string $orderBy = 'id DESC'): array
    {
        return static::db()->query('SELECT * FROM ' . static::$table . ' ORDER BY ' . $orderBy)->fetchAll();
    }

    public static function count(): int
    {
        return (int) static::db()->query('SELECT COUNT(*) FROM ' . static::$table)->fetchColumn();
    }

    /** Yangi yozuv qo'shadi va uning id raqamini qaytaradi. */
    public static function create(array $data): int
    {
        $data = static::onlyFillable($data);
        $cols = array_keys($data);
        $sql = sprintf(
            'INSERT INTO %s (%s) VALUES (%s)',
            static::$table,
            implode(', ', $cols),
            implode(', ', array_fill(0, count($cols), '?'))
        );
        static::db()->prepare($sql)->execute(array_values($data));
        return (int) static::db()->lastInsertId();
    }

    public static function update(int $id, array $data): bool
    {
        $data = static::onlyFillable($data);
        if (!$data) {
            return false;
        }
        $set = implode(', ', array_map(fn ($c) => $c . ' = ?', array_keys($data)));
        $stmt = static::db()->prepare('UPDATE ' . static::$table . ' SET ' . $set . ' WHERE id = ?');
        return $stmt->execute([...array_values($data), $id]);
    }

    public static function delete(int $id): bool
    {
        $stmt = static::db()->prepare('DELETE FROM ' . static::$table . ' WHERE id = ?');
        $stmt->execute([$id]);
        return $stmt->rowCount() > 0;
    }

    private static function onlyFillable(array $data): array
    {
        return array_intersect_key($data, array_flip(static::$fillable));
    }
}
