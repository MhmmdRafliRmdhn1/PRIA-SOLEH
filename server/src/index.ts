import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';
import { db, runBatch } from './db.js';
import {
  hashPassword,
  verifyPassword,
  signToken,
  requireAuth,
  optionalAuth,
  requireAdmin,
  type AuthenticatedRequest,
} from './auth.js';

const app = express();

app.use(cors());
app.use(express.json());

// Root info
app.get('/', async (_req, res) => {
  res.json({
    message: 'CultureVerse Museum Backend API is running.',
    frontend: 'http://localhost:5173',
    health: '/api/health',
  });
});

// Health check
app.get('/api/health', async (_req, res) => {
  res.json({ status: 'ok', service: 'cultureverse-museum-server' });
});

// ==================== AUTH ====================
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!name || !email || !password || String(password).length < 6) {
    res.status(400).json({ error: 'Nama, email, dan password (min 6 karakter) wajib diisi.' });
    return;
  }

  const existing = await db.prepare('SELECT id FROM users WHERE email = ?').get(String(email).toLowerCase());
  if (existing) {
    res.status(409).json({ error: 'Email sudah terdaftar.' });
    return;
  }

  const result = await db
    .prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)')
    .run(String(name).trim(), String(email).toLowerCase().trim(), hashPassword(String(password)), 'visitor');

  const userId = Number(result.lastInsertRowid);
  const token = signToken({ userId, email: String(email).toLowerCase(), name: String(name).trim(), role: 'visitor' });

  res.status(201).json({
    token,
    user: { id: userId, name: String(name).trim(), email: String(email).toLowerCase(), role: 'visitor' },
  });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    res.status(400).json({ error: 'Email dan password wajib diisi.' });
    return;
  }

  const user = await db
    .prepare('SELECT id, name, email, password_hash, role FROM users WHERE email = ?')
    .get(String(email).toLowerCase().trim()) as
    | { id: number; name: string; email: string; password_hash: string; role: 'visitor' | 'admin' }
    | undefined;

  if (!user || !verifyPassword(String(password), user.password_hash)) {
    res.status(401).json({ error: 'Email atau password salah.' });
    return;
  }

  const token = signToken({ userId: user.id, email: user.email, name: user.name, role: user.role });
  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

app.get('/api/auth/me', requireAuth, async (req: AuthenticatedRequest, res) => {
  res.json({ user: req.user });
});

// ==================== ARTIFACTS (CMS) ====================
app.get('/api/artifacts', async (req, res) => {
  const { island_id, province_id, category } = req.query;
  const conditions: string[] = [];
  const params: string[] = [];

  if (island_id) {
    conditions.push('island_id = ?');
    params.push(String(island_id));
  }
  if (province_id) {
    conditions.push('province_id = ?');
    params.push(String(province_id));
  }
  if (category) {
    conditions.push('category = ?');
    params.push(String(category));
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = await db.prepare(`SELECT * FROM artifacts ${whereClause} ORDER BY id DESC`).all(...params);
  res.json({ artifacts: rows });
});

app.get('/api/artifacts/:id', async (req, res) => {
  const row = await db.prepare('SELECT * FROM artifacts WHERE id = ?').get(Number(req.params.id));
  if (!row) {
    res.status(404).json({ error: 'Artefak tidak ditemukan.' });
    return;
  }
  res.json({ artifact: row });
});

app.post('/api/artifacts', requireAuth, requireAdmin, async (req, res) => {
  const { island_id, province_id, category, title, description, model_url, image_url } = req.body ?? {};
  if (!island_id || !province_id || !category || !title || !description) {
    res.status(400).json({ error: 'island_id, province_id, category, title, dan description wajib diisi.' });
    return;
  }

  const result = await db
    .prepare(
      `INSERT INTO artifacts (island_id, province_id, category, title, description, model_url, image_url)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(island_id, province_id, category, title, description, model_url ?? null, image_url ?? null);

  const created = await db.prepare('SELECT * FROM artifacts WHERE id = ?').get(Number(result.lastInsertRowid));
  res.status(201).json({ artifact: created });
});

app.put('/api/artifacts/:id', requireAuth, requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  const existing = await db.prepare('SELECT * FROM artifacts WHERE id = ?').get(id);
  if (!existing) {
    res.status(404).json({ error: 'Artefak tidak ditemukan.' });
    return;
  }

  const { island_id, province_id, category, title, description, model_url, image_url } = req.body ?? {};
  await db.prepare(
    `UPDATE artifacts
     SET island_id = COALESCE(?, island_id),
         province_id = COALESCE(?, province_id),
         category = COALESCE(?, category),
         title = COALESCE(?, title),
         description = COALESCE(?, description),
         model_url = COALESCE(?, model_url),
         image_url = COALESCE(?, image_url),
         updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    island_id ?? null,
    province_id ?? null,
    category ?? null,
    title ?? null,
    description ?? null,
    model_url ?? null,
    image_url ?? null,
    id
  );

  const updated = await db.prepare('SELECT * FROM artifacts WHERE id = ?').get(id);
  res.json({ artifact: updated });
});

app.delete('/api/artifacts/:id', requireAuth, requireAdmin, async (req, res) => {
  const result = await db.prepare('DELETE FROM artifacts WHERE id = ?').run(Number(req.params.id));
  if (result.changes === 0) {
    res.status(404).json({ error: 'Artefak tidak ditemukan.' });
    return;
  }
  res.json({ deleted: true });
});

// ==================== BOOKMARKS ====================
app.get('/api/bookmarks', requireAuth, async (req: AuthenticatedRequest, res) => {
  const rows = await db
    .prepare('SELECT * FROM bookmarks WHERE user_id = ? ORDER BY created_at DESC')
    .all(req.user!.userId);
  res.json({ bookmarks: rows });
});

app.post('/api/bookmarks', requireAuth, async (req: AuthenticatedRequest, res) => {
  const { target_type, target_id } = req.body ?? {};
  if (!target_type || !target_id) {
    res.status(400).json({ error: 'target_type dan target_id wajib diisi.' });
    return;
  }

  try {
    const result = await db
      .prepare('INSERT INTO bookmarks (user_id, target_type, target_id) VALUES (?, ?, ?)')
      .run(req.user!.userId, String(target_type), String(target_id));
    const created = await db.prepare('SELECT * FROM bookmarks WHERE id = ?').get(Number(result.lastInsertRowid));
    res.status(201).json({ bookmark: created });
  } catch {
    res.status(409).json({ error: 'Item sudah ada di bookmark.' });
  }
});

app.delete('/api/bookmarks/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
  const result = await db
    .prepare('DELETE FROM bookmarks WHERE id = ? AND user_id = ?')
    .run(Number(req.params.id), req.user!.userId);
  if (result.changes === 0) {
    res.status(404).json({ error: 'Bookmark tidak ditemukan.' });
    return;
  }
  res.json({ deleted: true });
});

// ==================== COMMENTS / GUESTBOOK ====================
app.get('/api/comments', async (req, res) => {
  const { target_type, target_id } = req.query;
  const conditions: string[] = [];
  const params: string[] = [];

  if (target_type) {
    conditions.push('target_type = ?');
    params.push(String(target_type));
  }
  if (target_id) {
    conditions.push('target_id = ?');
    params.push(String(target_id));
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = await db.prepare(`SELECT * FROM comments ${whereClause} ORDER BY created_at DESC LIMIT 100`).all(...params);
  res.json({ comments: rows });
});

app.post('/api/comments', optionalAuth, async (req: AuthenticatedRequest, res) => {
  const { author_name, target_type = 'museum', target_id = 'global', message, rating } = req.body ?? {};
  const finalAuthor = req.user?.name || author_name;

  if (!finalAuthor || !message) {
    res.status(400).json({ error: 'author_name dan message wajib diisi.' });
    return;
  }

  const result = await db
    .prepare(
      'INSERT INTO comments (user_id, author_name, target_type, target_id, message, rating) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .run(
      req.user?.userId ?? null,
      String(finalAuthor).trim(),
      String(target_type),
      String(target_id),
      String(message).trim(),
      rating ? Number(rating) : null
    );

  const created = await db.prepare('SELECT * FROM comments WHERE id = ?').get(Number(result.lastInsertRowid));
  res.status(201).json({ comment: created });
});

app.delete('/api/comments/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
  const comment = await db.prepare('SELECT * FROM comments WHERE id = ?').get(Number(req.params.id)) as
    | { id: number; user_id: number | null }
    | undefined;

  if (!comment) {
    res.status(404).json({ error: 'Komentar tidak ditemukan.' });
    return;
  }

  if (comment.user_id !== req.user!.userId && req.user!.role !== 'admin') {
    res.status(403).json({ error: 'Tidak memiliki izin menghapus komentar ini.' });
    return;
  }

  await db.prepare('DELETE FROM comments WHERE id = ?').run(comment.id);
  res.json({ deleted: true });
});

// ==================== VISITED PROVINCES (EXPLORE TO UNLOCK) ====================
app.get('/api/provinces/visited', requireAuth, async (req: AuthenticatedRequest, res) => {
  const rows = await db
    .prepare('SELECT province_id FROM visited_provinces WHERE user_id = ? ORDER BY visited_at ASC')
    .all(req.user!.userId) as Array<{ province_id: string }>;
  res.json({ visited_provinces: rows.map((r) => r.province_id) });
});

app.post('/api/provinces/visit', requireAuth, async (req: AuthenticatedRequest, res) => {
  const raw = req.body?.province_id ?? req.body?.province_ids;
  const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
  const validIds = list.map((x) => String(x).trim()).filter(Boolean);
  if (validIds.length === 0) {
    res.status(400).json({ error: 'province_id wajib diisi.' });
    return;
  }

  const insert = await db.prepare('INSERT OR IGNORE INTO visited_provinces (user_id, province_id) VALUES (?, ?)');
  for (const pid of validIds) {
    await insert.run(req.user!.userId, pid);
  }

  const rows = await db
    .prepare('SELECT province_id FROM visited_provinces WHERE user_id = ? ORDER BY visited_at ASC')
    .all(req.user!.userId) as Array<{ province_id: string }>;
  res.status(201).json({ visited_provinces: rows.map((r) => r.province_id) });
});

// ==================== CART & ORDERS ====================
app.get('/api/cart', requireAuth, async (req: AuthenticatedRequest, res) => {
  const items = await db
    .prepare(
      `SELECT c.id, c.product_id, c.product_name, c.quantity, c.created_at,
              COALESCE(p.price, 0) as price,
              COALESCE(p.stock, 99) as stock,
              p.image_url,
              COALESCE(p.source_type, 'internal') as source_type,
              COALESCE(p.is_active, 1) as is_active
       FROM cart_items c
       LEFT JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?
       ORDER BY c.created_at DESC`
    )
    .all(req.user!.userId) as Array<{
    id: number;
    product_id: number | null;
    product_name: string;
    quantity: number;
    price: number;
    stock: number;
    image_url: string | null;
    source_type: string;
    is_active: number;
  }>;

  const enriched = items.map((it) => ({
    ...it,
    subtotal: it.price * it.quantity,
  }));
  const count = enriched.reduce((sum, item) => sum + item.quantity, 0);
  const total_amount = enriched.reduce((sum, item) => sum + item.subtotal, 0);
  res.json({ items: enriched, count, total_amount });
});

app.post('/api/cart', requireAuth, async (req: AuthenticatedRequest, res) => {
  const { product_id, product_name, quantity = 1 } = req.body ?? {};
  const qty = Number(quantity);
  if (!Number.isInteger(qty) || qty < 1 || qty > 100) {
    res.status(400).json({ error: 'Jumlah pembelian tidak valid (minimal 1).' });
    return;
  }

  let prod:
    | {
        id: number;
        name: string;
        price: number;
        stock: number;
        source_type: string;
        province_id: string | null;
        is_active: number;
      }
    | undefined;

  if (product_id !== undefined && product_id !== null) {
    prod = await db
      .prepare('SELECT id, name, price, stock, source_type, province_id, is_active FROM products WHERE id = ?')
      .get(Number(product_id)) as typeof prod;
    if (!prod) {
      res.status(404).json({ error: 'Produk tidak ditemukan.' });
      return;
    }
  } else if (product_name && String(product_name).trim()) {
    prod = await db
      .prepare('SELECT id, name, price, stock, source_type, province_id, is_active FROM products WHERE LOWER(name) = LOWER(?)')
      .get(String(product_name).trim()) as typeof prod;
  } else {
    res.status(400).json({ error: 'product_id atau product_name wajib diisi.' });
    return;
  }

  if (prod) {
    if (prod.source_type === 'shopee') {
      res.status(400).json({ error: 'Produk Shopee tidak dapat dimasukkan ke keranjang internal CultureVerse.' });
      return;
    }
    if (prod.is_active !== 1) {
      res.status(400).json({ error: 'Produk sedang tidak aktif.' });
      return;
    }
    if (prod.province_id) {
      const visited = await db
        .prepare('SELECT id FROM visited_provinces WHERE user_id = ? AND province_id = ?')
        .get(req.user!.userId, prod.province_id);
      if (!visited) {
        res.status(403).json({
          error: 'Kunjungi provinsi terkait terlebih dahulu di museum 3D untuk membuka akses pembelian produk ini.'
        });
        return;
      }
    }

    const existing = await db
      .prepare('SELECT id, quantity FROM cart_items WHERE user_id = ? AND (product_id = ? OR product_name = ?)')
      .get(req.user!.userId, prod.id, prod.name) as { id: number; quantity: number } | undefined;

    const newQty = (existing?.quantity ?? 0) + qty;
    if (newQty > prod.stock) {
      res.status(400).json({ error: `Stok tidak mencukupi. Sisa stok: ${prod.stock}.` });
      return;
    }

    if (existing) {
      await db.prepare('UPDATE cart_items SET quantity = ?, product_id = ? WHERE id = ?').run(newQty, prod.id, existing.id);
    } else {
      await db.prepare('INSERT INTO cart_items (user_id, product_id, product_name, quantity) VALUES (?, ?, ?, ?)').run(
        req.user!.userId,
        prod.id,
        prod.name,
        qty
      );
    }
  } else {
    const name = String(product_name).trim();
    await db.prepare(
      `INSERT INTO cart_items (user_id, product_name, quantity)
       VALUES (?, ?, ?)
       ON CONFLICT(user_id, product_name) DO UPDATE SET quantity = quantity + excluded.quantity`
    ).run(req.user!.userId, name, qty);
  }

  const row = await db
    .prepare('SELECT COALESCE(SUM(quantity), 0) as count FROM cart_items WHERE user_id = ?')
    .get(req.user!.userId) as { count: number };

  res.status(201).json({ count: row.count });
});

app.put('/api/cart/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
  const qty = Number(req.body?.quantity);
  if (!Number.isInteger(qty) || qty < 1 || qty > 100) {
    res.status(400).json({ error: 'Jumlah harus bilangan bulat minimal 1.' });
    return;
  }

  const item = await db
    .prepare('SELECT id, product_id FROM cart_items WHERE id = ? AND user_id = ?')
    .get(Number(req.params.id), req.user!.userId) as { id: number; product_id: number | null } | undefined;

  if (!item) {
    res.status(404).json({ error: 'Item keranjang tidak ditemukan.' });
    return;
  }

  if (item.product_id) {
    const prod = await db
      .prepare('SELECT stock, is_active, source_type FROM products WHERE id = ?')
      .get(item.product_id) as { stock: number; is_active: number; source_type: string } | undefined;
    if (!prod || prod.is_active !== 1 || prod.source_type !== 'internal') {
      res.status(400).json({ error: 'Produk tidak tersedia.' });
      return;
    }
    if (qty > prod.stock) {
      res.status(400).json({ error: `Stok tersisa hanya ${prod.stock}.` });
      return;
    }
  }

  await db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?').run(qty, item.id, req.user!.userId);
  res.json({ updated: true, quantity: qty });
});

app.delete('/api/cart/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
  const result = await db
    .prepare('DELETE FROM cart_items WHERE id = ? AND user_id = ?')
    .run(Number(req.params.id), req.user!.userId);
  if (result.changes === 0) {
    res.status(404).json({ error: 'Item keranjang tidak ditemukan.' });
    return;
  }
  res.json({ deleted: true });
});

app.get('/api/orders', requireAuth, async (req: AuthenticatedRequest, res) => {
  const orders = await db
    .prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC, id DESC')
    .all(req.user!.userId) as Array<Record<string, unknown>>;

  const getItems = await db.prepare('SELECT * FROM order_items WHERE order_id = ?');
  const enriched = await Promise.all(orders.map(async (o) => ({
    ...o,
    items: await getItems.all(Number(o.id)),
  })));
  res.json({ orders: enriched });
});

app.get('/api/orders/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
  const order = await db
    .prepare('SELECT * FROM orders WHERE id = ? AND user_id = ?')
    .get(Number(req.params.id), req.user!.userId) as Record<string, unknown> | undefined;

  if (!order) {
    res.status(404).json({ error: 'Pesanan tidak ditemukan.' });
    return;
  }

  const items = await db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(Number(order.id));
  res.json({ order: { ...order, items } });
});

app.post('/api/orders', requireAuth, async (req: AuthenticatedRequest, res) => {
  const { customer_name, shipping_address, notes, items: bodyItems, product_name } = req.body ?? {};

  // Fallback legacy single-item order (e.g., direct Buy button in InfoPanel)
  if (!bodyItems && product_name && String(product_name).trim()) {
    const legacyName = String(product_name).trim();
    const matchedProd = await db
      .prepare('SELECT id, name, price, stock, source_type, is_active FROM products WHERE LOWER(name) = LOWER(?)')
      .get(legacyName) as
      | { id: number; name: string; price: number; stock: number; source_type: string; is_active: number }
      | undefined;

    if (matchedProd) {
      if (matchedProd.source_type === 'shopee') {
        res.status(400).json({ error: 'Produk Shopee harus dibeli melalui halaman Shopee.' });
        return;
      }
      if (matchedProd.is_active !== 1 || matchedProd.stock < 1) {
        res.status(400).json({ error: 'Produk tidak aktif atau stok habis.' });
        return;
      }
      try {
        const checkoutId = randomUUID();
        const batch = await runBatch([
          {
            sql: "UPDATE products SET stock = stock - 1, updated_at = datetime('now') WHERE id = ?",
            args: [matchedProd.id],
          },
          {
            sql: `INSERT INTO orders (user_id, product_name, status, total_amount, payment_status, payment_method, customer_name, checkout_id)
                  VALUES (?, ?, 'pending', ?, 'unpaid', 'simulation', ?, ?)`,
            args: [req.user!.userId, matchedProd.name, matchedProd.price, req.user!.name, checkoutId],
          },
          {
            sql: `INSERT INTO order_items (order_id, product_id, product_name, price, quantity, subtotal)
                  SELECT id, ?, ?, ?, 1, ? FROM orders WHERE checkout_id = ?`,
            args: [matchedProd.id, matchedProd.name, matchedProd.price, matchedProd.price, checkoutId],
          },
        ]);
        const orderId = Number(batch[1]?.meta.last_row_id);
        const created = await db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
        res.status(201).json({ order: created });
      } catch (err) {
        throw err;
      }
      return;
    }

    const r = await db
      .prepare(
        `INSERT INTO orders (user_id, product_name, status, total_amount, payment_status, payment_method, customer_name)
         VALUES (?, ?, 'pending', 0, 'unpaid', 'simulation', ?)`
      )
      .run(req.user!.userId, legacyName, req.user!.name);
    const created = await db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(r.lastInsertRowid));
    res.status(201).json({ order: created });
    return;
  }

  // Checkout dari keranjang internal atau daftar items
  const cartRows = Array.isArray(bodyItems) && bodyItems.length > 0
    ? (bodyItems as Array<{ product_id: number; quantity: number }>)
    : (db
        .prepare('SELECT product_id, product_name, quantity FROM cart_items WHERE user_id = ?')
        .all(req.user!.userId) as Array<{ product_id: number | null; product_name: string; quantity: number }>);

  if (cartRows.length === 0) {
    res.status(400).json({ error: 'Keranjang belanja Anda masih kosong.' });
    return;
  }

  try {
    const validatedItems: Array<{
      productId: number | null;
      name: string;
      price: number;
      quantity: number;
      subtotal: number;
    }> = [];

    for (const row of cartRows) {
      const qty = Number(row.quantity);
      if (!Number.isInteger(qty) || qty < 1) {
        throw new Error('Jumlah item tidak valid.');
      }
      if (!row.product_id) {
        throw new Error('Produk tidak valid untuk checkout marketplace.');
      }
      const prod = await db
        .prepare('SELECT id, name, price, stock, source_type, province_id, is_active FROM products WHERE id = ?')
        .get(Number(row.product_id)) as
        | {
            id: number;
            name: string;
            price: number;
            stock: number;
            source_type: string;
            province_id: string | null;
            is_active: number;
          }
        | undefined;

      if (!prod) {
        throw new Error('Produk tidak ditemukan.');
      }
      if (prod.source_type === 'shopee') {
        throw new Error(`Produk "${prod.name}" adalah produk Shopee dan tidak dapat di-checkout di sini.`);
      }
      if (prod.is_active !== 1) {
        throw new Error(`Produk "${prod.name}" sedang tidak aktif.`);
      }
      if (prod.province_id) {
        const visited = await db
          .prepare('SELECT id FROM visited_provinces WHERE user_id = ? AND province_id = ?')
          .get(req.user!.userId, prod.province_id);
        if (!visited) {
          throw new Error(`Provinsi untuk "${prod.name}" belum dikunjungi.`);
        }
      }
      if (prod.stock < qty) {
        throw new Error(`Stok "${prod.name}" tidak mencukupi (tersisa ${prod.stock}).`);
      }

      validatedItems.push({
        productId: prod.id,
        name: prod.name,
        price: prod.price,
        quantity: qty,
        subtotal: prod.price * qty,
      });
    }

    const totalAmount = validatedItems.reduce((sum, it) => sum + it.subtotal, 0);
    const summaryName =
      validatedItems.length === 1
        ? validatedItems[0].name
        : `${validatedItems[0].name} (+${validatedItems.length - 1} lainnya)`;

    const checkoutId = randomUUID();
    const operations: Array<{ sql: string; args: unknown[] }> = validatedItems.map((it) => ({
      sql: "UPDATE products SET stock = stock - ?, updated_at = datetime('now') WHERE id = ?",
      args: [it.quantity, it.productId],
    }));
    operations.push({
      sql: `INSERT INTO orders (user_id, product_name, status, total_amount, payment_status, payment_method, customer_name, shipping_address, notes, checkout_id)
            VALUES (?, ?, 'pending', ?, 'unpaid', 'simulation', ?, ?, ?, ?)`,
      args: [
        req.user!.userId,
        summaryName,
        totalAmount,
        String(customer_name || req.user!.name).trim(),
        shipping_address ? String(shipping_address).trim() : null,
        notes ? String(notes).trim() : null,
        checkoutId,
      ],
    });
    for (const it of validatedItems) {
      operations.push({
        sql: `INSERT INTO order_items (order_id, product_id, product_name, price, quantity, subtotal)
              SELECT id, ?, ?, ?, ?, ? FROM orders WHERE checkout_id = ?`,
        args: [it.productId, it.name, it.price, it.quantity, it.subtotal, checkoutId],
      });
    }
    if (!Array.isArray(bodyItems) || bodyItems.length === 0) {
      operations.push({
        sql: 'DELETE FROM cart_items WHERE user_id = ?',
        args: [req.user!.userId],
      });
    }

    const batch = await runBatch(operations);
    const orderId = Number(batch[validatedItems.length]?.meta.last_row_id);

    const createdOrder = await db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as Record<string, unknown>;
    const orderItems = await db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
    res.status(201).json({ order: { ...createdOrder, items: orderItems } });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Gagal memproses pesanan.' });
  }
});

// ==================== MARKETPLACE (HYBRID) ====================
function isValidShopeeUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    return host === 'shopee.co.id' || host.endsWith('.shopee.co.id') || host === 'shp.ee';
  } catch {
    return false;
  }
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

app.get('/api/marketplace/artwork/:slugFile', async (req, res) => {
  const slug = String(req.params.slugFile || '').replace(/\.svg$/i, '');
  const prod = await db
    .prepare(
      `SELECT p.name, p.region, c.slug as category_slug, c.name as category_name
       FROM products p
       JOIN categories c ON p.category_id = c.id
       WHERE p.slug = ?`
    )
    .get(slug) as
    | { name: string; region: string | null; category_slug: string; category_name: string }
    | undefined;

  const title = prod?.name ?? 'Karya Budaya Nusantara';
  const region = prod?.region ?? 'Indonesia';
  const category = prod?.category_name ?? 'Warisan Budaya';
  const catSlug = prod?.category_slug ?? 'batik-tenun';

  const palettes: Record<string, { bg1: string; bg2: string; accent: string }> = {
    'batik-tenun': { bg1: '#fdf7e7', bg2: '#eed8a4', accent: '#9c6b08' },
    'kriya-pusaka': { bg1: '#faf4e6', bg2: '#e7cb92', accent: '#7c4d12' },
    'busana-adat': { bg1: '#fff6ea', bg2: '#ebd09a', accent: '#8c3b1e' },
    kuliner: { bg1: '#fdf8ec', bg2: '#e8d49c', accent: '#6b4c14' },
    'musik-miniatur': { bg1: '#fbf5e8', bg2: '#e4c98c', accent: '#8f6200' }
  };
  const pal = palettes[catSlug] ?? palettes['batik-tenun'];

  const titleLines = title.length > 26 ? [title.slice(0, 26), title.slice(26, 52)] : [title, ''];

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="420" viewBox="0 0 600 420">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${pal.bg1}"/>
      <stop offset="100%" stop-color="${pal.bg2}"/>
    </linearGradient>
    <radialGradient id="halo" cx="50%" cy="42%" r="45%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#f2c14e" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="600" height="420" fill="url(#bg)"/>
  <circle cx="300" cy="175" r="165" fill="url(#halo)"/>
  <rect x="18" y="18" width="564" height="384" rx="18" fill="none" stroke="${pal.accent}" stroke-opacity="0.35" stroke-width="2"/>
  <rect x="28" y="28" width="544" height="364" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.5"/>

  <!-- Ornamen Nusantara geometris -->
  <g transform="translate(300,155)" fill="none" stroke="${pal.accent}" stroke-width="2.5" stroke-opacity="0.72">
    <circle cx="0" cy="0" r="64"/>
    <circle cx="0" cy="0" r="46" stroke-dasharray="6 5"/>
    <polygon points="0,-54 16,-16 54,0 16,16 0,54 -16,16 -54,0 -16,-16" fill="${pal.accent}" fill-opacity="0.14"/>
    <circle cx="0" cy="0" r="12" fill="${pal.accent}" fill-opacity="0.8"/>
  </g>

  <text x="300" y="264" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${pal.accent}">
    ${escapeXml(region.toUpperCase())} · ${escapeXml(category.toUpperCase())}
  </text>
  <text x="300" y="298" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-size="22" font-weight="800" fill="#2b2110">
    ${escapeXml(titleLines[0])}
  </text>
  ${
    titleLines[1]
      ? `<text x="300" y="326" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-size="20" font-weight="800" fill="#2b2110">${escapeXml(titleLines[1])}</text>`
      : ''
  }
  <text x="300" y="368" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-size="11.5" font-weight="600" fill="#6e5a36">
    CULTUREVERSE OFFICIAL · KATALOG DEMONSTRASI
  </text>
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(svg);
});

app.get('/api/marketplace/categories', async (_req, res) => {
  const categories = await db.prepare('SELECT * FROM categories ORDER BY id ASC').all();
  res.json({ categories });
});

app.post('/api/marketplace/categories', requireAuth, requireAdmin, async (req, res) => {
  const { name, slug, description } = req.body ?? {};
  if (!name || !String(name).trim()) {
    res.status(400).json({ error: 'Nama kategori wajib diisi.' });
    return;
  }
  const finalSlug = String(slug || name)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  try {
    const r = await db
      .prepare('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)')
      .run(String(name).trim(), finalSlug, description ? String(description).trim() : null);
    const created = await db.prepare('SELECT * FROM categories WHERE id = ?').get(Number(r.lastInsertRowid));
    res.status(201).json({ category: created });
  } catch {
    res.status(409).json({ error: 'Slug kategori sudah digunakan.' });
  }
});

app.get('/api/marketplace/products', optionalAuth, async (req: AuthenticatedRequest, res) => {
  const { category, source_type, region, province_id, artifact_id, search, include_inactive } = req.query;
  const conditions: string[] = [];
  const params: Array<string | number> = [];

  const allowInactive = include_inactive === '1' && req.user?.role === 'admin';
  if (!allowInactive) {
    conditions.push('p.is_active = 1');
  }
  if (category && category !== 'all') {
    conditions.push('(c.slug = ? OR c.id = ?)');
    params.push(String(category), Number(category) || -1);
  }
  if (source_type && source_type !== 'all') {
    conditions.push('p.source_type = ?');
    params.push(String(source_type));
  }
  if (region && region !== 'all') {
    conditions.push('LOWER(p.region) LIKE ?');
    params.push(`%${String(region).toLowerCase()}%`);
  }
  if (province_id && province_id !== 'all') {
    conditions.push('p.province_id = ?');
    params.push(String(province_id));
  }
  if (search && String(search).trim()) {
    const q = `%${String(search).trim().toLowerCase()}%`;
    conditions.push('(LOWER(p.name) LIKE ? OR LOWER(p.description) LIKE ? OR LOWER(s.name) LIKE ?)');
    params.push(q, q, q);
  }
  if (artifact_id) {
    conditions.push('EXISTS (SELECT 1 FROM artifact_products ap WHERE ap.product_id = p.id AND ap.artifact_id = ?)');
    params.push(String(artifact_id));
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const products = await db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug,
              s.name as seller_name, s.location as seller_location
       FROM products p
       JOIN categories c ON p.category_id = c.id
       JOIN sellers s ON p.seller_id = s.id
       ${whereClause}
       ORDER BY p.id DESC`
    )
    .all(...params);

  res.json({ products });
});

app.get('/api/marketplace/products/:id', async (req, res) => {
  const product = await db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug,
              s.name as seller_name, s.description as seller_description, s.location as seller_location
       FROM products p
       JOIN categories c ON p.category_id = c.id
       JOIN sellers s ON p.seller_id = s.id
       WHERE p.id = ?`
    )
    .get(Number(req.params.id));

  if (!product) {
    res.status(404).json({ error: 'Produk tidak ditemukan.' });
    return;
  }

  const images = await db.prepare('SELECT * FROM product_images WHERE product_id = ?').all(Number(req.params.id));
  const artifacts = await db
    .prepare('SELECT artifact_id FROM artifact_products WHERE product_id = ?')
    .all(Number(req.params.id)) as Array<{ artifact_id: string }>;

  res.json({
    product: {
      ...product,
      images,
      artifact_ids: artifacts.map((a) => a.artifact_id),
    },
  });
});

app.post('/api/marketplace/products', requireAuth, requireAdmin, async (req, res) => {
  const {
    seller_id = 1,
    category_id,
    name,
    description,
    price,
    stock = 0,
    source_type,
    shopee_url,
    image_url,
    region,
    is_active = 1,
  } = req.body ?? {};

  if (!category_id || !name || !description || price === undefined || !source_type) {
    res.status(400).json({ error: 'category_id, name, description, price, dan source_type wajib diisi.' });
    return;
  }
  const numPrice = Number(price);
  const numStock = Number(stock);
  if (!Number.isFinite(numPrice) || numPrice < 0 || !Number.isInteger(numStock) || numStock < 0) {
    res.status(400).json({ error: 'Harga dan stok tidak valid.' });
    return;
  }
  if (source_type !== 'internal' && source_type !== 'shopee') {
    res.status(400).json({ error: 'source_type harus internal atau shopee.' });
    return;
  }
  if (source_type === 'shopee' && (!shopee_url || !isValidShopeeUrl(String(shopee_url)))) {
    res.status(400).json({ error: 'URL Shopee tidak valid (harus domain shopee.co.id atau shp.ee).' });
    return;
  }

  const r = await db
    .prepare(
      `INSERT INTO products (seller_id, category_id, name, description, price, stock, source_type, shopee_url, image_url, region, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      Number(seller_id),
      Number(category_id),
      String(name).trim(),
      String(description).trim(),
      Math.round(numPrice),
      numStock,
      source_type,
      source_type === 'shopee' ? String(shopee_url).trim() : null,
      image_url ? String(image_url).trim() : null,
      region ? String(region).trim() : null,
      is_active ? 1 : 0
    );

  const prodId = Number(r.lastInsertRowid);
  if (image_url) {
    await db.prepare('INSERT INTO product_images (product_id, image_url, is_primary) VALUES (?, ?, 1)').run(
      prodId,
      String(image_url).trim()
    );
  }
  const created = await db.prepare('SELECT * FROM products WHERE id = ?').get(prodId);
  res.status(201).json({ product: created });
});

app.put('/api/marketplace/products/:id', requireAuth, requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  const existing = await db.prepare('SELECT * FROM products WHERE id = ?').get(id) as
    | { source_type: string; shopee_url: string | null }
    | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Produk tidak ditemukan.' });
    return;
  }

  const { category_id, name, description, price, stock, source_type, shopee_url, image_url, region, is_active } =
    req.body ?? {};

  const nextSource = source_type ?? existing.source_type;
  const nextShopeeUrl = shopee_url !== undefined ? shopee_url : existing.shopee_url;
  if (nextSource === 'shopee' && (!nextShopeeUrl || !isValidShopeeUrl(String(nextShopeeUrl)))) {
    res.status(400).json({ error: 'URL Shopee tidak valid.' });
    return;
  }
  if (price !== undefined && (!Number.isFinite(Number(price)) || Number(price) < 0)) {
    res.status(400).json({ error: 'Harga tidak valid.' });
    return;
  }
  if (stock !== undefined && (!Number.isInteger(Number(stock)) || Number(stock) < 0)) {
    res.status(400).json({ error: 'Stok tidak valid.' });
    return;
  }

  await db.prepare(
    `UPDATE products
     SET category_id = COALESCE(?, category_id),
         name = COALESCE(?, name),
         description = COALESCE(?, description),
         price = COALESCE(?, price),
         stock = COALESCE(?, stock),
         source_type = COALESCE(?, source_type),
         shopee_url = ?,
         image_url = COALESCE(?, image_url),
         region = COALESCE(?, region),
         is_active = COALESCE(?, is_active),
         updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    category_id ?? null,
    name ?? null,
    description ?? null,
    price !== undefined ? Math.round(Number(price)) : null,
    stock !== undefined ? Number(stock) : null,
    source_type ?? null,
    nextSource === 'shopee' ? String(nextShopeeUrl).trim() : null,
    image_url ?? null,
    region ?? null,
    is_active !== undefined ? (is_active ? 1 : 0) : null,
    id
  );

  const updated = await db.prepare('SELECT * FROM products WHERE id = ?').get(id);
  res.json({ product: updated });
});

app.delete('/api/marketplace/products/:id', requireAuth, requireAdmin, async (req, res) => {
  const result = await db.prepare('DELETE FROM products WHERE id = ?').run(Number(req.params.id));
  if (result.changes === 0) {
    res.status(404).json({ error: 'Produk tidak ditemukan.' });
    return;
  }
  res.json({ deleted: true });
});

// ==================== ANALYTICS ====================
app.post('/api/analytics', optionalAuth, async (req: AuthenticatedRequest, res) => {
  const { event_type, target_id } = req.body ?? {};
  if (!event_type || !target_id) {
    res.status(400).json({ error: 'event_type dan target_id wajib diisi.' });
    return;
  }

  await db.prepare('INSERT INTO analytics_events (event_type, target_id, user_id) VALUES (?, ?, ?)').run(
    String(event_type),
    String(target_id),
    req.user?.userId ?? null
  );

  res.status(201).json({ recorded: true });
});

app.get('/api/analytics/summary', async (_req, res) => {
  const totalVisits = await db
    .prepare("SELECT COUNT(*) as count FROM analytics_events WHERE event_type = 'visit'")
    .get() as { count: number };

  const topTargets = await db
    .prepare(
      `SELECT event_type, target_id, COUNT(*) as views
       FROM analytics_events
       GROUP BY event_type, target_id
       ORDER BY views DESC
       LIMIT 10`
    )
    .all();

  res.json({
    total_visits: totalVisits.count,
    top_targets: topTargets,
  });
});

export { app };
