/* =====================================================================
   ISH TOP — demo content
   ---------------------------------------------------------------------
   BACKEND INTEGRATION POINT:
   All lists below are static demo data. In production replace this file
   with API responses, e.g.:
     GET /api/categories   GET /api/companies   GET /api/jobs?featured=1
   The rest of the code only reads window.ISHTOP_DATA, so the shape of
   each record is the only contract that has to be kept.
   Company names are fictional placeholders, not real partners.
   ===================================================================== */
window.ISHTOP_DATA = (function () {
  'use strict';

  var categories = [
    { id: 'it',        name: 'IT va dasturlash', short: 'IT',         icon: 'i-grid',   roles: 'Frontend, Backend, Mobil, DevOps, QA' },
    { id: 'dizayn',    name: 'Dizayn',           short: 'Dizayn',     icon: 'i-target', roles: 'UI/UX, grafik dizayn, motion, brending' },
    { id: 'marketing', name: 'Marketing',        short: 'Marketing',  icon: 'i-chat',   roles: 'SMM, kontent, performance, PR' },
    { id: 'moliya',    name: 'Moliya va buxgalteriya', short: 'Moliya', icon: 'i-wallet', roles: 'Hisobchi, moliyaviy tahlilchi, audit' },
    { id: 'boshqaruv', name: 'Boshqaruv va HR',  short: 'Boshqaruv',  icon: 'i-case',   roles: 'Loyiha menejeri, HR, operatsiyalar' },
    { id: 'sotuv',     name: 'Sotuv va mijozlar', short: 'Sotuv',     icon: 'i-zap',    roles: 'Savdo menejeri, call-markaz, mijozlar xizmati' }
  ];

  var locations = ['Toshkent', 'Samarqand', 'Buxoro', 'Namangan', "Farg'ona", 'Andijon', 'Nukus'];

  var types = ["To'liq stavka", 'Gibrid', 'Masofaviy', 'Yarim stavka', 'Stajirovka'];

  var companies = [
    { id: 'nurli',     name: 'Nurli Tech',      short: 'NT', color: '#2f6bff', sector: 'Dasturiy ta\'minot', city: 'Toshkent',  verified: true },
    { id: 'kvant',     name: 'Kvant Systems',   short: 'KS', color: '#6b4dff', sector: 'Bulutli xizmatlar',  city: 'Toshkent',  verified: true },
    { id: 'registon',  name: 'Registon Studio', short: 'RS', color: '#0f9b8e', sector: 'Dizayn agentligi',   city: 'Samarqand', verified: true },
    { id: 'bayroq',    name: 'Bayroq Media',    short: 'BM', color: '#d9473f', sector: 'Media va reklama',   city: 'Toshkent',  verified: true },
    { id: 'zarafshon', name: 'Zarafshon Agro',  short: 'ZA', color: '#13a07b', sector: 'Agrosanoat',         city: 'Buxoro',    verified: true },
    { id: 'chashma',   name: 'Chashma Fintech', short: 'CF', color: '#1d8bd6', sector: 'Moliyaviy texnologiyalar', city: 'Toshkent', verified: true },
    { id: 'yulduz',    name: 'Yulduz Retail',   short: 'YR', color: '#e0832f', sector: 'Chakana savdo',      city: 'Namangan',  verified: false },
    { id: 'orol',      name: 'Orol Energy',     short: 'OE', color: '#3a8fb7', sector: 'Energetika',         city: 'Nukus',     verified: true },
    { id: 'ipakchi',   name: 'Ipakchi Textile', short: 'IP', color: '#b0559b', sector: "To'qimachilik",      city: "Farg'ona",  verified: false },
    { id: 'tolqin',    name: "To'lqin Logistics", short: 'TL', color: '#5b7cfa', sector: 'Logistika',        city: 'Andijon',   verified: true }
  ];

  /* variant: 'wide' (featured, spans 2 columns) | 'accent' (solid blue) | 'std' */
  var jobs = [
    { id: 'j1',  title: 'Frontend Developer', company: 'nurli', cat: 'it', loc: 'Toshkent', type: "To'liq stavka", salary: '15–22 mln', level: '3+ yil', posted: '2 soat oldin', variant: 'wide', hot: true,
      desc: "React va TypeScript asosidagi mahsulot jamoasiga interfeyslarni loyihalash va ishlab chiqish uchun mutaxassis izlaymiz.",
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind'], keys: 'frontend front-end react javascript dasturchi' },
    { id: 'j2',  title: 'Backend Developer (Go)', company: 'kvant', cat: 'it', loc: 'Toshkent', type: 'Gibrid', salary: '18–28 mln', level: '3+ yil', posted: '5 soat oldin', variant: 'std',
      desc: "Yuqori yuklamali xizmatlar uchun API va mikroservislarni ishlab chiqish.", skills: ['Go', 'PostgreSQL', 'Kafka', 'Docker'], keys: 'backend back-end golang dasturchi' },
    { id: 'j3',  title: 'UI/UX Designer', company: 'registon', cat: 'dizayn', loc: 'Samarqand', type: 'Masofaviy', salary: '10–16 mln', level: '2+ yil', posted: 'Bugun', variant: 'accent',
      desc: "Mobil va veb mahsulotlar uchun foydalanuvchi tadqiqotlari, prototiplar va dizayn tizimi bilan ishlash.", skills: ['Figma', 'Prototyping', 'Design system'], keys: 'dizayner designer ui ux' },
    { id: 'j4',  title: 'Marketing Specialist', company: 'bayroq', cat: 'marketing', loc: 'Toshkent', type: "To'liq stavka", salary: '8–12 mln', level: '1+ yil', posted: 'Kecha', variant: 'std',
      desc: "Brend kampaniyalarini rejalashtirish, natijalarni tahlil qilish va kontent jamoasi bilan ishlash.", skills: ['Strategiya', 'Analitika', 'Kontent'], keys: 'marketing marketolog' },
    { id: 'j5',  title: 'Project Manager', company: 'chashma', cat: 'boshqaruv', loc: 'Toshkent', type: 'Gibrid', salary: '20–30 mln', level: '4+ yil', posted: '1 kun oldin', variant: 'wide',
      desc: "To'lov mahsulotlari jamoasida loyihalarni rejalashtirish, muddatlar va resurslarni boshqarish hamda biznes bilan muloqot.",
      skills: ['Agile', 'Scrum', 'Jira', 'Risk boshqaruvi'], keys: 'loyiha menejeri pm project manager boshqaruv' },
    { id: 'j6',  title: 'Accountant', company: 'zarafshon', cat: 'moliya', loc: 'Buxoro', type: "To'liq stavka", salary: '7–10 mln', level: '2+ yil', posted: '1 kun oldin', variant: 'std',
      desc: "Buxgalteriya hisobini yuritish, soliq hisobotlarini tayyorlash va hujjatlar aylanmasini nazorat qilish.", skills: ['1C', 'Soliq hisoboti', 'Excel'], keys: 'hisobchi buxgalter accountant' },
    { id: 'j7',  title: 'Mobile Developer (Flutter)', company: 'nurli', cat: 'it', loc: 'Toshkent', type: 'Masofaviy', salary: '14–20 mln', level: '2+ yil', posted: '2 kun oldin', variant: 'std',
      desc: "iOS va Android uchun bitta kod bazasida ilova ishlab chiqish.", skills: ['Flutter', 'Dart', 'REST'], keys: 'mobil mobile flutter dasturchi' },
    { id: 'j8',  title: 'DevOps muhandisi', company: 'kvant', cat: 'it', loc: 'Toshkent', type: "To'liq stavka", salary: '22–32 mln', level: '4+ yil', posted: '2 kun oldin', variant: 'std',
      desc: "CI/CD jarayonlari, infratuzilma va monitoringni avtomatlashtirish.", skills: ['Kubernetes', 'Terraform', 'Linux'], keys: 'devops sre infratuzilma' },
    { id: 'j9',  title: 'Moliyaviy tahlilchi', company: 'chashma', cat: 'moliya', loc: 'Toshkent', type: 'Gibrid', salary: '12–18 mln', level: '2+ yil', posted: '3 kun oldin', variant: 'wide',
      desc: "Moliyaviy modellar tuzish, byudjet bajarilishini tahlil qilish va rahbariyat uchun hisobotlar tayyorlash.",
      skills: ['Excel', 'SQL', 'Power BI', 'IFRS'], keys: 'moliya tahlilchi analyst finance' },
    { id: 'j10', title: 'SMM menejer', company: 'yulduz', cat: 'marketing', loc: 'Namangan', type: 'Yarim stavka', salary: '6–9 mln', level: '1+ yil', posted: '3 kun oldin', variant: 'std',
      desc: "Ijtimoiy tarmoqlarda kontent rejasini yuritish va auditoriya bilan ishlash.", skills: ['Instagram', 'Telegram', 'Kontent reja'], keys: 'smm marketing ijtimoiy tarmoq' },
    { id: 'j11', title: 'Grafik dizayner', company: 'bayroq', cat: 'dizayn', loc: "Farg'ona", type: "To'liq stavka", salary: '7–11 mln', level: '1+ yil', posted: '4 kun oldin', variant: 'std',
      desc: "Reklama materiallari, ijtimoiy tarmoq bannerlari va brend elementlarini tayyorlash.", skills: ['Illustrator', 'Photoshop', 'Brending'], keys: 'dizayner designer grafik' },
    { id: 'j12', title: 'Savdo menejeri', company: 'yulduz', cat: 'sotuv', loc: 'Andijon', type: "To'liq stavka", salary: '6–12 mln', level: 'Tajriba shart emas', posted: '4 kun oldin', variant: 'accent',
      desc: "Korporativ mijozlar bilan ishlash, tijoriy takliflar tayyorlash va savdo rejasini bajarish.", skills: ['Muzokaralar', 'CRM', 'B2B'], keys: 'savdo sotuv sales menejer' },
    { id: 'j13', title: 'HR menejer', company: 'orol', cat: 'boshqaruv', loc: 'Nukus', type: "To'liq stavka", salary: '8–12 mln', level: '2+ yil', posted: '5 kun oldin', variant: 'std',
      desc: "Xodimlarni tanlash, moslashtirish va korporativ madaniyatni rivojlantirish.", skills: ['Rekruting', 'Onboarding', 'Mehnat qonunchiligi'], keys: 'hr kadrlar rekruter' },
    { id: 'j14', title: 'QA muhandis (stajyor)', company: 'kvant', cat: 'it', loc: 'Toshkent', type: 'Stajirovka', salary: '3–4 mln', level: 'Talaba / bitiruvchi', posted: '5 kun oldin', variant: 'std',
      desc: "Mentor rahbarligida qo'lda va avtomatlashtirilgan testlashni o'rganish.", skills: ['Test-keyslar', 'Postman', 'SQL asoslari'], keys: 'qa tester stajyor stajirovka junior' },
    { id: 'j15', title: 'Marketing stajyori', company: 'bayroq', cat: 'marketing', loc: 'Toshkent', type: 'Stajirovka', salary: '2–3 mln', level: 'Talaba / bitiruvchi', posted: '6 kun oldin', variant: 'std',
      desc: "Kampaniyalarni tayyorlash va tahlil qilishda marketing jamoasiga yordam berish.", skills: ['Kontent', 'Tadqiqot', 'Excel'], keys: 'marketing stajyor stajirovka junior' },
    { id: 'j16', title: 'Call-markaz operatori', company: 'tolqin', cat: 'sotuv', loc: 'Andijon', type: 'Yarim stavka', salary: '4–5 mln', level: 'Tajriba shart emas', posted: '1 hafta oldin', variant: 'std',
      desc: "Kiruvchi qo'ng'iroqlarga javob berish va buyurtmalarni rasmiylashtirish.", skills: ['Muloqot', 'CRM', 'Rus tili'], keys: 'operator call markaz sotuv mijoz' },
    { id: 'j17', title: 'Data Analyst', company: 'orol', cat: 'it', loc: 'Nukus', type: 'Masofaviy', salary: '12–17 mln', level: '2+ yil', posted: '1 hafta oldin', variant: 'std',
      desc: "Ishlab chiqarish ma'lumotlarini tahlil qilish va boshqaruv panellarini yaratib borish.", skills: ['Python', 'SQL', 'Power BI'], keys: 'data analyst tahlilchi analitik' }
  ];

  /* Generic responsibilities / requirements per category (shown in the details drawer). */
  var catDetails = {
    it:        { duties: ["Yangi funksiyalarni loyihalash va ishlab chiqish", "Kod sharhlarida qatnashish", "Mahsulot jamoasi bilan birga vazifalarni baholash"],
                 reqs: ["Ko'rsatilgan texnologiyalar bo'yicha amaliy tajriba", "Git va jamoaviy ish jarayonlarini bilish", "Muammolarni mustaqil hal qila olish"] },
    dizayn:    { duties: ["Foydalanuvchi ssenariylari va prototiplarni tayyorlash", "Dizayn tizimini rivojlantirish", "Dasturchilar bilan yaqin hamkorlik"],
                 reqs: ["Portfolio (majburiy)", "Figma yoki Adobe dasturlarini yaxshi bilish", "Tipografiya va kompozitsiya hissi"] },
    marketing: { duties: ["Kampaniyalarni rejalashtirish va ishga tushirish", "Natijalarni tahlil qilib hisobot berish", "Kontent jamoasi bilan ishlash"],
                 reqs: ["Raqamli marketing asoslarini bilish", "Analitik fikrlash", "Ijodkorlik va savodli yozish"] },
    moliya:    { duties: ["Hisob va hisobotlarni o'z vaqtida tayyorlash", "Moliyaviy ko'rsatkichlarni nazorat qilish", "Auditorlar bilan ishlash"],
                 reqs: ["Iqtisodiy yoki moliyaviy oliy ma'lumot", "O'zbekiston soliq qonunchiligini bilish", "Aniqlik va mas'uliyat"] },
    boshqaruv: { duties: ["Jamoa ishini rejalashtirish va muvofiqlashtirish", "Muddatlar va resurslarni nazorat qilish", "Rahbariyatga muntazam hisobot berish"],
                 reqs: ["Jamoa bilan ishlash tajribasi", "Muloqot va muzokara ko'nikmalari", "Tizimli fikrlash"] },
    sotuv:     { duties: ["Mijozlar bilan muloqot va ehtiyojlarini aniqlash", "Savdo rejasini bajarish", "CRM tizimini yuritish"],
                 reqs: ["Muloqotga ochiqlik", "O'zbek va rus tillarini bilish", "Natijaga yo'naltirilganlik"] }
  };

  /* PLACEHOLDER testimonials — replace with real, consented reviews before launch. */
  var testimonials = [
    { name: 'Malika R.',  role: 'UI/UX dizayner',          initials: 'MR', color: '#2f6bff',
      quote: "Moslik foizi qaysi vakansiyaga vaqt sarflashni tushunishga yordam berdi. Ikki hafta ichida yangi jamoaga qo'shildim." },
    { name: 'Bekzod T.',  role: 'Backend dasturchi',       initials: 'BT', color: '#6b4dff',
      quote: "Ariza holatini kuzatish juda qulay — endi javob kutib, noma'lum holatda o'tirmayman. Har bir bosqich ko'rinib turadi." },
    { name: 'Gulnoza S.', role: 'HR menejer, ish beruvchi', initials: 'GS', color: '#13a07b',
      quote: "Nomzodlarni bitta paneldan saralash jamoamizga ko'p vaqtni tejadi. Endi suhbatga faqat mos odamlarni chaqiramiz." }
  ];

  var legal = {
    privacy: {
      title: 'Maxfiylik siyosati',
      html: "<p>Ushbu matn namunaviy. Rasmiy siyosat matni yuridik bo'lim tomonidan tayyorlanadi.</p>" +
            "<h3>Qanday ma'lumotlar yig'iladi</h3><p>Ro'yxatdan o'tishda kiritilgan ism, telefon raqam va profil ma'lumotlari.</p>" +
            "<h3>Ma'lumotlardan foydalanish</h3><p>Ma'lumotlar faqat sizga mos vakansiyalarni ko'rsatish va siz ariza yuborgan kompaniyalarga uzatish uchun ishlatiladi.</p>" +
            "<h3>Huquqlaringiz</h3><p>Istalgan vaqtda profilingizni tahrirlash yoki o'chirishni so'rashingiz mumkin.</p>"
    },
    terms: {
      title: 'Foydalanish shartlari',
      html: "<p>Ushbu matn namunaviy. Rasmiy shartlar yuridik bo'lim tomonidan tayyorlanadi.</p>" +
            "<h3>Umumiy qoidalar</h3><p>Platformadan foydalanish orqali siz haqqoniy ma'lumot kiritishga rozilik bildirasiz.</p>" +
            "<h3>Ish beruvchilar</h3><p>Vakansiyalar moderatsiyadan o'tadi. Kamsituvchi yoki aldamchi e'lonlar o'chiriladi.</p>" +
            "<h3>Javobgarlik</h3><p>Platforma ish izlovchi va ish beruvchi o'rtasidagi kelishuvlarning tomoni hisoblanmaydi.</p>"
    }
  };

  return { categories: categories, locations: locations, types: types, companies: companies, jobs: jobs, catDetails: catDetails, testimonials: testimonials, legal: legal };
})();
