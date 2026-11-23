/**
 * cart.js
 * Savat sahifasi mantiqi: LocalStorage bilan ishlash, miqdorni oʻzgartirish, oʻchirish va hisob-kitob
 */

document.addEventListener('DOMContentLoaded', () => {
  renderCartPage();
});

function getCart() {
  try {
    const raw = localStorage.getItem('hulkaroy_cart');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Savat maʼlumotini oʻqishda xatolik:', e);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem('hulkaroy_cart', JSON.stringify(cart));
  } catch (e) {
    console.error('Savat maʼlumotini saqlashda xatolik:', e);
  }
  updateHeaderCartCount();
}

function updateHeaderCartCount() {
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  const cartElements = document.querySelectorAll('[aria-label="Savat"], [aria-label="Savatcha"]');
  cartElements.forEach(el => {
    el.textContent = `Savat (${totalQty})`;
  });
}

function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' soʻm';
}

function renderCartPage() {
  const itemsContainer = document.getElementById('cart-items-container');
  const summaryContainer = document.getElementById('cart-summary-container');
  const cartLayout = document.getElementById('cart-layout');
  const emptyStateContainer = document.getElementById('cart-empty-state');

  if (!itemsContainer || !summaryContainer) return;

  const cart = getCart();

  if (cart.length === 0) {
    if (cartLayout) cartLayout.style.display = 'none';
    if (emptyStateContainer) emptyStateContainer.style.display = 'block';
    updateHeaderCartCount();
    return;
  }

  if (cartLayout) cartLayout.style.display = 'grid';
  if (emptyStateContainer) emptyStateContainer.style.display = 'none';

  let subtotal = 0;
  let totalQty = 0;

  // Mahsulotlar roʻyxatini shakllantirish
  itemsContainer.innerHTML = cart.map((item, index) => {
    const itemTotal = (item.price || 0) * (item.qty || 1);
    subtotal += itemTotal;
    totalQty += (item.qty || 1);

    const imgSrc = item.image || 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&h=1067&q=80';
    const variantText = [
      item.color ? `Rang: ${item.color}` : '',
      item.size ? `Oʻlcham: ${item.size}` : ''
    ].filter(Boolean).join(' · ');

    return `
      <div class="cart-item-row" data-cart-index="${index}">
        <a href="product.html?id=${item.productId}" class="cart-item-thumb" aria-label="${item.name}">
          <img src="${imgSrc}" alt="${item.name}" loading="lazy" width="100" height="133">
        </a>
        <div class="cart-item-info">
          <a href="product.html?id=${item.productId}" class="cart-item-title">${item.name}</a>
          <span class="cart-item-variants">${variantText}</span>
          <span class="cart-item-price" style="margin-top: var(--space-2); display: block;" class="mobile-price">
            ${formatPrice(item.price)}
          </span>
        </div>
        <div class="qty-control" aria-label="Mahsulot soni">
          <button type="button" class="qty-btn" onclick="handleQtyChange(${index}, -1)" aria-label="Kamaytirish">−</button>
          <span class="qty-value">${item.qty || 1}</span>
          <button type="button" class="qty-btn" onclick="handleQtyChange(${index}, 1)" aria-label="Oshirish">+</button>
        </div>
        <div class="cart-item-actions">
          <span class="cart-item-price">${formatPrice(itemTotal)}</span>
          <button type="button" class="cart-remove-btn" onclick="handleRemoveItem(${index})">Olib tashlash</button>
        </div>
      </div>
    `;
  }).join('');

  // Xulosa qutisini yangilash
  const shippingText = 'Bepul';
  const total = subtotal;

  summaryContainer.innerHTML = `
    <div class="cart-summary-box">
      <h2 class="summary-title">Buyurtma hisobi</h2>
      
      <div class="summary-row">
        <span>Jami tovarlar (${totalQty} dona)</span>
        <span class="price">${formatPrice(subtotal)}</span>
      </div>

      <div class="summary-row">
        <span>Yetkazib berish</span>
        <span style="color: var(--color-ink);">${shippingText}</span>
      </div>

      <div class="summary-row is-total">
        <span>Jami toʻlov</span>
        <span class="price-total">${formatPrice(total)}</span>
      </div>

      <a href="checkout.html" class="btn-primary checkout-btn" style="text-align: center; display: block;">
        Buyurtma berish
      </a>

      <p style="font-size: var(--fs-label); color: var(--color-ink-soft); margin-top: var(--space-6); line-height: 1.5; text-align: center;">
        Yetkazib berish Oʻzbekiston boʻylab bepul. Toʻlov naqd yoki qabul qilinganda amalga oshiriladi.
      </p>
    </div>
  `;

  updateHeaderCartCount();
}

function handleQtyChange(index, delta) {
  const cart = getCart();
  if (!cart[index]) return;

  cart[index].qty = (cart[index].qty || 1) + delta;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart(cart);
  renderCartPage();
}

function handleRemoveItem(index) {
  const cart = getCart();
  if (!cart[index]) return;

  cart.splice(index, 1);
  saveCart(cart);
  renderCartPage();
}

// Global qilish (inline hodisalar uchun)
window.handleQtyChange = handleQtyChange;
window.handleRemoveItem = handleRemoveItem;
