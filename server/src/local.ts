import { app } from './index.js';
import { initDatabase } from './db.js';

await initDatabase();

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => {
  console.log(`CultureVerse Museum Backend running at http://localhost:${port}`);
});
