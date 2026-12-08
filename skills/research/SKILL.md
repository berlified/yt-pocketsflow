# Research Skill

**`/research` — Break down a YouTube/Instagram channel: best performing videos, audience interests, content gaps, and demand signals.**

---

## What This Skill Does

Given a channel URL or handle, this skill:

1. **Scrapes** the last 50–100 videos/posts via Apify
2. **Analyzes** each with Gemini 4 Neon (native video + audio vision)
3. **Extracts** structured intelligence:
   - Top performing videos (by views, retention, engagement)
   - Content pillars & formats that work
   - Hook patterns that convert
   - Audience questions, pain points, requests (from comments)
   - Posting cadence & consistency
   - Cross-platform repurposing patterns
4. **Identifies** the **highest demand signals** — what the audience is actively asking for, complaining about, or willing to pay for

---

## Input

```json
{
  "platform": "youtube" | "instagram" | "tiktok",
  "identifier": "channel URL or @handle",
  "max_items": 50,
  "analysis_depth": "standard" | "deep"
}
```

---

## Output

```json
{
  "channel_meta": {
    "platform": "youtube",
    "channel_id": "UC...",
    "handle": "@creator",
    "subscribers": 125000,
    "total_views": 8400000,
    "video_count": 342
  },
  "top_performing": [
    {
      "video_id": "dQw4w9WgXcQ",
      "title": "How I Automated My Notion Workflow",
      "url": "https://youtube.com/watch?v=dQw4w9WgXcQ",
      "views": 245000,
      "retention_rate": 0.68,
      "engagement_rate": 0.045,
      "why_it_worked": "Result-first hook + AI demo + template giveaway",
      "format": "Screen-recorded Tutorial",
      "pillar": "Automation"
    }
  ],
  "content_pillars": [
    { "pillar": "Automation", "frequency": 0.38, "avg_views": 45000, "demand_score": 9.2 },
    { "pillar": "Templates", "frequency": 0.29, "avg_views": 62000, "demand_score": 9.5 },
    { "pillar": "Tool Reviews", "frequency": 0.21, "avg_views": 38000, "demand_score": 7.1 },
    { "pillar": "Behind the Scenes", "frequency": 0.12, "avg_views": 22000, "demand_score": 5.3 }
  ],
  "formats": [
    { "format": "Screen-recorded Tutorial", "count": 89, "avg_retention": 0.62, "demand_score": 8.8 },
    { "format": "Live Build in Public", "count": 43, "avg_retention": 0.71, "demand_score": 9.1 },
    { "format": "Short-form Clips", "count": 143, "avg_views": 180000, "demand_score": 7.5 }
  ],
  "hooks": [
    { "type": "Result First", "example": "I automated my entire business with this $0 tool...", "frequency": 0.34, "effectiveness": 9.2 },
    { "type": "Contrarian", "example": "Stop using Notion for project management", "frequency": 0.22, "effectiveness": 8.7 },
    { "type": "Template Giveaway", "example": "Free Notion template in description", "frequency": 0.18, "effectiveness": 9.5 }
  ],
  "audience_demand": {
    "top_questions": [
      "How do I automate recurring tasks in Notion?",
      "What's the best template for content planning?",
      "Can you share your PARA setup?"
    ],
    "pain_points": [
      { "pain": "Too many tools, not integrated", "frequency": 0.67, "urgency": "high", "wtp_signal": "strong" },
      { "pain": "Don't know what digital product to create", "frequency": 0.54, "urgency": "high", "wtp_signal": "very_strong" },
      { "pain": "Inconsistent content output", "frequency": 0.48, "urgency": "medium", "wtp_signal": "medium" }
    ],
    "product_requests": [
      { "request": "Notion automation course", "count": 234, "wtp": "high" },
      { "request": "Template bundle for creators", "count": 189, "wtp": "high" },
      { "request": "Content planning system", "count": 156, "wtp": "medium" }
    ],
    "pricing_discussions": [
      "Would pay $100+ for this template",
      "Course at $297 is fair for this value",
      "Monthly membership at $27 is reasonable"
    ]
  },
  "posting_cadence": {
    "long_form_per_week": 2.3,
    "short_form_per_week": 5.7,
    "consistency_score": 0.87,
    "best_day": "Thursday",
    "best_time_utc": 18
  },
  "analyzed_at": "2026-12-08T14:32:00Z",
  "items_analyzed": 47
}
```

---

## How It Works

### 1. Scraping (`scripts/scrape.py`)

```python
# Uses Apify actors
# YouTube: apify/youtube-scraper (videos, transcripts, metadata)
# Instagram: apify/instagram-scraper (posts, reels, comments)
```

### 2. Video Analysis (`scripts/analyze.py`)

```python
# Feeds each video to Gemini 4 Neon with structured prompt:
# - Content pillar, format, hook type
# - Key topics, value delivered, CTA analysis
# - Visual/audio style, engagement cues, retention signals
```

### 3. Demand Extraction

```python
# Comments analyzed for:
# - Explicit product requests ("Make a course on this!")
# - Pain points with urgency + WTP signals
# - Pricing discussions ("Would pay $X")
# - Competitor comparisons
# - Success stories (proof of demand)
```

---

## References

- `references/platform-apis.md` — Apify configs, rate limits, schemas
- `references/gemini-prompts.md` — Video analysis prompts, batch optimization
- `references/schema.md` — Input/output JSON schemas

---

## Usage in Agent

```
/research @notionmastery on youtube
```

Returns full channel intelligence with **demand signals ranked by WTP** — ready for `/inspiration`.

---

## Configuration

| Env Var | Required | Description |
|---------|----------|-------------|
| `APIFY_TOKEN` | Yes | Apify API token |
| `GEMINI_API_KEY` | Yes | Google AI Studio / Vertex AI key |