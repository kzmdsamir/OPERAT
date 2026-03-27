// run-setup.mjs - Apply migrations via direct pg connection
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import pkg from 'pg';
const { Client } = pkg;

const __dirname = dirname(fileURLToPath(import.meta.url));

const client = new Client({
  connectionString: 'postgresql://postgres:postgres@127.0.0.1:54322/postgres',
  ssl: false,
});

await client.connect();
console.log('✅ Connected to PostgreSQL at 127.0.0.1:54322\n');

const sqlPath = join(__dirname, '../supabase/migrations/setup.sql');
const sql = readFileSync(sqlPath, 'utf8');

// Execute the whole SQL file at once (handles multi-statement DDL, functions, etc)
try {
  await client.query(sql);
  console.log('✅ setup.sql applied successfully!\n');
} catch (e) {
  console.error('Error applying full SQL:', e.message);
  
  // Fallback: split and run each statement
  console.log('Trying statement-by-statement...');
  const stmts = sql.split(/;\s*\n/).map(s => s.trim()).filter(s => s && !s.startsWith('SELECT'));
  for (let i = 0; i < stmts.length; i++) {
    const stmt = stmts[i];
    if (!stmt) continue;
    try {
      await client.query(stmt);
      console.log(`  ✅ [${i+1}/${stmts.length}] ${stmt.substring(0, 60).replace(/\n/g, ' ')}...`);
    } catch (err) {
      if (err.message.includes('already exists') || err.message.includes('duplicate')) {
        console.log(`  ⚠️  [${i+1}] Already exists (OK): ${stmt.substring(0, 50).replace(/\n/g, ' ')}...`);
      } else {
        console.warn(`  ❌ [${i+1}] Failed: ${err.message} — ${stmt.substring(0, 50).replace(/\n/g, ' ')}...`);
      }
    }
  }
}

// Verify tables exist
const { rows } = await client.query(`
  SELECT tablename FROM pg_tables 
  WHERE schemaname = 'public' 
  ORDER BY tablename;
`);
console.log('\n📋 Tables in public schema:');
rows.forEach(r => console.log(' •', r.tablename));

await client.end();
console.log('\n✅ Done!');
