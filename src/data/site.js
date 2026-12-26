// Public-facing configuration only. Never place API secrets, Stripe Price IDs, or webhook secrets here.
const workspaceUrl = String(import.meta.env.VITE_ZICOTIX_WORKSPACE_URL || '').trim()

export const site = {
  name: 'Zicotix',
  email: 'zicotixai@protonmail.com',
  url: 'https://ttvzicotix.github.io',
  // FormSubmit verifies the destination inbox on first use.
  formEndpoint: 'https://formsubmit.co/ajax/zicotixai@protonmail.com',
  // Enable only after Andrew confirms the activation and receives a test message.
  contactDeliveryVerified: false,
  // Set only after the production Workspace/account service/Stripe test-mode launch gate is complete.
  workspaceUrl: workspaceUrl || null,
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
    introduction: 'One workspace for turning uncertain choices, evidence, product economics, and commerce performance into clearer decisions.',
    overview: 'Zicotix Workspace combines four deterministic decision modules in one local-first project system. Core gives people enough real capability to prove the workflow for free; Pro and Studio unlock the product and commerce modules plus hosted intelligence where it adds value.',
    features: [
      ['Core · Free', 'Full Command + Research, three active projects, guided inputs, decision dashboards, local history/export, plus real sample previews of Scout + Commerce. Local deterministic work uses zero Z-Credits.'],
      ['Pro · $14/month', 'All four modules with custom inputs, unlimited projects, saved Scout/Commerce runs, hosted Copilot and enrichment as the hosted service comes online, and 1,000 Z-Credits per paid cycle. A one-time 14-day trial includes 500 trial Z-Credits.'],
      ['Studio · $44/month', 'Everything in Pro plus 5,000 Z-Credits per paid cycle and Batch Lab for comparing up to 100 deterministic scenarios locally. Scheduled automation remains a later governed roadmap feature rather than a launch claim.'],
    ],
    workflow: [
      ['Frame the decision', 'Use Command to compare alternatives, hard constraints, confidence, tradeoffs, and winner sensitivity.'],
      ['Interrogate the evidence', 'Use Research to expose support, contradiction, source quality, recency, independence, and evidence gaps.'],
      ['Test the economics', 'Trial/Pro unlocks Scout for contribution margin, break-even acquisition economics, fixed-cost thresholds, and downside/base/upside scenarios.'],
      ['Operate from the result', 'Trial/Pro unlocks Commerce for funnel integrity, bottleneck diagnosis, contribution economics, ad headroom, and bounded kill / iterate / scale signals. Project Pulse keeps the latest four-module picture together.'],
    ],
    example: '“Should we launch this product, how robust is the decision, what evidence is weak, and what economics must be true before we scale?”',
    exampleNote: 'Z-Credits are non-transferable service units with no cash value. They are used only for variable-cost hosted operations and are not charged for local deterministic runs.',
    boundaries: 'The production Workspace URL is intentionally hidden until account hosting, monthly Stripe Price IDs, signed webhooks, test-mode checkout/cancellation, and release acceptance are verified. Stripe secrets and Price IDs never enter this public frontend. Paid local-module packaging is also being hardened so UI gating is not misrepresented as DRM.',
    roadmap: ['Ship a verified downloadable Core build', 'Complete production account hosting + Stripe monthly checkout', 'Launch governed hosted Copilot/enrichment, then add scheduled Studio automation only after a durable worker and approval boundary exist'],
    tech: ['React', 'Decision analysis', 'Evidence scoring', 'Local-first storage', 'Stripe subscriptions'],
    link: workspaceUrl ? { label: 'Open Zicotix Workspace', url: workspaceUrl } : null,
  },
}
