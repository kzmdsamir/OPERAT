// apply-migrations.mjs
// Applies the setup.sql migration via Supabase admin API
import { readFileSync } from 'fs';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'http://127.0.0.1:54321';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'YOUR_SERVICE_KEY';

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
});

// Split the SQL into individual statements
const sql = readFileSync(new URL('../supabase/migrations/setup.sql', import.meta.url), 'utf8');

// Split on semicolons, filter empty, trim
const statements = sql
  .split(';')
  .map(s => s.trim())
  .filter(s => s.length > 0 && !s.startsWith('--') && !s.startsWith('SELECT'));

console.log(`Found ${statements.length} SQL statements to execute...\n`);

let succeeded = 0;
let failed = 0;

for (let i = 0; i < statements.length; i++) {
  const stmt = statements[i];
  const preview = stmt.substring(0, 80).replace(/\n/g, ' ');
  
  try {
    const { error } = await supabase.rpc('exec_sql', { query: stmt });
    if (error) {
      // Try direct query if rpc fails
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec_sql`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SERVICE_KEY,
          'Authorization': `Bearer ${SERVICE_KEY}`,
        },
        body: JSON.stringify({ query: stmt }),
      });
      if (!res.ok) {
        console.warn(`  [WARN] Statement ${i+1}: ${preview}...`);
        console.warn(`         Error: ${error.message}`);
        failed++;
      } else {
        console.log(`  [OK]   Statement ${i+1}: ${preview}...`);
        succeeded++;
      }
    } else {
      console.log(`  [OK]   Statement ${i+1}: ${preview}...`);
      succeeded++;
    }
  } catch (e) {
    console.warn(`  [WARN] Statement ${i+1}: ${preview}...`);
    console.warn(`         ${e.message}`);
    failed++;
  }
}

console.log(`\n========================================`);
console.log(`Migration complete: ${succeeded} OK, ${failed} warnings`);
console.log(`========================================`);
