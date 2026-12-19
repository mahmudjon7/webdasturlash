<?php
declare(strict_types=1);

namespace App\Forms;

use App\Core\Validator;
use App\Models\Application;

/**
 * Nomzodning ariza formasi: tekshirish va bazaga yozish.
 * ariza.php sahifasi shu klassdan foydalanadi.
 */
class ApplicationForm
{
    private array $errors = [];

    public function __construct(private array $input, private int $vacancyId)
    {
    }

    public function validate(): bool
    {
        $v = new Validator($this->input);
        $v->required('full_name', 'Ism va familiyangizni kiriting')
          ->min('full_name', 3, 'Ism kamida 3 ta harfdan iborat bo\'lsin')
          ->max('full_name', 120, 'Ism juda uzun')
          ->required('phone', 'Telefon raqamingizni kiriting')
          ->phone('phone', "Telefon raqam noto'g'ri, masalan +998 90 123 45 67")
          ->required('email', 'Email manzilingizni kiriting')
          ->email('email', "Email noto'g'ri, masalan ism@example.com")
          ->max('email', 160, 'Email juda uzun')
          ->max('cover_letter', 2000, "Xat 2000 belgidan oshmasin");

        if (empty($this->input['agree'])) {
            $this->errors['agree'] = "Shaxsiy ma'lumotlar bilan ishlashga rozilik bering";
        }
        $this->errors = $v->errors() + $this->errors;

        $phone = Validator::normalizePhone($v->get('phone'));
        if (!$this->errors && $phone !== null && Application::exists($this->vacancyId, $phone)) {
            $this->errors['phone'] = 'Bu raqam bilan ushbu vakansiyaga ariza allaqachon yuborilgan';
        }
        return $this->errors === [];
    }

    public function errors(): array
    {
        return $this->errors;
    }

    /** Tekshiruvdan o'tgan ma'lumotni saqlaydi, yangi ariza id sini qaytaradi. */
    public function save(): int
    {
        $letter = trim((string) ($this->input['cover_letter'] ?? ''));
        return Application::create([
            'vacancy_id'   => $this->vacancyId,
            'full_name'    => trim((string) $this->input['full_name']),
            'phone'        => Validator::normalizePhone((string) $this->input['phone']),
            'email'        => mb_strtolower(trim((string) $this->input['email'])),
            'cover_letter' => $letter === '' ? null : $letter,
        ]);
    }
}
