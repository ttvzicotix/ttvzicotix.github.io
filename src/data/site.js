// Public-facing configuration only. Never place API secrets here.
export const site = {
  name: 'Zicotix',
  email: 'zicotixai@protonmail.com',
  url: 'https://ttvzicotix.github.io',
  // FormSubmit verifies the destination inbox on first use.
  formEndpoint: 'https://formsubmit.co/ajax/zicotixai@protonmail.com',
  // Enable only after Andrew confirms the activation and receives a test message.
  contactDeliveryVerified: false,
  shopUrl: null,
}
export const socials = [
  { name: 'GitHub', handle: 'ttvzicotix', url: 'https://github.com/ttvzicotix', source: 'connected repository owner' },
  { name: 'TikTok', handle: '@zicotixai', url: 'https://www.tiktok.com/@zicotixai', source: 'owner-reported handle; not independently verified' },
  { name: 'YouTube', handle: '@Zicotix', url: 'https://www.youtube.com/@Zicotix', source: 'Public channel metadata: UCDU_CBpnuxuvTqcf0FKrPmg; Zicotix title, Gaming keywords and montage history match owner description' },
  { name: 'Instagram', handle: '@zicotixai', url: 'https://www.instagram.com/zicotixai/', source: 'Provisional: first handle supplied by owner; owner also mentioned zicotix. Instagram lookup rate-limited; owner confirmation pending', confirmed: false },
]
export const projectDetails = {
  aegis: {
    name: 'Aegis', status: 'Active harness · local-first PWA & desktop', category: 'Governed personal intelligence',
    introduction: 'An assistant should mediate every route, estimate cost before spending, and ask before acting. That is Aegis.',
    overview: 'Aegis is a local-first AI harness and desktop/PWA shell that mediates local Ollama models, optional OpenRouter/Gemini BYOK APIs, MCP tools, and workspace diffs behind strict data-classification and approval gates.',
    features: [
      ['Data-classification gate', 'Hard-blocks secrets from cloud routes and keeps sensitive data local or explicitly redacted before outbound calls.'],
      ['Local-first streaming & BYOK', 'Auto-detects local Ollama with hardware-matched quantized models and streams optional OpenRouter or Gemini routes with pre-flight cost estimates.'],
      ['Bounded tools & MCP', 'Runs read-only workspace checks automatically while pausing file writes, terminal runtime calls, MCP executions, and paid external actions for human approval.'],
    ],
    workflow: [
      ['Talk or type locally', 'Type a prompt or hit the mic. It runs on your own Ollama model in under half a second — or routes to OpenRouter / Gemini only when you pick it.'],
      ['Automatic safety check', 'Before anything leaves your laptop, Aegis scans for keys, tokens, and personal data and shows you an estimated dollar cost for paid models or video/image calls.'],
      ['Read files, pause for writes', 'Ask it to list or summarize files in your repo and it reads them straight away. Edits, shell commands, and MCP tool calls wait for your click.'],
      ['Remember what matters', 'Save notes and preferences to local disk so Aegis picks up where you left off after closing the app.'],
    ],
    example: '“Read README.md and tell me what broke, or run pytest after I approve it.”',
    exampleNote: 'Actual local desktop harness built in Python + React + Ollama.',
    boundaries: 'Aegis is an ongoing private project, not a generally available hosted service. This portfolio does not connect to its tools, private memory, or accounts. Model selection does not grant action permissions.',
    roadmap: ['Native provider gateway and clearer model selection', 'Voice and cross-device workflows', 'Approved integrations and public-data exploration'],
    tech: ['Python', 'React', 'Local / cloud models', 'Typed tools', 'Audit-oriented design'],
    link: null,
  },
  optima: {
    name: 'Optima', status: 'Interactive PWA demo · solver-backed core', category: 'Optimization & decision support',
    introduction: '“Best” depends on what you are optimizing. Optima makes the objective, constraints, and tradeoffs visible on an interactive map.',
    overview: 'Optima turns facility-location math into a clean, mobile-friendly decision tool powered by HiGHS. Compare efficiency (p-median), fairness (p-center), and coverage (maximal covering) visually with zero black-box AI math.',
    features: [
      ['Define the objective', 'Compare weighted total distance, worst-case distance, and coverage within a service threshold. Those objectives can lead to different locations.'],
      ['Make constraints explicit', 'Treat demand, candidate sites, and operating limits as inputs to the decision—not details hidden inside a chat response.'],
      ['Explain the recommendation', 'Show why one scenario is preferred and what changes when assumptions change.'],
    ],
    workflow: [
      ['Drop in sites & demand', 'List where demand is, which sites you could open, and the travel time or distance between them.'],
      ['Pick what "best" means', 'Flip between lowest total travel (p-median), shortest worst-case trip (p-center), or most demand inside a cutoff (maximal covering).'],
      ['See the map move', 'The HiGHS solver computes the exact optimum and plots the winner, assignment lines, and any uncovered spots side by side.'],
      ['Keep the math honest', 'No AI guesswork on numbers — infeasible inputs fail loudly and every assumption stays visible.'],
    ],
    example: '“Should we open one hub for lowest average drive time, shortest worst-case drive, or most neighborhoods within 4 miles?”',
    exampleNote: 'Try it yourself in the offline interactive PWA inside Optima-Public.',
    boundaries: 'Optima-Public ships a synthetic-only, offline interactive PWA demo (All Rights Reserved). The private HiGHS core stays separate; no customer data is exposed on this site.',
    roadmap: ['Interactive spatial comparison PWA (live in Optima-Public)', 'Assisted problem definition wired to HiGHS validation', 'Mobile-first 2-tap field workflows & live facility map'],
    tech: ['Operations research', 'Optimization models', 'Scenario analysis', 'Geospatial interfaces'],
    link: { label: 'Explore the public lab', url: 'https://github.com/ttvzicotix/Optima-Public' },
  },
  dotasage: {
    name: 'DotaSage', status: 'Live open-source web app · v0.17', category: 'Real-time draft intelligence',
    introduction: 'Turn live hero pools, counter/synergy scores, and player history into a clear draft edge — without giving up privacy.',
    overview: 'DotaSage is an open-source Dota 2 draft assistant built with React, OpenDota integration, and an optional local Game State Integration (GSI) bridge. It scores counters, synergies, and game plans while keeping personal account IDs local.',
    features: [
      ['Counter & synergy scoring', 'Evaluates candidate picks against enemy threats and ally combos with clear role/lane context.'],
      ['Optional live-game sync', 'Pairs with a localhost GSI companion bridge to detect live drafts without exposing private player state.'],
      ['Privacy-first public build', 'Ships with zero hardcoded account IDs, API keys, or personal match exports.'],
    ],
    workflow: [
      ['Paste ID or sync live', 'Paste a Dota account ID or pull the draft straight off your local GSI bridge — no signup required.'],
      ['Track the draft', 'Click in bans, ally picks, and enemy picks as the draft unfolds.'],
      ['See counters & combos', 'Get scored hero picks based on real matchups, synergy, and role fit.'],
      ['Review after the game', 'Check what worked so your hero pool stays sharp next match.'],
    ],
    example: '“We need a safe offlane pick that handles their early push and combos with our mid.”',
    exampleNote: 'Uses public OpenDota data plus optional local live-game state.',
    boundaries: 'Open-source community tool deployed on Vercel. Not affiliated with Valve or Dota 2. Visual polish and deeper 5×5 matchup matrix refinements are tracked in GitHub issue #21.',
    roadmap: ['Refined visual cleanup and draft clarity', '5×5 matchup matrix & data freshness indicators', 'More coherent advanced build guidance'],
    tech: ['React', 'Vite', 'OpenDota API', 'Local GSI Bridge', 'Vercel'],
    link: { label: 'Open DotaSage live', url: 'https://dotasage.vercel.app/' },
  },
  degreeroi: {
    name: 'DegreeROI', status: 'Live web app · completed team project (IEM 4723)', category: 'Decision support & analytics',
    hideDirection: true,
    introduction: 'Compare college degrees by real cost, debt, and career earnings instead of guessing at tuition stickers.',
    overview: 'DegreeROI is a completed end-to-end decision-support system built as a team project for IEM 4723 (Information Systems Design) alongside teammates Ryan and Killian. It is hosted live on Streamlit Cloud so anyone can explore higher-education ROI, graduate debt, and career outcomes right in the browser — backed by a PostgreSQL + Docker stack in the open GitHub repo.',
    features: [
      ['Live on Streamlit Cloud', 'Open degree-roi.streamlit.app directly in your browser — no Docker or local setup required to explore the dashboard.'],
      ['PostgreSQL + Docker source', 'Full relational schema and containerized backend live on GitHub for anyone who wants to self-host or inspect the data pipeline.'],
      ['Collaborative team build', 'Built jointly with teammates Ryan and Killian — linking both the upstream team repo (Rleslie356) and my fork.'],
    ],
    workflow: [
      ['Open the live app', 'Launch degree-roi.streamlit.app in any browser — no installs, logins, or cloning needed.'],
      ['Pick your major & scenario', 'Filter degrees, tuition tiers, and loan assumptions side by side.'],
      ['Read the payoff math', 'Compare total graduate debt, expected earnings, and ROI timelines interactively.'],
    ],
    example: '“How does expected 10-year earnings stack up against total debt across two different majors?”',
    exampleNote: 'Team credit: built alongside classmates Ryan and Killian. Upstream repo: github.com/Rleslie356/DegreeROI.',
    boundaries: 'Completed academic team project (not a solo build). Public app is live on Streamlit Cloud; Docker setup in the repo is optional for self-hosting.',
    roadmap: [],
    tech: ['Streamlit Cloud', 'Python', 'PostgreSQL', 'Docker', 'Decision Support'],
    link: { label: 'Open live app', url: 'https://degree-roi.streamlit.app/' },
    secondaryLink: { label: 'Team repo (Rleslie356/DegreeROI)', url: 'https://github.com/Rleslie356/DegreeROI' },
  },
}
