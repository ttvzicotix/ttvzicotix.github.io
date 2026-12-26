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
    name: 'DegreeROI', status: 'Team semester project · IEM 4723', category: 'Decision support & analytics',
    introduction: 'Compare college degrees by real cost, debt, and career earnings instead of guessing at tuition stickers.',
    overview: 'DegreeROI is an end-to-end decision-support system built as a team project for IEM 4723 (Information Systems Design) alongside teammates Ryan and Killian. It pairs a PostgreSQL database and Docker setup with an interactive Streamlit dashboard to explore higher-education ROI, graduate debt, and career outcomes.',
    features: [
      ['PostgreSQL + Docker stack', 'Structured relational schema and reproducible container setup so anyone can spin up the full pipeline locally.'],
      ['Interactive Streamlit dashboard', 'Filter majors, debt loads, and earning projections side by side with clear visuals.'],
      ['Collaborative build', 'Developed jointly as a team project — full source history lives on the upstream team repo and my fork on GitHub.'],
    ],
    workflow: [
      ['Spin up the stack', 'Clone the repo and run Docker to boot PostgreSQL and the Streamlit dashboard together.'],
      ['Load degree & wage data', 'Populate the relational tables covering tuition, debt, and graduate earnings outcomes.'],
      ['Compare ROI paths', 'Filter majors and scenarios inside Streamlit to see payoff timelines and debt load.'],
      ['Share the team repo', 'All code stays open on GitHub under both the upstream team repo (Rleslie356) and my fork.'],
    ],
    example: '“How does expected 10-year earnings stack up against total debt across two different majors?”',
    exampleNote: 'Team credit: built alongside classmates Ryan and Killian (upstream repo: github.com/Rleslie356/DegreeROI).',
    boundaries: 'Collaborative academic project (not a solo build). Hosted/local availability depends on running the Docker + Streamlit stack from GitHub.',
    roadmap: ['Public team repository on Rleslie356/DegreeROI and fork on ttvzicotix/DegreeROI', 'Clean deployment note and live demo link when hosted'],
    tech: ['Python', 'PostgreSQL', 'Docker', 'Streamlit', 'Decision Support'],
    link: { label: 'View team repo (Rleslie356/DegreeROI)', url: 'https://github.com/Rleslie356/DegreeROI' },
    secondaryLink: { label: 'View my fork (ttvzicotix/DegreeROI)', url: 'https://github.com/ttvzicotix/DegreeROI' },
  },
}
