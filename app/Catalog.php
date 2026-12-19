<?php
declare(strict_types=1);

namespace App;

/**
 * O'zgarmas ro'yxatlar. js/data.js dagi bilan bir xil bo'lishi kerak,
 * chunki sayt filtrlari shu qiymatlar bo'yicha ishlaydi.
 */
final class Catalog
{
    public const CATEGORIES = [
        'it'        => 'IT va dasturlash',
        'dizayn'    => 'Dizayn',
        'marketing' => 'Marketing',
        'moliya'    => 'Moliya va buxgalteriya',
        'boshqaruv' => 'Boshqaruv va HR',
        'sotuv'     => 'Sotuv va mijozlar',
    ];

    public const LOCATIONS = ['Toshkent', 'Samarqand', 'Buxoro', 'Namangan', "Farg'ona", 'Andijon', 'Nukus'];

    public const TYPES = ["To'liq stavka", 'Gibrid', 'Masofaviy', 'Yarim stavka', 'Stajirovka'];

    public const VARIANTS = [
        'std'    => 'Oddiy karta',
        'wide'   => 'Keng karta (tanlangan)',
        'accent' => "Ko'k karta (ajralib turadi)",
    ];

    public const STATUSES = [
        'yangi'            => 'Yangi',
        'korib_chiqilmoqda' => "Ko'rib chiqilmoqda",
        'suhbat'           => 'Suhbatga chaqirildi',
        'qabul'            => 'Qabul qilindi',
        'rad'              => 'Rad etildi',
    ];
}
