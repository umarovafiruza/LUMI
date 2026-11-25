/**
 * admin.js
 * Hulkaroy Admin Boshqaruv Tizimi
 * Mahsulotlar (CRUD), Buyurtmalar (Status boshqaruvi), Statistika
 */

// Global holat
let state = {
  products: [],
  orders: [],
  currentTab: 'stats',
  orderFilter: 'all',
  productSearch: '',
  productCategory: 'all'
};

const CATEGORY_NAMES = {
  'coats': 'Paltolar',
  'dresses': 'Koʻylaklar',
  'knitwear': 'Trikotaj & Kashmir',
  'pants': 'Shimlar'
};

const STATUS_LABELS = {
  'new': 'Yangi',
  'confirmed': 'Tasdiqlangan',
  'shipping': 'Yetkazilmoqda',
  'delivered': 'Yetkazildi',
  'cancelled': 'Bekor qilingan'
};

// ==========================================================================
// 1. INICIALIZATSIYA VA AVTORIZATSIYA
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  setupEventListeners();
});

function checkAuth() {
  const token = sessionStorage.getItem('hulkaroy_admin_token');
  const loginView = document.getElementById('admin-login-view');
  const dashboardView = document.getElementById('admin-dashboard-view');

  if (token) {
    loginView.style.display = 'none';
    dashboardView.style.display = 'flex';
    loadDashboard();
  } else {
    loginView.style.display = 'flex';
    dashboardView.style.display = 'none';
  }
}

function setupEventListeners() {
  // Login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('login-username').value.trim();
      const password = document.getElementById('login-password').value.trim();
      const errorEl = document.getElementById('login-error');

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if (res.ok && data.success) {
          sessionStorage.setItem('hulkaroy_admin_token', data.token);
          if (errorEl) errorEl.style.display = 'none';
          checkAuth();
          showToast('Tizimga muvaffaqiyatli kirildi');
        } else {
          if (errorEl) {
            errorEl.textContent = data.message || 'Login yoki parol notoʻgʻri';
            errorEl.style.display = 'block';
          }
        }
      } catch (err) {
        if (errorEl) {
          errorEl.textContent = 'Server bilan bogʻlanishda xatolik yuz berdi';
          errorEl.style.display = 'block';
        }
      }
    });
  }

  // Logout
  const logoutBtn = document.getElementById('admin-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('hulkaroy_admin_token');
      checkAuth();
      showToast('Tizimdan chiqildi');
    });
  }

  // Nav tabs
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.getAttribute('data-tab');
      switchTab(tabName);
    });
  });

  // Refresh buttons
  const btnRefreshStats = document.getElementById('btn-refresh-stats');
  if (btnRefreshStats) {
    btnRefreshStats.addEventListener('click', () => loadDashboard(true));
  }
  const btnRefreshOrders = document.getElementById('btn-refresh-orders');
  if (btnRefreshOrders) {
    btnRefreshOrders.addEventListener('click', () => loadDashboard(true));
  }

  // Mahsulot qidiruv va filtrlash
  const searchInput = document.getElementById('product-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.productSearch = e.target.value.toLowerCase();
      applyProductFilters();
    });
  }

  const categoryFilter = document.getElementById('product-category-filter');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      state.productCategory = e.target.value;
      applyProductFilters();
    });
  }

  // Buyurtmalar status filtrlari
  document.querySelectorAll('.order-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.order-filter-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.orderFilter = btn.getAttribute('data-status');
      renderOrders();
    });
  });

  // Mahsulot qoʻshish modali
  const btnAddProduct = document.getElementById('btn-add-product');
  if (btnAddProduct) {
    btnAddProduct.addEventListener('click', () => openProductModal());
  }

  const btnCloseModal = document.getElementById('btn-close-product-modal');
  if (btnCloseModal) {
    btnCloseModal.addEventListener('click', closeProductModal);
  }
  const btnCancelModal = document.getElementById('btn-cancel-product-modal');
  if (btnCancelModal) {
    btnCancelModal.addEventListener('click', closeProductModal);
  }

  // Modal foniga (overlay) bosganda yopish
  const productModal = document.getElementById('product-modal');
  if (productModal) {
    productModal.addEventListener('click', (e) => {
      if (e.target === productModal) {
        closeProductModal();
      }
    });
  }

  // Modal forma saqlash
  const productForm = document.getElementById('product-form');
  if (productForm) {
    productForm.addEventListener('submit', handleProductFormSubmit);
  }

  // Qurilmadan rasm yuklash va preview
  setupImageUploadHandlers();
}

// ==========================================================================
// 2. TABLARNI ALMASHTIRISH
// ==========================================================================
window.switchTab = function(tabName) {
  state.currentTab = tabName;
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.getAttribute('data-tab') === tabName);
  });
  document.querySelectorAll('.admin-section').forEach(sec => {
    sec.classList.remove('is-active');
  });
  const activeSec = document.getElementById(`section-${tabName}`);
  if (activeSec) activeSec.classList.add('is-active');
};

// ==========================================================================
// 3. MAʼLUMOTLARNI YUKLASH VA SINXRONIZATSIYA
// ==========================================================================
async function loadDashboard(showNotification = false) {
  try {
    const [productsRes, ordersRes] = await Promise.all([
      fetch('/api/products').then(r => r.json()),
      fetch('/api/orders').then(r => r.json())
    ]);

    state.products = Array.isArray(productsRes) ? productsRes : [];
    state.orders = Array.isArray(ordersRes) ? ordersRes : [];

    renderStats();
    applyProductFilters();
    renderOrders();

    if (showNotification) {
      showToast('Maʼlumotlar yangilandi');
    }
  } catch (err) {
    console.error('Maʼlumotlarni yuklashda xatolik:', err);
    showToast('Maʼlumotlarni yuklab boʻlmadi', 'error');
  }
}

// ==========================================================================
// 4. STATISTIKA TABI
// ==========================================================================
function renderStats() {
  const totalProducts = state.products.length;
  const totalOrders = state.orders.length;
  const newOrders = state.orders.filter(o => o.status === 'new').length;
  
  let totalRevenue = 0;
  state.orders.forEach(o => {
    if (o.status !== 'cancelled') {
      totalRevenue += (o.total || o.totalAmount || 0);
    }
  });

  document.getElementById('stat-total-products').textContent = totalProducts;
  document.getElementById('stat-total-orders').textContent = totalOrders;
  document.getElementById('stat-new-orders').textContent = newOrders;
  document.getElementById('stat-total-revenue').textContent = formatPrice(totalRevenue);

  // Oxirgi 5 ta buyurtma
  const recentOrdersTbody = document.getElementById('recent-orders-tbody');
  if (recentOrdersTbody) {
    const recents = state.orders.slice(0, 5);
    if (recents.length === 0) {
      recentOrdersTbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--color-ink-soft);">Hozircha buyurtmalar yoʻq</td></tr>`;
    } else {
      recentOrdersTbody.innerHTML = recents.map(o => {
        const customerName = (o.customer && o.customer.name) || o.customerName || 'Nomaʼlum';
        const badgeClass = `badge-${o.status || 'new'}`;
        const statusLabel = STATUS_LABELS[o.status] || o.status;
        const total = o.total || o.totalAmount || 0;
        return `
          <tr>
            <td><strong>#${o.id}</strong></td>
            <td>${escapeHtml(customerName)}</td>
            <td style="font-variant-numeric: tabular-nums; white-space: nowrap;">${formatPrice(total)}</td>
            <td><span class="badge-status ${badgeClass}">${statusLabel}</span></td>
          </tr>
        `;
      }).join('');
    }
  }

  // Kategoriya taqsimoti
  const catStatsContainer = document.getElementById('category-stats-list');
  if (catStatsContainer) {
    const catCounts = { coats: 0, dresses: 0, knitwear: 0, pants: 0 };
    state.products.forEach(p => {
      if (catCounts[p.category] !== undefined) {
        catCounts[p.category]++;
      }
    });

    catStatsContainer.innerHTML = Object.entries(catCounts).map(([catKey, count]) => {
      const catTitle = CATEGORY_NAMES[catKey] || catKey;
      const pct = totalProducts > 0 ? Math.round((count / totalProducts) * 100) : 0;
      return `
        <div>
          <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 4px;">
            <span>${catTitle}</span>
            <span style="font-weight: 500;">${count} dona (${pct}%)</span>
          </div>
          <div style="height: 4px; background: var(--color-canvas); width: 100%;">
            <div style="height: 4px; background: var(--color-ink); width: ${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }
}

// ==========================================================================
// 5. MAHSULOTLAR TABI VA CRUD
// ==========================================================================
function applyProductFilters() {
  let list = [...state.products];

  if (state.productCategory !== 'all') {
    list = list.filter(p => p.category === state.productCategory);
  }

  if (state.productSearch) {
    list = list.filter(p => 
      p.name.toLowerCase().includes(state.productSearch) ||
      p.id.toLowerCase().includes(state.productSearch)
    );
  }

  renderProducts(list);
}

function renderProducts(productsList) {
  const tbody = document.getElementById('products-table-tbody');
  if (!tbody) return;

  if (productsList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--color-ink-soft); padding: var(--space-8);">Mahsulotlar topilmadi</td></tr>`;
    return;
  }

  tbody.innerHTML = productsList.map(prod => {
    const mainImg = prod.images && prod.images.length > 0 ? prod.images[0] : '';
    const catName = CATEGORY_NAMES[prod.category] || prod.category;
    const sizes = Array.isArray(prod.sizes) ? prod.sizes.join(', ') : '-';
    
    // Ranglar roʻyxati
    let colorsHtml = '-';
    if (Array.isArray(prod.colors)) {
      colorsHtml = prod.colors.map(c => {
        const hex = c.hex || '#E5E5E5';
        const name = c.name || '';
        return `<span title="${name}" style="display:inline-block; width:12px; height:12px; background:${hex}; border:1px solid #ccc; margin-right:4px; vertical-align:middle;"></span>${escapeHtml(name)}`;
      }).join(' ');
    }

    return `
      <tr>
        <td>
          <img src="${mainImg}" alt="${escapeHtml(prod.name)}" class="product-thumb-cell" onerror="this.src='img/placeholder.svg'">
        </td>
        <td>
          <div style="font-weight: 500; color: var(--color-ink);">${escapeHtml(prod.name)}</div>
          <div style="font-size: 11px; color: var(--color-ink-soft); font-family: monospace;">ID: ${prod.id}</div>
        </td>
        <td><span style="font-size: 12px; color: var(--color-ink-soft);">${catName}</span></td>
        <td style="font-variant-numeric: tabular-nums; font-weight: 500;">${formatPrice(prod.price)}</td>
        <td style="font-size: 12px;">${sizes}</td>
        <td style="font-size: 12px;">${colorsHtml}</td>
        <td style="text-align: right; white-space: nowrap;">
          <button class="admin-btn admin-btn-secondary admin-btn-sm" onclick="editProduct('${prod.id}')" style="margin-right: 4px;">
            Tahrirlash
          </button>
          <button class="admin-btn admin-btn-danger admin-btn-sm" onclick="deleteProduct('${prod.id}')">
            Oʻchirish
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

// Modal ochish (Yangi mahsulot yoki Tahrirlash)
window.openProductModal = function(product = null) {
  const modal = document.getElementById('product-modal');
  const title = document.getElementById('product-modal-title');
  const form = document.getElementById('product-form');

  if (form) form.reset();

  if (product) {
    if (title) title.textContent = 'Mahsulotni tahrirlash';
    document.getElementById('field-product-id').value = product.id || '';
    document.getElementById('field-product-name').value = product.name || '';
    document.getElementById('field-product-category').value = product.category || 'coats';
    document.getElementById('field-product-price').value = product.price || '';
    document.getElementById('field-product-collection').value = product.collection || 'kuz-26';
    document.getElementById('field-product-image').value = (product.images && product.images[0]) || '';
    document.getElementById('field-product-desc').value = product.description || '';
    document.getElementById('field-product-material').value = (product.details && product.details.material) || '';
    document.getElementById('field-product-care').value = (product.details && product.details.care) || '';
    document.getElementById('field-product-is-new').checked = !!product.isNew;
    document.getElementById('field-product-is-featured').checked = !!product.isFeatured;

    // Oʻlchamlar
    const currentSizes = Array.isArray(product.sizes) ? product.sizes : [];
    document.querySelectorAll('input[name="sizes"]').forEach(cb => {
      cb.checked = currentSizes.includes(cb.value);
    });

    // Ranglar (Format: Nomi:Hex, Nomi:Hex)
    if (Array.isArray(product.colors)) {
      const colorStr = product.colors.map(c => `${c.name}:${c.hex}`).join(', ');
      document.getElementById('field-product-colors').value = colorStr;
    } else {
      document.getElementById('field-product-colors').value = '';
    }
  } else {
    if (title) title.textContent = 'Yangi mahsulot qoʻshish';
    document.getElementById('field-product-id').value = '';
    document.getElementById('field-product-name').value = '';
    document.getElementById('field-product-category').value = 'coats';
    document.getElementById('field-product-price').value = '';
    document.getElementById('field-product-collection').value = 'kuz-26';
    document.getElementById('field-product-image').value = '';
    document.getElementById('field-product-desc').value = '';
    document.getElementById('field-product-material').value = '';
    document.getElementById('field-product-care').value = '';
    document.getElementById('field-product-colors').value = 'Bordo:#4A1D25, Qum:#A9825A';
    document.getElementById('field-product-is-new').checked = true;
    document.getElementById('field-product-is-featured').checked = false;

    // Standart oʻlchamlar
    document.querySelectorAll('input[name="sizes"]').forEach(cb => {
      cb.checked = ['XS', 'S', 'M'].includes(cb.value);
    });
  }

  // Rasm preview holatini yangilash
  const dropzone = document.getElementById('image-dropzone');
  const previewContainer = document.getElementById('image-preview-container');
  const previewImg = document.getElementById('image-preview-img');
  const previewStatus = document.getElementById('image-preview-status');
  const fileInput = document.getElementById('field-product-file');
  if (fileInput) fileInput.value = '';

  const initialImg = product && product.images && product.images[0];
  if (initialImg) {
    if (previewImg) previewImg.src = initialImg;
    if (previewContainer) previewContainer.style.display = 'flex';
    if (dropzone) dropzone.style.display = 'none';
    if (previewStatus) previewStatus.textContent = '✓ Joriy rasm';
  } else {
    if (previewImg) previewImg.src = '';
    if (previewContainer) previewContainer.style.display = 'none';
    if (dropzone) dropzone.style.display = 'flex';
  }

  if (modal) {
    modal.classList.add('is-open');
    const modalBody = modal.querySelector('.admin-modal-body');
    if (modalBody) modalBody.scrollTop = 0;
  }
};

function setupImageUploadHandlers() {
  const dropzone = document.getElementById('image-dropzone');
  const fileInput = document.getElementById('field-product-file');
  const previewContainer = document.getElementById('image-preview-container');
  const previewImg = document.getElementById('image-preview-img');
  const previewStatus = document.getElementById('image-preview-status');
  const urlInput = document.getElementById('field-product-image');
  const btnRemove = document.getElementById('btn-remove-preview');

  if (!dropzone || !fileInput) return;

  // Dropzone click
  dropzone.addEventListener('click', () => {
    fileInput.click();
  });

  // Drag and drop hodisalari
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('is-dragover');
  });

  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('is-dragover');
  });

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('is-dragover');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleProductImageFile(e.dataTransfer.files[0]);
    }
  });

  // File input change
  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files.length > 0) {
      handleProductImageFile(fileInput.files[0]);
    }
  });

  // URL input change
  if (urlInput) {
    urlInput.addEventListener('input', () => {
      const val = urlInput.value.trim();
      if (val) {
        if (previewImg) previewImg.src = val;
        if (previewContainer) previewContainer.style.display = 'flex';
        if (dropzone) dropzone.style.display = 'none';
        if (previewStatus) previewStatus.textContent = '✓ Havola kiritildi';
      } else {
        if (previewContainer) previewContainer.style.display = 'none';
        if (dropzone) dropzone.style.display = 'flex';
      }
    });
  }

  // Remove / change image
  if (btnRemove) {
    btnRemove.addEventListener('click', () => {
      fileInput.value = '';
      if (urlInput) urlInput.value = '';
      if (previewImg) previewImg.src = '';
      if (previewContainer) previewContainer.style.display = 'none';
      if (dropzone) dropzone.style.display = 'flex';
    });
  }
}

async function handleProductImageFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast('Faqat rasm fayllari (JPG, PNG, WEBP) qabul qilinadi', 'error');
    return;
  }

  if (file.size > 8 * 1024 * 1024) {
    showToast('Rasm hajmi juda katta (maksimal 8 MB)', 'error');
    return;
  }

  const dropzone = document.getElementById('image-dropzone');
  const previewContainer = document.getElementById('image-preview-container');
  const previewImg = document.getElementById('image-preview-img');
  const previewStatus = document.getElementById('image-preview-status');
  const urlInput = document.getElementById('field-product-image');

  const reader = new FileReader();
  reader.onload = async (e) => {
    const base64Data = e.target.result;
    
    // Jonli koʻrsatish
    if (previewImg) previewImg.src = base64Data;
    if (previewContainer) previewContainer.style.display = 'flex';
    if (dropzone) dropzone.style.display = 'none';
    if (previewStatus) previewStatus.textContent = 'Yuklanmoqda... ⏳';

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name, data: base64Data })
      });
      const result = await res.json();

      if (res.ok && result.success && result.url) {
        if (urlInput) urlInput.value = result.url;
        if (previewStatus) previewStatus.textContent = '✓ Qurilmadan yuklandi';
        showToast('Rasm muvaffaqiyatli yuklandi');
      } else {
        if (urlInput) urlInput.value = base64Data;
        if (previewStatus) previewStatus.textContent = '✓ Rasm tayyor';
      }
    } catch (err) {
      if (urlInput) urlInput.value = base64Data;
      if (previewStatus) previewStatus.textContent = '✓ Rasm tayyor';
    }
  };
  reader.readAsDataURL(file);
}

window.closeProductModal = function() {
  const modal = document.getElementById('product-modal');
  if (modal) modal.classList.remove('is-open');
};

window.editProduct = function(productId) {
  const prod = state.products.find(p => p.id === productId);
  if (prod) {
    openProductModal(prod);
  }
};

window.deleteProduct = async function(productId) {
  const prod = state.products.find(p => p.id === productId);
  const name = prod ? prod.name : productId;

  if (!confirm(`Haqiqatan ham "${name}" mahsulotini oʻchirmoqchimisiz?`)) {
    return;
  }

  try {
    const res = await fetch(`/api/products?id=${encodeURIComponent(productId)}`, {
      method: 'DELETE'
    });
    const data = await res.json();

    if (res.ok && data.success) {
      showToast('Mahsulot muvaffaqiyatli oʻchirildi');
      loadDashboard();
    } else {
      showToast(data.error || 'Mahsulotni oʻchirishda xatolik', 'error');
    }
  } catch (err) {
    showToast('Server bilan bogʻlanishda xatolik', 'error');
  }
};

async function handleProductFormSubmit(e) {
  e.preventDefault();

  const id = document.getElementById('field-product-id').value.trim();
  const name = document.getElementById('field-product-name').value.trim();
  const category = document.getElementById('field-product-category').value;
  const price = parseInt(document.getElementById('field-product-price').value, 10);
  const collection = document.getElementById('field-product-collection').value.trim() || 'kuz-26';
  const imageUrl = document.getElementById('field-product-image').value.trim();
  const description = document.getElementById('field-product-desc').value.trim();
  const material = document.getElementById('field-product-material').value.trim();
  const care = document.getElementById('field-product-care').value.trim();
  const isNew = document.getElementById('field-product-is-new').checked;
  const isFeatured = document.getElementById('field-product-is-featured').checked;

  if (!name || isNaN(price) || price <= 0) {
    showToast('Iltimos, mahsulot nomi va toʻgʻri narxini kiriting', 'error');
    return;
  }

  // Sizes
  const sizes = [];
  document.querySelectorAll('input[name="sizes"]:checked').forEach(cb => {
    sizes.push(cb.value);
  });

  // Colors parsing ("Bordo:#4A1D25, Qum:#A9825A")
  const colorsRaw = document.getElementById('field-product-colors').value.trim();
  const colors = [];
  if (colorsRaw) {
    colorsRaw.split(',').forEach(part => {
      const [cName, cHex] = part.split(':').map(s => s.trim());
      if (cName) {
        colors.push({
          name: cName,
          hex: cHex && cHex.startsWith('#') ? cHex : '#1B1714'
        });
      }
    });
  }

  const finalImageUrl = imageUrl || 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&h=1067&q=80';

  const payload = {
    name,
    category,
    price,
    collection,
    currency: 'UZS',
    sizes: sizes.length > 0 ? sizes : ['S', 'M'],
    colors: colors.length > 0 ? colors : [{ name: 'Standart', hex: '#1B1714' }],
    images: [finalImageUrl],
    description,
    details: { material, care },
    isNew,
    isFeatured
  };

  if (id) {
    payload.id = id;
  }

  try {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (res.ok && data.success) {
      closeProductModal();
      showToast(id ? 'Mahsulot yangilandi' : 'Yangi mahsulot qoʻshildi');
      loadDashboard();
    } else {
      showToast(data.error || 'Saqlashda xatolik yuz berdi', 'error');
    }
  } catch (err) {
    showToast('Server bilan bogʻlanishda xatolik', 'error');
  }
}

// ==========================================================================
// 6. BUYURTMALAR TABI VA STATUS BOSHQARUVI
// ==========================================================================
function renderOrders() {
  const tbody = document.getElementById('orders-table-tbody');
  if (!tbody) return;

  let orders = [...state.orders];

  if (state.orderFilter !== 'all') {
    orders = orders.filter(o => o.status === state.orderFilter);
  }

  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--color-ink-soft); padding: var(--space-8);">Ushbu holatda buyurtmalar mavjud emas</td></tr>`;
    return;
  }

  tbody.innerHTML = orders.map(order => {
    const cust = order.customer || {};
    const items = Array.isArray(order.items) ? order.items : [];
    
    // Tovarlar qisqartmasi
    const itemsSummary = items.map(it => {
      const varStr = [it.color, it.size].filter(Boolean).join(' / ');
      return `<div>• ${escapeHtml(it.name)} ${varStr ? `(${varStr})` : ''} × <strong>${it.qty || 1}</strong></div>`;
    }).join('');

    const formattedDate = formatDate(order.createdAt);

    const custName = (cust && cust.name) || order.customerName || order.name || 'Nomaʼlum';
    const custPhone = (cust && cust.phone) || order.customerPhone || order.phone || '-';
    const custAddress = (cust && cust.address) || order.customerAddress || order.address || '-';
    const custNote = (cust && cust.note) || order.customerNote || order.note || '';
    const totalAmount = order.total || order.totalAmount || 0;

    return `
      <tr>
        <td>
          <strong>#${order.id}</strong>
        </td>
        <td style="font-size: 12px; color: var(--color-ink-soft); white-space: nowrap;">
          ${formattedDate}
        </td>
        <td>
          <div style="font-weight: 500;">${escapeHtml(custName)}</div>
          <div><a href="tel:${custPhone}" style="color: var(--color-ink); text-decoration: underline; font-size: 12px;">${custPhone}</a></div>
        </td>
        <td style="font-size: 12px; max-width: 260px;">
          <div>${escapeHtml(custAddress)}</div>
          ${custNote ? `<div style="color: var(--color-terracotta); font-style: italic; margin-top: 2px;">💬 "${escapeHtml(custNote)}"</div>` : ''}
        </td>
        <td style="font-size: 12px;">
          ${itemsSummary}
        </td>
        <td style="font-variant-numeric: tabular-nums; font-weight: 500; white-space: nowrap;">
          ${formatPrice(totalAmount)}
        </td>
        <td>
          <select class="status-select" onchange="updateOrderStatus('${order.id}', this.value)">
            <option value="new" ${order.status === 'new' ? 'selected' : ''}>Yangi</option>
            <option value="confirmed" ${order.status === 'confirmed' ? 'selected' : ''}>Tasdiqlangan</option>
            <option value="shipping" ${order.status === 'shipping' ? 'selected' : ''}>Yetkazilmoqda</option>
            <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Yetkazildi</option>
            <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Bekor qilingan</option>
          </select>
        </td>
      </tr>
    `;
  }).join('');
}

window.updateOrderStatus = async function(orderId, newStatus) {
  try {
    const res = await fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: orderId, status: newStatus })
    });
    const data = await res.json();

    if (res.ok && data.success) {
      showToast(`Buyurtma #${orderId} holati oʻzgartirildi`);
      // Mahalliy holatni yangilash
      const order = state.orders.find(o => o.id === orderId);
      if (order) order.status = newStatus;
      renderStats();
      renderOrders();
    } else {
      showToast(data.error || 'Holatni yangilab boʻlmadi', 'error');
    }
  } catch (err) {
    showToast('Server bilan bogʻlanishda xatolik', 'error');
  }
};

// ==========================================================================
// 7. YORDAMCHI FUNKSIYALAR
// ==========================================================================
const UZ_MONTHS = [
  'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
  'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'
];

function formatPrice(amount) {
  return (amount || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' soʻm';
}

function formatDate(isoStr) {
  if (!isoStr) return '-';
  try {
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return isoStr;
    const day = d.getDate();
    const month = UZ_MONTHS[d.getMonth()] || '';
    const hours = String(d.getHours()).padStart(2, '0');
    const mins = String(d.getMinutes()).padStart(2, '0');
    return `${day}-${month}, ${hours}:${mins}`;
  } catch (e) {
    return isoStr;
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[m]);
}

function showToast(message, type = 'info') {
  const container = document.getElementById('admin-toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'admin-toast';
  if (type === 'error') {
    toast.style.borderLeftColor = '#DC2626';
  }

  toast.innerHTML = `
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
