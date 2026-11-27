/**
 * product-detail.js
 * Mahsulot sahifasi mantiqi: URL boʻyicha maʼlumotni yuklash, galereya, oʻlcham tanlash va savatga qoʻshish
 */

let currentProduct = null;
let selectedColor = null;
let selectedSize = null;

document.addEventListener('DOMContentLoaded', () => {
  initProductDetail();
  initSizeGuideModal();
});

async function initProductDetail() {
  const container = document.getElementById('product-app');
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  if (!productId) {
    renderNotFound('Mahsulot identifikatori koʻrsatilmadi.');
    return;
  }

  try {
    let allProducts = [];
    if (window.LumiAPI) {
      allProducts = await window.LumiAPI.getProducts();
    } else {
      const response = await fetch('data/products.json');
      if (!response.ok) throw new Error('Mahsulotlar roʻyxatini yuklab boʻlmadi');
      allProducts = await response.json();
    }

    currentProduct = allProducts.find(p => p.id === productId);

    if (!currentProduct) {
      renderNotFound('Bunday mahsulot topilmadi yoki sotuvdan olingan.');
      return;
    }

    // Sahifa sarlavhasini yangilash
    document.title = `${currentProduct.name} — Lumi`;

    // Tanlangan rangni dastlabki qiymatga oʻrnatish
    if (currentProduct.colors && currentProduct.colors.length > 0) {
      selectedColor = currentProduct.colors[0].name;
    }

    renderProductDetail(currentProduct);
    renderRelatedProducts(allProducts, currentProduct.id);
  } catch (error) {
    console.error(error);
    renderNotFound('Maʼlumotlarni yuklashda xatolik yuz berdi.');
  }
}

function renderNotFound(message) {
  const container = document.getElementById('product-app');
  if (!container) return;

  container.innerHTML = `
    <div style="padding-block: var(--space-32); text-align: center;">
      <span class="eyebrow">Xatolik</span>
      <h1 class="h1" style="margin-top: var(--space-4); margin-bottom: var(--space-4);">Mahsulot topilmadi</h1>
      <p style="margin-bottom: var(--space-8); margin-inline: auto;">${message}</p>
      <a href="shop.html" class="cta-link">Katalogga qaytish <span class="arrow">→</span></a>
    </div>
  `;
}

function renderProductDetail(product) {
  const container = document.getElementById('product-app');
  if (!container) return;

  const formattedPrice = product.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' soʻm';

  // Galereya rasmlari
  const galleryImages = (product.images && product.images.length > 0) ? product.images : [
    'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&h=1067&q=80'
  ];

  const galleryHtml = galleryImages.map((imgSrc, idx) => `
    <div class="gallery-image-box">
      <img 
        src="${imgSrc}" 
        alt="${product.name} — ${idx + 1}" 
        loading="${idx === 0 ? 'eager' : 'lazy'}"
        width="800"
        height="1067"
      >
    </div>
  `).join('');

  // Ranglar
  const colorsHtml = (product.colors && product.colors.length > 0) ? `
    <div class="detail-option-block">
      <div class="detail-option-header">
        <span class="label">Rang: <span id="selected-color-label" style="color: var(--color-ink);">${selectedColor}</span></span>
      </div>
      <div class="detail-color-swatches">
        ${product.colors.map((c, idx) => `
          <button 
            type="button" 
            class="detail-color-btn ${idx === 0 ? 'is-active' : ''}" 
            style="background-color: ${c.hex};" 
            data-color-name="${c.name}"
            aria-label="${c.name}"
            title="${c.name}"
          ></button>
        `).join('')}
      </div>
    </div>
  ` : '';

  // Oʻlchamlar
  const allSizes = ['XS', 'S', 'M', 'L', 'XL'];
  const availableSizes = product.sizes || ['S', 'M', 'L'];

  const sizesHtml = `
    <div class="detail-option-block">
      <div class="detail-option-header">
        <span class="label">Oʻlcham</span>
        <button type="button" class="cta-link" data-open-size-guide style="font-size: var(--fs-label); padding: 0;">
          Oʻlchamlar jadvali
        </button>
      </div>
      <div class="detail-size-list" role="radiogroup" aria-label="Oʻlcham tanlovi">
        ${allSizes.map(size => {
          const isAvailable = availableSizes.includes(size);
          return `
            <button 
              type="button" 
              class="detail-size-btn ${!isAvailable ? 'is-disabled' : ''}" 
              data-size="${size}"
              ${!isAvailable ? 'disabled' : ''}
              role="radio"
              aria-checked="false"
            >
              ${size}
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  // Kategoriya nomini oʻzbekchaga oʻgirish
  const categoryNames = {
    coats: 'Paltolar',
    dresses: 'Koʻylaklar',
    knitwear: 'Trikotaj',
    pants: 'Shimlar'
  };
  const categoryLabel = categoryNames[product.category] || 'Kolleksiya';

  container.innerHTML = `
    <!-- Breadcrumb -->
    <nav class="breadcrumb" aria-label="Navigatsiya yoʻli">
      <a href="index.html">Bosh sahifa</a>
      <span class="breadcrumb-separator">/</span>
      <a href="shop.html">Doʻkon</a>
      <span class="breadcrumb-separator">/</span>
      <a href="shop.html?category=${product.category}">${categoryLabel}</a>
      <span class="breadcrumb-separator">/</span>
      <span style="color: var(--color-ink);">${product.name}</span>
    </nav>

    <!-- Asosiy Mahsulot Layout -->
    <div class="product-detail-layout">
      
      <!-- Chap tomon: Rasm galereyasi -->
      <div class="product-detail-gallery">
        ${galleryHtml}
      </div>

      <!-- Oʻng tomon: Sticky Maʼlumot paneli -->
      <div class="product-detail-info">
        <span class="eyebrow">${categoryLabel}</span>
        <h1 class="product-detail-title">${product.name}</h1>
        <span class="product-detail-price">${formattedPrice}</span>

        <!-- Rang va Oʻlcham tanlovi -->
        ${colorsHtml}
        ${sizesHtml}

        <!-- Ogohlantirish xabari -->
        <div class="detail-alert" id="size-alert" role="alert">
          Iltimos, avval oʻlchamni tanlang.
        </div>

        <!-- Savatga qoʻshish (B turi toʻldirilgan tugma) -->
        <button type="button" class="btn-primary add-to-cart-btn" id="add-to-cart-btn">
          Savatga qoʻshish
        </button>

        <!-- Accordionlar -->
        <div class="product-accordions">
          
          <!-- Tavsif -->
          <div class="accordion-item is-open">
            <button type="button" class="accordion-trigger" data-accordion>
              <span class="accordion-title">Tavsif</span>
              <span class="accordion-icon">−</span>
            </button>
            <div class="accordion-body">
              <p>${product.description || 'Nafis va bejirim ayollar kiyimi.'}</p>
            </div>
          </div>

          <!-- Material va Parvarish -->
          <div class="accordion-item">
            <button type="button" class="accordion-trigger" data-accordion>
              <span class="accordion-title">Material va parvarish</span>
              <span class="accordion-icon">+</span>
            </button>
            <div class="accordion-body">
              <p><strong>Tarkibi:</strong> ${product.details?.material || 'Tabiiy tola'}</p>
              <p style="margin-top: var(--space-2);"><strong>Parvarish:</strong> ${product.details?.care || 'Quruq tozalash'}</p>
            </div>
          </div>

          <!-- Yetkazish va qaytarish -->
          <div class="accordion-item">
            <button type="button" class="accordion-trigger" data-accordion>
              <span class="accordion-title">Yetkazish va qaytarish</span>
              <span class="accordion-icon">+</span>
            </button>
            <div class="accordion-body">
              <p>Oʻzbekiston boʻylab 300 000 soʻmdan yuqori xaridlar uchun yetkazib berish mutlaqo bepul. Yetkazish muddati Toshkentda 24 soat, viloyatlarga 2–3 ish kuni.</p>
              <p style="margin-top: var(--space-2);">14 kun ichida tovar holati saqlangan taqdirda oʻlchamni bepul almashtirish yoki qaytarish mumkin.</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  `;

  setupProductInteractions();
}

function setupProductInteractions() {
  // 1. Rang almashtirish
  const colorButtons = document.querySelectorAll('.detail-color-btn');
  const colorLabel = document.getElementById('selected-color-label');

  colorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      colorButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      selectedColor = btn.getAttribute('data-color-name');
      if (colorLabel) colorLabel.textContent = selectedColor;
    });
  });

  // 2. Oʻlcham tanlash
  const sizeButtons = document.querySelectorAll('.detail-size-btn:not(.is-disabled)');
  const alertEl = document.getElementById('size-alert');

  sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeButtons.forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-checked', 'true');
      selectedSize = btn.getAttribute('data-size');
      if (alertEl) alertEl.classList.remove('is-visible');
    });
  });

  // 3. Savatga qoʻshish
  const addBtn = document.getElementById('add-to-cart-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      if (!selectedSize) {
        if (alertEl) alertEl.classList.add('is-visible');
        return;
      }

      addToCart(currentProduct, selectedColor, selectedSize);

      // Tugmada vizual tasdiq
      const originalText = addBtn.textContent;
      addBtn.textContent = 'Savatga qoʻshildi ✓';
      addBtn.style.backgroundColor = 'var(--color-ink)';
      setTimeout(() => {
        addBtn.textContent = originalText;
        addBtn.style.backgroundColor = '';
      }, 1500);
    });
  }

  // 4. Accordion ochish/yopish
  const accordionTriggers = document.querySelectorAll('[data-accordion]');
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const icon = trigger.querySelector('.accordion-icon');
      const isOpen = item.classList.contains('is-open');

      if (isOpen) {
        item.classList.remove('is-open');
        if (icon) icon.textContent = '+';
      } else {
        item.classList.add('is-open');
        if (icon) icon.textContent = '−';
      }
    });
  });

  // 5. Oʻlchamlar jadvali modali havolasi
  const openGuideBtn = document.querySelector('[data-open-size-guide]');
  const modal = document.getElementById('size-guide-modal');
  if (openGuideBtn && modal) {
    openGuideBtn.addEventListener('click', () => {
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  }
}

function addToCart(product, color, size) {
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem('hulkaroy_cart')) || [];
  } catch (e) {
    cart = [];
  }

  const existingIndex = cart.findIndex(item => 
    item.productId === product.id && item.color === color && item.size === size
  );

  if (existingIndex > -1) {
    cart[existingIndex].qty += 1;
  } else {
    cart.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: (product.images && product.images[0]) || '',
      color: color || '',
      size: size,
      qty: 1
    });
  }

  try {
    localStorage.setItem('hulkaroy_cart', JSON.stringify(cart));
  } catch (e) {
    console.error('LocalStorage ga saqlab boʻlmadi', e);
  }

  updateHeaderCartCount();
}

function updateHeaderCartCount() {
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem('hulkaroy_cart')) || [];
  } catch (e) {
    cart = [];
  }
  const totalQty = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  const cartElements = document.querySelectorAll('[aria-label="Savat"], [aria-label="Savatcha"]');
  cartElements.forEach(el => {
    el.textContent = `Savat (${totalQty})`;
  });
}

function renderRelatedProducts(allProducts, currentId) {
  const relatedContainer = document.getElementById('related-products-grid');
  if (!relatedContainer) return;

  const otherProducts = allProducts.filter(p => p.id !== currentId).slice(0, 4);

  relatedContainer.innerHTML = otherProducts.map(p => {
    const formattedPrice = p.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' soʻm';
    return `
      <article class="product-item">
        <a href="product.html?id=${p.id}" class="product-media" aria-label="${p.name}">
          <img 
            src="${p.images[0]}" 
            alt="${p.name}" 
            class="product-img"
            loading="lazy"
            width="800"
            height="1067"
          >
        </a>
        <div class="product-info">
          <a href="product.html?id=${p.id}" class="product-title">${p.name}</a>
          <span class="product-price">${formattedPrice}</span>
        </div>
      </article>
    `;
  }).join('');
}

function initSizeGuideModal() {
  const modal = document.getElementById('size-guide-modal');
  const closeBtn = document.querySelector('[data-close-size-guide]');

  if (!modal) return;

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

// Boshlangʻich savat sonini hisoblash
updateHeaderCartCount();
