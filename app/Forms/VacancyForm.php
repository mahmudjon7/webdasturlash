<?php
declare(strict_types=1);

namespace App\Forms;

use App\Catalog;
use App\Core\Validator;
use App\Models\Company;

/**
 * Admin paneldagi vakansiya formasi (qo'shish va tahrirlash uchun bitta).
 */
class VacancyForm
{
    private array $errors = [];

    public function __construct(private array $input)
    {
    }

    public function validate(): bool
    {
        $v = new Validator($this->input);
        $v->required('title', 'Lavozim nomini kiriting')
          ->max('title', 150, 'Lavozim nomi juda uzun')
          ->in('company_id', array_map('strval', array_keys(Company::options())), 'Kompaniyani tanlang')
          ->in('category', array_keys(Catalog::CATEGORIES), "Yo'nalishni tanlang")
          ->in('location', Catalog::LOCATIONS, 'Hududni tanlang')
          ->in('type', Catalog::TYPES, 'Ish turini tanlang')
          ->required('salary', 'Maoshni kiriting, masalan 8–12 mln')
          ->max('salary', 40, 'Maosh matni juda uzun')
          ->required('level', 'Tajribani kiriting, masalan 2+ yil')
          ->max('level', 60, 'Tajriba matni juda uzun')
          ->required('description', 'Vakansiya haqida yozing')
          ->min('description', 20, 'Tavsif kamida 20 ta belgidan iborat bo\'lsin')
          ->max('skills', 255, "Ko'nikmalar juda uzun")
          ->max('keywords', 255, "Kalit so'zlar juda uzun")
          ->in('variant', array_keys(Catalog::VARIANTS), "Karta ko'rinishini tanlang");
        $this->errors = $v->errors();
        return $this->errors === [];
    }

    public function errors(): array
    {
        return $this->errors;
    }

    /** Bazaga yoziladigan toza ma'lumot. */
    public function data(): array
    {
        $i = array_map(fn ($x) => is_string($x) ? trim($x) : $x, $this->input);
        // "React,  TypeScript ,," -> "React, TypeScript"
        $skills = implode(', ', array_filter(array_map('trim', explode(',', (string) ($i['skills'] ?? '')))));
        return [
            'company_id'  => (int) $i['company_id'],
            'title'       => $i['title'],
            'category'    => $i['category'],
            'location'    => $i['location'],
            'type'        => $i['type'],
            'salary'      => $i['salary'],
            'level'       => $i['level'],
            'description' => $i['description'],
            'skills'      => $skills,
            'keywords'    => (string) ($i['keywords'] ?? ''),
            'variant'     => $i['variant'],
            'is_hot'      => empty($i['is_hot']) ? 0 : 1,
            'is_active'   => empty($i['is_active']) ? 0 : 1,
        ];
    }
}
