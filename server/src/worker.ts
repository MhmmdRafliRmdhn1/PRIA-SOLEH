import { httpServerHandler } from 'cloudflare:node';
import { app } from './index.js';
import { initDatabase, setD1Database, type D1Database } from './db.js';

if (!process.env.JWT_SECRET) {
  throw new Error('Set the JWT_SECRET Worker secret before deploying the API.');
}

// Do database setup on the first request, not during module initialization.
// D1 schema creation and catalog seeding can exceed Workers' 1-second startup budget.
let databaseInitialization: Promise<void> | undefined;
app.listen(3000);
const httpHandler = httpServerHandler({ port: 3000 });

export default {
  async fetch(request: Request, workerEnv: { DB: D1Database }): Promise<Response> {
    if (!workerEnv.DB) {
      return Response.json({ error: 'Binding D1 belum tersedia.' }, { status: 503 });
    }

    if (!databaseInitialization) {
      setD1Database(workerEnv.DB);
      databaseInitialization = initDatabase();
    }

    try {
      await databaseInitialization;
      return httpHandler.fetch(request);
    } catch (error) {
      databaseInitialization = undefined;
      console.error('Inisialisasi D1 gagal:', error);
      return Response.json({ error: 'Database sedang disiapkan. Coba lagi sebentar.' }, { status: 503 });
    }
  },
};
