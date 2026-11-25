# Hulkaroy — Ayollar kiyimi onlayn doʻkoni (V1 Toʻliq Talqini)

> Minimal, lekin kuchli taassurot qoldiradigan, premium ("sokin hashamat") ayollar kiyimi onlayn doʻkoni.

## Loyiha haqida
- **Gʻoya:** Sokin hashamat (*quiet luxury*). Fotosuratlar, yirik serif tipografiya, toza oq fon, keng boʻsh joy va vazmin harakat.
- **Dizayn qoidalari:** Barcha mezonlar va taqiqlar `files/design-context.md` fayliga toʻliq moslashtirilgan.
- **Reja:** `files/V1Plan.md` boʻyicha barcha 9 ta bosqich toʻliq yakunlandi.

---

## Sahifalar xaritasi
1. [`index.html`](index.html) — Bosh sahifa (Hero, Yangi kelganlar, Manifest, Kolleksiyalar, Xizmatlar, Footer)
2. [`shop.html`](shop.html) — Mahsulotlar katalogi (Kategoriya tablari, oʻlchamlar filtri, saralash, mobil drawer)
3. [`product.html`](product.html) — Mahsulot sahifasi (Dinamik galereya, oʻlcham va rang tanlash, oʻlchamlar jadvali modali, savatga qoʻshish)
4. [`cart.html`](cart.html) — Savat sahifasi (LocalStorage, miqdor boshqaruvi, oraliq va jami hisob)
5. [`checkout.html`](checkout.html) — Buyurtma rasmiylashtirish (Validatsiya, honeypot spam himoyasi, Telegram buyurtma shakllantirish)
6. [`order-success.html`](order-success.html) — Buyurtma qabul qilinganligi tasdigʻi va xulosa
7. [`about.html`](about.html) — Biz haqimizda (Brend falsafasi, tamoyillar, editorial fotosuratlar)
8. [`contact.html`](contact.html) — Aloqa maʼlumotlari va xabar qoldirish
9. [`delivery-returns.html`](delivery-returns.html) — Yetkazib berish, kiyib koʻrish va 14 kunlik qaytarish shartlari
10. [`size-guide.html`](size-guide.html) — Oʻlchamlar jadvali va toʻgʻri oʻlchash boʻyicha tavsiyalar
11. [`404.html`](404.html) — Maxsus 404 sahifasi
12. [`styleguide.html`](styleguide.html) — Dizayn tokenlari va komponentlar koʻrgazmasi

---

## Texnologik stack
- **Tuzilma:** Semantik HTML5
- **Stillar:** Zamonaviy CSS3 (Dizayn tokenlari: `tokens.css`, `base.css`, `components.css`, `pages.css`)
- **Mantiq:** Toza Vanilla JavaScript (ES Modules, `localStorage`)
- **Animatsiyalar:** GSAP 3 + ScrollTrigger (`js/animations.js`)
- **Maʼlumotlar:** `data/products.json`
- **SEO & Favicon:** `sitemap.xml`, `robots.txt`, `img/favicon.svg`

---

## Sozlamalar va maʼlumotlarni yangilash

### 1. Yangi mahsulot qoʻshish
Barcha mahsulotlar `data/products.json` faylida saqlanadi. Yangi mahsulot qoʻshish uchun faylga quyidagi formatda obyekt qoʻshiladi:
```json
{
  "id": "ipak-ko-ylak-bordo",
  "name": "Bordo ipak koʻylak",
  "category": "dresses",
  "collection": "kuz-26",
  "price": 680000,
  "currency": "UZS",
  "colors": [{ "name": "Bordo", "hex": "#4A1D25" }],
  "sizes": ["XS", "S", "M", "L"],
  "images": ["https://images.unsplash.com/..."],
  "description": "Mahsulot haqida tavsif...",
  "details": { "material": "100% ipak", "care": "Quruq tozalash" },
  "isNew": true,
  "isFeatured": true
}
```

### 2. Telegram qabul qiluvchi akkauntini oʻzgartirish
Buyurtmalar yuboriladigan Telegram manzilini oʻzgartirish uchun `js/checkout.js` faylining eng yuqori qismidagi oʻzgaruvchini tahrirlang:
```javascript
const TELEGRAM_USERNAME = 'sizning_username';
```

---

## Ishga tushirish (Lokal)
Sayt backend serverga qaram emas, lekin `products.json` ni xatosiz yuklash uchun har qanday statik lokal server orqali ochilishi tavsiya etiladi:
```bash
# 1. Loyihaga kiritilgan Node.js server orqali:
node server.js
# Brauzerda ochiladi: http://localhost:3000

# Yoki VS Code Live Server kengaytmasi orqali index.html ni ochish mumkin.
```

## Deploy qilish
Sayt statik boʻlgani bois, uni quyidagi bepul xizmatlarga 1 daqiqada joylashtirish mumkin:
- **Netlify:** Papkani sudrab olib borib tashlash (Drag & Drop) kifoya.
- **Vercel:** `vercel` buyrugʻi orqali bir zumda ishga tushadi.
- **GitHub Pages:** Ombor sozlamalarida `Pages` boʻlimidan `main` branchni tanlash kifoya.
