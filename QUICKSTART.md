# EditFlow OS - Quick Setup Guide

## Prerequisites

1. **Node.js** installed (v18+)
2. **Supabase project** created at https://supabase.com

## Step 1: Get Supabase Credentials

1. Go to https://supabase.com/dashboard
2. Create a new project (or use existing)
3. Go to **Settings > API**
4. Copy these values:
   - `Project URL`
   - `anon/public` key
   - `service_role` secret key

## Step 2: Update Environment Variables

Edit `sed-app/.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-key-here
```

## Step 3: Run Database Setup

### Option A: Supabase Dashboard (Easiest)
1. Go to your Supabase project
2. Click **SQL Editor** in the sidebar
3. Copy ALL content from `supabase/migrations/setup.sql`
4. Paste and click **Run**

### Option B: Local PostgreSQL
```bash
psql "postgresql://postgres:your-password@host:54322/postgres" -f supabase/migrations/setup.sql
```

## Step 4: Install & Run

```bash
cd sed-app
npm install
npm run dev
```

## Step 5: Open in Browser

- **App:** http://localhost:3000
- **Login:** http://localhost:3000/login
- **Planner:** http://localhost:3000/planner

## Troubleshooting

### "Supabase connection failed"
- Check your `.env.local` has correct URL and keys
- Make sure Supabase project is running

### "401 Unauthorized"
- This is NORMAL for API calls without being logged in
- Sign up/login first, then APIs work

### "404 page not found"
- Make sure dev server is running: `npm run dev`
- Check for any build errors: `npm run build`

### Database tables not created
- Run the SQL from `setup.sql` in Supabase SQL Editor
- Refresh the page after setup

## Test the App

1. Sign up with email/password
2. Go to Dashboard
3. Click "+1 Feature" button
4. Refresh - see it update

## API Testing (in Browser Console)

```javascript
// Login first, then paste in console:

// Create activity
fetch('/api/activities', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ category: 'product', type: 'feature', value: 1 })
}).then(r => r.json()).then(console.log);

// Get dashboard
fetch('/api/analytics/dashboard').then(r => r.json()).then(console.log);
```

## Default KPI Targets

| Category | Metric | 90-Day Goal |
|----------|--------|-------------|
| Product | Features shipped | 36 |
| Product | Bugs resolved | 60 |
| Product | Code commits | 360 |
| Marketing | Posts published | 90 |
| Marketing | Followers gained | 300 |
| Portfolio | Videos completed | 10 |
| AI | Concepts studied | 30 |
| Revenue | Waitlist | 100 |

## Support

If issues persist:
1. Delete `.next` folder: `rm -rf .next`
2. Clear browser cache
3. Restart dev server: `npm run dev`
