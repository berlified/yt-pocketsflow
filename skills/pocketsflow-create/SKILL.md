# Pocketsflow Create Skill

**`/pocketsflow-create` — Host the product: create product pages, payment setup, analytics, checkout links — everything live in Pocketsflow. Just copy links and share.**

---

## What This Skill Does

Given the `product_package/` from `/create` (with `metadata.json`), this skill:

1. **Connects** to Pocketsflow MCP (OAuth — no API keys)
2. **Creates** the product with all variants, pricing, payment plans
3. **Uploads** all delivery files (videos, PDFs, Notion template links, prompts)
4. **Configures** product page: curriculum, testimonials, SEO, custom domain
5. **Sets up** checkout: order bump, upsells, discount codes, custom fields
6. **Creates** webhooks for fulfillment, analytics, customer sync
7. **Activates** email sequences (buyer onboarding, launch nurture)
8. **Returns** live checkout links, product page URLs, dashboard access

**Every change shows a preview card — you confirm before it goes live.**

---

## Input

```json
{
  "product_package_path": "./product_package/",
  "metadata": { /* from product_package/metadata.json */ },
  "creator": {
    "pocketsflow_email": "creator@example.com",
    "business_name": "Notion Mastery",
    "website": "https://notionmastery.com",
    "support_email": "support@notionmastery.com",
    "custom_domain": "courses.notionmastery.com"
  },
  "launch_config": {
    "discount_code": "LAUNCH30",
    "discount_percent": 30,
    "discount_expires": "2026-12-15T23:59:59Z",
    "discount_limit": 100,
    "upsells": [
      { "product_name": "Creator OS Notion Workspace", "discount_percent": 20, "trigger": "post_purchase" }
    ],
    "order_bump": {
      "product_name": "Creator OS Notion Workspace",
      "discount_percent": 15,
      "position": "checkout"
    },
    "webhook_url": "https://notionmastery.com/webhooks/pocketsflow",
    "email_sequence": "launch_sequence_5_email"
  }
}
```

---

## Output

```json
{
  "product": {
    "id": "prod_abc123",
    "name": "AI-Powered Notion System: Build Your Second Brain in 14 Days",
    "type": "digital_download",
    "price": 297,
    "currency": "USD",
    "description": "Go from scattered notes to an automated knowledge management system...",
    "product_page_url": "https://notionmastery.pocketsflow.com/ai-powered-notion-system",
    "checkout_url": "https://checkout.pocketsflow.com/prod_abc123",
    "status": "published",
    "created_at": "2026-12-08T15:30:00Z"
  },
  "variants": [
    { "id": "var_entry", "name": "Self-Study", "price": 97, "is_default": false },
    { "id": "var_core", "name": "Guided Implementation", "price": 297, "is_default": true },
    { "id": "var_premium", "name": "Done-With-You", "price": 997, "is_default": false }
  ],
  "payment_plans": [
    { "name": "Pay in Full", "amount": 297, "installments": 1 },
    { "name": "2 Payments", "amount": 155, "installments": 2, "interval": "monthly" },
    { "name": "3 Payments", "amount": 105, "installments": 3, "interval": "monthly" }
  ],
  "discounts": [
    {
      "id": "disc_launch30",
      "code": "LAUNCH30",
      "type": "percentage",
      "value": 30,
      "applies_to": ["var_core", "var_premium"],
      "expires_at": "2026-12-15T23:59:59Z",
      "usage_limit": 100,
      "status": "active"
    }
  ],
  "upsells": [
    {
      "id": "upsell_creator_os",
      "trigger_product_id": "prod_abc123",
      "upsell_product_id": "prod_def456",
      "discount_percent": 20,
      "position": "post_purchase",
      "status": "active"
    }
  ],
  "order_bump": {
    "id": "bump_creator_os",
    "product_id": "prod_abc123",
    "bump_product_id": "prod_def456",
    "discount_percent": 15,
    "position": "checkout",
    "status": "active"
  },
  "webhooks": [
    {
      "id": "wh_fulfillment",
      "url": "https://notionmastery.com/webhooks/pocketsflow",
      "events": ["order.completed", "order.refunded", "subscription.created", "subscription.cancelled"],
      "secret": "whsec_abc123...",
      "status": "active"
    }
  ],
  "email_campaign": {
    "id": "camp_launch_5",
    "name": "Launch Sequence: 5 Email Nurture",
    "status": "active",
    "sequence": [
      { "step": 1, "template": "launch_email_1_pain", "delay_hours": 0 },
      { "step": 2, "template": "launch_email_2_agitation", "delay_hours": 24 },
      { "step": 3, "template": "launch_email_3_solution", "delay_hours": 48 },
      { "step": 4, "template": "launch_email_4_proof", "delay_hours": 72 },
      { "step": 5, "template": "launch_email_5_urgency", "delay_hours": 96 }
    ]
  },
  "delivered_files": [
    { "name": "Course Curriculum", "file_id": "file_abc123", "access_level": "purchased" },
    { "name": "Module 1 Slides", "file_id": "file_def456", "access_level": "purchased" },
    { "name": "Notion Templates", "file_id": "file_ghi789", "access_level": "purchased" },
    { "name": "AI Prompts", "file_id": "file_jkl012", "access_level": "purchased" },
    { "name": "Workbooks", "file_id": "file_mno345", "access_level": "purchased" }
  ],
  "links": {
    "product_page": "https://notionmastery.pocketsflow.com/ai-powered-notion-system",
    "checkout": "https://checkout.pocketsflow.com/prod_abc123",
    "checkout_with_discount": "https://checkout.pocketsflow.com/prod_abc123?discount=LAUNCH30",
    "variant_core": "https://checkout.pocketsflow.com/var_core?discount=LAUNCH30",
    "variant_premium": "https://checkout.pocketsflow.com/var_premium?discount=LAUNCH30"
  },
  "analytics": {
    "dashboard_url": "https://app.pocketsflow.com/analytics/products/prod_abc123",
    "revenue_url": "https://app.pocketsflow.com/analytics/revenue",
    "customers_url": "https://app.pocketsflow.com/customers"
  },
  "management": {
    "dashboard_url": "https://app.pocketsflow.com/products/prod_abc123",
    "payouts_url": "https://app.pocketsflow.com/payouts",
    "settings_url": "https://app.pocketsflow.com/settings"
  },
  "created_at": "2026-12-08T15:30:00Z",
  "mcp_session": "mcp_sess_xyz789"
}
```

---

## What You Get (Ready to Share)

| Link | Use Case |
|------|----------|
| `checkout_url` | Direct to checkout (auto-applies discount if `?discount=LAUNCH30`) |
| `product_page_url` | Full sales page with curriculum, reviews, FAQ |
| `variant_core` | Direct to Guided tier checkout |
| `variant_premium` | Direct to Done-With-You tier checkout |
| `analytics.dashboard_url` | Your revenue, conversion, customer data |

---

## How It Works

### 1. MCP Connection (One-Time Setup)

```bash
# In your AI agent (Claude, Cursor, Codex, Gemini, etc.):
# Add MCP server: https://www.pocketsflow.com/mcp
# Sign in → Click "Allow access"
# Done. No API keys ever.
```

### 2. Product Creation Flow (`scripts/deploy.py`)

```python
# 1. Create product from metadata.json
# 2. Create variants (tiers) + payment plans
# 3. Upload all files from product_package/
# 4. Create discount codes
# 5. Configure upsells + order bump
# 6. Create webhook for fulfillment
# 7. Set up email sequence
# 8. Publish product (you confirm each step)
```

### 3. Confirmation Flow (Critical)

```
AI: "I'll create the product 'AI-Powered Notion System' at $297. Preview:
- Name: AI-Powered Notion System: Build Your Second Brain in 14 Days
- Price: $297.00 USD (core tier)
- Variants: Self-Study $97, Guided $297, Done-With-You $997
- Product page: Enabled with curriculum
- Status: Draft

[Confirm] [Cancel]"

You: "Confirm"

AI: "Done. Product created: prod_abc123. Product page: https://notionmastery.pocketsflow.com/ai-powered-notion-system"
```

**Nothing goes live without your explicit confirmation.**

---

## Pocketsflow MCP Tools Used

| Category | Tools |
|----------|-------|
| Products | `create_product`, `update_product`, `create_product_file`, `create_product_variant`, `publish_product` |
| Checkout | `create_checkout_session`, `create_checkout_link`, `update_checkout_settings` |
| Discounts | `create_discount`, `create_automatic_discount` |
| Upsells | `create_upsell`, `create_order_bump` |
| Webhooks | `create_webhook` |
| Email | `send_email_campaign`, `create_email_sequence` |
| Analytics | `get_product_analytics`, `get_analytics_summary` |

---

## References

- `references/mcp-tools.md` — Complete 305-tool reference with schemas
- `references/oauth-flow.md` — Setup for Claude, Cursor, Codex, Gemini, etc.
- `references/product-schema.md` — Pocketsflow product JSON schema
- `references/webhook-events.md` — Event payloads, retry logic, verification
- `references/email-templates.md` — Email template variables, sequences

---

## Usage in Agent

```
/pocketsflow-create
```

Uses `product_package/metadata.json` automatically. **Confirms every step with you.** Returns live links instantly.

---

## Configuration

| Env Var | Required | Description |
|---------|----------|-------------|
| *(none)* | — | **No API keys** — OAuth handled by AI app |

### Connect Pocketsflow MCP in Your AI App

| App | Steps |
|-----|-------|
| **Claude** | Settings → Connectors → Add custom connector → `https://www.pocketsflow.com/mcp` → Allow |
| **Cursor** | Settings → MCP → Add server → `https://www.pocketsflow.com/mcp` → Allow |
| **Codex** | Settings → MCP Servers → Add → `https://www.pocketsflow.com/mcp` → Allow |
| **Gemini CLI** | `gemini mcp add pocketsflow https://www.pocketsflow.com/mcp` → Allow |
| **ChatGPT** | Developer mode → Create app with URL → Allow |
| **Perplexity** | Settings → Connectors → Custom → Remote → `https://www.pocketsflow.com/mcp` → Allow |