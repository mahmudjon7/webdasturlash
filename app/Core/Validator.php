<?php
declare(strict_types=1);

namespace App\Core;

/**
 * Server tomonida forma tekshiruvi.
 * Brauzerdagi (JS) tekshiruvni chetlab o'tish oson, shuning uchun
 * haqiqiy tekshiruv doim serverda bo'lishi shart.
 *
 *   $v = new Validator($_POST);
 *   $v->required('full_name', 'Ismingizni kiriting')->min('full_name', 3, '...');
 *   if ($v->fails()) { $errors = $v->errors(); }
 */
class Validator
{
    private array $data;
    private array $errors = [];

    public function __construct(array $data)
    {
        // Barcha matnli maydonlarning bosh va oxiridagi bo'sh joylarini olib tashlaymiz
        $this->data = array_map(fn ($v) => is_string($v) ? trim($v) : $v, $data);
    }

    public function get(string $field): string
    {
        return isset($this->data[$field]) && is_string($this->data[$field]) ? $this->data[$field] : '';
    }

    public function required(string $field, string $message): self
    {
        if ($this->get($field) === '') {
            $this->add($field, $message);
        }
        return $this;
    }

    public function min(string $field, int $length, string $message): self
    {
        $value = $this->get($field);
        if ($value !== '' && mb_strlen($value) < $length) {
            $this->add($field, $message);
        }
        return $this;
    }

    public function max(string $field, int $length, string $message): self
    {
        if (mb_strlen($this->get($field)) > $length) {
            $this->add($field, $message);
        }
        return $this;
    }

    public function email(string $field, string $message): self
    {
        $value = $this->get($field);
        if ($value !== '' && filter_var($value, FILTER_VALIDATE_EMAIL) === false) {
            $this->add($field, $message);
        }
        return $this;
    }

    /** O'zbekiston raqami: +998 XX XXX XX XX (9 raqam, oldida 998 bo'lishi mumkin). */
    public function phone(string $field, string $message): self
    {
        $value = $this->get($field);
        if ($value !== '' && self::normalizePhone($value) === null) {
            $this->add($field, $message);
        }
        return $this;
    }

    /** Qiymat ruxsat etilgan ro'yxatdan bo'lishi kerak. */
    public function in(string $field, array $allowed, string $message): self
    {
        if (!in_array($this->get($field), $allowed, true)) {
            $this->add($field, $message);
        }
        return $this;
    }

    public function fails(): bool
    {
        return $this->errors !== [];
    }

    public function errors(): array
    {
        return $this->errors;
    }

    /** "+998 90 123-45-67" -> "+998901234567", noto'g'ri bo'lsa null. */
    public static function normalizePhone(string $value): ?string
    {
        $digits = preg_replace('/\D/', '', $value);
        if (strlen($digits) === 9) {
            $digits = '998' . $digits;
        }
        return preg_match('/^998\d{9}$/', $digits) ? '+' . $digits : null;
    }

    private function add(string $field, string $message): void
    {
        // Har bir maydon uchun faqat birinchi xato ko'rsatiladi
        $this->errors[$field] ??= $message;
    }
}
