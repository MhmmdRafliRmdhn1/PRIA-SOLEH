import { httpServerHandler } from 'cloudflare:node';
import { env } from 'cloudflare:workers';
import { app } from './index.js';
import { initDatabase, setD1Database } from './db.js';

if (!process.env.JWT_SECRET) {
  throw new Error('Set the JWT_SECRET Worker secret before deploying the API.');
}

// Cloudflare's upload validator may evaluate the module without runtime bindings.
// Skip DB bootstrap in that validation context; real Worker requests have env.DB.
if (env.DB) {
  setD1Database(env.DB);
  await initDatabase();
}

app.listen(3000);
export default httpServerHandler({ port: 3000 });
