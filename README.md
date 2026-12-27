# OrboBot

[![Live App](https://img.shields.io/badge/Live-orbobot--ai.vercel.app-00d4ff?style=flat-square)](https://orbobot-ai.vercel.app)
[![Node](https://img.shields.io/badge/Node-22.x%20LTS-6366f1?style=flat-square)](https://nodejs.org)
[![Region](https://img.shields.io/badge/Vercel-Mumbai%20(bom1)-0b0f19?style=flat-square)](https://vercel.com)

**OrboBot** is a standalone, approval-first AI operator workspace for small businesses, clinics, agencies, and solo founders. Four specialized bots — **Chief**, **WhatsApp Desk**, **Lead Hunter**, and **Site Builder** — work from one obsidian-dark dashboard with inline **Approve / Edit / Skip** cards so nothing goes out without your sign-off.

- **Live site:** https://orbobot-ai.vercel.app
- **Interactive sandbox (no sign-up):** https://orbobot-ai.vercel.app/demo
- **Industry playbooks:** https://orbobot-ai.vercel.app/solutions
- **Pricing & UPI checkout:** https://orbobot-ai.vercel.app/pricing · https://orbobot-ai.vercel.app/checkout
- **Repository:** https://github.com/aidendify/orbobot

## Key Capabilities

- **Approval-first AI team:** Chief orchestrates WhatsApp Desk, Lead Hunter, and Site Builder; every external message, booking, or publish queues an inline approval card.
- **WhatsApp Business API & one-tap fallback:** Native Meta Cloud API setup in Settings → Integrations, plus click-to-chat `wa.me` fallback links.
- **14-section Website Builder:** Generate and publish business websites directly to `/s/<slug>` or connect a custom domain.
- **Unified CRM, Front Desk & Schedules:** Track leads, enquiries, follow-ups, and one-sentence recurring schedules from one workspace.
- **Built-in AI spend caps & BYOK:** Free BYOK tier or included AI credits with daily/monthly spend guardrails and INR/UPI billing.
- **Multi-tenant Postgres RLS:** Strict tenant isolation via Row-Level Security (`orbobot_app` non-superuser role, `orbobot_tenants`).

## Quick Start (Local)

```bash
git clone https://github.com/aidendify/orbobot.git
cd orbobot
cp .env.example .env
npm install
npm start
```

Open http://localhost:3000 (or http://localhost:3000/demo for the no-signup interactive sandbox).

## Useful Commands

| Command | Purpose |
| --- | --- |
| `npm start` | Run the OrboBot server locally |
| `npm run check` | Verify syntax and static checks across all files |
| `npm test` | Run the full test suite |
| `npm run db:setup` | Initialize Postgres schema, RLS policies, and `orbobot_app` role |
| `npm run db:fix` | Diagnose and repair local PostgreSQL connection settings |

## Deploying on Vercel

OrboBot is configured for **Vercel** in **Mumbai (`bom1`)** on **Node 22.x**. Set your Production environment variables (`DATABASE_URL`, `OPENROUTER_API_KEY`, `BREVO_API_KEY`, `COMPOSIO_API_KEY`, `SESSION_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `UPI_VPA`) in the Vercel dashboard and deploy from `main`.

## License

Proprietary / Unlicensed — see [LICENSE](LICENSE).
