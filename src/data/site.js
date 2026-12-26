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
      ['Understand', 'Start with the goal, relevant context, and the limits of the request.'],
      ['Evaluate', 'Compare options, identify missing information, and choose a suitable reasoning path.'],
      ['Recommend', 'Return a proposal with evidence, uncertainty, and expected consequences.'],
      ['Approve & review', 'Request approval where needed, then record what actually happened rather than assume success.'],
    ],
    example: '“Help me plan this project. What is blocking progress, what information is missing, and what should I do next?”',
    exampleNote: 'Illustrative workflow, not a live agent session or a promise that every integration is available.',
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
      ['Describe the problem', 'Specify demand points, candidate locations, and the question you need to answer.'],
      ['Choose an objective', 'Decide whether the priority is average travel, worst-case access, or service coverage.'],
      ['Compare scenarios', 'Evaluate feasible alternatives and examine sensitivity to the inputs.'],
      ['Make the decision', 'Use the results as decision support, with assumptions and limitations visible.'],
    ],
    example: '“Where should a new service center go: the lowest average travel distance, the smallest worst-case trip, or the greatest coverage?”',
    exampleNote: 'Illustrative facility-location scenario; no customer dataset is exposed on this site.',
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
      ['Connect optionally', 'Paste a Dota account ID or detect live from the local GSI bridge — no DotaSage account required.'],
      ['Enter the draft', 'Track bans, ally picks, and enemy picks in real time.'],
      ['Compare picks', 'Review scored counter/synergy suggestions and matchup plans.'],
      ['Review post-match', 'Inspect outcomes and refine hero pool notes for future drafts.'],
    ],
    example: '“We need a safe offlane pick that handles their early push and combos with our mid.”',
    exampleNote: 'Uses public OpenDota data plus optional local live-game state.',
    boundaries: 'Open-source community tool deployed on Vercel. Not affiliated with Valve or Dota 2. Visual polish and deeper 5×5 matchup matrix refinements are tracked in GitHub issue #21.',
    roadmap: ['Refined visual cleanup and draft clarity', '5×5 matchup matrix & data freshness indicators', 'More coherent advanced build guidance'],
    tech: ['React', 'Vite', 'OpenDota API', 'Local GSI Bridge', 'Vercel'],
    link: { label: 'Open DotaSage live', url: 'https://dotasage.vercel.app/' },
  },
}
