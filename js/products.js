/**
 * products.js
 * Katalog sahifasi: JSON yuklash, saralash, filtrlash va render qilish
 */

let allProducts = [];
let activeCategory = 'all';
let activeSize = 'all';
let activeSort = 'newest';

document.addEventListener('DOMContentLoaded', () => {
  initCatalog();
});

async function initCatalog() {
  const gridContainer = document.getElementById('catalog-grid');
  if (!gridContainer) return;

  try {
    if (window.LumiAPI) {
      allProducts = await window.LumiAPI.getProducts();
    } else {
      const response = await fetch('data/products.json');
      if (!response.ok) throw new Error('Mahsulotlar maʼlumotini yuklab boʻlmadi');
      allProducts = await response.json();
    }

    // URL parametrlari boʻyicha dastlabki filtrni oʻqish
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('category')) {
      activeCategory = urlParams.get('category');
    }
    if (urlParams.has('sort')) {
      activeSort = urlParams.get('sort');
    }
    if (urlParams.has('size')) {
      activeSize = urlParams.get('size');
    }

    setupEventListeners();
    updateUIControls();
    renderCatalog();
  } catch (error) {
    gridContainer.innerHTML = `
      <div class="empty-state">
        <p>Katalog maʼlumotlarini yuklashda xatolik yuz berdi.</p>
        <button class="cta-link" onclick="location.reload()">Qayta urinib koʻrish →</button>
      </div>
    `;
    console.error(error);
  }
}

function setupEventListeners() {
  // 1. Kategoriya tablari
  const categoryTabs = document.querySelectorAll('[data-catalog-category]');
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activeCategory = tab.getAttribute('data-catalog-category');
      updateURL();
      updateUIControls();
      renderCatalog();
    });
  });

  // 2. Saralash tanlovi
  const sortSelect = document.getElementById('catalog-sort');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      activeSort = e.target.value;
      updateURL();
      renderCatalog();
    });
  }

  // 3. Oʻlcham filtrlari
  const sizeButtons = document.querySelectorAll('[data-filter-size]');
  sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedSize = btn.getAttribute('data-filter-size');
      activeSize = (activeSize === selectedSize) ? 'all' : selectedSize;
      updateURL();
      updateUIControls();
      renderCatalog();
    });
  });

  // 4. Mobil Filtr paneli (Drawer)
  const filterOpenBtn = document.querySelector('[data-filter-open]');
  const filterCloseBtn = document.querySelector('[data-filter-close]');
  const filterDrawer = document.getElementById('filter-drawer');

  if (filterOpenBtn && filterDrawer) {
    filterOpenBtn.addEventListener('click', () => {
      filterDrawer.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (filterCloseBtn && filterDrawer) {
    filterCloseBtn.addEventListener('click', () => {
      filterDrawer.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  }

  // 5. Filtrni tozalash tugmasi
  const resetBtn = document.getElementById('reset-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetAllFilters);
  }
}

function updateUIControls() {
  // Tablarni yangilash
  const categoryTabs = document.querySelectorAll('[data-catalog-category]');
  categoryTabs.forEach(tab => {
    if (tab.getAttribute('data-catalog-category') === activeCategory) {
      tab.classList.add('is-active');
    } else {
      tab.classList.remove('is-active');
    }
  });

  // Oʻlchamlarni yangilash
  const sizeButtons = document.querySelectorAll('[data-filter-size]');
  sizeButtons.forEach(btn => {
    if (btn.getAttribute('data-filter-size') === activeSize) {
      btn.classList.add('is-active');
    } else {
      btn.classList.remove('is-active');
    }
  });

  // Saralash dropdown qiymati
  const sortSelect = document.getElementById('catalog-sort');
  if (sortSelect) {
    sortSelect.value = activeSort;
  }
}

function updateURL() {
  const url = new URL(window.location);
  if (activeCategory && activeCategory !== 'all') {
    url.searchParams.set('category', activeCategory);
  } else {
    url.searchParams.delete('category');
  }

  if (activeSize && activeSize !== 'all') {
    url.searchParams.set('size', activeSize);
  } else {
    url.searchParams.delete('size');
  }

  if (activeSort && activeSort !== 'newest') {
    url.searchParams.set('sort', activeSort);
  } else {
    url.searchParams.delete('sort');
  }

  window.history.replaceState({}, '', url);
}

function renderCatalog() {
  const gridContainer = document.getElementById('catalog-grid');
  const countBadge = document.getElementById('catalog-count');
  if (!gridContainer) return;

  // Filtrlash
  let filtered = allProducts.filter(item => {
    const matchCategory = (activeCategory === 'all' || item.category === activeCategory);
    const matchSize = (activeSize === 'all' || (item.sizes && item.sizes.includes(activeSize)));
    return matchCategory && matchSize;
  });

  // Saralash
  if (activeSort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (activeSort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (activeSort === 'newest') {
    filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  }

  // Mahsulotlar soni
  if (countBadge) {
    countBadge.textContent = `${filtered.length} ta mahsulot`;
  }

  // Boʻsh natija holati
  if (filtered.length === 0) {
    gridContainer.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1; padding-block: var(--space-24); text-align: center;">
        <h3 class="h2" style="margin-bottom: var(--space-4);">Hech narsa topilmadi</h3>
        <p style="margin-bottom: var(--space-8); margin-inline: auto;">Tanlangan filtrlar boʻyicha hech qanday mahsulot mavjud emas.</p>
        <button class="cta-link" onclick="resetAllFilters()">Filtrlarni tozalash <span class="arrow">→</span></button>
      </div>
    `;
    return;
  }

  // Mahsulotlarni chizish (Kartochkasiz, 3:4 rasm nisbati)
  gridContainer.innerHTML = filtered.map(product => {
    const formattedPrice = formatPrice(product.price);
    const tagHtml = product.isNew ? `<span class="product-tag">Yangi</span>` : '';
    
    const colorsHtml = product.colors && product.colors.length ? `
      <div class="product-colors" aria-label="Ranglar">
        ${product.colors.map(c => `
          <span class="color-swatch" style="background-color: ${c.hex};" title="${c.name}"></span>
        `).join('')}
      </div>
    ` : '';

    return `
      <article class="product-item">
        <div class="product-media" style="position: relative;">
          <a href="product.html?id=${product.id}" aria-label="${product.name}" style="display: block; width: 100%; height: 100%;">
            <img 
              src="${product.images[0]}" 
              alt="${product.name}" 
              class="product-img"
              loading="lazy"
              width="800"
              height="1067"
            >
            ${tagHtml}
          </a>
          <button type="button" class="wishlist-btn" data-wishlist-id="${product.id}" aria-label="Sevimlilarga qoʻshish">♡</button>
        </div>
        <div class="product-info">
          <a href="product.html?id=${product.id}" class="product-title">${product.name}</a>
          <span class="product-price">${formattedPrice}</span>
          ${colorsHtml}
        </div>
      </article>
    `;
  }).join('');

  if (window.updateWishlistButtons) {
    window.updateWishlistButtons();
  }
}

function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' soʻm';
}

function resetAllFilters() {
  activeCategory = 'all';
  activeSize = 'all';
  activeSort = 'newest';
  updateURL();
  updateUIControls();
  renderCatalog();

  const filterDrawer = document.getElementById('filter-drawer');
  if (filterDrawer) {
    filterDrawer.classList.remove('is-open');
    document.body.style.overflow = '';
  }
}

// Global qilish (boʻsh holat tugmasi uchun)
window.resetAllFilters = resetAllFilters;
