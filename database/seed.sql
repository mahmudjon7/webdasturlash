-- =====================================================================
-- ISH TOP — boshlang'ich (demo) ma'lumotlar. js/data.js bilan bir xil.
-- Ishga tushirish: mysql -u root -p ishtop < database/seed.sql
-- Admin: login "admin", parol "ishtop2026" — kirgandan keyin almashtiring!
-- =====================================================================
USE ishtop;
SET NAMES utf8mb4;

INSERT INTO companies (slug, name, short, color, sector, city, verified) VALUES
  ('nurli', 'Nurli Tech', 'NT', '#2f6bff', 'Dasturiy ta''minot', 'Toshkent', 1),
  ('kvant', 'Kvant Systems', 'KS', '#6b4dff', 'Bulutli xizmatlar', 'Toshkent', 1),
  ('registon', 'Registon Studio', 'RS', '#0f9b8e', 'Dizayn agentligi', 'Samarqand', 1),
  ('bayroq', 'Bayroq Media', 'BM', '#d9473f', 'Media va reklama', 'Toshkent', 1),
  ('zarafshon', 'Zarafshon Agro', 'ZA', '#13a07b', 'Agrosanoat', 'Buxoro', 1),
  ('chashma', 'Chashma Fintech', 'CF', '#1d8bd6', 'Moliyaviy texnologiyalar', 'Toshkent', 1),
  ('yulduz', 'Yulduz Retail', 'YR', '#e0832f', 'Chakana savdo', 'Namangan', 0),
  ('orol', 'Orol Energy', 'OE', '#3a8fb7', 'Energetika', 'Nukus', 1),
  ('ipakchi', 'Ipakchi Textile', 'IP', '#b0559b', 'To''qimachilik', 'Farg''ona', 0),
  ('tolqin', 'To''lqin Logistics', 'TL', '#5b7cfa', 'Logistika', 'Andijon', 1);

INSERT INTO vacancies (company_id, title, category, location, type, salary, level, description, skills, keywords, variant, is_hot, created_at) VALUES
  ((SELECT id FROM companies WHERE slug = 'nurli'), 'Frontend Developer', 'it', 'Toshkent', 'To''liq stavka', '15–22 mln', '3+ yil',
   'React va TypeScript asosidagi mahsulot jamoasiga interfeyslarni loyihalash va ishlab chiqish uchun mutaxassis izlaymiz.', 'React, TypeScript, Next.js, Tailwind', 'frontend front-end react javascript dasturchi', 'wide', 1, NOW() - INTERVAL 2 HOUR),
  ((SELECT id FROM companies WHERE slug = 'kvant'), 'Backend Developer (Go)', 'it', 'Toshkent', 'Gibrid', '18–28 mln', '3+ yil',
   'Yuqori yuklamali xizmatlar uchun API va mikroservislarni ishlab chiqish.', 'Go, PostgreSQL, Kafka, Docker', 'backend back-end golang dasturchi', 'std', 0, NOW() - INTERVAL 5 HOUR),
  ((SELECT id FROM companies WHERE slug = 'registon'), 'UI/UX Designer', 'dizayn', 'Samarqand', 'Masofaviy', '10–16 mln', '2+ yil',
   'Mobil va veb mahsulotlar uchun foydalanuvchi tadqiqotlari, prototiplar va dizayn tizimi bilan ishlash.', 'Figma, Prototyping, Design system', 'dizayner designer ui ux', 'accent', 0, NOW() - INTERVAL 8 HOUR),
  ((SELECT id FROM companies WHERE slug = 'bayroq'), 'Marketing Specialist', 'marketing', 'Toshkent', 'To''liq stavka', '8–12 mln', '1+ yil',
   'Brend kampaniyalarini rejalashtirish, natijalarni tahlil qilish va kontent jamoasi bilan ishlash.', 'Strategiya, Analitika, Kontent', 'marketing marketolog', 'std', 0, NOW() - INTERVAL 1 DAY),
  ((SELECT id FROM companies WHERE slug = 'chashma'), 'Project Manager', 'boshqaruv', 'Toshkent', 'Gibrid', '20–30 mln', '4+ yil',
   'To''lov mahsulotlari jamoasida loyihalarni rejalashtirish, muddatlar va resurslarni boshqarish hamda biznes bilan muloqot.', 'Agile, Scrum, Jira, Risk boshqaruvi', 'loyiha menejeri pm project manager boshqaruv', 'wide', 0, NOW() - INTERVAL 1 DAY),
  ((SELECT id FROM companies WHERE slug = 'zarafshon'), 'Accountant', 'moliya', 'Buxoro', 'To''liq stavka', '7–10 mln', '2+ yil',
   'Buxgalteriya hisobini yuritish, soliq hisobotlarini tayyorlash va hujjatlar aylanmasini nazorat qilish.', '1C, Soliq hisoboti, Excel', 'hisobchi buxgalter accountant', 'std', 0, NOW() - INTERVAL 1 DAY),
  ((SELECT id FROM companies WHERE slug = 'nurli'), 'Mobile Developer (Flutter)', 'it', 'Toshkent', 'Masofaviy', '14–20 mln', '2+ yil',
   'iOS va Android uchun bitta kod bazasida ilova ishlab chiqish.', 'Flutter, Dart, REST', 'mobil mobile flutter dasturchi', 'std', 0, NOW() - INTERVAL 2 DAY),
  ((SELECT id FROM companies WHERE slug = 'kvant'), 'DevOps muhandisi', 'it', 'Toshkent', 'To''liq stavka', '22–32 mln', '4+ yil',
   'CI/CD jarayonlari, infratuzilma va monitoringni avtomatlashtirish.', 'Kubernetes, Terraform, Linux', 'devops sre infratuzilma', 'std', 0, NOW() - INTERVAL 2 DAY),
  ((SELECT id FROM companies WHERE slug = 'chashma'), 'Moliyaviy tahlilchi', 'moliya', 'Toshkent', 'Gibrid', '12–18 mln', '2+ yil',
   'Moliyaviy modellar tuzish, byudjet bajarilishini tahlil qilish va rahbariyat uchun hisobotlar tayyorlash.', 'Excel, SQL, Power BI, IFRS', 'moliya tahlilchi analyst finance', 'wide', 0, NOW() - INTERVAL 3 DAY),
  ((SELECT id FROM companies WHERE slug = 'yulduz'), 'SMM menejer', 'marketing', 'Namangan', 'Yarim stavka', '6–9 mln', '1+ yil',
   'Ijtimoiy tarmoqlarda kontent rejasini yuritish va auditoriya bilan ishlash.', 'Instagram, Telegram, Kontent reja', 'smm marketing ijtimoiy tarmoq', 'std', 0, NOW() - INTERVAL 3 DAY),
  ((SELECT id FROM companies WHERE slug = 'bayroq'), 'Grafik dizayner', 'dizayn', 'Farg''ona', 'To''liq stavka', '7–11 mln', '1+ yil',
   'Reklama materiallari, ijtimoiy tarmoq bannerlari va brend elementlarini tayyorlash.', 'Illustrator, Photoshop, Brending', 'dizayner designer grafik', 'std', 0, NOW() - INTERVAL 4 DAY),
  ((SELECT id FROM companies WHERE slug = 'yulduz'), 'Savdo menejeri', 'sotuv', 'Andijon', 'To''liq stavka', '6–12 mln', 'Tajriba shart emas',
   'Korporativ mijozlar bilan ishlash, tijoriy takliflar tayyorlash va savdo rejasini bajarish.', 'Muzokaralar, CRM, B2B', 'savdo sotuv sales menejer', 'accent', 0, NOW() - INTERVAL 4 DAY),
  ((SELECT id FROM companies WHERE slug = 'orol'), 'HR menejer', 'boshqaruv', 'Nukus', 'To''liq stavka', '8–12 mln', '2+ yil',
   'Xodimlarni tanlash, moslashtirish va korporativ madaniyatni rivojlantirish.', 'Rekruting, Onboarding, Mehnat qonunchiligi', 'hr kadrlar rekruter', 'std', 0, NOW() - INTERVAL 5 DAY),
  ((SELECT id FROM companies WHERE slug = 'kvant'), 'QA muhandis (stajyor)', 'it', 'Toshkent', 'Stajirovka', '3–4 mln', 'Talaba / bitiruvchi',
   'Mentor rahbarligida qo''lda va avtomatlashtirilgan testlashni o''rganish.', 'Test-keyslar, Postman, SQL asoslari', 'qa tester stajyor stajirovka junior', 'std', 0, NOW() - INTERVAL 5 DAY),
  ((SELECT id FROM companies WHERE slug = 'bayroq'), 'Marketing stajyori', 'marketing', 'Toshkent', 'Stajirovka', '2–3 mln', 'Talaba / bitiruvchi',
   'Kampaniyalarni tayyorlash va tahlil qilishda marketing jamoasiga yordam berish.', 'Kontent, Tadqiqot, Excel', 'marketing stajyor stajirovka junior', 'std', 0, NOW() - INTERVAL 6 DAY),
  ((SELECT id FROM companies WHERE slug = 'tolqin'), 'Call-markaz operatori', 'sotuv', 'Andijon', 'Yarim stavka', '4–5 mln', 'Tajriba shart emas',
   'Kiruvchi qo''ng''iroqlarga javob berish va buyurtmalarni rasmiylashtirish.', 'Muloqot, CRM, Rus tili', 'operator call markaz sotuv mijoz', 'std', 0, NOW() - INTERVAL 7 DAY),
  ((SELECT id FROM companies WHERE slug = 'orol'), 'Data Analyst', 'it', 'Nukus', 'Masofaviy', '12–17 mln', '2+ yil',
   'Ishlab chiqarish ma''lumotlarini tahlil qilish va boshqaruv panellarini yuritib borish.', 'Python, SQL, Power BI', 'data analyst tahlilchi analitik', 'std', 0, NOW() - INTERVAL 7 DAY);

INSERT INTO admins (username, password_hash) VALUES
  ('admin', '$2y$10$hNI4jD7RI7u.q9w4ZSIvuORVIXqwcCl0f0dpQIPMTifRo2mBmfHie');
