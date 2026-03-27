# OPERAT API Documentation

## Intelligence & AI

### `GET /api/ai/insights`
Analyzes the founder's operations over the last 7 days using Ollama and provides a strategic direction.
- **Returns**: `{ data: string }`
- **Method**: Aggregates `product`, `ai`, and `marketing` domain distributions to feed contextual focus percentages to `qwen3:8b`.

### `POST /api/ai/youtube`
Ingests a YouTube video, transcribes it, and commands the local LLM to summarize actionable items and save it to the DB.
- **Payload**: `{ url: string }`
- **Returns**: `{ summary: string, title?: string }`
- **Action**: Automatically inserts 1 `topic` unit into the `ai_learning` tracking matrix upon success.

## Core Operations

### `GET /api/kpi-targets?domain=...`
Fetches the dynamically set KPI matrix definitions created in the Blueprint.
- **Returns**: `{ data: KPITarget[] }`

### `POST /api/kpi-targets`
Creates or updates a KPI matrix row.
- **Payload**: `{ id?: string, domain, metric_name, weekly_target, target_value, unit }`

### `DELETE /api/kpi-targets?id=...`
Permanently destroys a KPI mapping and instantly unlinks it from the dashboard logging system.

## Ingestion 

### `GET /api/activities`
Hydrates legacy Database constraints (`product`) back into modern UI categories (`execution`, `development`).
- **Returns**: `{ data: Activity[] }`

### `POST /api/activities`
Logs an activity directly to the database. Internally bypasses legacy unchangeable ENUM constraints.
- **Payload**: `{ category, type, value, notes, date }`
