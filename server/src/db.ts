import { hashPassword } from './auth.js';
import { seedAllProvincesCatalog } from './seedAllProvinces.js';

export interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ meta: { changes: number; last_row_id?: number } }>;
}

export interface D1Database {
  prepare(sql: string): D1Statement;
  exec(sql: string): Promise<unknown>;
  batch(statements: D1Statement[]): Promise<Array<{ meta: { changes: number; last_row_id?: number } }>>;
}

export interface BatchOperation {
  sql: string;
  args?: unknown[];
}

interface LocalDatabase {
  prepare(sql: string): any;
  exec(sql: string): unknown;
}

let d1: D1Database | null = null;
let local: LocalDatabase | null = null;

export function setD1Database(database: D1Database): void {
  d1 = database;
}

async function openLocalDatabase(): Promise<LocalDatabase> {
  if (local) return local;
  const [fs, path, sqlite] = await Promise.all([
    import('node:fs'), import('node:path'), import('node:sqlite'),
  ]);
  const dataDir = path.resolve(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  local = new sqlite.DatabaseSync(path.join(dataDir, 'museum.db')) as unknown as LocalDatabase;
  return local;
}

export const db = {
  prepare(sql: string) {
    if (!d1) {
      if (!local) throw new Error('Database belum siap.');
      return local.prepare(sql);
    }
    const statement = d1.prepare(sql);
    return {
      get: async (...args: unknown[]) => (args.length ? statement.bind(...args) : statement).first(),
      all: async (...args: unknown[]) => (await (args.length ? statement.bind(...args) : statement).all()).results,
      run: async (...args: unknown[]) => {
        const result = await (args.length ? statement.bind(...args) : statement).run();
        return { changes: result.meta.changes, lastInsertRowid: result.meta.last_row_id ?? 0 };
      },
    };
  },
  async exec(sql: string) {
    if (d1 && /^(BEGIN|COMMIT|ROLLBACK)\b/i.test(sql.trim())) return;
    if (d1) return d1.exec(sql);
    return (await openLocalDatabase()).exec(sql);
  },
};

export async function runBatch(operations: BatchOperation[]) {
  if (d1) {
    const statements = operations.map(({ sql, args = [] }) => {
      const statement = d1!.prepare(sql);
      return args.length ? statement.bind(...args) : statement;
    });
    return d1.batch(statements);
  }
  const localDb = await openLocalDatabase();
  localDb.exec('BEGIN IMMEDIATE');
  try {
    const results = operations.map(({ sql, args = [] }) => {
      const result = localDb.prepare(sql).run(...args);
      return {
        meta: {
          changes: Number(result.changes ?? 0),
          last_row_id: Number(result.lastInsertRowid ?? 0),
        },
      };
    });
    localDb.exec('COMMIT');
    return results;
  } catch (error) {
    localDb.exec('ROLLBACK');
    throw error;
  }
}

export async function initDatabase(): Promise<void> {
  if (!d1) await openLocalDatabase();
  const schema = `
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'visitor',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS artifacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      island_id TEXT NOT NULL,
      province_id TEXT NOT NULL,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      model_url TEXT,
      image_url TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      target_type TEXT NOT NULL,
      target_id TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, target_type, target_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      author_name TEXT NOT NULL,
      target_type TEXT NOT NULL,
      target_id TEXT NOT NULL,
      message TEXT NOT NULL,
      rating INTEGER CHECK (rating >= 1 AND rating <= 5),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS analytics_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_type TEXT NOT NULL,
      target_id TEXT NOT NULL,
      user_id INTEGER,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS cart_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      product_id INTEGER,
      product_name TEXT NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, product_name),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      product_name TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Diproses',
      total_amount INTEGER NOT NULL DEFAULT 0,
      payment_status TEXT NOT NULL DEFAULT 'unpaid',
      payment_method TEXT DEFAULT 'simulation',
      customer_name TEXT,
      shipping_address TEXT,
      notes TEXT,
      checkout_id TEXT UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      description TEXT
    );

    CREATE TABLE IF NOT EXISTS sellers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      location TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      seller_id INTEGER NOT NULL,
      category_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      slug TEXT UNIQUE,
      description TEXT NOT NULL,
      price INTEGER NOT NULL DEFAULT 0,
      stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
      source_type TEXT NOT NULL CHECK (source_type IN ('internal', 'shopee')),
      shopee_url TEXT,
      image_url TEXT,
      region TEXT,
      province_id TEXT,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS product_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL,
      image_url TEXT NOT NULL,
      is_primary INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      product_id INTEGER,
      product_name TEXT NOT NULL,
      price INTEGER NOT NULL DEFAULT 0,
      quantity INTEGER NOT NULL DEFAULT 1,
      subtotal INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS artifact_products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      artifact_id TEXT NOT NULL,
      product_id INTEGER NOT NULL,
      UNIQUE(artifact_id, product_id),
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS visited_provinces (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      province_id TEXT NOT NULL,
      visited_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, province_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `;
  if (d1) {
    const d1Schema = schema
      .replace('PRAGMA foreign_keys = ON;', '')
      .split(';')
      .map((statement) => statement.trim())
      .filter(Boolean);
    await d1.batch(d1Schema.map((statement) => d1!.prepare(statement)));
  } else {
    await db.exec(schema);
  }
  await db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_products_slug ON products(slug)');

  if (!d1) await runSafeMigrations();
  await seedInitialData();
}

async function ensureColumn(tableName: string, columnName: string, columnDef: string): Promise<void> {
  const cols = await db.prepare(`PRAGMA table_info(${tableName})`).all() as Array<{ name: string }>;
  if (!cols.some((c) => c.name === columnName)) {
    await db.exec(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${columnDef}`);
  }
}

async function runSafeMigrations(): Promise<void> {
  await ensureColumn('cart_items', 'product_id', 'INTEGER');
  await ensureColumn('products', 'province_id', 'TEXT');
  await ensureColumn('products', 'slug', 'TEXT');
  await db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_products_slug ON products(slug)');
  await ensureColumn('orders', 'total_amount', 'INTEGER NOT NULL DEFAULT 0');
  await ensureColumn('orders', 'payment_status', "TEXT NOT NULL DEFAULT 'unpaid'");
  await ensureColumn('orders', 'payment_method', "TEXT DEFAULT 'simulation'");
  await ensureColumn('orders', 'customer_name', 'TEXT');
  await ensureColumn('orders', 'shipping_address', 'TEXT');
  await ensureColumn('orders', 'notes', 'TEXT');
  await ensureColumn('orders', 'checkout_id', 'TEXT');
}

async function seedInitialData(): Promise<void> {
  const adminExists = await db
    .prepare('SELECT id FROM users WHERE email = ?')
    .get('admin@cultureverse.id');

  // Keep the demo-only admin account local; never publish its default password to a hosted DB.
  if (!adminExists && !d1) {
    await db.prepare(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)'
    ).run('Kurator Museum', 'admin@cultureverse.id', hashPassword('admin123'), 'admin');
  }

  const artifactCount = await db
    .prepare('SELECT COUNT(*) as count FROM artifacts')
    .get() as { count: number };

  if (artifactCount.count === 0) {
    const insertArtifact = await db.prepare(`
      INSERT INTO artifacts (island_id, province_id, category, title, description, model_url, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const sampleArtifacts = [
      ['jawa', 'dki-jakarta', 'art', 'Ondel-Ondel Betawi', 'Boneka raksasa tradisional Betawi yang melambangkan penolak bala dan penjaga kampung.', null, null],
      ['sumatera', 'sumatera-barat', 'food', 'Rendang Minangkabau', 'Masakan daging kaya rempah yang dimasak perlahan dengan santan hingga kering dan tahan lama.', null, null],
      ['papua', 'papua', 'art', 'Ukiran Asmat', 'Karya seni ukir kayu suku Asmat yang sarat makna spiritual dan penghormatan kepada leluhur.', null, null],
      ['sulawesi', 'sulawesi-selatan', 'product', 'Perahu Pinisi', 'Kapal layar tradisional khas suku Bugis-Makassar yang diakui UNESCO sebagai warisan budaya.', null, null],
      ['kalimantan', 'kalimantan-timur', 'product', 'Manik-Manik Dayak', 'Kerajinan tangan manik-manik khas Dayak dengan motif simbolis status sosial dan alam.', null, null],
    ];

    for (const item of sampleArtifacts) {
      await insertArtifact.run(...item);
    }
  }

  await seedMarketplaceData();
}

async function seedMarketplaceData(): Promise<void> {
  const catCount = await db.prepare('SELECT COUNT(*) as count FROM categories').get() as { count: number };
  if (catCount.count === 0) {
    const insertCat = await db.prepare('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)');
    const cats = [
      ['Batik & Tenun', 'batik-tenun', 'Kain batik tulis, songket, dan tenun ikat tradisional Nusantara.'],
      ['Kriya & Pusaka', 'kriya-pusaka', 'Ukiran kayu, wayang kulit, keris hias, dan kerajinan etnik.'],
      ['Busana Adat', 'busana-adat', 'Pakaian tradisional dan aksesori busana daerah Indonesia.'],
      ['Kuliner Nusantara', 'kuliner', 'Kopi, rempah, dan kudapan khas UMKM daerah Indonesia.'],
      ['Alat Musik & Miniatur', 'musik-miniatur', 'Miniatur rumah adat, instrumen gamelan, dan suvenir museum.']
    ];
    for (const c of cats) await insertCat.run(...c);
  }

  const sellerCount = await db.prepare('SELECT COUNT(*) as count FROM sellers').get() as { count: number };
  if (sellerCount.count === 0) {
    const insertSeller = await db.prepare('INSERT INTO sellers (name, description, location) VALUES (?, ?, ?)');
    const sellers = [
      ['Paguyuban Pembatik Giriloyo', 'Sentra batik tulis pewarna alami generasi ke-4.', 'Bantul, D.I. Yogyakarta'],
      ['Sanggar Tenun Tangga Buntung', 'Penenun songket benang emas warisan Sriwijaya.', 'Palembang, Sumatera Selatan'],
      ['Kriya Ukir & Wayang Nusantara', 'Pengrajin wayang kulit tatahan halus dan keris suvenir.', 'Surakarta, Jawa Tengah'],
      ['UMKM Borneo & Sulawesi Heritage', 'Manik-manik Dayak, tenun Ulap Doyo, dan miniatur Pinisi.', 'Samarinda & Makassar']
    ];
    for (const s of sellers) await insertSeller.run(...s);
  }

  const prodCount = await db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
  if (prodCount.count === 0) {
    const cats = await db.prepare('SELECT id, slug FROM categories').all() as Array<{ id: number; slug: string }>;
    const catBySlug = new Map(cats.map((c) => [c.slug, c.id]));
    const sellers = await db.prepare('SELECT id FROM sellers ORDER BY id ASC').all() as Array<{ id: number }>;
    const s1 = sellers[0]?.id ?? 1;
    const s2 = sellers[1]?.id ?? 1;
    const s3 = sellers[2]?.id ?? 1;
    const s4 = sellers[3]?.id ?? 1;

    const insertProd = await db.prepare(`
      INSERT INTO products (seller_id, category_id, name, description, price, stock, source_type, shopee_url, image_url, region, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    const insertImg = await db.prepare('INSERT INTO product_images (product_id, image_url, is_primary) VALUES (?, ?, 1)');
    const linkArtifact = await db.prepare('INSERT OR IGNORE INTO artifact_products (artifact_id, product_id) VALUES (?, ?)');

    const seedItems = [
      {
        sellerId: s1,
        catId: await catBySlug.get('batik-tenun') ?? 1,
        name: 'Selendang Batik Tulis Parang Sogan',
        description: 'Batik tulis tangan halus menggunakan canting tembaga dengan pewarna alami sogan khas Keraton Yogyakarta.',
        price: 485000,
        stock: 12,
        sourceType: 'internal',
        shopeeUrl: null,
        imageUrl: 'https://images.unsplash.com/photo-1628149455678-16f37bc392f4?auto=format&fit=crop&w=800&q=80',
        region: 'Jawa',
        artifacts: ['ornamen-batik', 'batik']
},
      {
        sellerId: s2,
        catId: await catBySlug.get('batik-tenun') ?? 1,
        name: 'Kain Songket Palembang Benang Emas',
        description: 'Kain tenun tangan tradisional Palembang dengan motif Lepus berhias benang emas berkilau.',
        price: 1250000,
        stock: 5,
        sourceType: 'internal',
        shopeeUrl: null,
        imageUrl: 'https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&fit=crop&w=800&q=80',
        region: 'Sumatra',
        artifacts: ['rumah-adat', 'rumah-gadang']
},
      {
        sellerId: s3,
        catId: await catBySlug.get('kriya-pusaka') ?? 2,
        name: 'Miniatur Wayang Kulit Gunungan Prada',
        description: 'Tatahan kulit kerbau asli dengan sunggingan prada emas 24k, lengkap dengan dudukan kayu jati.',
        price: 360000,
        stock: 9,
        sourceType: 'internal',
        shopeeUrl: null,
        imageUrl: 'https://images.unsplash.com/photo-1584972191378-d70853fc47fc?auto=format&fit=crop&w=800&q=80',
        region: 'Jawa',
        artifacts: ['wayang-kulit', 'wayang']
},
      {
        sellerId: s4,
        catId: await catBySlug.get('musik-miniatur') ?? 5,
        name: 'Miniatur Perahu Pinisi Bugis-Makassar',
        description: 'Replika kapal layar legendaris Nusantara buatan tangan pengrajin Bulukumba dari kayu ulin dan jati.',
        price: 420000,
        stock: 7,
        sourceType: 'internal',
        shopeeUrl: null,
        imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
        region: 'Sulawesi',
        artifacts: ['tongkonan']
},
      {
        sellerId: s4,
        catId: await catBySlug.get('kriya-pusaka') ?? 2,
        name: 'Kalung & Tas Manik-Manik Dayak Kalimantan',
        description: 'Kerajinan manik khas suku Dayak Kalimantan Timur dengan motif flora pelindung.',
        price: 195000,
        stock: 15,
        sourceType: 'internal',
        shopeeUrl: null,
        imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80',
        region: 'Kalimantan',
        artifacts: ['topeng']
},
      {
        sellerId: s3,
        catId: await catBySlug.get('musik-miniatur') ?? 5,
        name: 'Miniatur Rumah Gadang Ukiran Kayu',
        description: 'Dekorasi meja miniatur arsitektur Minangkabau dengan atap gonjong berlapis warna emas.',
        price: 275000,
        stock: 10,
        sourceType: 'internal',
        shopeeUrl: null,
        imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
        region: 'Sumatra',
        artifacts: ['rumah-adat', 'rumah-gadang']
},
      {
        sellerId: s1,
        catId: await catBySlug.get('busana-adat') ?? 3,
        name: 'Blangkon & Beskap Batik Solo (Shopee Official)',
        description: 'Set busana adat Jawa lengkap dengan jahitan halus untuk acara resmi dan pameran budaya. Tersedia melalui mitra Shopee.',
        price: 325000,
        stock: 20,
        sourceType: 'shopee',
        shopeeUrl: 'https://shopee.co.id/search?keyword=beskap+batik+solo',
        imageUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80',
        region: 'Jawa',
        artifacts: ['traditional-attire', 'keris']
},
      {
        sellerId: s4,
        catId: await catBySlug.get('kuliner') ?? 4,
        name: 'Kopi Arabika Gayo & Toraja Gift Box (Shopee)',
        description: 'Paket kopi single-origin Nusantara sangrai medium-dark langsung dari koperasi petani Aceh & Toraja via Shopee.',
        price: 165000,
        stock: 30,
        sourceType: 'shopee',
        shopeeUrl: 'https://shopee.co.id/search?keyword=kopi+gayo+toraja+gift+box',
        imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
        region: 'Sumatra & Sulawesi',
        artifacts: ['gamelan']
},
      {
        sellerId: s4,
        catId: await catBySlug.get('batik-tenun') ?? 1,
        name: 'Syal Tenun Ikat Sumba Pewarna Alam (Shopee)',
        description: 'Syal tenun ikat tradisional NTT dengan motif kuda Sumba dari pewarna alami akar mengkudu.',
        price: 290000,
        stock: 14,
        sourceType: 'shopee',
        shopeeUrl: 'https://shopee.co.id/search?keyword=tenun+ikat+sumba',
        imageUrl: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80',
        region: 'Bali & Nusa Tenggara',
        artifacts: ['traditional-attire']
}
    ];

    for (const item of seedItems) {
      const res = await insertProd.run(
        item.sellerId,
        item.catId,
        item.name,
        item.description,
        item.price,
        item.stock,
        item.sourceType,
        item.shopeeUrl,
        item.imageUrl,
        item.region
      );
      const prodId = Number(res.lastInsertRowid);
      await insertImg.run(prodId, item.imageUrl);
      for (const artId of item.artifacts) {
        await linkArtifact.run(artId, prodId);
}
    }
  }

  // Pastikan produk yang sudah ada memiliki province_id dan tambahkan produk Sumatera Barat & Jawa Tengah jika belum ada
  const existingMissingProv = await db
    .prepare("SELECT COUNT(*) as count FROM products WHERE province_id IS NULL OR province_id = ''")
    .get() as { count: number };

  if (existingMissingProv.count > 0) {
    const provMap: Array<[string, string]> = [
      ['%Batik Tulis Parang%', 'diy'],
      ['%Songket Palembang%', 'sumsel'],
      ['%Wayang Kulit%', 'jateng'],
      ['%Pinisi%', 'sulsel'],
      ['%Dayak%', 'kaltim'],
      ['%Rumah Gadang%', 'sumbar'],
      ['%Beskap Batik Solo%', 'jateng'],
      ['%Kopi Arabika Gayo%', 'aceh'],
      ['%Tenun Ikat Sumba%', 'bali-nusa-tenggara']
    ];
    const upd = await db.prepare('UPDATE products SET province_id = ? WHERE name LIKE ? AND (province_id IS NULL OR province_id = \'\')');
    for (const [pattern, provId] of provMap) {
      await upd.run(provId, pattern);
    }
  }

  // Tambahkan produk pelengkap Sumatera Barat & Jawa Tengah agar Explore-to-Unlock lengkap (internal + Shopee)
  const sumbarCount = await db.prepare("SELECT COUNT(*) as c FROM products WHERE province_id = 'sumbar'").get() as { c: number };
  if (sumbarCount.c < 2) {
    const cats = await db.prepare('SELECT id, slug FROM categories').all() as Array<{ id: number; slug: string }>;
    const catBySlug = new Map(cats.map((c) => [c.slug, c.id]));
    const sellers = await db.prepare('SELECT id FROM sellers ORDER BY id ASC').all() as Array<{ id: number }>;
    const s2 = sellers[1]?.id ?? 1;
    const insertExtra = await db.prepare(`
      INSERT INTO products (seller_id, category_id, name, description, price, stock, source_type, shopee_url, image_url, region, province_id, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    await insertExtra.run(
      s2,
      await catBySlug.get('batik-tenun') ?? 1,
      'Songket Pandai Sikek Minangkabau',
      'Kain songket tenun tangan asli Nagari Pandai Sikek, Sumatera Barat dengan motif benang emas tradisional.',
      1150000,
      6,
      'internal',
      null,
      'https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&fit=crop&w=800&q=80',
      'Sumatera Barat',
      'sumbar'
    );
    await insertExtra.run(
      s2,
      await catBySlug.get('kuliner') ?? 4,
      'Rendang Kering & Bumbu Padang Asli (Shopee)',
      'Paket rendang daging kemasan vakum dan bumbu rempah khas Sumatera Barat dari mitra UMKM Shopee.',
      145000,
      25,
      'shopee',
      'https://shopee.co.id/search?keyword=rendang+padang+asli',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      'Sumatera Barat',
      'sumbar'
    );
  }

  // Seed katalog produk budaya & UMKM untuk seluruh 33 provinsi (idempotent)
  await seedAllProvincesCatalog(db);
}
