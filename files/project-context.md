# project-context.md

> Ayollar kiyim doʻkoni online sayti — **loyiha haqidagi barcha umumiy kontekst**.
> Har qanday vazifadan oldin (odam yoki AI) avval shu fayl oʻqiladi.
> Holat: **v0.1** · Bosqich: **rejalashtirish (hech narsa yasalmagan)**
> Belgi: ✅ qaror qilingan · 🔶 taklif, tasdiqlash kerak · ❓ ochiq savol

Bogʻliq fayllar:
- `design-context.md` — dizayn qoidalari (rang, shrift, komponent, harakat)
- `V1Plan.md` — birinchi versiyani bosqichma-bosqich yaratish rejasi

---

## 1. Loyiha qisqacha

**Nima:** Ayollar kiyimi sotadigan online doʻkon sayti.
**Kim uchun:** Ayollar (xaridorlar) va doʻkon egasi (boshqaruvchi).
**Asosiy gʻoya:** Minimal, lekin kuchli taassurot qoldiradigan, premium hissiyotli sayt. Dizayn — loyihaning asosiy ustunligi.

**Holat:** ✅ Hozircha kod yozilmagan. Faqat gʻoya, tuzilma va referenslar muhokamasi. Keyingi barcha qadamlar shu hujjatlarga tayanadi.

---

## 2. Ishlash sharoiti va tamoyillari

- ✅ Loyiha egasi — **oʻrganuvchi**: veb-saytlar yaratishni yangi oʻrganmoqda. Shuning uchun:
  - Har bir qadam **tushunarli va kichik** boʻlishi kerak.
  - Murakkab texnologiyalar kerak boʻlmaguncha kiritilmaydi.
  - Har bosqichdan keyin **ishlaydigan natija** boʻlishi kerak (oʻrganish va motivatsiya uchun).
- ✅ Dizayn borasida egasi **juda nozik didli**: sifat va tafsilotlarga yuqori talab.
- ✅ Muloqot tili: **oʻzbek (lotin)**.
- ✅ Ish tartibi: avval suhbat va rejalashtirish, **soʻralmaguncha hech narsa yasalmaydi**.
- ✅ Kod yozishda AI vositalardan (masalan, Antigravity) foydalanilishi mumkin. Ular uchun qoidalar `design-context.md` 15-boʻlimida.
- 🔶 Texnologiya muhiti: HTML, CSS, JavaScript bilan tanish; shuning uchun V1 shu poydevorda quriladi.

---

## 3. Maqsadlar

### Biznes maqsadlari 🔶
1. Doʻkonning kolleksiyasini chiroyli va ishonchli koʻrsatish.
2. Mijozga onlayn buyurtma berish imkonini yaratish.
3. Brendga premium imij berish (dizayn orqali).

### Loyiha maqsadlari ✅
1. Dizayni "minimal, lekin dahshat" boʻlgan sayt.
2. Mobilda mukammal ishlashi.
3. Muallif uchun kengaytirish va yangilash oson boʻlgan kod.

### Muvaffaqiyat mezonlari 🔶
- Mobilda sahifa yuklanishi tez (LCP ≤ 2.5s).
- Mijoz bosh sahifadan buyurtmagacha **5 qadamdan koʻp boʻlmagan** yoʻlni bosib oʻtadi.
- Egasi dizaynni "tasdiqlaydi" (14-boʻlimdagi dizayn testi).
- Saytda emoji, gradient, soya kabi taqiqlangan elementlar yoʻq.

---

## 4. Maqsadli auditoriya 🔶 (tasdiqlash kerak)

- Ayollar, taxminiy 18–40 yosh, shahar aholisi, smartfondan xarid qiladi.
- Estetika, sifat va noyob koʻrinishga eʼtibor beradi.
- Instagram va Telegram orqali brend topadi.

❓ Aniqlanishi kerak: aniq yosh guruhi, hudud (Toshkent / butun Oʻzbekiston), narx segmenti.

---

## 5. Bozor kontekstlari (Oʻzbekiston) 🔶

Quyidagilar taxmin va tasdiqlanishi kerak:

| Mavzu | Taxminiy yondashuv |
|---|---|
| Til | Oʻzbek (lotin) asosiy; ruscha — keyingi versiya |
| Valyuta | Soʻm (UZS), format: `349 000 soʻm` |
| Toʻlov | Naqd (yetkazganda), Payme / Click (keyingi versiya) |
| Buyurtma kanali | Telegram orqali buyurtma V1 uchun eng oddiy yechim |
| Yetkazish | Shahar ichida kuryer; viloyatlarga alohida shartlar |
| Trafik manbalari | Instagram va Telegram |

---

## 6. Funksional talablar

Ustuvorlik: **M** (Must — V1 uchun shart) · **S** (Should — V1da boʻlsa yaxshi) · **C** (Could — keyinroq) · **W** (Won't now)

### 6.1 User (xaridor) tomoni

| # | Funksiya | Ustuvorlik |
|---|---|---|
| U1 | Bosh sahifa (hero, yangi mahsulotlar, kolleksiyalar) | M |
| U2 | Katalog: mahsulotlar roʻyxati | M |
| U3 | Filtr va saralash (kategoriya, oʻlcham, rang, narx) | M (oddiy), S (kengaytirilgan) |
| U4 | Mahsulot sahifasi (rasmlar, narx, rang, oʻlcham, tavsif) | M |
| U5 | Savat (qoʻshish, olib tashlash, miqdor) | M |
| U6 | Buyurtma berish (ism, telefon, manzil, izoh) | M |
| U7 | Statik sahifalar: Biz haqimizda, Aloqa, Yetkazish va qaytarish, Oʻlchamlar jadvali | M |
| U8 | Qidiruv | S |
| U9 | Kolleksiyalar sahifasi | S |
| U10 | Sevimlilar (wishlist) | C |
| U11 | Roʻyxatdan oʻtish va kirish, buyurtmalar tarixi | C (V2) |
| U12 | Onlayn toʻlov (Payme/Click) | C (V2) |
| U13 | Jurnal / blog | C |
| U14 | Ikki tilli (uz/ru) | C (V2) |

### 6.2 Admin (egasi) tomoni

| # | Funksiya | Ustuvorlik |
|---|---|---|
| A1 | Mahsulot qoʻshish / tahrirlash / oʻchirish (rasm, narx, oʻlcham, qoldiq) | V2 (V1da qoʻlda `products.json` orqali) |
| A2 | Buyurtmalarni koʻrish va holatini oʻzgartirish | V2 |
| A3 | Kategoriyalar va kolleksiyalarni boshqarish | V2 |
| A4 | Statistika | V3 |
| A5 | Admin autentifikatsiyasi | V2 |

🔶 **Taklif:** V1 — faqat user tomoni (admin yoʻq). Mahsulotlar JSON faylda saqlanadi. Admin panel V2 da backend bilan qoʻshiladi. Bu oʻrganuvchi uchun eng xavfsiz va tez yoʻl.

---

## 7. Sahifalar xaritasi (sitemap)

```
/                         Bosh sahifa
/shop                     Katalog (barcha mahsulotlar)
/shop?category=coats      Kategoriya boʻyicha filtr
/product/<slug>           Mahsulot sahifasi
/collections              Kolleksiyalar (S)
/cart                     Savat (yoki yon panel)
/checkout                 Buyurtma berish
/order-success            Buyurtma qabul qilindi
/about                    Biz haqimizda
/contact                  Aloqa
/delivery-returns         Yetkazish va qaytarish
/size-guide               Oʻlchamlar jadvali
/404                      Sahifa topilmadi

— V2 —
/account, /login          Mijoz kabineti
/admin/*                  Admin panel
```

---

## 8. Asosiy foydalanuvchi oqimi

**Xarid yoʻli (maqsad: ≤ 5 qadam):**
1. Bosh sahifa → 2. Katalog/kategoriya → 3. Mahsulot (oʻlcham tanlash) → 4. Savat → 5. Buyurtma yuborish.

**Admin oqimi (V2):** Kirish → Buyurtmalar → Buyurtmani tanlash → Holatni yangilash; Mahsulotlar → Qoʻshish → Rasm yuklash → Saqlash.

---

## 9. Maʼlumotlar modeli (dastlabki)

```jsonc
// Product
{
  "id": "wool-wrap-coat",          // slug sifatida ham ishlatiladi
  "name": "Jun palto",
  "category": "coats",
  "collection": "autumn-26",
  "price": 429000,                 // soʻmda, butun son
  "currency": "UZS",
  "colors": [{ "name": "Qum", "hex": "#A9825A" }],
  "sizes": ["XS", "S", "M", "L"],
  "stock": { "S": 3, "M": 5 },     // ixtiyoriy
  "images": ["/img/coat-1.webp", "/img/coat-2.webp"],
  "description": "…",
  "details": { "material": "…", "care": "…" },
  "isNew": true,
  "isFeatured": false
}

// CartItem (localStorage)
{ "productId": "wool-wrap-coat", "color": "Qum", "size": "M", "qty": 1 }

// Order (V1: Telegramga yuboriladigan matn; V2: bazada)
{
  "id": "…", "createdAt": "…",
  "customer": { "name": "…", "phone": "+998…", "address": "…", "note": "…" },
  "items": [ /* CartItem + narx */ ],
  "total": 0, "status": "new"      // new | confirmed | shipping | delivered | cancelled
}
```

---

## 10. Texnik yondashuv

### V1 (taklif) 🔶
| Qatlam | Tanlov | Sabab |
|---|---|---|
| Tuzilma | HTML | Asosiy bilim, hech qanday build murakkabligi yoʻq |
| Stil | CSS (custom properties, `design-context.md` tokenlari) | Dizaynni toʻliq nazorat qilish |
| Mantiq | Vanilla JavaScript (ES modules) | Oʻrganish uchun ideal |
| Animatsiya | CSS + GSAP / ScrollTrigger | Dizayn talabi |
| Maʼlumot | `products.json` | Backend kerak emas |
| Savat | `localStorage` | Oddiy, ishlaydi |
| Buyurtma | Telegram havolasi (oldindan toʻldirilgan xabar) yoki oddiy forma xizmati | Backend kerak emas |
| Hosting | Netlify / Vercel / GitHub Pages | Bepul, oson |
| Versiya nazorati | Git + GitHub | Xavfsizlik va tarix |

⚠️ **Xavfsizlik eslatmasi:** Telegram bot tokeni yoki boshqa sirli kalitlarni frontend kodga **qoʻymang** — ular hamma uchun koʻrinadi. Bot orqali avtomatik yuborish kerak boʻlsa, V2 da server (serverless funksiya) ishlatiladi.

### V2 (kelajak) 🔶
- Backend va baza: masalan, Supabase / Firebase yoki Node.js + PostgreSQL.
- Admin panel va autentifikatsiya.
- Onlayn toʻlov (Payme / Click).
- Ikki tillilik (uz/ru), SEO kengaytmasi.

### Papka tuzilmasi (V1 taklifi)
```
/project-root
├─ index.html
├─ shop.html
├─ product.html
├─ cart.html
├─ checkout.html
├─ about.html  contact.html  delivery-returns.html  size-guide.html  404.html
├─ /css
│  ├─ tokens.css        ← design-context.md dagi oʻzgaruvchilar
│  ├─ base.css          ← reset, tipografiya, layout
│  ├─ components.css
│  └─ pages.css
├─ /js
│  ├─ main.js  cart.js  products.js  animations.js  utils.js
├─ /data
│  └─ products.json
├─ /img                 ← optimallashtirilgan rasmlar
├─ /fonts
├─ design-context.md  project-context.md  V1Plan.md
└─ README.md
```

---

## 11. Cheklovlar va qoidalar

- Dizayn qoidalari `design-context.md` ga boʻysunadi; bu faylda takrorlanmaydi.
- V1da backend va admin **yoʻq** (kelishuv oʻzgarmaguncha).
- Murakkab freymvorklar (React/Next.js va boshqalar) V1 uchun ishlatilmaydi 🔶 — avval poydevor.
- Har yangi funksiya avval shu faylda **talab** sifatida yoziladi, keyin quriladi.
- Rasm va kontent (mahsulot rasmlari, tavsiflar, narxlar) tayyor boʻlishi V1 sifatining shartidir.

---

## 12. Kontent talablari

V1 uchun tayyorlanishi kerak:
- Brend nomi va wordmark.
- Hero uchun 1–3 ta yuqori sifatli rasm (kompozitsiyada matn uchun joy bilan).
- Kamida 8–12 ta mahsulot: har biriga 2–4 rasm (3:4), nom, narx, ranglar, oʻlchamlar, tavsif.
- 2–3 ta kolleksiya/kategoriya uchun rasm.
- Matnlar: "Biz haqimizda", yetkazish va qaytarish shartlari, oʻlchamlar jadvali.
- Aloqa maʼlumotlari: telefon, Telegram, Instagram, manzil.

---

## 13. Xavflar 🔶

| Xavf | Taʼsir | Yechim |
|---|---|---|
| Rasmlar sifatsiz yoki uslub nomuvofiq | Dizayn "arzon" koʻrinadi | Foto yoʻnalishini oldindan belgilash |
| Hamma narsani birdan qilish | Loyiha tugamaydi | Bosqichlarga boʻlish (V1Plan.md) |
| AI "ortiqcha" qoʻshib yuboradi | Dizayn buziladi | Vazifani torayish, `design-context.md` 15-boʻlimi |
| Backendsiz buyurtma | Buyurtma yoʻqolishi mumkin | V1da Telegram xabari + V2 da baza |
| Animatsiya sekinlashtiradi | Mobil tajriba yomonlashadi | Faqat transform/opacity, test |
| Murakkab texnologiya | Oʻrganish toʻxtaydi | V1 uchun oddiy stack |

---

## 14. Qaror jurnali (decision log)

| Sana | Qaror | Holat |
|---|---|---|
| 2026-11-20 | Ayollar kiyimi online doʻkoni yaratiladi | ✅ |
| 2026-11-20 | Dizayn yoʻnalishi: "minimal + dahshat" (sokin hashamat) | ✅ |
| 2026-11-20 | Referenslar: "Aura Autumn" va "Aurelle" (material sifatida) | ✅ |
| 2026-11-20 | Hozircha faqat rejalashtirish; kod yozilmaydi | ✅ |
| 2026-11-20 | V1 — faqat user tomoni, admin V2 da | 🔶 |
| 2026-11-20 | V1 texnologiya: HTML + CSS + vanilla JS + GSAP | 🔶 |
| 2026-11-20 | Buyurtma V1da Telegram orqali | 🔶 |
| 2026-11-23 | Asosiy fon rangi toza oq (#FFFFFF) qilib belgilandi | ✅ |

---

## 15. Ochiq savollar ❓

1. Brend nomi va doʻkon yoʻnalishi (kundalik, premium, milliy, modest va boshqa)?
2. Doʻkon allaqachon mavjudmi (offline/Instagram) yoki yangi boshlanadimi?
3. Mahsulot soni va narx segmenti?
4. Yetkazib berish va toʻlov shartlari?
5. Saytning tillari: faqat oʻzbek yoki oʻzbek + rus?
6. Domen nomi tayyormi?
7. Admin tomoni qachon kerak? (V1 bilan birga yoki keyin?)
8. Mahsulot rasmlarini kim va qanday tayyorlaydi?
9. Telegram/Instagram akkauntlari va aloqa maʼlumotlari?
