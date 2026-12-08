# Inspiration Skill

**`/inspiration` — Find the closest & winning digital products in your niche that directly match the highest demand from `/research`.**

---

## What This Skill Does

Given the **demand signals** from `/research` (pain points, product requests, pricing discussions), this skill:

1. **Searches** for existing digital products in the niche (Gumroad, Notion marketplace, course platforms, Gumroad, Lemon Squeezy, Patreon, etc.)
2. **Analyzes** competitors: positioning, pricing, format, curriculum, bonuses, reviews
3. **Maps** each competitor to the demand signals from research
4. **Ranks** by: demand alignment, revenue evidence, differentiation opportunity
5. **Outputs** 3–5 **winning product references** with exact specs you can model/improve

---

## Input

```json
{
  "research_output": { /* full output from /research skill */ },
  "niche_keywords": ["notion", "automation", "content planning", "creator systems"],
  "max_competitors": 10,
  "platforms": ["gumroad", "notion", "teachable", "kajabi", "patreon", "lemonsqueezy"]
}
```

---

## Output

```json
{
  "winning_products": [
    {
      "rank": 1,
      "name": "Notion Mastery Course",
      "creator": "Thomas Frank",
      "platform": "teachable",
      "url": "https://thomasfrank.teachable.com/p/notion-mastery",
      "type": "course",
      "format": "Video course + templates + community",
      "price": 497,
      "pricing_model": "one_time",
      "demand_alignment": {
        "matched_pain_points": ["Don't know what to create", "Too many tools", "Inconsistent output"],
        "alignment_score": 9.5
      },
      "curriculum": [
        "Module 1: Notion Fundamentals",
        "Module 2: Databases & Relations",
        "Module 3: Project Management",
        "Module 4: Content Systems",
        "Module 5: Advanced Automation"
      ],
      "bonuses": ["Template pack (15)", "Private community", "Monthly Q&A"],
      "revenue_evidence": {
        "students": "5,000+",
        "estimated_revenue": "$2.5M+",
        "reviews": "4.9/5 (342 reviews)"
      },
      "differentiation_gaps": [
        "No AI automation module",
        "No content pipeline automation",
        "No live coaching",
        "Price point too high for beginners"
      ],
      "opportunity": "Build 'AI-Powered Notion System' at $297 with AI automation + content pipeline + live coaching"
    },
    {
      "rank": 2,
      "name": "Creator OS Notion Template",
      "creator": "Ali Abdaal",
      "platform": "gumroad",
      "url": "https://aliabdaal.gumroad.com/l/creator-os",
      "type": "template_pack",
      "format": "Notion workspace + video walkthrough",
      "price": 39,
      "pricing_model": "one_time",
      "demand_alignment": {
        "matched_pain_points": ["Too many tools", "Inconsistent output"],
        "alignment_score": 8.2
      },
      "components": ["Content Calendar", "Idea Capture", "Production Tracker", "Sponsor Dashboard"],
      "revenue_evidence": {
        "sales": "12,000+",
        "estimated_revenue": "$468K+",
        "rating": "4.8/5"
      },
      "differentiation_gaps": [
        "No AI integration",
        "No automation walkthrough",
        "Static templates (not adaptive)"
      ],
      "opportunity": "Build 'Dynamic Creator OS' with AI tagging + content pipeline at $47"
    },
    {
      "rank": 3,
      "name": "Part-Time YouTuber Academy",
      "creator": "Ali Abdaal",
      "platform": "kajabi",
      "url": "https://parttimeyoutuber.com",
      "type": "course",
      "format": "Cohort-based + self-paced + community",
      "price": 997,
      "pricing_model": "one_time_with_cohorts",
      "demand_alignment": {
        "matched_pain_points": ["Don't know what to create", "Inconsistent output"],
        "alignment_score": 7.8
      },
      "curriculum": ["Niche selection", "Video production", "Growth systems", "Monetization"],
      "revenue_evidence": {
        "students": "3,000+",
        "estimated_revenue": "$3M+",
        "cohorts_per_year": 2
      },
      "differentiation_gaps": [
        "General YouTube (not niche-specific)",
        "No Notion/system focus",
        "High price barrier"
      ],
      "opportunity": "Niche down: 'Notion for YouTubers' at $297 with system focus"
    }
  ],
  "market_summary": {
    "total_competitors_analyzed": 12,
    "avg_price_course": 497,
    "avg_price_template": 47,
    "avg_price_membership": 27,
    "price_gaps": {
      "course": "No quality course at $197–$297 with AI + systems",
      "template": "No template with AI automation at $47–$67",
      "membership": "No systems-focused membership at $17–$27"
    },
    "underserved_demands": [
      "AI automation for Notion",
      "Content pipeline automation",
      "Live coaching + accountability",
      "Beginner-friendly systems"
    ]
  },
  "recommended_positioning": {
    "primary": "AI-Powered Notion System: Build Your Second Brain in 14 Days",
    "type": "course",
    "price": 297,
    "tiers": ["Self-Study $97", "Guided $297 (3 calls)", "Done-With-You $997"],
    "unique_mechanism": "PARA + AI Auto-Tagging + Content Pipeline",
    "differentiation": "Only course combining PARA + AI automation + content pipeline"
  },
  "analyzed_at": "2026-12-08T15:15:00Z"
}
```

---

## How It Works

### 1. Competitor Discovery (`scripts/discover.py`)

```python
# Searches multiple sources:
# - Gumroad API / search
# - Notion marketplace
# - Teachable/Kajabi course directories
# - Patreon creator pages
# - Lemon Squeezy / Stripe checkout pages
# - Google Custom Search for "niche + course/template"
```

### 2. Competitor Analysis (`scripts/analyze.py`)

```python
# For each competitor, extracts:
# - Full curriculum/components
# - Pricing tiers & model
# - Bonuses, guarantees, community
# - Revenue signals (student counts, reviews, revenue claims)
# - Positioning & unique mechanism
```

### 3. Demand Mapping

```python
# Maps each competitor to research demand signals:
# - Which pain points does it solve?
# - Which product requests does it fulfill?
# - Where are the gaps? (differentiation opportunities)
# - What's the price/value ratio?
```

### 4. Opportunity Scoring

```python
# Scores each gap by:
# - Demand strength (from research)
# - Competition saturation
# - Your capability to execute
# - Price ceiling (from pricing discussions)
```

---

## References

- `references/competitor-sources.md` — Where to find competitors per platform
- `references/analysis-framework.md` — Competitor analysis template
- `references/market-gaps.md` — Common gaps in creator niches

---

## Usage in Agent

```
/inspiration
```

Uses the previous `/research` output automatically. Returns **winning products + gaps + your recommended positioning** — ready for `/create`.

---

## Configuration

| Env Var | Required | Description |
|---------|----------|-------------|
| `ANTHROPIC_API_KEY` | Yes | For competitor analysis & synthesis |
| `SERP_API_KEY` | Optional | For Google Custom Search |
| `GUMROAD_API_KEY` | Optional | For Gumroad marketplace access |