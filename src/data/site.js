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
    name: 'Aegis', status: 'Private platform · in development', category: 'Governed personal intelligence',
    introduction: 'An assistant should understand the work, explain its reasoning, and know when to ask before acting. That is the idea behind Aegis.',
    overview: 'Aegis is a personal-intelligence platform being developed to bring projects, context, model access, and tools into one coordinated experience. The goal is useful assistance with explicit boundaries—not an agent with unrestricted access to your digital life.',
    features: [
      ['Context with provenance', 'Connect a recommendation to the information behind it, keep uncertainty visible, and make corrections possible.'],
      ['Local-first direction', 'Use local models where practical, with optional cloud providers for tasks that justify the cost and data sharing. Provider availability depends on the deployment.'],
      ['Human authority', 'Separate drafting, recommending, and acting. Sensitive external actions require the appropriate approval.'],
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
    name: 'Zicotix Workspace', status: 'Commercial product · launch build in development', category: 'Decision intelligence workspace',
    introduction: 'One workspace for turning uncertain ideas, evidence, product economics, and commerce performance into clearer decisions.',
    overview: 'Zicotix Workspace brings four deterministic decision modules into one local-first interface: Command for weighted decisions, Scout for product economics, Research for evidence quality, and Commerce for funnel and contribution analysis. The downloadable Core tier stays useful for free; optional Pro and Studio plans add hosted intelligence and enrichment.',
    features: [
      ['One project history', 'Move from a decision to product scouting, research, and commerce analysis without splitting the work across separate apps.'],
      ['Local-first core', 'Core includes the deterministic engines, three active projects, local run history, and JSON export without requiring hosted credits.'],
      ['Optional hosted intelligence', 'A 14-day Pro trial and paid plans add Copilot, enrichment, and higher limits. Z-Credits are reserved for variable-cost hosted operations, not local calculations.'],
    ],
    workflow: [
      ['Frame the decision', 'Use Command to compare alternatives, criteria, confidence, and sensitivity.'],
      ['Test the economics', 'Use Scout to calculate contribution margin and acquisition break-even points before committing capital.'],
      ['Check the evidence', 'Use Research to score claim support, recency, source quality, and uncertainty.'],
      ['Operate from the result', 'Use Commerce to connect funnel performance to contribution economics and choose a bounded next action.'],
    ],
    example: '“Should we launch this product, what evidence supports the decision, and what does the funnel need to look like for the economics to work?”',
    exampleNote: 'Local deterministic modules do not consume Z-Credits. Hosted features depend on an account, plan entitlement, and available credit balance.',
    boundaries: 'The commercial workspace is being developed as a free-download product with optional subscriptions. Payment state is handled server-side through Stripe; hosted AI remains fail-closed until a production provider is configured.',
    roadmap: ['Launch the unified Core workspace', 'Connect production account hosting and Stripe Price IDs', 'Add governed hosted Copilot, enrichment, batch runs, and automation recipes'],
    tech: ['React', 'Decision analysis', 'Operations research', 'Local-first storage', 'Stripe billing'],
    link: null,
  },
}
