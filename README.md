# Hulkaroy — Ayollar kiyimi doʻkoni (V1)

> Minimal, lekin kuchli taassurot qoldiradigan, premium ("sokin hashamat") ayollar kiyimi onlayn doʻkoni.

## Loyiha haqida
- **Gʻoya:** Sokin hashamat (*quiet luxury*). Fotosuratlar, yirik tipografiya, keng boʻsh joy va vazmin harakat.
- **Dizayn qoidalari:** Barcha mezonlar va taqiqlar `files/design-context.md` faylida belgilangan.
- **Reja:** `files/V1Plan.md` boʻyicha bosqichma-bosqich ishlab chiqilmoqda.

## Texnologik stack (V1)
- **Tuzilma:** Semantik HTML5
- **Stillar:** Zamonaviy CSS3 (CSS Custom Properties / Dizayn tokenlari)
- **Mantiq:** Vanilla JavaScript (ES Modules)
- **Animatsiya:** GSAP / ScrollTrigger
- **Maʼlumotlar:** `data/products.json`
- **Savat:** Brauzer `localStorage`
- **Buyurtma:** Telegram havolasi orqali bevosita yuborish

## Papka tuzilmasi
```
kiyim-dokon-hulkaroy/
├── files/              # Loyiha hujjatlari (project-context, design-context, V1Plan)
├── css/                # Dizayn tokenlari, asosiy va komponent stillari
│   ├── tokens.css
│   ├── base.css
│   ├── components.css
│   └── pages.css
├── js/                 # Skriptlar (main, products, cart, animations)
├── data/               # Mahsulotlar maʼlumotlari (products.json)
├── img/                # Optimizatsiya qilingan rasmlar
├── fonts/              # Mahalliy yoki veb shriftlar
└── index.html          # Asosiy sahifa
```

## Ishga tushirish
Hech qanday murakkab build talab qilinmaydi. Istalgan lokal server (masalan, VS Code *Live Server* kengaytmasi) orqali `index.html` ochiladi.
