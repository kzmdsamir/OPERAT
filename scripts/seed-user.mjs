// seed-user.mjs - Seeds planner data for an existing user
import pkg from 'pg';
const { Client } = pkg;

const client = new Client({
  connectionString: 'postgresql://postgres:postgres@127.0.0.1:54322/postgres',
  ssl: false,
});

await client.connect();
console.log('✅ Connected\n');

// Get all existing users
const { rows: users } = await client.query(`
  SELECT id, email, created_at FROM auth.users ORDER BY created_at DESC;
`);

if (users.length === 0) {
  console.log('❌ No users found in auth.users. Please sign up first.');
  await client.end();
  process.exit(1);
}

console.log(`Found ${users.length} user(s):`);
users.forEach((u, i) => console.log(`  [${i}] ${u.email} — ${u.id}`));

// Seed for ALL users
for (const user of users) {
  console.log(`\n🌱 Seeding for: ${user.email} (${user.id})`);

  // Check if already seeded
  const { rows: existing } = await client.query(
    'SELECT COUNT(*) FROM weekly_schedule WHERE user_id = $1',
    [user.id]
  );

  if (parseInt(existing[0].count) > 0) {
    console.log(`  ⚠️  Weekly schedule already seeded (${existing[0].count} rows), re-seeding with UPSERT...`);
  }

  try {
    await client.query('SELECT seed_weekly_schedule($1)', [user.id]);
    console.log('  ✅ Weekly schedule seeded');
  } catch (e) { console.warn('  ❌ Weekly schedule:', e.message); }

  try {
    await client.query('SELECT seed_daily_blocks($1)', [user.id]);
    console.log('  ✅ Daily blocks seeded');
  } catch (e) { console.warn('  ❌ Daily blocks:', e.message); }

  try {
    await client.query('SELECT seed_kpi_targets($1)', [user.id]);
    console.log('  ✅ KPI targets seeded');
  } catch (e) { console.warn('  ❌ KPI targets:', e.message); }

  try {
    await client.query('SELECT seed_product_rules($1)', [user.id]);
    console.log('  ✅ Product rules seeded');
  } catch (e) { console.warn('  ❌ Product rules:', e.message); }

  try {
    await client.query('SELECT seed_roadmap_phases($1)', [user.id]);
    console.log('  ✅ Roadmap phases seeded');
  } catch (e) { console.warn('  ❌ Roadmap phases:', e.message); }
}

// Verify counts
console.log('\n📊 Data counts per table:');
const tables = ['weekly_schedule', 'daily_blocks', 'kpi_targets', 'product_rules', 'roadmap_phases', 'activities'];
for (const t of tables) {
  const { rows } = await client.query(`SELECT COUNT(*) FROM ${t}`);
  console.log(`  • ${t}: ${rows[0].count} rows`);
}

await client.end();
console.log('\n✅ Seeding complete!');
