// test-pg.mjs
import pkg from 'pg';
const { Client } = pkg;

const client = new Client({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_mHtOS1doA5Zr@ep-blue-hat-a8emwasf-pooler.eastus2.azure.neon.tech/neondb?sslmode=require&channel_binding=require&connect_timeout=60',
  ssl: { rejectUnauthorized: false }
});

(async () => {
  try {
    await client.connect();
    console.log('PG connected');
    const r = await client.query('SELECT now() as now');
    console.log(r.rows);
  } catch (e) {
    console.error('PG ERROR:', e.message);
    console.error(e);
  } finally {
    await client.end();
  }
})();
