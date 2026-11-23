# design-context.md

> Ayollar kiyim doʻkoni online sayti uchun **yagona dizayn manbasi**.
> Har qanday sahifa, komponent yoki animatsiya yaratishdan oldin shu fayl oʻqiladi.
> Holat: **v0.1** (boshlangʻich). Belgi: ✅ qaror qilingan · 🔶 taklif, tasdiqlash kerak.

---

## 1. Dizayn falsafasi

**Qisqa formula:** *Sokin hashamat.* Minimal tuzilma + kuchli taassurot.

Sayt ikki qarama-qarshi talabni birlashtirishi kerak:

| Minimal tomoni | "Dahshat" tomoni |
|---|---|
| Kam element, koʻp boʻsh joy | Juda yirik tipografiya masshtabi |
| Cheklangan rang palitrasi | Kinematografik, toʻliq ekranli fotosuratlar |
| Har blokda bitta gʻoya | Bitta "imzo" harakat va bitta "imzo" detal |

**Asosiy qoida:** dizaynni *dekoratsiya* emas, **fotosurat + tipografiya + boʻsh joy + harakat** koʻtaradi. Agar element shu toʻrttadan birining xizmatida boʻlmasa — olib tashlanadi.

### Dizayn tamoyillari
1. **Kamroq, lekin kattaroq.** Bir ekranda 1 ta asosiy fikr.
2. **Tipografiya birinchi.** Sarlavha — asosiy "grafika".
3. **Fotosurat — qahramon.** UI fotosurat uchun yoʻl boʻshatadi.
4. **Boʻsh joy — hashamat.** Ziqna joylashtirish "arzon" koʻrinadi.
5. **Harakat maʼno beradi.** Sekin, yumshoq, maqsadli. Hech qachon shunchaki "bezak" emas.
6. **Doimiylik.** Bir xil oraliq, bir xil shrift, bir xil rang mantiqi hamma sahifada.
7. **Funksiya buzilmaydi.** Chiroyli boʻlsa-yu xarid qilish qiyin boʻlsa — dizayn yutqazgan.

---

## 2. Referenslar tahlili

Ikkita referens oʻrganilgan. Ular **nusxa olish uchun emas, material** sifatida ishlatiladi.

### Referens A — "Aura Autumn"
✅ Olinadi:
- Hero: yirik serif sarlavha + chap tomonda matn, oʻng tomonda model.
- Issiq, yer ranglari palitrasi (jigarrang, bordo, krem).
- "Complete Looks" gʻoyasi (tayyor obraz sotish) — biznes jihatdan kuchli, V2 uchun saqlanadi.

❌ Olinmaydi:
- Pastki qismdagi "toʻla" bloklar: doira kategoriyalar, kartochkalar, bestseller roʻyxati, galereya, obuna bloki. Bu minimal emas, odatiy e-commerce shablon.

### Referens B — "Aurelle"
✅ Olinadi:
- Hero: toʻliq kenglikdagi rasm, rasmning boʻsh joyiga joylashgan sarlavha.
- Serif sarlavha + ingichka, harflari orasi keng (uppercase) kichik yozuvlar.
- Matnli tablar (Best Sellers / Coats / …) — tagiga chiziq tushgan, qutisiz.
- Mahsulot elementi: rasm + nom + narx + rang nuqtalari, boshqa hech narsa.
- Rasm ustidagi matn + "EXPLORE →" koʻrinishidagi matnli havola (tugma emas).
- Bitta aksent rang (bordo), qolgani — qum va bej.

❌ Olinmaydi / qayta koʻrib chiqiladi:
- Pastdagi ikonkali xizmatlar qatori (yetkazish, qaytarish...) — matn bilan almashtiriladi.
- Yurakcha va boshqa ikonka-tugmalar — matnli yorliqlar bilan almashtiriladi.

### Referenslardan olingan umumiy xulosa
> Ikkala referensda ham: **bitta serif + bitta sans**, **issiq neytral palitra + bitta chuqur aksent**, **editorial fotosurat**, **katta tipografik hero**. Aynan shu "sokin hashamat" formulasining yadrosi.

---

## 3. Rang tizimi

🔶 Boshlangʻich palitra (brend ruhi aniqlangach yakuniy qiymatlar oʻzgarishi mumkin).

```css
:root {
  /* Fon va yuzalar */
  --color-bg:        #FFFFFF;  /* asosiy fon — toza oq */
  --color-surface:   #F7F5F2;  /* mahsulot rasmi foni, ikkinchi darajali yuza */
  --color-sand:      #CDBFAE;  /* yumshoq urgʻu, ajratgichlar */

  /* Matn */
  --color-ink:       #1B1714;  /* asosiy matn, sarlavhalar */
  --color-ink-soft:  #6B625A;  /* ikkinchi darajali matn */
  --color-line:      #E5E1DB;  /* ingichka chiziqlar (1px) */

  /* Aksent (yagona) */
  --color-accent:    #4A1D25;  /* chuqur bordo */
  --color-on-accent: #FFFFFF;

  /* Teskari (footer, toʻq boʻlimlar) */
  --color-dark:      #1B1714;
  --color-on-dark:   #EDE7DE;
}
```

**Qoidalar**
- Bir ekranda aksent rang **1 martadan ortiq** ishlatilmaydi (odatda bitta CTA yoki bitta detal).
- Sof qora (`#000`) va sof oq (`#FFF`) ishlatilmaydi — iliq tonlar ishlatiladi.
- Gradient yoʻq. Rang oʻtishlari faqat rasm ustida, matn oʻqilishi uchun yengil qoraytirish (overlay, `rgba(27,23,20,.15–.35)`) bilan.
- Kontrast: asosiy matn WCAG AA (≥ 4.5:1). Qiymatlarni qurishda tekshirish shart.
- Rasmlar palitraga mos boʻlishi kerak (qum, bej, jigarrang, bordo, qora, krem). Rangi "baqiruvchi" rasm bosh sahifaga qoʻyilmaydi.

---

## 4. Tipografiya

🔶 Tavsiya: **bitta serif (sarlavha) + bitta sans (matn va UI)**. Uchinchi shrift yoʻq.

| Rol | Variant 1 | Variant 2 |
|---|---|---|
| Display / sarlavha (serif) | Cormorant Garamond | Playfair Display |
| Matn / UI (sans) | Inter | Manrope |

**Muhim texnik shart:** oʻzbek lotin yozuvidagi **ʻ (oʻ, gʻ)** va **ʼ (tutuq)** belgilari shriftda boʻlishi kerak. Shriftni tanlashdan oldin test qilinadi: `Oʻzbekiston · Gʻoya · Maʼlumot · Koʻylak`. Agar belgi boshqa shriftdan "tushib" qolsa — shrift almashtiriladi. Agar kirill yozuvi ham kerak boʻlsa (ruscha versiya), shrift kirillni ham qoʻllab-quvvatlashi shart.

### Oʻlcham shkalasi (fluid, `clamp`)

```css
:root {
  --fs-display: clamp(2.75rem, 1.5rem + 6vw, 6.5rem);   /* hero sarlavha */
  --fs-h1:      clamp(2.25rem, 1.4rem + 3.5vw, 4.25rem);
  --fs-h2:      clamp(1.75rem, 1.2rem + 2vw, 2.75rem);
  --fs-h3:      clamp(1.25rem, 1.1rem + 0.8vw, 1.625rem);
  --fs-body:    1rem;        /* 16px, minimum */
  --fs-small:   0.875rem;
  --fs-label:   0.75rem;     /* uppercase yorliqlar */
}
```

### Uslublar
| Element | Shrift | Vazn | Qoʻshimcha |
|---|---|---|---|
| Hero sarlavha | Serif | 400–500 | line-height 0.95–1.05, letter-spacing −0.01em |
| Boʻlim sarlavhasi | Serif | 400 | line-height 1.1 |
| Matn | Sans | 400 | line-height 1.6, maks. kenglik ~60–68 belgi |
| Yorliq (label, nav) | Sans | 400–500 | UPPERCASE, letter-spacing 0.14–0.2em, 12–13px |
| Narx | Sans | 400 | tabular-nums |

**Qoidalar**
- Bir sahifada vaznlar soni minimal (400 va 500 yetarli).
- Qalin (bold) matn kam ishlatiladi; ierarxiya **oʻlcham va oraliq** bilan quriladi.
- Uppercase faqat qisqa yorliqlar uchun, uzun gaplar uchun emas.

---

## 5. Layout va oraliq tizimi

**Yondashuv: mobile-first.** Avval 360–390px, keyin kengaytiriladi.

```css
:root {
  /* 8px asosli shkala */
  --space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 0.75rem;
  --space-4: 1rem;     --space-6: 1.5rem;  --space-8: 2rem;
  --space-12: 3rem;    --space-16: 4rem;   --space-24: 6rem;
  --space-32: 8rem;    --space-40: 10rem;

  --container: 1440px;
  --gutter: clamp(1rem, 4vw, 3rem);
}
```

**Breakpoint'lar (min-width):** `480px · 768px · 1024px · 1440px`

**Setka**
- Mobil: 4 ustun · Planshet: 8 ustun · Desktop: 12 ustun.
- Katalog: mobil **2 ustun**, planshet 3, desktop 4.
- Bosh sahifa boʻlimlari orasidagi vertikal oraliq: mobil `--space-16`, desktop `--space-32` va undan koʻp. **Boʻsh joydan tejamang.**

**Mobil qoidalari**
- Hero va boʻlim matnlari mobil versiyada **markazlashtirilgan**.
- Tugma/havolalar bosish zonasi ≥ 44×44px.
- Gorizontal skroll faqat ongli karuselda; sahifa oʻzi hech qachon yon tomonga skroll boʻlmaydi.

---

## 6. Shakl tili (shape language)

Uslub — **toʻgʻri, aniq, ingichka**.

- Burchaklar: **toʻgʻri burchak** (`border-radius: 0`). Yumaloqlash yoʻq.
- Soyalar (`box-shadow`): **yoʻq**.
- Ramkalar: faqat **1px** ingichka chiziq (`--color-line`) va faqat kerak joyda.
- Kartochka (qutichali blok) yoʻq: mahsulot — shunchaki rasm va matn, atrofida quti yoʻq.
- Ajratish vositasi: boʻsh joy va ingichka gorizontal chiziq.

---

## 7. Komponentlar

### 7.1 Header
- Bosh sahifada hero ustida **shaffof**; skroldan keyin `--color-bg` fon + pastida 1px chiziq.
- Chapda wordmark (matnli logotip, serif, harflari keng), oʻrtada/oʻngda nav: `Yangi · Doʻkon · Kolleksiyalar · Jurnal · Biz haqimizda` 🔶
- Ikonkalar oʻrniga **matn**: `Qidiruv · Kirish · Savat (0)`. 🔶
- Mobil: hamburger oʻrniga `Menyu` matni → toʻliq ekranli overlay, ichida yirik serif havolalar.
- Ixtiyoriy: yuqorida ingichka eʼlon qatori (masalan, yetkazib berish sharti). Katta emas, 1 qator.

### 7.2 Hero
- Toʻliq kenglik, balandlik ~ `min(100svh, 56rem)`.
- Matn rasmning boʻsh (kompozitsion) tomoniga joylashadi; model yuzi matn bilan toʻqnashmaydi.
- Tarkibi: kichik uppercase yorliq → yirik serif sarlavha (2 qator) → 1 jumlali taʼrif → **bitta** matnli CTA.
- Ixtiyoriy: `01 / 02 / 03` slayd koʻrsatkichi (ingichka, matnli).
- Avto-slayd sekin (≥ 6s) va foydalanuvchi toʻxtata oladigan boʻlishi kerak. 🔶 (V1da bitta statik hero ham yetarli.)

### 7.3 Tugmalar va havolalar
| Tur | Qachon | Koʻrinishi |
|---|---|---|
| **A. Matnli CTA** (asosiy) | Aksariyat joylarda | UPPERCASE kichik yozuv + `→`, tagida ingichka chiziq; hoverda chiziq chapdan oʻngga "chiziladi" |
| **B. Toʻldirilgan** | Faqat hal qiluvchi harakatlar: "Savatga qoʻshish", "Buyurtma berish" | `--color-accent` fon, toʻgʻri burchak, soyasiz, yozuv uppercase |
| **C. Ikkilamchi** | Qoʻshimcha harakat | 1px ramkali, toʻgʻri burchak |

🔶 **Tasdiqlash kerak:** B turi ishlatiladimi yoki hamma joyda faqat matnli CTA boʻladimi? (Funksional aniqlik uchun B tavsiya etiladi, lekin faqat 2–3 joyda.)

**Tugma matnlari:** "Boshlash" kabi umumiy matnlar ishlatilmaydi. Misollar: `Toʻplamni koʻrish →`, `Obrazni tanlash →`, `Savatga qoʻshish`.

### 7.4 Mahsulot elementi (kartochkasiz)
```
┌ rasm 3:4, --color-surface foni, ramkasiz ┐
  Nom                         (sans, 14–15px)
  Narx                        (sans, tabular-nums)
  ▫ ▫ ▫  ranglar              (kichik, ingichka ramkali)
```
- Rasm nisbati: **3:4** (barcha mahsulotlarda bir xil).
- Hover (desktop): ikkinchi rasmga yumshoq crossfade (500–700ms) yoki rasm `scale(1.03)` (sekin). Ikkalasi birga emas.
- Ikonkali yurakcha oʻrniga matn: `Saqlash` (V2). 🔶
- "Yangi", "Chegirma" yorligʻi: kichik uppercase matn, rasm burchagida, fonsiz yoki ingichka ramkali. Stiker/badge-bubble yoʻq.
- Rang tanlovi: kichik kvadrat (≈10–12px) + ingichka ramka. 🔶 (doira yoki kvadrat — tasdiqlash)

### 7.5 Tablar va filtrlar
- Tablar: oddiy matn, tanlangani tagiga 1px chiziq (referens B kabi).
- Katalog filtrlari: matnli roʻyxat, `+ / −` bilan ochiladi. Mobilda pastdan/yondan chiqadigan panel (drawer).
- Saralash: `Saralash: Yangilari ▾` — matnli.

### 7.6 Forma elementlari
- Input: **faqat pastki chiziq** (underline), qutisiz. Label tepada, kichik uppercase.
- Xato: chiziq va xabar rangi `--color-accent`; matnli xabar (ikonka yoʻq).
- Oʻlcham tanlash: `XS  S  M  L  XL` — matn, tanlangani tagida chiziq, mavjud boʻlmagani chizilgan (strikethrough).

### 7.7 Mahsulot sahifasi
- Desktop: chapda rasmlar (vertikal ketma-ketlik yoki 2 ustunli), oʻngda **sticky** maʼlumot paneli.
- Mobil: rasmlar slayderi → nom → narx → oʻlcham → CTA.
- Tarkibi: nom (serif), narx, rang, oʻlcham, `Oʻlchamlar jadvali`, "Savatga qoʻshish", tavsif/material/parvarish (accordion — matnli `+ / −`).
- Pastida: "Yana koʻring" (2–4 mahsulot).

### 7.8 Savat
- Desktop: oʻng tomondan chiqadigan panel yoki alohida sahifa. 🔶
- Har qator: kichik rasm, nom, rang/oʻlcham, miqdor (`− 1 +`), narx, `Olib tashlash` (matn).
- Pastida: jami, yetkazish haqida qisqa izoh, B turidagi CTA.

### 7.9 Footer
- Toʻq fon (`--color-dark`), matn `--color-on-dark`.
- 3–4 ustun: Doʻkon · Maʼlumot (yetkazish, qaytarish, oʻlchamlar) · Aloqa · Ijtimoiy tarmoqlar (matn: Instagram, Telegram).
- **Imzo detali:** juda yirik wordmark footer pastida (butun kenglikka yaqin). 🔶

---

## 8. Fotosurat va media yoʻnalishi

- Uslub: **editorial**, tabiiy yorugʻlik, yumshoq soyalar, neytral/arxitektura fon.
- Bir xil rang gradatsiyasi (color grade) — hamma rasm bir "dunyodan" koʻrinsin.
- Mahsulot rasmlari: bir xil fon, bir xil nisbat (3:4), bir xil kadrlash.
- Hero rasmlari: kompozitsiyada matn uchun boʻsh joy boʻlishi shart.
- Texnik: **WebP/AVIF**, `srcset` (400/800/1200/1800w), `loading="lazy"` (hero bundan mustasno), `width/height` berilgan (layout shift boʻlmasin), taxminiy hajm: hero ≤ 250KB, mahsulot ≤ 120KB.
- Har rasmga mazmunli `alt` matn.
- Video (ixtiyoriy, V2): qisqa, ovozsiz, avtomatik takrorlanadigan hero uchun.

---

## 9. Harakat (motion) tizimi

**Vosita:** CSS transition (oddiy hoverlar) + **GSAP** (+ ScrollTrigger) murakkab sahnalar uchun. 🔶

```css
:root {
  --ease-out:    cubic-bezier(0.22, 1, 0.36, 1);   /* asosiy */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-fast: 200ms;   /* hover, rang */
  --dur-base: 450ms;   /* element chiqishi */
  --dur-slow: 800ms;   /* rasm reveal, sahifa */
}
```

**Standart harakatlar**
1. **Reveal:** elementlar skrollda pastdan 24–40px siljib, `opacity 0→1` bilan chiqadi (stagger 60–100ms).
2. **Sarlavha reveal:** satrma-satr (mask orqali) — hero uchun eng "qimmat" effekt.
3. **Rasm reveal:** yengil `scale(1.08→1)` + fade.
4. **Havola hover:** chiziq chapdan oʻngga chiziladi.
5. **Sahifalar oʻtishi:** qisqa fade (≤ 400ms).

**"Imzo harakat" (bitta tanlanadi)** 🔶
- (a) hero sarlavhasining satrma-satr chiqishi + rasmning sekin zoom-out;
- (b) katalogda rasmlarning parallaks siljishi;
- (c) footer wordmarkining skrollda ochilishi.

**Qatʼiy qoidalar**
- Skroll **"jank" va sakrashlarsiz** — scroll-hijacking (skrollni qoʻlga olish) yoʻq.
- Faqat `transform` va `opacity` animatsiya qilinadi (`width/height/top/left` emas).
- `prefers-reduced-motion: reduce` boʻlsa — animatsiyalar oʻchiriladi yoki minimal boʻladi.
- Sahifa fonlari oʻrtasida "loyqa kulrang" rang oʻtishlari (muddy crossfade) boʻlmasin.
- Animatsiya kontentni **kechiktirmasligi** kerak: foydalanuvchi 1 soniyadan ortiq kutmasligi lozim.

---

## 9.1 "Dahshat" taʼminlovchi texnikalar (xulosa)

1. **Masshtab kontrasti:** juda yirik sarlavha + juda kichik yorliq.
2. **Toʻliq ekranli rasm** (full-bleed).
3. **Cheklov:** 2–3 rang, 2 shrift.
4. **Bitta imzo harakat.**
5. **Bitta imzo detal** (masalan, footerdagi gigant wordmark yoki gorizontal yozuv oqimi).

---

## 10. Taqiqlar (negative list)

Quyidagilar **ishlatilmaydi**:

- Emoji va stikerlar
- Gradient fonlar
- Soyalar (`box-shadow`, `drop-shadow`)
- Yumaloq burchaklar (swatch istisnosi tasdiqlanmaguncha yoʻq)
- Kartochka/quti ichidagi bloklar
- Status va dekorativ ikonkalar (funksional ikonka kerak boʻlsa — matn bilan almashtiriladi)
- "Generic SaaS" koʻrinishi (shablon hero, 3 ustunli ikonka bloklari, pastel gradient)
- 3 dan ortiq shrift yoki 3 dan ortiq aksent rang
- Avtomatik ochiladigan popup/modal (kirishda), ovoz, avto-play audio
- Karuselni juda tez avto-almashtirish
- Skrollni qoʻlga olish va sakrashlar
- Stok-rasm hissi (yorugʻlik va uslub nomuvofiq rasmlar)
- Past sifatli, siqilgan, ranglari mos kelmaydigan rasmlar

---

## 11. Kontent va ton (copy)

- Til: **oʻzbek lotin**, toʻgʻri **ʻ** va **ʼ** belgilari bilan. Ruscha versiya — V2. 🔶
- Ton: nafis, sokin, ishonchli. Baqirmaydi, "ZO'R CHEGIRMA!!!" yoʻq.
- Jumlalar qisqa. Sarlavha 2–5 soʻz.
- Mikromatn namunalari:
  - Savat boʻsh: `Savatingiz hozircha boʻsh.`
  - Muvaffaqiyat: `Buyurtmangiz qabul qilindi. Tez orada siz bilan bogʻlanamiz.`
  - Xato: `Iltimos, telefon raqamini toʻliq kiriting.`
- Narx formati: `349 000 soʻm` (probel ming ajratgich, valyuta soʻz bilan). 🔶

---

## 12. Foydalanish qulayligi va unumdorlik

**Accessibility**
- Semantik HTML (`header, nav, main, section, footer`), bitta `h1`.
- Klaviatura bilan boshqaruv, koʻrinadigan `:focus-visible` (ingichka bordo kontur).
- Kontrast AA; rasm ustidagi matn uchun overlay tekshiriladi.
- Forma maydonlari `label` bilan bogʻlangan.

**Unumdorlik maqsadlari (mobil)**
- LCP ≤ 2.5s, CLS ≤ 0.1, JS hajmi minimal (V1 — vanilla JS + GSAP).
- Shriftlar: `font-display: swap`, faqat kerakli vaznlar va subset (latin + latin-ext).

---

## 13. Bosh sahifa tuzilmasi (wireframe tavsiyasi)

V1 uchun **qisqa va kuchli** tuzilma (7 qismdan oshmaydi):

1. Header (shaffof)
2. **Hero** — katta rasm + sarlavha + 1 CTA
3. **Yangi kelganlar** — 4 ta mahsulot, matnli tablar bilan
4. **Manifest** — 1–2 jumlalik yirik serif matn (brend ruhi), koʻp boʻsh joy
5. **Kolleksiyalar** — 2–3 yirik rasm, ustida matnli havola
6. **Xizmatlar** — yetkazish, qaytarish, toʻlov (faqat matn, bir qator)
7. Footer (imzo wordmark bilan)

---

## 14. Qabul mezoni — "dizayn testi"

Har sahifa yakunida:

- [ ] Ekranni qisqartirsam ham 1 soniyada asosiy fikr tushunarlimi?
- [ ] Bir ekranda ≤ 1 ta aksent va ≤ 1 ta asosiy CTA bormi?
- [ ] Taqiqlar roʻyxatidan hech narsa ishlatilmaganmi?
- [ ] Boʻsh joy yetarlimi? (Gʻalati boʻsh koʻrinsa — ehtimol toʻgʻri.)
- [ ] Tipografiya ierarxiyasi faqat oʻlcham/oraliq bilan qurilganmi?
- [ ] Mobilda (390px) mukammal koʻrinadimi, gorizontal skroll yoʻqmi?
- [ ] Hamma rasm palitra va uslubga mosmi?
- [ ] Animatsiyalar sekin, yumshoq va `reduced-motion` ga mosmi?
- [ ] "Dahshat" hissi bormi? (hero va bitta imzo detal)
- [ ] Oʻzbekcha ʻ va ʼ belgilari toʻgʻri koʻrinyaptimi?

---

## 15. AI vositaga (Antigravity va boshqalar) koʻrsatma

Kod yoki dizayn yaratayotgan har qanday AI uchun:

1. Avval `project-context.md` va shu faylni oʻqi.
2. Referenslarni **nusxa qilma** — faqat 2-boʻlimdagi "Olinadi" qismini qoʻlla.
3. Faqat shu fayldagi ranglar, shriftlar va oraliq oʻzgaruvchilarini (`var(--...)`) ishlat. Qattiq kodlangan qiymat yozma.
4. 10-boʻlimdagi taqiqlarni buzma.
5. Mobile-first yoz.
6. Har vazifada faqat soʻralgan qismni yarat; qoʻshimcha boʻlim, sahifa yoki "yaxshilanish" qoʻshma.
7. Natijadan keyin 14-boʻlimdagi testdan oʻt va nimalar mos kelmasligini ayt.

---

## 16. Ochiq dizayn savollari (keyingi suhbatlar uchun)

1. Brend nomi va wordmark uslubi qanday? (Logotip matnli boʻladimi?)
2. Serif tanlovi: Cormorant Garamond yoki Playfair Display? (Test: ʻ belgisi)
3. Tugma B turi (toʻldirilgan) ruxsat etiladimi?
4. Rang nuqtalari: kvadrat yoki doira?
5. Imzo harakat va imzo detal qaysilar?
6. Aksent rang: bordo yoki boshqa (masalan, zaytun, chuqur yashil)?
7. Qoʻshimcha referenslar (foydalanuvchi yuboradi) — palitra va uslub yakunlanadi.
