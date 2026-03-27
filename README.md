# OPERAT
**Strategic Executive Dashboard & Founder OS**

OPERAT is a high-performance, intelligence-driven operating system built for solo founders to scale their SaaS platforms, content engines, and personal wealth simultaneously.

## Features
- **Master Control Layer**: Aggregate scoring engine factoring Execution, Growth, Business, and Learning metrics.
- **Dynamic KPI Matrix**: Connects custom Blueprint targets synchronously into the operational UI logging dropdowns.
- **AI Intelligence Engine**: Integrated Ollama (`qwen3:8b`) evaluates 7-day trailing focus distribution to generate surgical coaching insights.
- **Automated YouTube Ingest**: Pass YouTube lecture URLs to auto-transcribe, summarize, and instantly increment "AI Learning" achievement matrices.
- **Vibrant Dark Interface**: A premium `#0B0F1A` dark-mode UI with beautiful Recharts data visualizations and rich neon structural accents.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase / PostgreSQL (Row Level Security enabled)
- **Styling**: Tailwind CSS
- **Local AI**: Ollama + Youtube-Transcript API
- **Visuals**: Recharts + Lucide React

## Getting Started
First, run the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the dashboard.

## Database Note
This platform actively bypasses legacy `CHECK` string constraints in the `activities` table via an intelligent on-the-fly hydration layer. Do NOT manipulate direct string inputs to the Supabase layer without mapping to the `DB_MAPPING` constants in the API.
