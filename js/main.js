/**
 * main.js
 * Saytning umumiy mantiqiy qismi (Header skroll, Mobil menyu, Tablar, Jonli Qidiruv, Sevimlilar)
 */

let cachedProducts = null;

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initTabs();
  updateGlobalCartCount();
  initSearchModal();
  initWishlist();
});

function updateGlobalCartCount() {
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

function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function initMobileMenu() {
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menuClose = document.querySelector('[data-menu-close]');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (!mobileMenu) return;

  const openMenu = () => {
    mobileMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  if (menuToggle) menuToggle.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);

  // Mobil menyudagi havolalarni bosganda menyuni yopish
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

function initTabs() {
  const tabButtons = document.querySelectorAll('[data-tab-category]');
  const productItems = document.querySelectorAll('[data-category]');

  if (!tabButtons.length || !productItems.length) return;

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const selectedCategory = btn.getAttribute('data-tab-category');

      productItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (selectedCategory === 'all' || itemCategory === selectedCategory) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   JONLI QIDIRUV MODALI (LIVE SEARCH)
   ========================================================================== */
function initSearchModal() {
  // Qidiruv modalini sahifaga joylashtirish (agar mavjud boʻlmasa)
  if (!document.getElementById('search-modal')) {
    const modalHtml = `
      <div class="search-modal" id="search-modal" aria-label="Qidiruv oynasi">
        <div class="search-modal-header">
          <span class="brand-wordmark">LUMI</span>
          <button class="action-link" id="search-close-btn" aria-label="Qidiruvni yopish">Yopish ✕</button>
        </div>
        <div class="search-input-wrapper">
          <input type="text" class="search-main-input" id="search-main-input" placeholder="Mahsulot yoki toʻplam nomi..." autocomplete="off">
          <span class="label" style="display: block; margin-top: var(--space-3); color: var(--color-ink-soft);">
            Tavsiya: Palto, Koʻylak, Sviter, Shim, Jun...
          </span>
        </div>
        <div class="search-results-container">
          <div class="products-grid" id="search-results-grid"></div>
          <div class="search-empty-text" id="search-placeholder-text">Qidirmoqchi boʻlgan kiyim nomini yozing.</div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-main-input');
  const searchCloseBtn = document.getElementById('search-close-btn');
  const resultsGrid = document.getElementById('search-results-grid');
  const placeholderText = document.getElementById('search-placeholder-text');

  const openSearch = (e) => {
    if (e) e.preventDefault();
    searchModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 100);
    loadSearchData();
  };

  const closeSearch = () => {
    searchModal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  // Headerdagi barcha Qidiruv tugmalarini ulaymiz
  const searchButtons = document.querySelectorAll('[aria-label="Qidiruv"], [aria-label="Katalogdan qidirish"], [data-search-toggle]');
  searchButtons.forEach(btn => {
    btn.addEventListener('click', openSearch);
  });

  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);

  // Esc bosilganda yopish
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchModal.classList.contains('is-open')) {
      closeSearch();
    }
  });

  // Real vaqtda qidirish
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      if (!query) {
        resultsGrid.innerHTML = '';
        placeholderText.style.display = 'block';
        placeholderText.textContent = 'Qidirmoqchi boʻlgan kiyim nomini yozing.';
        return;
      }

      if (!cachedProducts) return;

      const matched = cachedProducts.filter(item => {
        const nameMatch = item.name.toLowerCase().includes(query);
        const descMatch = (item.description || '').toLowerCase().includes(query);
        const catMatch = (item.category || '').toLowerCase().includes(query);
        return nameMatch || descMatch || catMatch;
      });

      if (matched.length === 0) {
        resultsGrid.innerHTML = '';
        placeholderText.style.display = 'block';
        placeholderText.textContent = `“${query}” boʻyicha hech qanday mahsulot topilmadi.`;
      } else {
        placeholderText.style.display = 'none';
        resultsGrid.innerHTML = matched.map(product => {
          const price = product.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' soʻm';
          return `
            <article class="product-item">
              <a href="product.html?id=${product.id}" class="product-media" aria-label="${product.name}">
                <img src="${product.images[0]}" alt="${product.name}" loading="lazy" width="800" height="1067">
                ${product.isNew ? '<span class="product-tag">Yangi</span>' : ''}
              </a>
              <div class="product-info">
                <a href="product.html?id=${product.id}" class="product-title">${product.name}</a>
                <span class="product-price">${price}</span>
              </div>
            </article>
          `;
        }).join('');
      }
    });
  }
}

async function loadSearchData() {
  if (cachedProducts) return;
  try {
    if (window.LumiAPI) {
      cachedProducts = await window.LumiAPI.getProducts();
    } else {
      const res = await fetch('data/products.json');
      if (res.ok) {
        cachedProducts = await res.json();
      }
    }
  } catch (e) {
    console.error('Qidiruv uchun maʼlumot yuklanmadi', e);
  }
}

/* ==========================================================================
   SEVIMLILAR (WISHLIST) MANTIQI
   ========================================================================== */
function getWishlist() {
  try {
    const raw = localStorage.getItem('hulkaroy_wishlist');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveWishlist(list) {
  try {
    localStorage.setItem('hulkaroy_wishlist', JSON.stringify(list));
  } catch (e) {}
}

function toggleWishlist(productId) {
  let list = getWishlist();
  const index = list.indexOf(productId);
  if (index > -1) {
    list.splice(index, 1);
  } else {
    list.push(productId);
  }
  saveWishlist(list);
  updateWishlistButtons();
  window.dispatchEvent(new CustomEvent('wishlist:updated', { detail: list }));
}

function updateWishlistButtons() {
  const list = getWishlist();
  const buttons = document.querySelectorAll('[data-wishlist-id]');
  buttons.forEach(btn => {
    const id = btn.getAttribute('data-wishlist-id');
    if (list.includes(id)) {
      btn.classList.add('is-active');
      btn.textContent = '♥';
      btn.setAttribute('aria-label', 'Sevimlilardan oʻchirish');
    } else {
      btn.classList.remove('is-active');
      btn.textContent = '♡';
      btn.setAttribute('aria-label', 'Sevimlilarga qoʻshish');
    }
  });

  // Headerdagi "Sevimlilar (N)" havolasini yangilash
  const headerWishlistLinks = document.querySelectorAll('.header-actions a[href="wishlist.html"]');
  headerWishlistLinks.forEach(link => {
    link.textContent = `Sevimlilar (${list.length})`;
  });
}

function initWishlist() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-wishlist-id]');
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-wishlist-id');
      toggleWishlist(id);
    }
  });
  updateWishlistButtons();
}

window.getWishlist = getWishlist;
window.saveWishlist = saveWishlist;
window.toggleWishlist = toggleWishlist;
window.updateWishlistButtons = updateWishlistButtons;
