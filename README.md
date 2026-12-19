# ISH TOP — Orzudagi ishni toping

**ISH TOP** — O'zbekiston uchun zamonaviy ish qidirish platformasi.
Vakansiyalar, kompaniyalar va karyera imkoniyatlari bir joyda.

🌐 **Demo (GitHub Pages):** https://mahmudjon7.github.io/webdasturlash/

Loyiha ikki rejimda ishlaydi:

| Rejim | Qayerda | Ma'lumot |
|-------|---------|----------|
| **Demo** | GitHub Pages, `index.html` | `js/data.js` dagi namunaviy ma'lumot |
| **To'liq** | PHP server (OpenServer), `index.php` | MySQL bazasi, ariza va obuna saqlanadi, admin panel |

> Kompaniya nomlari o'ylab topilgan, haqiqiy hamkorlar emas.

## Imkoniyatlar

**Sayt (frontend)**
- 🔍 **Vakansiya qidirish** — kasb, shahar va ish turi bo'yicha filtr
- 🔖 **Saqlash** — yoqqan vakansiyalarni belgilab qo'yish
- 🏢 **Kompaniyalar** karuseli, 📂 **yo'nalishlar**, 💬 **fikrlar**, ❓ **FAQ**
- ✨ **Animatsiyalar** (GSAP), 📱 moslashuvchan dizayn

**Server (backend, PHP OOP + MySQL)**
- 📝 **Ariza yuborish** — server formasi (`ariza.php`), server tomonida tekshiruv
- 📬 **Obuna** — email bazaga yoziladi (`api/subscribe.php`), takroriy email aniqlanadi
- 🛠 **Admin panel** (`admin/`) — vakansiyalar va arizalar uchun to'liq **CRUD**
- 🔐 **Xavfsizlik** — PDO prepared statements (SQL injection), `htmlspecialchars` (XSS),
  CSRF tokenlar, `password_hash` bilan parollar, o'chirish faqat POST orqali

## Texnologiyalar

| Nima | Nima uchun |
|------|------------|
| HTML5, CSS3 | Sahifa tuzilishi va dizayn |
| JavaScript + jQuery | Qidiruv, filtr, oynalar, AJAX |
| GSAP, ScrollTrigger, Flip | Animatsiyalar |
| PHP 8 (OOP) | Server mantig'i: klasslar, meros, namespace, autoload |
| MySQL (PDO) | Ma'lumotlar bazasi |

## Papkalar tuzilishi

```
ishtop/
├── index.html            # Sayt (demo rejim, GitHub Pages)
├── index.php             # Sayt (to'liq rejim): index.html + bazadagi vakansiyalar
├── ariza.php             # Vakansiyaga ariza — server formasi
├── api/
│   ├── subscribe.php     # POST: yangiliklarga obuna
│   └── vacancies.php     # GET: faol vakansiyalar (JSON)
├── admin/                # Admin panel
│   ├── login.php / logout.php
│   ├── index.php         # Statistika
│   ├── vakansiyalar.php  # Vakansiyalar ro'yxati       (Read)
│   ├── vakansiya.php     # Qo'shish va tahrirlash     (Create, Update)
│   ├── vakansiya-ochir.php                            (Delete)
│   ├── arizalar.php      # Arizalar ro'yxati, filtr   (Read)
│   ├── ariza.php         # Ko'rish, holatni o'zgartirish (Read, Update)
│   ├── ariza-ochir.php                                (Delete)
│   └── obunachilar.php
├── app/                  # PHP klasslar (brauzerdan yopiq)
│   ├── bootstrap.php     # Autoload, sozlama, sessiya
│   ├── Core/             # Database (Singleton), Validator, Csrf, Auth, Flash
│   ├── Models/           # Model (abstrakt CRUD) -> Vacancy, Application, Company, Subscriber, Admin
│   ├── Forms/            # VacancyForm, ApplicationForm
│   └── Catalog.php       # Yo'nalishlar, hududlar, holatlar
├── config/
│   └── config.example.php  # Namuna (config.php git'ga yuklanmaydi)
├── database/
│   ├── schema.sql        # Jadvallar
│   └── seed.sql          # Boshlang'ich ma'lumotlar + admin
├── css/  js/  vendor/  assets/
```

### OOP tuzilishi

- `Model` — **abstrakt klass**: `find`, `all`, `create`, `update`, `delete` bir marta yozilgan.
- `Vacancy`, `Application`, ... — `Model` dan **meros** oladi, faqat jadval nomi va ruxsat
  etilgan ustunlarni (`$fillable`) beradi, o'ziga xos so'rovlarni qo'shadi.
- `Database` — **Singleton**: butun dastur bitta PDO ulanishidan foydalanadi.
- `Validator` — zanjirli (fluent) tekshiruv: `->required()->email()->max()`.
- `VacancyForm`, `ApplicationForm` — forma mantig'i sahifadan ajratilgan.

## Ma'lumotlar bazasi

| Jadval | Vazifasi |
|--------|----------|
| `companies` | Kompaniyalar |
| `vacancies` | Vakansiyalar (`company_id` → companies) |
| `applications` | Arizalar (`vacancy_id` → vacancies, vakansiya o'chsa arizalari ham o'chadi) |
| `subscribers` | Obunachilar |
| `admins` | Admin panel foydalanuvchilari |

## Ishga tushirish (OpenServer)

1. Loyiha papkasini OpenServer'ning `domains` papkasiga qo'ying (yoki domen sifatida ulang)
   va OpenServer'ni yoqing. PHP 8.0+ va MySQL tanlangan bo'lsin.
2. Bazani o'rnating (phpMyAdmin/HeidiSQL orqali fayllarni import qiling yoki terminalda):
   ```bash
   mysql -u root -p < database/schema.sql
   mysql -u root -p ishtop < database/seed.sql
   ```
3. Sozlama faylini oching:
   ```bash
   copy config\config.example.php config\config.php
   ```
   `config.php` ichida MySQL login va parolini yozing.
4. Brauzerda oching:
   - Sayt: `http://ishtop/index.php`
   - Admin: `http://ishtop/admin/` — login **admin**, parol **ishtop2026**
     (sinov uchun; haqiqiy serverda albatta almashtiring)

OpenServer bo'lmasa, PHP'ning o'z serveri ham yetadi:
```bash
php -S localhost:8000
```

## Muallif

**Mahmudjon** — [github.com/mahmudjon7](https://github.com/mahmudjon7)
