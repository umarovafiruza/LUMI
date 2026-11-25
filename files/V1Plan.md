# V1Plan.md

> Ayollar kiyim doʻkoni sayti — **V1 ni bosqichma-bosqich yaratish rejasi**.
> Oldin oʻqiladi: `project-context.md`, `design-context.md`.
> Holat: **v0.1** · Belgi: ✅ qaror · 🔶 taklif · ☐ bajarilmagan · ☑ bajarilgan

---

## 1. V1 nima?

**V1 ta'rifi:** mijoz saytga kirib, mahsulotlarni koʻradi, savatga qoʻshadi va **buyurtma yuboradi** (Telegram orqali). Dizayn `design-context.md` ga toʻliq mos.

**V1 ga kiradi**
- Bosh sahifa, katalog (oddiy filtr/saralash), mahsulot sahifasi
- Savat (localStorage), buyurtma berish (Telegram)
- Statik sahifalar: Biz haqimizda, Aloqa, Yetkazish va qaytarish, Oʻlchamlar jadvali, 404
- Animatsiyalar, mobil moslik, tezlik optimizatsiyasi, internetga chiqarish

**V1 ga kirmaydi (V2/V3)**
- Admin panel, baza, mijoz kabineti, onlayn toʻlov, ikki tillilik, sevimlilar, blog

🔶 Bu chegara oʻzgarishi mumkin, lekin oʻzgarishdan oldin shu fayl yangilanadi.

---

## 2. Ish tamoyillari

1. **Bir vaqtda bitta bosqich.** Bosqich tugamaguncha keyingisiga oʻtilmaydi.
2. **Har bosqich oxirida ishlaydigan natija** boʻladi (brauzerda ochib koʻrish mumkin).
3. **Dizayn tokenlari birinchi.** Avval `tokens.css`, keyin sahifalar.
4. **Mobile-first.** Avval 390px, keyin kengaytirish.
5. **Haqiqiy kontent bilan ishlash.** Imkon qadar "lorem ipsum" emas, haqiqiy yoki haqiqiyga yaqin matn va rasm.
6. **Har bosqich oxirida:** dizayn testi (`design-context.md`, 14-boʻlim) + Git commit.
7. **Bir vazifa — bir prompt** (AI bilan ishlaganda). Katta, noaniq buyruq oʻrniga kichik va aniq qadam.

---

## 3. Umumiy xarita

| Bosqich | Nomi | Natija | Taxminiy vaqt* |
|---|---|---|---|
| 0 | Tayyorgarlik | Qarorlar, kontent, repo | 3–7 kun |
| 1 | Poydevor va dizayn tizimi | Tokenlar, shrift, layout, header/footer | 2–3 kun |
| 2 | Bosh sahifa | Toʻliq statik bosh sahifa | 3–4 kun |
| 3 | Katalog | Mahsulotlar roʻyxati + filtr | 3–4 kun |
| 4 | Mahsulot sahifasi | Dinamik mahsulot sahifasi | 3–4 kun |
| 5 | Savat | Ishlaydigan savat | 2–3 kun |
| 6 | Buyurtma (checkout) | Telegramga buyurtma yuborish | 2–3 kun |
| 7 | Statik sahifalar | About, Contact, Delivery, Size guide, 404 | 2 kun |
| 8 | Animatsiya va sayqal | Imzo harakat, reveal, hoverlar | 3–5 kun |
| 9 | QA, optimizatsiya, deploy | Internetda ishlaydigan sayt | 2–4 kun |

\* Oʻrganuvchi sur'ati, kuniga ~2–3 soat deb taxmin. Real tezlikka qarab oʻzgaradi.

**Jami:** taxminan **5–8 hafta**.

---

## BOSQICH 0 — Tayyorgarlik

**Maqsad:** kod yozishdan oldin hamma narsani aniqlab olish. Bu bosqich keyingi barcha ishning sifatini belgilaydi.

**Vazifalar**
- ☐ `project-context.md` 15-boʻlimdagi ochiq savollarga javob berish (brend nomi, til, toʻlov, yetkazish va boshqalar).
- ☐ Brend nomi, wordmark gʻoyasi, aksent rang yakuniy tanlovi.
- ☐ Referenslarni yakunlash (yana tashlansa — `design-context.md` yangilanadi).
- ☐ Shriftlarni tanlash va **ʻ / ʼ** belgilarini test qilish (`Oʻzbekiston · Gʻoya · Maʼlumot`).
- ☐ Kontent yigʻish: hero rasmlari, 8–12 mahsulot (rasm, nom, narx, oʻlcham, ranglar, tavsif), matnlar, aloqa maʼlumotlari.
- ☐ Rasmlarni tayyorlash: bir xil nisbat (3:4 mahsulot), WebP formatga oʻtkazish.
- ☐ Ish muhiti: kod muharriri, Git, GitHub repo, papka tuzilmasi (`project-context.md` 10-boʻlim).
- ☐ `README.md` yaratish.

**Natija:** tayyor kontent papkasi, bosh `README.md`, boʻsh lekin tuzilgan repo.

**Qabul mezoni**
- [ ] Brend nomi va aksent rang tasdiqlangan.
- [ ] Kamida 8 ta mahsulotning toʻliq maʼlumoti va rasmi tayyor.
- [ ] Shrift ʻ va ʼ ni toʻgʻri koʻrsatadi.
- [ ] Repo yaratilgan, birinchi commit qilingan.

---

## BOSQICH 1 — Poydevor va dizayn tizimi

**Maqsad:** butun sayt tayanadigan texnik va vizual poydevor.

**Vazifalar**
- ☐ `tokens.css`: ranglar, shrift oʻlchamlari, oraliqlar, harakat oʻzgaruvchilari (`design-context.md` dagi kodlar asosida).
- ☐ `base.css`: reset, `html/body` stillari, tipografiya, konteyner, setka yordamchilari.
- ☐ Shriftlarni ulash (`font-display: swap`, latin + latin-ext).
- ☐ **Header** komponenti (shaffof va skroldan keyingi holat, mobil menyu overlay).
- ☐ **Footer** komponenti (toʻq fon, ustunlar).
- ☐ Matnli CTA (A turi) va toʻldirilgan tugma (B turi) stillari.
- ☐ Fokus holati (`:focus-visible`), `prefers-reduced-motion` asosi.
- ☐ Test sahifasi (`styleguide.html`): barcha shrift stillari, ranglar, tugmalar bir joyda.

**Natija:** `styleguide.html` + qayta ishlatiladigan header/footer.

**Qabul mezoni**
- [ ] Hamma rang/oraliq `var(--...)` orqali, qattiq kodlangan qiymat yoʻq.
- [ ] Mobil (390px) va desktop (1440px)da header/footer toʻgʻri.
- [ ] Taqiqlar roʻyxatidagi hech narsa yoʻq (soya, gradient, yumaloq burchak).

---

## BOSQICH 2 — Bosh sahifa

**Maqsad:** saytning "yuzi" — birinchi taassurot. Dizaynning eng muhim sinovi.

**Tuzilma** (`design-context.md` 13-boʻlim): Hero → Yangi kelganlar → Manifest → Kolleksiyalar → Xizmatlar → Footer.

**Vazifalar**
- ☐ Hero: toʻliq kenglik rasm, yirik serif sarlavha, taʼrif, 1 matnli CTA, mobil versiyada markazlashtirilgan matn.
- ☐ Yangi kelganlar: 4 ta mahsulot (hozircha statik), matnli tablar.
- ☐ Manifest: 1–2 jumlali yirik serif matn.
- ☐ Kolleksiyalar: 2–3 yirik rasm, ustida matnli havola.
- ☐ Xizmatlar qatori: faqat matn (ikonkasiz).
- ☐ Rasm optimizatsiyasi (`srcset`, `lazy`, `width/height`).
- ☐ Responsiv: 390 / 768 / 1024 / 1440 px.

**Natija:** brauzerda toʻliq koʻrinadigan statik bosh sahifa.

**Qabul mezoni**
- [ ] Dizayn testi (14-boʻlim) hammasi ✔.
- [ ] Egasi hero va umumiy hissiyotni **tasdiqlagan**.
- [ ] Gorizontal skroll yoʻq; layout shift yoʻq.

> ⚠️ Egasi tasdiqlamaguncha Bosqich 3 ga oʻtilmaydi. Dizayn yoʻnalishi shu yerda mustahkamlanadi.

---

## BOSQICH 3 — Katalog

**Maqsad:** mahsulotlar roʻyxati va oddiy filtr.

**Vazifalar**
- ☐ `data/products.json` ni yakuniy shaklga keltirish (`project-context.md` 9-boʻlim).
- ☐ `products.js`: JSON ni yuklash, mahsulotlarni sahifaga chiqarish.
- ☐ Mahsulot elementi (kartochkasiz): rasm 3:4, nom, narx, ranglar, hover (ikkinchi rasm yoki yengil zoom).
- ☐ Setka: mobil 2 ustun, planshet 3, desktop 4.
- ☐ Kategoriya tablari (matnli).
- ☐ Filtr: kategoriya, oʻlcham, narx oraligʻi (oddiy). Mobilda drawer.
- ☐ Saralash: yangilari, narx (arzon→qimmat, qimmat→arzon).
- ☐ Boʻsh natija holati: `Hech narsa topilmadi.` + filtrni tozalash havolasi.
- ☐ URL parametrlari (`?category=coats`) bilan filtr holatini saqlash.

**Natija:** ishlaydigan `/shop` sahifasi.

**Qabul mezoni**
- [ ] Filtr va saralash xatosiz ishlaydi.
- [ ] Narxlar `349 000 soʻm` formatida.
- [ ] Mobilda filtr qulay (bosish zonasi ≥ 44px).
- [ ] Sahifa 12+ mahsulot bilan tez ishlaydi.

---

## BOSQICH 4 — Mahsulot sahifasi

**Maqsad:** xarid qarori qabul qilinadigan eng muhim sahifa.

**Vazifalar**
- ☐ `product.html?id=<slug>`: URL boʻyicha mahsulotni JSON dan olish.
- ☐ Rasm galereyasi (desktop: vertikal; mobil: slayder).
- ☐ Maʼlumot paneli: nom, narx, rang tanlash, oʻlcham tanlash (matnli), tavsif.
- ☐ Desktopda **sticky** maʼlumot paneli.
- ☐ Accordion: material, parvarish, yetkazish (`+ / −` matnli).
- ☐ "Savatga qoʻshish" tugmasi (B turi) — oʻlcham tanlanmaguncha faol emas (aniq xabar bilan).
- ☐ "Yana koʻring": 4 ta tegishli mahsulot.
- ☐ Mavjud boʻlmagan mahsulot (`404`) holati.
- ☐ SEO: `title`, `meta description`, `Open Graph` (Telegram/Instagram ulashish uchun).

**Natija:** har bir mahsulot uchun ishlaydigan sahifa.

**Qabul mezoni**
- [ ] Har bir JSON mahsulot uchun sahifa toʻgʻri ochiladi.
- [ ] Rang/oʻlcham tanlovi holati vizual aniq.
- [ ] Mobilda CTA har doim qulay joyda.

---

## BOSQICH 5 — Savat

**Maqsad:** tanlangan mahsulotlarni saqlash va boshqarish.

**Vazifalar**
- ☐ `cart.js`: qoʻshish, olib tashlash, miqdorni oʻzgartirish, jami hisoblash.
- ☐ `localStorage` da saqlash (try/catch bilan; sahifa yangilanganda saqlanib qolsin).
- ☐ Header dagi `Savat (n)` hisoblagichi.
- ☐ Savat koʻrinishi (yon panel yoki alohida sahifa — Bosqich 0 da qaror).
- ☐ Qator: rasm, nom, rang/oʻlcham, `− 1 +`, narx, `Olib tashlash`.
- ☐ Boʻsh savat holati: `Savatingiz hozircha boʻsh.` + katalogga havola.
- ☐ Bir xil mahsulot+rang+oʻlcham takrorlansa — miqdor oshadi (alohida qator emas).

**Natija:** toʻliq ishlaydigan savat.

**Qabul mezoni**
- [ ] Sahifani yangilash/yopish-ochishdan keyin savat saqlanadi.
- [ ] Jami summa toʻgʻri, formatlangan.
- [ ] Mavjud boʻlmagan (oʻchirilgan) mahsulot savatni buzmaydi.

---

## BOSQICH 6 — Buyurtma (checkout)

**Maqsad:** savatdagi mahsulotlarni buyurtmaga aylantirish (backendsiz).

**Vazifalar**
- ☐ Forma: ism, telefon (`+998` formatiga tekshiruv), manzil, izoh. Underline uslubidagi inputlar.
- ☐ Validatsiya: aniq, matnli xato xabarlari.
- ☐ Buyurtma xulosasi (mahsulotlar va jami).
- ☐ Buyurtma matnini shakllantirish (mahsulot, rang, oʻlcham, miqdor, summa, mijoz maʼlumoti).
- ☐ Yuborish: Telegram havolasi (`t.me/<username>?text=...`) orqali oldindan toʻldirilgan xabar. 🔶
- ☐ `order-success.html`: tasdiq matni; savatni tozalash.
- ☐ Spamdan himoya: oddiy yashirin maydon (honeypot) 🔶.

**Natija:** buyurtma doʻkon egasining Telegramiga yetib boradi.

**Qabul mezoni**
- [ ] Toʻliq oqim ishlaydi: Mahsulot → Savat → Buyurtma → Tasdiq.
- [ ] Telegram xabarida barcha kerakli maʼlumot bor va oʻqish oson.
- [ ] Hech qanday sirli kalit (token) frontend kodda yoʻq.

> 🔶 Agar avtomatik yuborish kerak boʻlsa (mijoz Telegramni ochmasdan), bu V2 da serverless funksiya bilan hal qilinadi.

---

## BOSQICH 7 — Statik sahifalar

**Maqsad:** ishonch va maʼlumot sahifalari.

**Vazifalar**
- ☐ **Biz haqimizda:** brend hikoyasi, yirik tipografiya + 1–2 rasm.
- ☐ **Aloqa:** telefon, Telegram, Instagram, manzil (xarita ixtiyoriy).
- ☐ **Yetkazish va qaytarish:** aniq shartlar.
- ☐ **Oʻlchamlar jadvali:** toza jadval (ingichka chiziqlar bilan).
- ☐ **404** sahifa: dizaynga mos, bosh sahifaga havola.
- ☐ Footer havolalarini yakunlash.

**Natija:** barcha navigatsiya havolalari ishlaydi.

**Qabul mezoni**
- [ ] Sinuq (broken) havola yoʻq.
- [ ] Hamma sahifa bir xil dizayn tilida.

---

## BOSQICH 8 — Animatsiya va sayqal

**Maqsad:** saytni "minimal"dan "dahshat"ga olib chiqish. Animatsiyalar **oxirida** qoʻshiladi, chunki avval tuzilma va funksiya mustahkam boʻlishi kerak.

**Vazifalar**
- ☐ GSAP + ScrollTrigger ulash.
- ☐ **Imzo harakat** (Bosqich 0 da tanlangan): masalan, hero sarlavhasi satrma-satr chiqishi + rasm zoom-out.
- ☐ Skroll reveal (matn, rasm, mahsulotlar) — stagger bilan.
- ☐ Link hover chiziqlari, mahsulot hoverlari.
- ☐ Sahifalar oʻtishi (qisqa fade).
- ☐ Imzo detal (masalan, footerdagi gigant wordmark).
- ☐ `prefers-reduced-motion` uchun muqobil.
- ☐ Mobil unumdorlikni tekshirish (past quvvatli telefonda sinash).

**Natija:** jonli, lekin tez va silliq sayt.

**Qabul mezoni**
- [ ] Skroll "jank" va sakrashlarsiz.
- [ ] Faqat `transform/opacity` animatsiya qilinadi.
- [ ] Animatsiya kontentni 1s dan ortiq kechiktirmaydi.
- [ ] Egasi "dahshat" hissini **tasdiqlagan**.

---

## BOSQICH 9 — QA, optimizatsiya va deploy

**Maqsad:** saytni sifatli tekshirib, internetga chiqarish.

**Vazifalar**
- ☐ **Brauzerlar:** Chrome, Safari (iOS), Firefox, Samsung Internet.
- ☐ **Qurilmalar:** kamida 2 ta telefon (kichik va katta), planshet, desktop.
- ☐ **Lighthouse:** Performance, Accessibility, SEO, Best Practices (maqsad: har biri ≥ 90, mobilda Performance ≥ 85 🔶).
- ☐ Rasmlar hajmi, shrift subsetlari, ishlatilmayotgan kodni tozalash.
- ☐ Accessibility: klaviatura bilan yurish, kontrast, `alt` matnlar.
- ☐ Toʻliq oqimni 5 marta sinash (xarid yoʻli), turli xatolik holatlari bilan.
- ☐ Meta teglar, favicon, Open Graph rasm, `sitemap.xml`, `robots.txt`.
- ☐ Deploy (Netlify / Vercel / GitHub Pages), domenni ulash, HTTPS.
- ☐ Aloqa/buyurtma kanallarini haqiqiy akkauntlar bilan sinash.
- ☐ Egasi tomonidan yakuniy qabul (14-boʻlim testi).

**Natija:** internetda ishlaydigan **V1**.

**Qabul mezoni = V1 Definition of Done**
- [ ] Barcha M (Must) funksiyalar ishlaydi (`project-context.md` 6.1).
- [ ] Mobilda va desktopda xatosiz.
- [ ] Haqiqiy buyurtma sinovi muvaffaqiyatli.
- [ ] Dizayn testi hammasi ✔, taqiqlar buzilmagan.
- [ ] Kod GitHubda, `README.md` da kontentni qanday yangilash yozilgan.

---

## 4. AI bilan ishlash tartibi (har bosqich uchun)

1. Vazifani 1–2 jumlada aniqla.
2. AI ga `project-context.md` va `design-context.md` ni bering.
3. **Bitta kichik vazifa** soʻrang (masalan, "Faqat header komponentini yoz").
4. Natijani koʻring va dizayn testidan oʻtkazing.
5. Tushunmagan joyni soʻrang — kod nima qilishini bilib oling (oʻrganish maqsadi).
6. Ishlasa — Git commit. Ishlamasa — xatoni aniq bayon qilib qayta soʻrang.

**Prompt shabloni**
```
Kontekst: project-context.md va design-context.md ni oʻqi.
Vazifa: [bitta aniq vazifa].
Shartlar:
- Faqat design-context.md dagi var(--...) oʻzgaruvchilarini ishlat.
- Taqiqlangan elementlar (soya, gradient, yumaloq burchak, emoji) yoʻq.
- Mobile-first. Hech qanday qoʻshimcha boʻlim yoki funksiya qoʻshma.
Natija: tayyor kod + qisqa izoh (nima qildi va nima uchun).
```

---

## 5. Git va fayl intizomi

- Har bosqichga alohida **branch** yoki hech boʻlmasa aniq **commit**lar: `feat: header komponenti`, `feat: katalog filtri`.
- Har bosqich oxirida teg: `v1-stage-2` kabi. 🔶
- Rasmlar va shriftlar repo hajmini oshirmasligi uchun optimallashtirilgan holda qoʻshiladi.
- Hech qachon sirli kalitlarni commit qilmang.

---

## 6. Xavflar va oldini olish

| Xavf | Oldini olish |
|---|---|
| Kontent kechikadi | Bosqich 0 da kontent yigʻishni boshlash; vaqtincha haqiqiyga yaqin rasmlar bilan ishlash |
| Dizayn yoʻnalishi oxirida oʻzgaradi | Bosqich 2 da egasi tasdiqlaydi; tokenlar markazlashgan |
| Animatsiya unumdorlikni buzadi | Bosqich 8 ga qoldirilgan; mobil testi |
| Savat/localStorage xatolari | try/catch, boʻsh holatlarni sinash |
| Telegram buyurtma yoʻqolishi | V2 da baza; V1 da doʻkon egasiga muhim: har buyurtmani tasdiqlash |
| Masshtab kengayishi (scope creep) | Yangi gʻoya → `project-context.md` talabiga yoziladi → V2 ga qoʻyiladi |

---

## 7. Yoʻl xaritasi (V1 dan keyin)

**V1.5** — qidiruv, kolleksiyalar sahifasi, sevimlilar, kichik takomillashtirishlar.
**V2** — backend + baza, **admin panel** (mahsulot/buyurtma boshqaruvi), avtomatik Telegram bildirishnoma, onlayn toʻlov (Payme/Click), ruscha til.
**V3** — mijoz kabineti, statistika, "Complete Looks" (tayyor obrazlar), jurnal/blog, email/Telegram marketing.

---

## 8. Hozirgi holat va natija

- ☑ Gʻoya va yoʻnalish muhokamasi
- ☑ Referenslar oʻrganildi (Aura Autumn, Aurelle)
- ☑ `design-context.md`, `project-context.md`, `V1Plan.md` yaratildi
- ☑ **BOSQICH 0:** Tayyorgarlik, Git ombori va papkalar tuzilmasi
- ☑ **BOSQICH 1:** Poydevor va dizayn tizimi (`tokens.css`, `base.css`, `components.css`, `styleguide.html`)
- ☑ **BOSQICH 2:** Bosh sahifa (`index.html`, Hero, Yangi kelganlar, Manifest, Kolleksiyalar, Xizmatlar)
- ☑ **BOSQICH 3:** Mahsulotlar katalogi (`shop.html`, `products.js`, filtrlar va saralash)
- ☑ **BOSQICH 4:** Mahsulot sahifasi (`product.html`, `product-detail.js`, galereya, oʻlchamlar jadvali)
- ☑ **BOSQICH 5:** Savat tizimi (`cart.html`, `cart.js`, localStorage mantiqi)
- ☑ **BOSQICH 6:** Buyurtma berish (`checkout.html`, `checkout.js`, Telegram xabari, `order-success.html`)
- ☑ **BOSQICH 7:** Statik sahifalar (`about.html`, `contact.html`, `delivery-returns.html`, `size-guide.html`, `404.html`)
- ☑ **BOSQICH 8:** Animatsiya va sayqal (GSAP, ScrollTrigger, `animations.js`, imzo harakatlar)
- ☑ **BOSQICH 9:** QA, optimizatsiya, Favicon, SEO (`sitemap.xml`, `robots.txt`), README yakunlandi

**Holat:** ✅ V1 toʻliq yakunlandi va ishga tushirishga tayyor!
