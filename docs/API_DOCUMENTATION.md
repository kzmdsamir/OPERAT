# EditFlow OS API Documentation

## Overview

Base URL: `http://localhost:3000/api`

The EditFlow OS API is a RESTful API for tracking strategic execution activities, managing weekly schedules, and analyzing productivity metrics.

## Authentication

### Cookie-Based Authentication

The application uses Supabase Auth with cookie-based sessions. For API testing, you can:

1. **Sign up/Login via the web app** to obtain session cookies
2. **Use the web app's browser console** to make API calls

### Testing Note

For Postman/testing without browser cookies, use the **Service Role** endpoints which bypass RLS:

```
# All API routes support service role authentication
# Set header: apikey: YOUR_SERVICE_KEY
```

---

## Activities API

### Resource: Activities

Activities are the core logging entries for tracking productivity across categories.

**Categories:**
- `product` - Product development (features, bugs, commits, UI)
- `marketing` - Marketing activities (posts, leads, outreach)
- `portfolio` - Portfolio work (videos, case studies)
- `ai` - AI learning (topics, experiments, automations)
- `revenue` - Revenue metrics (waitlist, beta users, MRR)
- `general` - General activities

**Activity Types by Category:**

| Category | Type | Description |
|----------|------|-------------|
| product | `feature` | Feature shipped |
| product | `bug` | Bug fixed |
| product | `ui` | UI screen built |
| product | `commit` | Code commit |
| product | `deep_hours` | Deep work hours |
| marketing | `post` | Content post published |
| marketing | `follower` | Follower gained |
| marketing | `lead` | Lead generated |
| marketing | `outreach` | Outreach message sent |
| marketing | `subscriber` | Email subscriber gained |
| portfolio | `video` | Video created |
| portfolio | `showreel` | Showreel updated |
| portfolio | `case_study` | Case study created |
| portfolio | `portfolio_page` | Portfolio page updated |
| ai | `topic` | AI topic learned |
| ai | `experiment` | AI experiment run |
| ai | `automation` | Automation built |
| ai | `learning_mins` | Learning time in minutes |
| ai | `note` | Notes written |
| revenue | `waitlist` | Waitlist signup |
| revenue | `beta` | Beta user acquired |
| revenue | `customer` | Paid customer acquired |
| revenue | `mrr` | Monthly recurring revenue added |
| revenue | `feedback` | User feedback received |

---

## Endpoints

### Activities

#### GET /api/activities

List all activities for the authenticated user.

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| category | string | No | - | Filter by category |
| type | string | No | - | Filter by type |
| start_date | string (YYYY-MM-DD) | No | - | Start date filter |
| end_date | string (YYYY-MM-DD) | No | - | End date filter |
| limit | integer | No | 100 | Max results (1-1000) |
| offset | integer | No | 0 | Pagination offset |
| sort | string | No | created_at | Sort field |
| order | string | No | desc | Sort order (asc/desc) |

**Example Request:**
```bash
curl -X GET "http://localhost:3000/api/activities?category=product&limit=10" \
  -H "Cookie: sb-access-token=xxx"
```

**Example Response:**
```json
{
  "data": [
    {
      "id": "uuid-here",
      "user_id": "user-uuid",
      "date": "2025-03-27",
      "category": "product",
      "type": "feature",
      "value": 1,
      "notes": "Shipped user authentication",
      "created_at": "2025-03-27T10:30:00Z",
      "updated_at": "2025-03-27T10:30:00Z"
    }
  ],
  "error": null
}
```

---

#### POST /api/activities

Create a new activity entry.

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| date | string (YYYY-MM-DD) | No | Activity date (default: today) |
| category | string | Yes | Activity category |
| type | string | Yes | Activity type |
| value | number | No | Count/value (default: 1) |
| notes | string | No | Optional notes |

**Example Request:**
```bash
curl -X POST "http://localhost:3000/api/activities" \
  -H "Content-Type: application/json" \
  -H "Cookie: sb-access-token=xxx" \
  -d '{
    "date": "2025-03-27",
    "category": "product",
    "type": "feature",
    "value": 1,
    "notes": "Implemented user dashboard"
  }'
```

**Example Response:**
```json
{
  "data": {
    "id": "new-uuid",
    "user_id": "user-uuid",
    "date": "2025-03-27",
    "category": "product",
    "type": "feature",
    "value": 1,
    "notes": "Implemented user dashboard",
    "created_at": "2025-03-27T10:30:00Z",
    "updated_at": "2025-03-27T10:30:00Z"
  },
  "error": null
}
```

---

#### GET /api/activities/:id

Get a single activity by ID.

**Example Request:**
```bash
curl -X GET "http://localhost:3000/api/activities/uuid-here" \
  -H "Cookie: sb-access-token=xxx"
```

**Example Response:**
```json
{
  "data": {
    "id": "uuid-here",
    "user_id": "user-uuid",
    "date": "2025-03-27",
    "category": "product",
    "type": "feature",
    "value": 1,
    "notes": "Implemented user dashboard",
    "created_at": "2025-03-27T10:30:00Z",
    "updated_at": "2025-03-27T10:30:00Z"
  },
  "error": null
}
```

---

#### PUT /api/activities/:id

Update an activity.

**Request Body:** (all fields optional)

| Field | Type | Description |
|-------|------|-------------|
| date | string | New date |
| category | string | New category |
| type | string | New type |
| value | number | New value |
| notes | string | New notes |

**Example Request:**
```bash
curl -X PUT "http://localhost:3000/api/activities/uuid-here" \
  -H "Content-Type: application/json" \
  -H "Cookie: sb-access-token=xxx" \
  -d '{
    "notes": "Updated notes after review"
  }'
```

---

#### DELETE /api/activities/:id

Delete an activity.

**Example Request:**
```bash
curl -X DELETE "http://localhost:3000/api/activities/uuid-here" \
  -H "Cookie: sb-access-token=xxx"
```

**Example Response:**
```json
{
  "data": { "deleted": true },
  "error": null
}
```

---

### Analytics

#### GET /api/analytics/dashboard

Get aggregated dashboard metrics including KPIs, charts, and heatmap data.

**Example Request:**
```bash
curl -X GET "http://localhost:3000/api/analytics/dashboard" \
  -H "Cookie: sb-access-token=xxx"
```

**Example Response:**
```json
{
  "data": {
    "metrics": {
      "totalFeatures": 15,
      "totalVideos": 4,
      "totalPosts": 28,
      "totalAiTopics": 7,
      "deepWorkHours": 24,
      "bugsFixed": 12,
      "leadsGenerated": 8,
      "aiExperiments": 5,
      "revenue": 0,
      "betaUsers": 3,
      "commits": 45,
      "learningMins": 180,
      "streak": 5,
      "weeklyTrends": {
        "features": 2,
        "videos": 1,
        "posts": 7,
        "aiTopics": 2
      }
    },
    "categoryBreakdown": [
      { "category": "product", "count": 5, "color": "#00E5FF" },
      { "category": "marketing", "count": 3, "color": "#10B981" },
      { "category": "portfolio", "count": 2, "color": "#7C3AED" },
      { "category": "ai", "count": 4, "color": "#F59E0B" },
      { "category": "revenue", "count": 0, "color": "#EF4444" }
    ],
    "weeklyBarData": [
      { "day": "Mon", "dayName": "Mon", "count": 5, "date": "2025-03-24" },
      { "day": "Tue", "dayName": "Tue", "count": 3, "date": "2025-03-25" },
      { "day": "Wed", "dayName": "Wed", "count": 4, "date": "2025-03-26" },
      { "day": "Thu", "dayName": "Thu", "count": 2, "date": "2025-03-27" },
      { "day": "Fri", "dayName": "Fri", "count": 0, "date": "2025-03-28" },
      { "day": "Sat", "dayName": "Sat", "count": 0, "date": "2025-03-29" },
      { "day": "Sun", "dayName": "Sun", "count": 0, "date": "2025-03-30" }
    ],
    "heatmapData": [
      [
        { "date": "2025-03-03", "count": 2 },
        { "date": "2025-03-04", "count": 3 },
        { "date": "2025-03-05", "count": 4 },
        { "date": "2025-03-06", "count": 1 },
        { "date": "2025-03-07", "count": 2 },
        { "date": "2025-03-08", "count": 0 },
        { "date": "2025-03-09", "count": 1 }
      ],
      // ... more weeks
    ],
    "totalActivities": 150
  },
  "error": null
}
```

---

### Weekly Schedule

#### GET /api/weekly-schedule

Get the 7-day rotation schedule.

**Example Request:**
```bash
curl -X GET "http://localhost:3000/api/weekly-schedule" \
  -H "Cookie: sb-access-token=xxx"
```

**Example Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "user_id": "user-uuid",
      "day_of_week": 0,
      "day_name": "Monday",
      "focus_domain": "EditFlow Core Development",
      "intensity": 5,
      "intensity_label": "HIGH INTENSITY",
      "deep_work_blocks": "2x 90-min blocks 09:20 & 14:00",
      "deliverable": "1 major feature shipped or core architecture advanced",
      "output_metric": "Commits pushed + feature documented",
      "tools": "VS Code, Supabase, Figma, GitHub, Cursor AI",
      "tags": ["Backend API", "UI System", "DB Schema", "Auth Flow", "Feature Logic"],
      "objective": "Advance EditFlow's core product",
      "color": "#4f8fff"
    }
    // ... more days
  ],
  "error": null
}
```

---

#### POST /api/weekly-schedule

Create or update a schedule day.

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| day_of_week | integer | Yes | 0-6 (Mon-Sun) |
| day_name | string | Yes | Day name |
| focus_domain | string | Yes | Primary focus |
| intensity | integer | No | 1-5 intensity |
| objective | string | No | Day objective |
| deliverable | string | No | Expected output |
| tools | string | No | Tools for the day |
| tags | string[] | No | Activity tags |
| color | string | No | Theme color |

---

### Daily Blocks

#### GET /api/daily-blocks

Get the daily time-block schedule.

**Example Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "user_id": "user-uuid",
      "start_time": "08:30",
      "activity": "Wake + Water + 5-min intent setting",
      "intensity": "RAMP UP",
      "width_pct": 30,
      "gradient": "linear-gradient(90deg,#1a2540,#1e2d47)",
      "sort_order": 1
    }
    // ... more blocks
  ],
  "error": null
}
```

---

### KPI Targets

#### GET /api/kpi-targets

Get KPI targets and current progress.

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| domain | string | Filter by domain (product/marketing/portfolio/ai/revenue) |

**Example Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "user_id": "user-uuid",
      "domain": "product",
      "metric_name": "Features shipped",
      "weekly_target": "1-2",
      "ninety_day_goal": "36+",
      "current_value": 15,
      "target_value": 36,
      "unit": "features"
    }
    // ... more KPIs
  ],
  "error": null
}
```

---

#### PUT /api/kpi-targets

Update a KPI target value.

**Request Body:**

| Field | Type | Description |
|-------|------|-------------|
| id | string | KPI target UUID |
| current_value | number | New current value |

---

### Roadmap Phases

#### GET /api/roadmap-phases

Get the 5-phase product roadmap.

**Example Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "user_id": "user-uuid",
      "phase_number": 1,
      "title": "MVP Foundation",
      "day_range": "Days 1-18",
      "domain": "product",
      "milestones": [
        "Project dashboard",
        "Client management system",
        "Video task workflow",
        "User auth + DB schema",
        "Basic UI shell"
      ],
      "color": "#4f8fff"
    }
    // ... more phases
  ],
  "error": null
}
```

---

### Product Rules

#### GET /api/product-rules

Get the 8 founder productivity rules.

**Example Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "user_id": "user-uuid",
      "rule_code": "R01",
      "title": "One Primary Focus Daily",
      "description": "Every day has a single domain...",
      "sort_order": 1
    }
    // ... more rules
  ],
  "error": null
}
```

---

### Auth - Seed Data

#### POST /api/auth/seed

Seed planner data for a new user. Called automatically on signup.

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| user_id | string | Yes | Supabase user ID |

---

## Quick Reference: Common Operations

### Log a Feature
```bash
curl -X POST "http://localhost:3000/api/activities" \
  -H "Content-Type: application/json" \
  -H "Cookie: sb-access-token=xxx" \
  -d '{"category": "product", "type": "feature", "value": 1}'
```

### Log Marketing Post
```bash
curl -X POST "http://localhost:3000/api/activities" \
  -H "Content-Type: application/json" \
  -H "Cookie: sb-access-token=xxx" \
  -d '{"category": "marketing", "type": "post", "value": 1}'
```

### Quick Log (+1 Button)
```bash
curl -X POST "http://localhost:3000/api/activities" \
  -H "Content-Type: application/json" \
  -H "Cookie: sb-access-token=xxx" \
  -d '{"category": "product", "type": "feature", "value": 1}'
```

### Get Dashboard Stats
```bash
curl -X GET "http://localhost:3000/api/analytics/dashboard" \
  -H "Cookie: sb-access-token=xxx"
```

### Filter by Date Range
```bash
curl -X GET "http://localhost:3000/api/activities?start_date=2025-03-01&end_date=2025-03-31" \
  -H "Cookie: sb-access-token=xxx"
```

### Filter by Category
```bash
curl -X GET "http://localhost:3000/api/activities?category=product" \
  -H "Cookie: sb-access-token=xxx"
```

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "data": null,
  "error": "Error message description"
}
```

**Common HTTP Status Codes:**

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (not logged in) |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## Rate Limits

No rate limits are currently enforced for authenticated users.
