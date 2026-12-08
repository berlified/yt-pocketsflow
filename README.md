# YT Pocketsflow

**4 agent skills + dashboard for researching YouTube/Instagram channels → creating digital products via Pocketsflow MCP.**

![Dashboard Preview](images/repo1.png)

![Pipeline Flow](images/repo2.png)

## The Workflow

```
/research @handle     →  Analyze channel, extract demand signals
/inspiration          →  Find winning products in niche, identify gaps
/create               →  Build product package (curriculum, assets, marketing)
/pocketsflow-create   →  Deploy to Pocketsflow, get live checkout links
```

## Install Skills

```bash
npx skills@latest add berlified/yt-pocketsflow
```

Or manually:
```bash
git clone https://github.com/berlified/yt-pocketsflow.git
cd yt-pocketsflow
node scripts/install-skills.js
```

## Skills

| Skill | Command | Purpose |
|-------|---------|---------|
| **research** | `/research @handle` | Scrape YT/IG → Gemini 4 Neon analysis → top videos, content pillars, hooks, **demand signals** (pain points ranked by WTP) |
| **inspiration** | `/inspiration` | Takes `/research` demand → finds competitor products → maps gaps → outputs **recommended positioning** |
| **create** | `/create` | Generates `product_package/`: curriculum, slides, scripts, Notion templates, AI prompts, marketing (sales page, 5 emails, 10 social posts), bonuses, `metadata.json` |
| **pocketsflow-create** | `/pocketsflow-create` | Reads `metadata.json` → deploys via Pocketsflow MCP (OAuth, 305 tools) → creates product, variants, payment plans, discounts, upsells, order bump, webhooks, email sequence → returns **live checkout links** |

## Dashboard

```bash
cd apps/dashboard && npm install && npm run dev
# Open http://localhost:7777
```

Features:
- **Pipeline view**: Research → Inspiration → Create → Pocketsflow
- **Research page**: Channel input → demand heatmap, pain points, product requests
- **Inspiration page**: Winning products table, price gaps, recommended positioning
- **Create page**: Tabbed view (Course assets, Marketing, Bonuses, Delivery, Metadata)
- **Pocketsflow page**: Deploy log, live links (product page, checkout, variants), analytics links, config viewer
- **Settings**: API keys, Pocketsflow MCP connection, theme

## Quick Start in Your AI Agent

1. **Install skills** (see above)
2. **Connect Pocketsflow MCP**:
   - Add MCP server: `https://www.pocketsflow.com/mcp`
   - Sign in with OAuth → Click "Allow access"
3. **Run the pipeline**:

```
/research @notionmastery on youtube
/inspiration
/create
/pocketsflow-create
```

## Required API Keys

| Key | Used By | Get It At |
|-----|---------|-----------|
| `APIFY_TOKEN` | research | console.apify.com |
| `GEMINI_API_KEY` | research | aistudio.google.com |
| `ANTHROPIC_API_KEY` | inspiration, create, pocketsflow-create | console.anthropic.com |

**Pocketsflow** uses OAuth — no API key needed. Just connect the MCP server in your AI app.

## Pocketsflow MCP

- **Server:** `https://www.pocketsflow.com/mcp`
- **Auth:** OAuth (sign in once, click "Allow access")
- **305 tools:** Products, checkout, discounts, subscriptions, customers, analytics, email, webhooks, payouts
- **Merchant of Record:** Handles tax (130+ countries), fraud, refunds, payouts
- **Cost:** 2% + processing, no monthly fees

## License

MIT