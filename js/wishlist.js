/**
 * wishlist.js
 * Sevimlilar (Yurakcha bosilgan mahsulotlar) sahifasi mantiqiy qismi
 */

let allProducts = [];

document.addEventListener('DOMContentLoaded', () => {
  initWishlistPage();
});

async function initWishlistPage() {
  try {
    const res = await fetch('/api/products').catch(() => null);
    if (res && res.ok) {
      allProducts = await res.json();
    } else {
      const fallback = await fetch('data/products.json');
      allProducts = await fallback.json();
    }
  } catch (err) {
    console.error('Mahsulotlarni yuklashda xatolik:', err);
    allProducts = [];
  }

  renderWishlist();

  // Yurakcha bosilganda roʻyxatni darhol yangilash
  window.addEventListener('wishlist:updated', () => {
    renderWishlist();
  });

  // Hammasini tozalash tugmasi
  const clearBtn = document.getElementById('btn-clear-wishlist');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (window.saveWishlist) {
        window.saveWishlist([]);
      } else {
        localStorage.setItem('hulkaroy_wishlist', '[]');
      }
      if (window.updateWishlistButtons) {
        window.updateWishlistButtons();
      }
      renderWishlist();
    });
  }
}

function getWishlistIds() {
  if (window.getWishlist) {
    return window.getWishlist();
  }
  try {
    const raw = localStorage.getItem('hulkaroy_wishlist');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function formatPrice(amount) {
  return (amount || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' soʻm';
}

function renderWishlist() {
  const grid = document.getElementById('wishlist-grid');
  const emptyState = document.getElementById('wishlist-empty-state');
  const toolbar = document.getElementById('wishlist-toolbar');
  const countLabel = document.getElementById('wishlist-count-label');

  if (!grid || !emptyState) return;

  const wishlistIds = getWishlistIds();
  const likedProducts = allProducts.filter(p => wishlistIds.includes(p.id));

  if (likedProducts.length === 0) {
    grid.style.display = 'none';
    grid.innerHTML = '';
    emptyState.style.display = 'block';
    if (toolbar) toolbar.style.display = 'none';
    return;
  }

  grid.style.display = 'grid';
  emptyState.style.display = 'none';
  if (toolbar) toolbar.style.display = 'flex';
  if (countLabel) countLabel.textContent = `${likedProducts.length} ta mahsulot`;

  grid.innerHTML = likedProducts.map(product => {
    const formattedPrice = formatPrice(product.price);
    const tagHtml = product.isNew ? `<span class="product-tag">Yangi</span>` : '';
    const mainImg = (product.images && product.images[0]) || '';

    const colorsHtml = product.colors && product.colors.length > 0 ? `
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
              src="${mainImg}" 
              alt="${product.name}" 
              class="product-img"
              loading="lazy"
              width="800"
              height="1067"
            >
            ${tagHtml}
          </a>
          <button type="button" class="wishlist-btn is-active" data-wishlist-id="${product.id}" aria-label="Sevimlilardan oʻchirish">♥</button>
        </div>
        <div class="product-info">
          <a href="product.html?id=${product.id}" class="product-title">${product.name}</a>
          <span class="product-price">${formattedPrice}</span>
          ${colorsHtml}
          <a href="product.html?id=${product.id}" class="cta-link" style="margin-top: var(--space-3); font-size: var(--fs-label);">
            Tanlash <span class="arrow">→</span>
          </a>
        </div>
      </article>
    `;
  }).join('');

  if (window.updateWishlistButtons) {
    window.updateWishlistButtons();
  }
}
