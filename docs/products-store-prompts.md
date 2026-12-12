# Arkanet Products Store — Prompts

Covers every product in `src/lib/productsData.ts` except Prostack.

---

## 1. Page redesign prompt (premium software store)

> Redesign the Arkanet `/products` page into a premium software store where visitors browse, view and download Arkanet's free and paid software. Keep the site's existing font, colour palette and fluid type scale, and keep the same left edge and section padding as the other pages.
>
> **Hero:** a short headline ("Software built by Arkanet. Ready to run.") with one supporting line, a search field, and filter chips for category (Team Workspace, Applied AI, Developer Tools, Security & Cloud, Analytics) and price (All / Free / Paid).
>
> **Featured product:** a wide spotlight card for Orbit by Arkanet with a large product image, the tagline, a price badge, and two actions: "Open Orbit" and "View details".
>
> **Product grid:** cards with a 16:10 product image, name, category, one-line tagline, a price badge (Free / Paid / Contact sales), platform icons (Web, Windows, macOS, Linux, CLI) and a primary action ("Download", "Get it" or "Open app"). On hover, the card lifts slightly and its border glows softly. No heavy zoom effects.
>
> **Product detail drawer/page:** a screenshot gallery, a feature list, system requirements, version and changelog, licence, pricing, and download buttons for each platform.
>
> **Trust strip:** "Built and maintained by Arkanet Technologies", plus notes on signed installers, regular updates and support.
>
> The page should feel calm and expensive: generous whitespace, refined borders, subtle gradients and no clutter. It must be fully responsive and accessible (keyboard focus states, alt text, AA contrast).

---

## 2. Product content + image prompts

Shared image style (append to every image prompt):
*"Premium dark UI product render, deep navy-to-black background, soft cinematic studio lighting, subtle glass reflections, crisp interface details, Arkanet blue accent glow, 16:10, ultra sharp, no text artefacts, no logos other than the product name."*

### Orbit by Arkanet — Team Workspace (live: https://orbit.arkanet.ae)
**Content prompt:** Write a store listing for Orbit by Arkanet, a self-hosted team workspace that brings groups, direct messages, calls, threads and tasks together in one place on your own server. Audience: teams that want Slack-style collaboration without handing their data to a third party. Include a tagline, a 2-sentence summary, 5 feature bullets, and a "Data stays on your server" privacy callout. CTA: "Open Orbit".
**Image prompt:** A floating laptop and phone showing a modern chat workspace, with a channel sidebar, a threaded conversation, a live call tile with avatars and a task checklist panel. Orbital rings arc softly around the devices to suggest "orbit". Calm blue and violet accents.

### NeuralDesk AI — Applied AI
**Content prompt:** Store listing for NeuralDesk AI, a private enterprise knowledge engine that indexes company documents and answers questions with cited sources, running entirely on private infrastructure. Include the tagline, summary, 5 features (document ingestion, semantic search, cited answers, role-based access, on-premises deployment) and pricing (Paid).
**Image prompt:** A desktop app window with an AI chat panel answering a question, highlighted citation chips linking to PDF and document thumbnails, and a faint neural-network mesh glowing behind the window.

### ArkCloud Zero-Trust Gateway — Security & Cloud
**Content prompt:** Store listing for ArkCloud Zero-Trust Gateway, a high-throughput edge API gateway and zero-trust access proxy. Features: identity-aware routing, mTLS, rate limiting, audit logs and edge caching. Pricing: Paid.
**Image prompt:** A translucent glass shield in front of a network of glowing nodes, with API request lines passing through a secure checkpoint and a small dashboard panel showing requests per second and blocked threats.

### DevStream CI/CD — Developer Tools
**Content prompt:** Store listing for DevStream CI/CD, an automated build, containerisation and edge deployment pipeline. Features: Git-triggered builds, Docker images, parallel tests, preview environments and one-click rollback. Pricing: Free tier + Paid.
**Image prompt:** A horizontal pipeline visualisation running Build → Test → Container → Deploy, with stages lighting up green, container cubes moving along a glowing track, and a terminal panel showing a successful deploy.

### ArkMetrics Studio — Analytics
**Content prompt:** Store listing for ArkMetrics Studio, real-time application telemetry and commerce analytics. Features: live dashboards, funnel analysis, Core Web Vitals, revenue tracking and alerting. Pricing: Paid.
**Image prompt:** A wide analytics dashboard with live line charts, a conversion funnel, KPI tiles and a world heat-map, in a dark glass UI with cyan and blue data lines.

### ArkValidator CLI — Developer Tools
**Content prompt:** Store listing for ArkValidator CLI, an automated Core Web Vitals, SEO and accessibility audit tool for the command line. Features: CI integration, JSON/HTML reports, score thresholds and a batch URL audit. Pricing: Free / open source. CTA: "Download" with the install command.
**Image prompt:** A sleek terminal window showing colourful audit output (green check marks, performance scores 98/100/100, accessibility warnings), with a translucent score gauge floating beside it.

### Liquid Theme DevTools — Developer Tools
**Content prompt:** Store listing for Liquid Theme DevTools, a browser inspector and live reloader for Shopify and Liquid developers. Features: Liquid object inspector, live reload, schema validation and performance hints. Pricing: Free. CTA: "Add to browser".
**Image prompt:** A browser window showing a storefront, with a docked developer panel listing Liquid objects in a tree view and live-reload pulse rings around the page. Green and teal commerce accents.

### GitAudit Secret Scanner — Security & Cloud
**Content prompt:** Store listing for GitAudit Secret Scanner, a high-speed scanner that finds leaked Git secrets and private credentials. Features: full-history scan, 200+ secret patterns, pre-commit hook, CI mode and SARIF output. Pricing: Free + Pro.
**Image prompt:** A Git commit graph with one commit highlighted in red, a magnifying lens revealing a masked API key (`sk_live_••••`), and a terminal reporting "3 secrets found", on a dark security aesthetic with red and blue accents.
