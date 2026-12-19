<?php
declare(strict_types=1);

namespace App\Models;

class Application extends Model
{
    protected static string $table = 'applications';
    protected static array $fillable = [
        'vacancy_id', 'full_name', 'phone', 'email', 'cover_letter', 'status', 'admin_note',
    ];

    /** Shu telefon raqam bilan bu vakansiyaga ariza oldin yuborilganmi? */
    public static function exists(int $vacancyId, string $phone): bool
    {
        $stmt = static::db()->prepare('SELECT 1 FROM applications WHERE vacancy_id = ? AND phone = ?');
        $stmt->execute([$vacancyId, $phone]);
        return (bool) $stmt->fetchColumn();
    }

    /** Admin ro'yxati: holat va vakansiya bo'yicha filtr. */
    public static function search(string $status = '', int $vacancyId = 0): array
    {
        $sql = 'SELECT a.*, v.title AS vacancy_title, c.name AS company_name
                  FROM applications a
                  JOIN vacancies v ON v.id = a.vacancy_id
                  JOIN companies c ON c.id = v.company_id
                 WHERE 1 = 1';
        $params = [];
        if ($status !== '') {
            $sql .= ' AND a.status = ?';
            $params[] = $status;
        }
        if ($vacancyId > 0) {
            $sql .= ' AND a.vacancy_id = ?';
            $params[] = $vacancyId;
        }
        $sql .= ' ORDER BY a.created_at DESC';
        $stmt = static::db()->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll();
    }

    public static function findFull(int $id): ?array
    {
        $stmt = static::db()->prepare(
            'SELECT a.*, v.title AS vacancy_title, c.name AS company_name
               FROM applications a
               JOIN vacancies v ON v.id = a.vacancy_id
               JOIN companies c ON c.id = v.company_id
              WHERE a.id = ?'
        );
        $stmt->execute([$id]);
        return $stmt->fetch() ?: null;
    }

    /** Holatlar bo'yicha soni: ['yangi' => 3, 'qabul' => 1, ...] */
    public static function countByStatus(): array
    {
        $rows = static::db()->query('SELECT status, COUNT(*) AS n FROM applications GROUP BY status')->fetchAll();
        return array_map('intval', array_column($rows, 'n', 'status'));
    }
}
