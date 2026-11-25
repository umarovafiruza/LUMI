const http = require('http');
const fs = require('fs');
const path = require('path');

const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 3000;
const PUBLIC_DIR = __dirname;
const PRODUCTS_FILE = path.join(PUBLIC_DIR, 'data', 'products.json');
const ORDERS_FILE = path.join(PUBLIC_DIR, 'data', 'orders.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject'
};

// Yordamchi: JSON request body ni oʻqish
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

// Yordamchi: JSON javob yuborish
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let pathname = decodeURIComponent(parsedUrl.pathname);

  // CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end();
    return;
  }

  // =========================================================================
  // API ROUTELAR
  // =========================================================================

  // 1. Admin Login (/api/auth/login)
  if (pathname === '/api/auth/login' && req.method === 'POST') {
    try {
      const { username, password } = await readJsonBody(req);
      if (username === 'admin' && password === 'hulkaroy2026') {
        return sendJson(res, 200, { success: true, token: 'hulkaroy_admin_secure_token_2026' });
      }
      return sendJson(res, 401, { success: false, message: 'Login yoki parol notoʻgʻri' });
    } catch (e) {
      return sendJson(res, 400, { success: false, message: 'Notoʻgʻri maʼlumot' });
    }
  }

  // 2. Mahsulotlar API (/api/products)
  if (pathname === '/api/products') {
    // GET: Mahsulotlar roʻyxatini olish
    if (req.method === 'GET') {
      try {
        const raw = fs.readFileSync(PRODUCTS_FILE, 'utf8');
        return sendJson(res, 200, JSON.parse(raw));
      } catch (e) {
        return sendJson(res, 500, { error: 'Mahsulotlarni oʻqib boʻlmadi' });
      }
    }

    // POST: Yangi mahsulot qoʻshish yoki tahrirlash
    if (req.method === 'POST') {
      try {
        const productData = await readJsonBody(req);
        if (!productData.name || !productData.price) {
          return sendJson(res, 400, { error: 'Nomi va narxi majburiy' });
        }

        const raw = fs.readFileSync(PRODUCTS_FILE, 'utf8');
        let products = JSON.parse(raw);

        // ID yaratish yoki mavjudini yangilash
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

        fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf8');
        return sendJson(res, 200, { success: true, product: productData });
      } catch (e) {
        return sendJson(res, 500, { error: 'Saqlashda xatolik yuz berdi' });
      }
    }

    // DELETE: Mahsulotni oʻchirish (?id=...)
    if (req.method === 'DELETE') {
      try {
        const idToDelete = parsedUrl.searchParams.get('id');
        if (!idToDelete) {
          return sendJson(res, 400, { error: 'ID koʻrsatilmadi' });
        }

        const raw = fs.readFileSync(PRODUCTS_FILE, 'utf8');
        let products = JSON.parse(raw);
        products = products.filter(p => p.id !== idToDelete);

        fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf8');
        return sendJson(res, 200, { success: true, deletedId: idToDelete });
      } catch (e) {
        return sendJson(res, 500, { error: 'Oʻchirishda xatolik yuz berdi' });
      }
    }
  }

  // 3. Buyurtmalar API (/api/orders)
  if (pathname === '/api/orders') {
    // GET: Buyurtmalar roʻyxati
    if (req.method === 'GET') {
      try {
        if (!fs.existsSync(ORDERS_FILE)) {
          fs.writeFileSync(ORDERS_FILE, '[]', 'utf8');
        }
        const raw = fs.readFileSync(ORDERS_FILE, 'utf8');
        return sendJson(res, 200, JSON.parse(raw));
      } catch (e) {
        return sendJson(res, 500, { error: 'Buyurtmalarni oʻqib boʻlmadi' });
      }
    }

    // POST: Yangi buyurtma qoʻshish (checkout dan keladi)
    if (req.method === 'POST') {
      try {
        const orderData = await readJsonBody(req);
        if (!fs.existsSync(ORDERS_FILE)) {
          fs.writeFileSync(ORDERS_FILE, '[]', 'utf8');
        }
        const raw = fs.readFileSync(ORDERS_FILE, 'utf8');
        let orders = JSON.parse(raw);

        if (!orderData.createdAt) {
          orderData.createdAt = new Date().toISOString();
        }
        if (!orderData.status) {
          orderData.status = 'new';
        }

        orders.unshift(orderData);
        fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf8');
        return sendJson(res, 200, { success: true, order: orderData });
      } catch (e) {
        return sendJson(res, 500, { error: 'Buyurtmani saqlab boʻlmadi' });
      }
    }

    // PATCH: Buyurtma holatini oʻzgartirish (?id=...&status=...)
    if (req.method === 'PATCH') {
      try {
        const body = await readJsonBody(req);
        const orderId = body.id || parsedUrl.searchParams.get('id');
        const newStatus = body.status || parsedUrl.searchParams.get('status');

        if (!orderId || !newStatus) {
          return sendJson(res, 400, { error: 'ID va status talab qilinadi' });
        }

        const raw = fs.readFileSync(ORDERS_FILE, 'utf8');
        let orders = JSON.parse(raw);
        const targetOrder = orders.find(o => o.id === orderId);

        if (targetOrder) {
          targetOrder.status = newStatus;
          fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf8');
          return sendJson(res, 200, { success: true, order: targetOrder });
        } else {
          return sendJson(res, 404, { error: 'Buyurtma topilmadi' });
        }
      } catch (e) {
        return sendJson(res, 500, { error: 'Holatni yangilab boʻlmadi' });
      }
    }
  }

  // 4. Rasm yuklash API (/api/upload)
  if (pathname === '/api/upload' && req.method === 'POST') {
    try {
      const { filename, data } = await readJsonBody(req);
      if (!data) {
        return sendJson(res, 400, { error: 'Rasm maʼlumoti (base64) topilmadi' });
      }

      // Base64 maʼlumotni parslash
      const matches = data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      let buffer;
      let extension = '.jpg';

      if (matches && matches.length === 3) {
        const mime = matches[1];
        if (mime.includes('png')) extension = '.png';
        else if (mime.includes('webp')) extension = '.webp';
        else if (mime.includes('svg')) extension = '.svg';
        buffer = Buffer.from(matches[2], 'base64');
      } else {
        buffer = Buffer.from(data, 'base64');
        if (filename && path.extname(filename)) {
          extension = path.extname(filename).toLowerCase();
        }
      }

      const uploadDir = path.join(PUBLIC_DIR, 'img', 'uploads');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const uniqueName = `product-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}${extension}`;
      const filePath = path.join(uploadDir, uniqueName);

      fs.writeFileSync(filePath, buffer);
      const publicUrl = `img/uploads/${uniqueName}`;

      return sendJson(res, 200, { success: true, url: publicUrl });
    } catch (e) {
      console.error('Rasm yuklashda xatolik:', e);
      return sendJson(res, 500, { error: 'Rasmni saqlashda server xatoligi yuz berdi' });
    }
  }

  // =========================================================================
  // STATIK FAYLLAR
  // =========================================================================
  if (pathname === '/') {
    pathname = '/index.html';
  }

  const safePath = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
  const filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403 Taqiqlangan');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Sahifa topilmadi');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Access-Control-Allow-Origin': '*'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

function startServer(port) {
  server.removeAllListeners('error');
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} band. Port ${port + 1} tekshirilmoqda...`);
      startServer(port + 1);
    } else {
      console.error('Server xatoligi:', err);
    }
  });

  server.listen(port, () => {
    console.log(`Hulkaroy serveri ishlamoqda: http://localhost:${port}`);
  });
}

startServer(DEFAULT_PORT);
