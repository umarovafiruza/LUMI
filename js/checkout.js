/**
 * checkout.js
 * Buyurtma sahifasi: Savat maʼlumotlarini xulosalash, validatsiya, Telegram xabari va buyurtmani rasmiylashtirish
 */

const TELEGRAM_USERNAME = 'lumi_uz'; // Doʻkon egasi yoki boti Telegram username'i

document.addEventListener('DOMContentLoaded', () => {
  initCheckout();
});

function getCart() {
  try {
    const raw = localStorage.getItem('hulkaroy_cart');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' soʻm';
}

function initCheckout() {
  const cart = getCart();

  // Agar savat boʻsh boʻlsa, savat sahifasiga yoʻnaltirish
  if (!cart || cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

  renderCheckoutPreview(cart);
  setupFormValidation(cart);
  setupPhoneFormatter();
}

function renderCheckoutPreview(cart) {
  const previewItemsContainer = document.getElementById('checkout-items-preview');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const totalEl = document.getElementById('checkout-total');

  if (!previewItemsContainer) return;

  let subtotal = 0;

  previewItemsContainer.innerHTML = cart.map(item => {
    const itemTotal = (item.price || 0) * (item.qty || 1);
    subtotal += itemTotal;

    const variant = [item.color, item.size].filter(Boolean).join(' · ');

    return `
      <div class="checkout-item-compact">
        <div class="checkout-item-thumb">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div>
          <div style="font-weight: 500; color: var(--color-ink);">${item.name}</div>
          <div style="color: var(--color-ink-soft); font-size: var(--fs-label);">${variant} × ${item.qty}</div>
        </div>
        <div style="font-variant-numeric: tabular-nums; font-weight: 500;">
          ${formatPrice(itemTotal)}
        </div>
      </div>
    `;
  }).join('');

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (totalEl) totalEl.textContent = formatPrice(subtotal);
}

function setupPhoneFormatter() {
  const phoneInput = document.getElementById('customer-phone');
  if (!phoneInput) return;

  phoneInput.addEventListener('focus', () => {
    if (!phoneInput.value.trim()) {
      phoneInput.value = '+998 ';
    }
  });
}

function setupFormValidation(cart) {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Spamdan himoya (Honeypot)
    const honeypot = form.querySelector('input[name="company"]');
    if (honeypot && honeypot.value) {
      console.warn('Spam harakati aniqlandi');
      return;
    }

    const nameInput = document.getElementById('customer-name');
    const phoneInput = document.getElementById('customer-phone');
    const addressInput = document.getElementById('customer-address');
    const noteInput = document.getElementById('customer-note');

    let isValid = true;

    // Ism tekshiruvi
    const nameVal = nameInput.value.trim();
    const nameError = document.getElementById('name-error');
    if (!nameVal || nameVal.length < 2) {
      nameInput.classList.add('is-error');
      if (nameError) nameError.classList.add('is-visible');
      isValid = false;
    } else {
      nameInput.classList.remove('is-error');
      if (nameError) nameError.classList.remove('is-visible');
    }

    // Telefon tekshiruvi
    const phoneVal = phoneInput.value.trim();
    const phoneError = document.getElementById('phone-error');
    // Kamida 9 ta raqam boʻlishi kerak
    const digitsOnly = phoneVal.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      phoneInput.classList.add('is-error');
      if (phoneError) phoneError.classList.add('is-visible');
      isValid = false;
    } else {
      phoneInput.classList.remove('is-error');
      if (phoneError) phoneError.classList.remove('is-visible');
    }

    // Manzil tekshiruvi
    const addressVal = addressInput.value.trim();
    const addressError = document.getElementById('address-error');
    if (!addressVal || addressVal.length < 5) {
      addressInput.classList.add('is-error');
      if (addressError) addressError.classList.add('is-visible');
      isValid = false;
    } else {
      addressInput.classList.remove('is-error');
      if (addressError) addressError.classList.remove('is-visible');
    }

    if (!isValid) return;

    // Buyurtma identifikatori (HLK-xxxx)
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const orderId = `HLK-${randomNum}`;

    let subtotal = 0;
    cart.forEach(item => {
      subtotal += (item.price || 0) * (item.qty || 1);
    });

    const noteVal = noteInput ? noteInput.value.trim() : '';

    // Telegram uchun xabar matnini shakllantirish
    const orderText = createTelegramMessage({
      orderId,
      name: nameVal,
      phone: phoneVal,
      address: addressVal,
      note: noteVal,
      cart,
      total: subtotal
    });

    const orderData = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customer: {
        name: nameVal,
        phone: phoneVal,
        address: addressVal,
        note: noteVal
      },
      items: cart.map(item => ({
        productId: item.id || '',
        name: item.name,
        price: item.price,
        color: item.color || '',
        size: item.size || '',
        qty: item.qty || 1,
        image: item.image || ''
      })),
      total: subtotal,
      status: 'new'
    };

    // Sessiyaga buyurtmani saqlash (order-success sahifasi koʻrsatishi uchun)
    try {
      sessionStorage.setItem('last_order', JSON.stringify({
        orderId,
        name: nameVal,
        phone: phoneVal,
        address: addressVal,
        note: noteVal,
        items: cart,
        total: subtotal,
        date: new Date().toLocaleDateString('uz-UZ')
      }));
    } catch (e) {
      console.error(e);
    }

    // Savatni tozalash
    try {
      localStorage.removeItem('hulkaroy_cart');
    } catch (e) {
      console.error(e);
    }

    const telegramUrl = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(orderText)}`;

    // Server API yoki statik zaxira bazasiga buyurtmani yuborish
    const savePromise = window.LumiAPI
      ? window.LumiAPI.createOrder(orderData)
      : fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData)
        });

    Promise.resolve(savePromise).catch(err => {
      console.warn('Buyurtmani saqlashda xatolik:', err);
    }).finally(() => {
      // Foydalanuvchini Telegramga yoʻnaltirish va tasdiq sahifasiga oʻtish
      window.open(telegramUrl, '_blank');
      window.location.href = 'order-success.html';
    });
  });
}

function createTelegramMessage({ orderId, name, phone, address, note, cart, total }) {
  const itemsText = cart.map((item, idx) => {
    const itemTotal = (item.price || 0) * (item.qty || 1);
    const variant = [item.color ? `Rang: ${item.color}` : '', item.size ? `Oʻlcham: ${item.size}` : ''].filter(Boolean).join(' · ');
    return `${idx + 1}. ${item.name}\n   ${variant}\n   ${item.qty} dona × ${formatPrice(item.price)} = ${formatPrice(itemTotal)}`;
  }).join('\n\n');

  return `🛍 YANGI BUYURTMA #${orderId}
----------------------------------
👤 Mijoz: ${name}
📞 Telefon: ${phone}
📍 Manzil: ${address}
${note ? `💬 Izoh: ${note}\n` : ''}----------------------------------
📦 Buyurtma tarkibi:
${itemsText}

----------------------------------
🚚 Yetkazib berish: Bepul
💰 JAMI TOʻLOV: ${formatPrice(total)}`;
}
