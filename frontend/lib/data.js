export const DATA_FRAMEWORKS = [
  'React', 'Next.js', 'Vue', 'Nuxt', 'Remix', 'SvelteKit', 'Angular', 'Astro', '+5 more',
]

export const DATA_STATS = [
  { target: 14209, label: 'sites scanned' },
  { target: 3.4,   label: 'avg issues found', decimal: true },
  { target: 45,    label: 'avg scan time', prefix: '~', suffix: 's' },
  { target: 12,    label: 'frameworks supported' },
]

export const DATA_HOW_IT_WORKS = [
  { num: '01', icon: 'ph-globe',          title: 'Paste your URL',           desc: 'We detect your framework automatically. No install, no config, no signup.' },
  { num: '02', icon: 'ph-shield-warning', title: 'We scan like an attacker',  desc: 'We analyze your JS to find secrets, broken checks, and risky patterns attackers target.' },
  { num: '03', icon: 'ph-lightning',      title: "See what's leaking",       desc: 'Plain-English findings — what it is, who can exploit it, how to fix it.' },
]

export const DATA_FINDINGS = [
  {
    severity: 'Critical',
    title: "Any user can read anyone's orders",
    desc: "No ownership check on /api/orders/:id — change the ID and you get someone else's data.",
    file: 'pages/api/orders/[id].js',
    exploit: [
      '// From browser DevTools console:',
      "fetch('/api/orders/99999')",
      '  .then(r => r.json())',
      '  .then(data => console.log(data))',
      '',
      '// → { id: 99999, email: "victim@…",',
      '//     items: […], address: "…" }',
    ].join('\n'),
    fix: [
      'export default async function handler(req, res) {',
      '  const session = await getSession(req)',
      '  const order   = await db.orders.findById(req.query.id)',
      '',
      '  // Add this ownership check:',
      '  if (order.userId !== session.user.id) {',
      "    return res.status(403).json({ error: 'Forbidden' })",
      '  }',
      '',
      '  res.json(order)',
      '}',
    ].join('\n'),
  },
  {
    severity: 'Critical',
    title: 'Stripe live key in your bundle',
    desc: 'sk_live_* found in vendor.chunk.js — visible to anyone who opens DevTools.',
    file: 'vendor.chunk.js:1',
    snippet: 'sk_live_4xK2mNp8…',
    exploit: [
      '// Open DevTools → Sources → vendor.chunk.js',
      '// Cmd+F "sk_live" — full key is exposed.',
      '',
      '// Attacker can now:',
      '// - Create charges on your account',
      '// - Access all customer data',
      '// - Issue refunds',
    ].join('\n'),
    fix: [
      '// Move Stripe to a server-side API route only:',
      '// pages/api/create-payment.js',
      '',
      "import Stripe from 'stripe'",
      'const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)',
      '//                         ↑ server-side env only — never NEXT_PUBLIC_',
      '',
      '// Remove any client-side stripe imports entirely.',
    ].join('\n'),
  },
]

export const DATA_SCAN_TARGETS = [
  { icon: 'ph-seal-check', label: 'Your site',           desc: 'check before you ship' },
  { icon: 'ph-users',      label: "Your client's site",  desc: 'find issues before they do' },
  { icon: 'ph-globe',      label: 'Any public site',     desc: "see what's out there" },
]

export const FREE_FEATURES     = ['1 free scan', '2 findings shown', 'Framework detection']
export const PRO_FEATURES      = ['Unlimited scans', 'All findings + how to fix each one', 'Re-scan on every deploy', 'Email alert on new issues']
export const LIFETIME_FEATURES = ['Everything in Pro — forever', 'All future detectors & checks', 'API access (coming soon)', 'Priority support', 'Founding member status']
