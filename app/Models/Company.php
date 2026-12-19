<?php
declare(strict_types=1);

namespace App\Models;

class Company extends Model
{
    protected static string $table = 'companies';
    protected static array $fillable = ['slug', 'name', 'short', 'color', 'sector', 'city', 'verified'];

    /** Tanlash ro'yxati uchun: [id => nom] */
    public static function options(): array
    {
        $rows = static::db()->query('SELECT id, name FROM companies ORDER BY name')->fetchAll();
        return array_column($rows, 'name', 'id');
    }
}
