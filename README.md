# Research Youtube for the best digital products you can sell and also create them

**5 agent skills for researching YouTube/Instagram channels → creating digital products via Pocketsflow MCP.**

Install all 5 skills:
```bash
npx skills@latest add your-org/digital-product-studio-skills
```

Or install individually:
```bash
npx skills add your-org/digital-product-studio-skills/skills/channel-research
npx skills add your-org/digital-product-studio-skills/skills/audience-intelligence
npx skills add your-org/digital-product-studio-skills/skills/product-ideation
npx skills add your-org/digital-product-studio-skills/skills/pocketsflow-create
npx skills add your-org/digital-product-studio-skills/skills/launch-sequence
```

---

## Skills

| Skill | Description |
|-------|-------------|
| [`channel-research`](skills/channel-research/SKILL.md) | Scrape YT/IG via Apify, analyze with Gemini 4 Neon vision |
| [`audience-intelligence`](skills/audience-intelligence/SKILL.md) | Cluster comments → 3 personas with pain points & WTP scoring |
| [`product-ideation`](skills/product-ideation/SKILL.md) | Map insights → 3 ranked product concepts (course/template/membership) |
| [`pocketsflow-create`](skills/pocketsflow-create/SKILL.md) | Create products via Pocketsflow MCP (305 tools, OAuth, no API keys) |
| [`launch-sequence`](skills/launch-sequence/SKILL.md) | Generate sales page, 5-email sequence, 10 social posts, checkout optimization |

---

## Quick Start in Your AI Agent

1. **Install skills** (see above)
2. **Connect Pocketsflow MCP** in your AI app:
   - Add MCP server: `https://www.pocketsflow.com/mcp`
   - Sign in with OAuth → Click "Allow access"
3. **Run the pipeline**:

```
Use the channel-research skill to analyze @creatorhandle on YouTube.
Then use audience-intelligence on the research output.
Then use product-ideation with the audience intelligence.
Then use pocketsflow-create to launch the top concept.
Then use launch-sequence to generate all launch assets.
```

---

## Required API Keys

| Key | Used By | Get It At |
|-----|---------|-----------|
| `APIFY_TOKEN` | channel-research | console.apify.com |
| `GEMINI_API_KEY` | channel-research | aistudio.google.com |
| `ANTHROPIC_API_KEY` | audience-intelligence, product-ideation, launch-sequence | console.anthropic.com |

**Pocketsflow** uses OAuth — no API key needed. Just connect the MCP server in your AI app.

---

## Skill Details

### 1. channel-research
**Input:** `{ platform: "youtube|instagram", identifier: "URL or @handle", max_items: 50 }`  
**Output:** Content pillars, formats, hooks, engagement patterns, posting cadence

### 2. audience-intelligence  
**Input:** Channel research + comment data  
**Output:** 3 personas with demographics, pain points (ranked by WTP), buying signals, objections, language patterns

### 3. product-ideation
**Input:** Channel research + audience intelligence + creator constraints  
**Output:** 3 ranked concepts with title, promise, curriculum, pricing tiers, launch strategy, revenue projections

### 4. pocketsflow-create
**Input:** Top product concept + creator info + launch config (discount, upsells, webhook)  
**Output:** Live Pocketsflow product with checkout, discounts, upsells, order bumps, webhooks, email sequence

### 5. launch-sequence
**Input:** Product concept + audience intelligence + Pocketsflow product + creator voice  
**Output:** Sales page (MDX), 5-email sequence, 10 social posts (X/LinkedIn/Threads/IG), checkout optimization, 14-day launch calendar

---

## Pocketsflow MCP

- **Server:** `https://www.pocketsflow.com/mcp`
- **Auth:** OAuth (sign in once, click "Allow access")
- **305 tools:** Products, checkout, discounts, subscriptions, customers, analytics, email, webhooks, payouts
- **Merchant of Record:** Handles tax (130+ countries), fraud, refunds, payouts
- **Cost:** 2% + processing, no monthly fees

---

## License

MIT
