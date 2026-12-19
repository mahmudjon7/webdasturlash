<?php
declare(strict_types=1);

namespace App\Models;

class Vacancy extends Model
{
    protected static string $table = 'vacancies';
    protected static array $fillable = [
        'company_id', 'title', 'category', 'location', 'type', 'salary', 'level',
        'description', 'skills', 'keywords', 'variant', 'is_hot', 'is_active',
    ];

    /** Vakansiya + kompaniya nomi (bitta yozuv). */
    public static function findWithCompany(int $id): ?array
    {
        $stmt = static::db()->prepare(
            'SELECT v.*, c.name AS company_name, c.slug AS company_slug, c.short AS company_short, c.color AS company_color
               FROM vacancies v JOIN companies c ON c.id = v.company_id
              WHERE v.id = ?'
        );
        $stmt->execute([$id]);
        return $stmt->fetch() ?: null;
    }

    /**
     * Admin ro'yxati: qidiruv va har bir vakansiyadagi arizalar soni bilan.
     */
    public static function search(string $q = '', string $category = ''): array
    {
        $sql = 'SELECT v.*, c.name AS company_name,
                       (SELECT COUNT(*) FROM applications a WHERE a.vacancy_id = v.id) AS applications_count
                  FROM vacancies v JOIN companies c ON c.id = v.company_id
                 WHERE 1 = 1';
        $params = [];
        if ($q !== '') {
            $sql .= ' AND (v.title LIKE ? OR c.name LIKE ?)';
            $params[] = '%' . $q . '%';
            $params[] = '%' . $q . '%';
        }
        if ($category !== '') {
            $sql .= ' AND v.category = ?';
            $params[] = $category;
        }
        $sql .= ' ORDER BY v.created_at DESC';
        $stmt = static::db()->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll();
    }

    /** Saytda ko'rinadigan (faol) vakansiyalar, eng yangisi birinchi. */
    public static function active(): array
    {
        return static::db()->query(
            'SELECT v.*, c.slug AS company_slug
               FROM vacancies v JOIN companies c ON c.id = v.company_id
              WHERE v.is_active = 1
              ORDER BY v.created_at DESC'
        )->fetchAll();
    }

    /**
     * Bazadagi yozuvni frontend (js/app.js) kutadigan shaklga o'giradi —
     * xuddi js/data.js dagi "jobs" elementlari kabi.
     */
    public static function toFront(array $v): array
    {
        $skills = array_values(array_filter(array_map('trim', explode(',', $v['skills']))));
        return [
            'id'      => 'j' . $v['id'],
            'dbId'    => (int) $v['id'],
            'title'   => $v['title'],
            'company' => $v['company_slug'],
            'cat'     => $v['category'],
            'loc'     => $v['location'],
            'type'    => $v['type'],
            'salary'  => $v['salary'],
            'level'   => $v['level'],
            'posted'  => time_ago($v['created_at']),
            'variant' => $v['variant'],
            'hot'     => (bool) $v['is_hot'],
            'desc'    => $v['description'],
            'skills'  => $skills,
            'keys'    => $v['keywords'],
        ];
    }

    public static function countActive(): int
    {
        return (int) static::db()->query('SELECT COUNT(*) FROM vacancies WHERE is_active = 1')->fetchColumn();
    }
}
