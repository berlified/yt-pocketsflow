# Create Skill

**`/create` — Build the digital product and package it: PDFs, Notion templates, video courses, downloadables, bonuses — ready to upload.**

---

## What This Skill Does

Given the **recommended positioning** from `/inspiration`, this skill:

1. **Generates** all product assets based on the chosen type:
   - **Course**: Curriculum outline, slide decks, video scripts, workbooks, Notion templates
   - **Template Pack**: Notion workspaces, Figma/Canva files, video walkthroughs, README
   - **Membership**: Weekly systems, coworking structure, community setup, onboarding
   - **Preset Pack**: Lightroom/LUTs/Figma assets, install guide, preview images
2. **Packages** everything into organized folders ready for delivery
3. **Creates** marketing assets: sales page copy, email sequences, checkout page content
4. **Outputs** a complete `product_package/` folder structure ready for `/pocketsflow-create`

---

## Input

```json
{
  "inspiration_output": { /* full output from /inspiration skill */ },
  "product_config": {
    "type": "course" | "template_pack" | "membership" | "preset_pack",
    "title": "AI-Powered Notion System: Build Your Second Brain in 14 Days",
    "tiers": {
      "entry": { "name": "Self-Study", "price": 97, "includes": ["course", "templates", "community"] },
      "core": { "name": "Guided Implementation", "price": 297, "includes": ["entry", "3 coaching calls", "template review"] },
      "premium": { "name": "Done-With-You", "price": 997, "includes": ["core", "4 1-on-1 sessions", "custom build"] }
    },
    "unique_mechanism": "PARA + AI Auto-Tagging + Content Pipeline",
    "brand": { "tone": "practical, encouraging, no-fluff", "colors": { "primary": "#6366F1", "accent": "#F59E0B" } }
  },
  "creator_assets": {
    "existing_notion_templates": ["PARA", "Content Calendar", "Project Tracker"],
    "video_skills": true,
    "design_skills": false
  }
}
```

---

## Output

```
product_package/
├── course/
│   ├── curriculum.md                 # Full module/lesson breakdown
│   ├── slides/
│   │   ├── module-01-foundation.pdf
│   │   ├── module-02-organize.pdf
│   │   └── ...
│   ├── scripts/
│   │   ├── module-01-lesson-01.md
│   │   └── ...
│   ├── workbooks/
│   │   ├── module-01-workbook.pdf
│   │   └── ...
│   ├── notion-templates/
│   │   ├── PARA-System.duplicate-link.txt
│   │   ├── Content-Calendar.duplicate-link.txt
│   │   └── ...
│   └── ai-prompts/
│       ├── auto-tagging-prompts.txt
│       ├── content-pipeline-prompts.txt
│       └── ...
├── templates/                         # If template_pack type
│   ├── Creator-OS.duplicate-link.txt
│   ├── video-walkthrough-script.md
│   └── preview-images/
├── membership/                        # If membership type
│   ├── weekly-systems-calendar.md
│   ├── coworking-structure.md
│   ├── community-setup.md
│   └── onboarding-sequence.md
├── marketing/
│   ├── sales-page.mdx                 # Pocketsflow-ready
│   ├── email-sequence/
│   │   ├── email-1-pain.md
│   │   ├── email-2-agitation.md
│   │   ├── email-3-solution.md
│   │   ├── email-4-proof.md
│   │   └── email-5-urgency.md
│   ├── social-posts/
│   │   ├── x-thread-1.md
│   │   ├── linkedin-post-1.md
│   │   ├── threads-carousel-1.md
│   │   └── instagram-reel-script.md
│   └── checkout/
│       ├── order-bump-copy.md
│       ├── upsell-page-copy.md
│       └── thank-you-page.md
├── bonuses/
│   ├── sponsor-tracker-template/
│   ├── course-builder-template/
│   └── affiliate-manager-template/
├── delivery/
│   ├── access-instructions.md
│   ├── welcome-email.md
│   └── FAQ.md
└── metadata.json                      # Product config for Pocketsflow
```

---

## metadata.json (for `/pocketsflow-create`)

```json
{
  "product": {
    "name": "AI-Powered Notion System: Build Your Second Brain in 14 Days",
    "type": "digital_download",
    "description": "Go from scattered notes to an automated knowledge management system...",
    "price": 297,
    "currency": "USD",
    "variants": [
      { "name": "Self-Study", "price": 97, "description": "Course + templates + community", "is_default": false },
      { "name": "Guided Implementation", "price": 297, "description": "Everything + 3 coaching calls + template review", "is_default": true },
      { "name": "Done-With-You", "price": 997, "description": "Everything + 4 1-on-1 sessions + custom build", "is_default": false }
    ],
    "payment_plans": [
      { "name": "Pay in Full", "amount": 297, "installments": 1 },
      { "name": "2 Payments", "amount": 155, "installments": 2, "interval": "monthly" },
      { "name": "3 Payments", "amount": 105, "installments": 3, "interval": "monthly" }
    ],
    "fulfillment": {
      "type": "files",
      "files": [
        { "name": "Course Curriculum", "path": "course/curriculum.md" },
        { "name": "Module 1 Slides", "path": "course/slides/module-01-foundation.pdf" },
        { "name": "Notion Templates", "path": "course/notion-templates/" },
        { "name": "AI Prompts", "path": "course/ai-prompts/" },
        { "name": "Workbooks", "path": "course/workbooks/" }
      ]
    },
    "checkout": {
      "order_bump": {
        "product_name": "Creator OS Notion Workspace",
        "price": 40,
        "original_price": 47,
        "description": "6 databases + 2hr walkthrough"
      },
      "upsells": [
        {
          "product_name": "Creator OS Notion Workspace",
          "price": 38,
          "original_price": 47,
          "trigger": "post_purchase",
          "description": "Complete content creator workspace"
        }
      ]
    },
    "product_page": {
      "enabled": true,
      "show_curriculum": true,
      "show_reviews": true,
      "seo_title": "AI-Powered Notion System - Build Your Second Brain",
      "seo_description": "14-day system combining PARA + AI automation + content pipeline"
    }
  },
  "discounts": [
    { "code": "LAUNCH30", "type": "percentage", "value": 30, "expires_at": "2026-12-15T23:59:59Z", "usage_limit": 100 }
  ],
  "email_sequence": "launch_sequence_5_email",
  "webhook_url": "https://yourdomain.com/webhooks/pocketsflow"
}
```

---

## How It Works

### 1. Content Generation (`scripts/generate.py`)

```python
# Uses Claude to generate:
# - Full curriculum from unique mechanism + promise
# - Slide deck outlines per module
# - Video scripts (spoken, not written)
# - Workbook exercises per lesson
# - Notion template structures (JSON for duplicate links)
# - AI prompt libraries (tested, categorized)
```

### 2. Asset Creation (`scripts/package.py`)

```python
# Creates organized folder structure
# Generates metadata.json for Pocketsflow
# Creates marketing assets from templates
# Packages bonuses as separate deliverables
```

### 3. Template System (`templates/`)

```markdown
# Sales page (MDX) — Pocketsflow native format
# Email sequence — 5 emails with personalization tokens
# Social posts — X/LinkedIn/Threads/IG formats
# Checkout optimization — Order bump, upsell, thank-you page
```

---

## References

- `references/product-types.md` — Course vs Template vs Membership vs Preset specs
- `references/pricing-models.md` — Tier design, payment plans, psychological pricing
- `references/curriculum-design.md` — Backward design from promise to modules
- `references/notion-templates.md` — Building duplicatable Notion workspaces
- `templates/` — All marketing templates

---

## Usage in Agent

```
/create
```

Uses `/inspiration` output automatically. Generates **complete `product_package/` folder** with metadata.json — ready for `/pocketsflow-create`.

---

## Configuration

| Env Var | Required | Description |
|---------|----------|-------------|
| `ANTHROPIC_API_KEY` | Yes | For content generation |
| `OPENAI_API_KEY` | Optional | For image generation (slide graphics) |