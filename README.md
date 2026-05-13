# Ada — Admin console for enterprise CX automation

> **Live demo:** https://rishabh-ada-platform.vercel.app

![Ada home](screenshots/ada-homepage.png)

## About Ada

**Industry:** Customer experience automation / Conversational AI

**What they do:** Ada is an enterprise AI customer-service platform. Companies use it to deploy AI agents that handle support conversations across chat, email, social, and voice — automating containment and resolution at scale.

## The case study

**Problem.** Deploying an AI customer-service agent at enterprise scale isn't a chat widget — it's a long-running operations job. Teams need to configure the knowledge base, design playbooks and actions, manage channels, test variants, and read performance back. Most demo-grade AI products show only the conversation UI; the actual product surface is the admin console behind it.

**Approach.** The demo builds the admin side. A home dashboard with containment and resolution KPIs. A conversations browser for inspecting AI-handled interactions across channels. A testing / workflows surface for trying playbook variants before they ship. A config suite covering knowledge base, playbooks, actions, brand intelligence, channels, and APIs/webhooks. An analytics page for trend tracking. And a "Customer Automations" feature concept showing customer-initiated automation workflows.

**Outcome.** An admin surface that mirrors how Ada is actually operated by an enterprise team — not the chat bubble, but the cockpit behind it.

## What I built

- Home dashboard with containment rate, resolution rate, and conversation volume metrics
- Conversations browser across chat, email, social channels
- Testing / Workflows view — playbook variants and behavior testing
- Config Suite — knowledge base, playbooks, actions, brand intelligence, channel management, APIs/webhooks
- Analytics page with performance trends and KPI tracking
- **Customer Automations** — feature concept for customer-initiated automation workflows
- Multi-page navigation that mirrors a real enterprise admin product

## Tech stack

- Vite + React 18 with React Router
- Tailwind CSS, PostCSS
- Recharts (analytics), lucide-react (icons)
- Deployed on Vercel

## Run locally

```bash
git clone https://github.com/rishabhqueens/ada-platform-demo.git
cd ada-platform-demo
npm install
npm run dev
```

## Screenshots

![Home](screenshots/ada-homepage.png)
![Playbook Tester](screenshots/ada-playbooktester.png)

---

Part of the [PM Reimagines](https://github.com/rishabhqueens/pm-reimagines) portfolio — a set of product-management case studies built as working demos.

> *This is an unaffiliated personal demo built to explore product ideas in Ada's space. It is not endorsed by, affiliated with, or representative of Ada Support Inc. All brand names and trademarks belong to their respective owners.*
