declare module 'cloudflare:workers' {
  import type { D1Database } from './db.js';
  export const env: { DB: D1Database };
}

declare module 'cloudflare:node' {
  export function httpServerHandler(options: { port: number }): {
    fetch(request: Request): Promise<Response>;
  };
}
