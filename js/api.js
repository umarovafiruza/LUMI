/**
 * api.js
 * Lumi Doʻkon API qatlami
 * Node.js server (localhost) bilan ham, statik xosting (GitHub Pages) bilan ham
 * localStorage zaxira bazasi orqali toʻliq ishlaydi.
 */

(function(global) {
  const STATIC_PRODUCTS_KEY = 'lumi_static_products_v2';
  const STATIC_ORDERS_KEY = 'lumi_static_orders';

  async function tryApiFetch(url, options) {
    try {
      const res = await fetch(url, options);
      // GitHub Pages yoki statik serverda API boʻlmasa 404/405 qaytadi
      if (res.status === 404 || res.status === 405) {
        return null;
      }
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        return null;
      }
      const data = await res.json();
      return { ok: res.ok, status: res.status, data };
    } catch (err) {
      return null;
    }
  }

  function readStorage(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('localStorage saqlashda xatolik:', e);
    }
  }

  const LumiAPI = {
    // 1. Admin Login
    async login(username, password) {
      const apiRes = await tryApiFetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (apiRes) {
        return apiRes.data;
      }

      // Statik xosting (GitHub Pages) rejimi
      if (username === 'admin' && password === 'hulkaroy2026') {
        return {
          success: true,
          token: 'lumi_admin_static_token_2026',
          mode: 'static'
        };
      }
      return {
        success: false,
        message: 'Login yoki parol notoʻgʻri'
      };
    },

    // 2. Mahsulotlarni olish
    async getProducts() {
      const apiRes = await tryApiFetch('/api/products');
      if (apiRes && apiRes.ok && Array.isArray(apiRes.data)) {
        return apiRes.data;
      }

      const cached = readStorage(STATIC_PRODUCTS_KEY);
      if (Array.isArray(cached) && cached.length > 0) {
        return cached;
      }

      try {
        const res = await fetch('data/products.json');
        if (res.ok) {
          const data = await res.json();
          writeStorage(STATIC_PRODUCTS_KEY, data);
          return data;
        }
      } catch (e) {
        console.error('data/products.json yuklanmadi:', e);
      }
      return [];
    },

    // 3. Mahsulot qoʻshish / tahrirlash
    async saveProduct(productData) {
      const apiRes = await tryApiFetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });

      if (apiRes) {
        return apiRes.data;
      }

      // Statik rejimda localStorage ga saqlash
      if (!productData.name || !productData.price) {
        return { success: false, error: 'Nomi va narxi majburiy' };
      }

      const products = await this.getProducts();
      if (!productData.id) {
        productData.id = productData.name.toLowerCase()
          .replace(/[^a-z0-9]/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '') + '-' + Math.floor(100 + Math.random() * 900);
      }

      const existingIndex = products.findIndex(p => p.id === productData.id);
      if (existingIndex > -1) {
        products[existingIndex] = { ...products[existingIndex], ...productData };
      } else {
        products.unshift(productData);
      }

      writeStorage(STATIC_PRODUCTS_KEY, products);
      return { success: true, product: productData, mode: 'static' };
    },

    // 4. Mahsulotni oʻchirish
    async deleteProduct(productId) {
      const apiRes = await tryApiFetch(`/api/products?id=${encodeURIComponent(productId)}`, {
        method: 'DELETE'
      });

      if (apiRes) {
        return apiRes.data;
      }

      const products = await this.getProducts();
      const filtered = products.filter(p => p.id !== productId);
      writeStorage(STATIC_PRODUCTS_KEY, filtered);
      return { success: true, deletedId: productId, mode: 'static' };
    },

    // 5. Buyurtmalarni olish
    async getOrders() {
      const apiRes = await tryApiFetch('/api/orders');
      if (apiRes && apiRes.ok && Array.isArray(apiRes.data)) {
        return apiRes.data;
      }

      const cached = readStorage(STATIC_ORDERS_KEY);
      if (Array.isArray(cached)) {
        return cached;
      }

      try {
        const res = await fetch('data/orders.json');
        if (res.ok) {
          const data = await res.json();
          writeStorage(STATIC_ORDERS_KEY, data);
          return data;
        }
      } catch (e) {
        console.error('data/orders.json yuklanmadi:', e);
      }
      return [];
    },

    // 6. Yangi buyurtma saqlash
    async createOrder(orderData) {
      const apiRes = await tryApiFetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (apiRes) {
        return apiRes.data;
      }

      const orders = await this.getOrders();
      if (!orderData.createdAt) orderData.createdAt = new Date().toISOString();
      if (!orderData.status) orderData.status = 'new';
      orders.unshift(orderData);
      writeStorage(STATIC_ORDERS_KEY, orders);
      return { success: true, order: orderData, mode: 'static' };
    },

    // 7. Buyurtma holatini yangilash
    async updateOrderStatus(orderId, newStatus) {
      const apiRes = await tryApiFetch('/api/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: orderId, status: newStatus })
      });

      if (apiRes) {
        return apiRes.data;
      }

      const orders = await this.getOrders();
      const target = orders.find(o => o.id === orderId);
      if (!target) {
        return { success: false, error: 'Buyurtma topilmadi' };
      }
      target.status = newStatus;
      writeStorage(STATIC_ORDERS_KEY, orders);
      return { success: true, order: target, mode: 'static' };
    },

    // 8. Rasm yuklash
    async uploadImage(filename, base64Data) {
      const apiRes = await tryApiFetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename, data: base64Data })
      });

      if (apiRes && apiRes.ok && apiRes.data.success) {
        return apiRes.data;
      }

      return { success: true, url: base64Data, mode: 'static' };
    }
  };

  global.LumiAPI = LumiAPI;
})(window);
