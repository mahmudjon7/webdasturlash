# ISH TOP — Orzudagi ishni toping

**ISH TOP** — O'zbekiston uchun zamonaviy ish qidirish platformasining sayt qismi (frontend).
Vakansiyalar, kompaniyalar va karyera imkoniyatlari bir sahifada.

> Hozircha bu **demo**: barcha ma'lumotlar `js/data.js` faylida turibdi, server (backend) yo'q.
> Kompaniya nomlari o'ylab topilgan, haqiqiy hamkorlar emas.

## Imkoniyatlar

- 🔍 **Vakansiya qidirish** — kasb, shahar va ish turi bo'yicha filtr
- 🔖 **Saqlash** — yoqqan vakansiyalarni belgilab qo'yish
- 🏢 **Kompaniyalar** — xodim izlayotgan kompaniyalar karuseli
- 📂 **Yo'nalishlar** — IT, dizayn, marketing, moliya, boshqaruv, sotuv
- 💬 **Fikrlar** va ❓ **Ko'p beriladigan savollar (FAQ)**
- 👤 **Kirish / ro'yxatdan o'tish** oynasi (demo)
- ✨ **Animatsiyalar** — skroll bilan chiqadigan effektlar (GSAP)
- 📱 Telefon, planshet va kompyuterga moslashgan dizayn
- ♿ Animatsiyani yoqtirmaganlar uchun `prefers-reduced-motion` qo'llab-quvvatlanadi

## Texnologiyalar

| Nima | Nima uchun |
|------|------------|
| HTML5, CSS3 | Sahifa tuzilishi va dizayn |
| JavaScript + jQuery | Qidiruv, filtr, oynalar va boshqa harakatlar |
| GSAP, ScrollTrigger, Flip | Animatsiyalar |
| Google Fonts | Bricolage Grotesque, Manrope, Instrument Serif, JetBrains Mono |

Hech narsa o'rnatish (npm, build) shart emas — kutubxonalar `vendor/` papkasida tayyor turibdi.

## Papkalar tuzilishi

```
ishtop/
├── index.html        # Asosiy sahifa
├── css/
│   └── style.css     # Barcha uslublar
├── js/
│   ├── data.js       # Demo ma'lumotlar (vakansiyalar, kompaniyalar...)
│   ├── app.js        # Sahifa mantig'i (jQuery)
│   └── motion.js     # Animatsiyalar (GSAP)
├── vendor/           # jQuery, GSAP, ScrollTrigger, Flip
└── assets/
    └── favicon.svg   # Sayt belgisi
```

## Qanday ishga tushirish

**1-usul — eng oddiy:** `index.html` faylini ikki marta bosing, brauzerda ochiladi.

**2-usul — lokal server orqali (tavsiya):**

```bash
npx serve .
```

yoki Python bo'lsa:

```bash
python -m http.server 8000
```

So'ng brauzerda `http://localhost:8000` ni oching.

## Backend ulash

Sahifa faqat `window.ISHTOP_DATA` obyektini o'qiydi. Haqiqiy server ulanganda `js/data.js`
o'rniga API javoblari ishlatiladi, masalan:

```
GET /api/categories
GET /api/companies
GET /api/jobs?featured=1
```

Ma'lumotlar shakli (maydon nomlari) o'zgarmasa, qolgan kodga tegish shart emas.

## Muallif

**Mahmudjon** — [github.com/mahmudjon7](https://github.com/mahmudjon7)
