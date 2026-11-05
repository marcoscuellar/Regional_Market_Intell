// Authoritative data model, copied verbatim from the design reference
// (`National Picture.dc.html` → `this.REGIONS`). All data is static / in-memory.

export type WindowKey = 'now' | 'rolling' | 'days' | 'building' | 'selective'
export type RegionKey = 'national' | 'east' | 'midwest' | 'west'
export type SortMode = 'rank' | 'urgency'

export interface Segment {
  id: string
  name: string
  /** Human-readable action-window string shown on the tag. */
  window: string
  windowKey: WindowKey
  /** 1–5. "Hot" = heat >= 4. */
  heat: number
  metric: string
  metricLabel: string
  hook: string
  why: string
  profile: string
  signals: string
  nearshore: string
}

export interface CalloutItem {
  company: string
  location: string
  note: string
}

export interface Region {
  label: string
  tab: string
  summary?: string
  note?: string
  recommendation?: string
  callout?: CalloutItem[]
  segments: Segment[]
}

export const WINDOW_META: Record<WindowKey, { label: string; urgency: number }> = {
  now: { label: 'Now', urgency: 5 },
  rolling: { label: 'Rolling', urgency: 3 },
  days: { label: 'Near-term', urgency: 2 },
  building: { label: 'Building · Q4', urgency: 1 },
  selective: { label: 'Selective', urgency: 0 },
}

export const WINDOW_ORDER: WindowKey[] = ['now', 'rolling', 'days', 'building', 'selective']

export const ORDER: RegionKey[] = ['national', 'east', 'midwest', 'west']

export const REGIONS: Record<RegionKey, Region> = {
  national: {
    label: 'National',
    tab: 'National',
    segments: [
      {
        id: 'n-rcm',
        name: 'Healthcare Non-Clinical / RCM & Payment Integrity',
        window: 'Now',
        windowKey: 'now',
        heat: 5,
        metric: '75%',
        metricLabel: 'of non-clinical leaders plan H2 headcount growth',
        hook: 'Our strongest onshore + nearshore double-fit.',
        why: 'CMS prior-auth rule live since Jan 1; 75% of non-clinical leaders plan H2 headcount growth; the dollar value of denied claims is up 12–14%. The strongest onshore + nearshore double-fit we have.',
        profile: 'Mid-market RCM & payment-integrity vendors, regional health systems, physician groups; $50M–$1B, <3,000 EEs.',
        signals: 'Funding rounds; new office / market entry; denial & audit pressure; live coding, billing, CDI, and ops reqs.',
        nearshore: 'HIPAA-compliant coding, clinical review, and credentialing staffed from Costa Rica.',
      },
      {
        id: 'n-cyber',
        name: 'Cybersecurity — GRC / Cloud / IAM',
        window: 'Rolling',
        windowKey: 'rolling',
        heat: 3,
        metric: '72%',
        metricLabel: 'of unfilled roles are mid/senior — where the fees live',
        hook: 'Compliance converts straight into mid/senior reqs.',
        why: 'Postings up sharply YoY across cloud, AI security, and GRC; ~72% of unfilled roles are mid/senior — exactly where fees live. Compliance (DORA, SEC, NIS2) converts to reqs.',
        profile: 'Independent mid-market software firms, MSSPs, and compliance-heavy finance & health orgs.',
        signals: 'Breaches; compliance deadlines; CISO hires; project-based security reqs; funding.',
        nearshore: 'Nearshore SOC, GRC, and IAM project support — time-zone aligned.',
      },
      {
        id: 'n-dc',
        name: 'Data Center / Mission-Critical (professional layer)',
        window: 'Now · early-hire',
        windowKey: 'now',
        heat: 5,
        metric: '$88B',
        metricLabel: '≈76 new mission-critical projects starting early 2026',
        hook: 'Power constraints force early leadership hires.',
        why: '~76 new projects worth $88B starting in early 2026; power constraints compress timelines, forcing early leadership hires. Hardest-to-fill: MEP estimators and commissioning engineers.',
        profile: 'Mid-market GCs, MEP subcontractors, commissioning firms, colo developers (never the hyperscalers).',
        signals: 'Project awards; PM / superintendent / commissioning / controls-eng reqs; power & site news.',
        nearshore: 'Design, project-controls, and BIM support IN; trades OUT (industrial exclusion).',
      },
      {
        id: 'n-ai',
        name: 'Applied & Infrastructure AI (Series A–C)',
        window: '30–60 days',
        windowKey: 'days',
        heat: 2,
        metric: 'A–C',
        metricLabel: 'the Series stage that converts raises into headcount',
        hook: 'The tier beneath the mega-labs is the real hirer.',
        why: 'The bulk of venture capital went to mega-labs, but the real hirers are applied-AI and infra companies converting raises to headcount, not the seed labs.',
        profile: 'Series A–C applied-AI & AI-infra firms with a live careers page; independent, <$1B.',
        signals: 'Fresh rounds paired with open reqs; eng, product, and GTM hiring.',
        nearshore: 'Engineering & GTM support; confirm onsite-vs-remote appetite first.',
      },
      {
        id: 'n-fa',
        name: 'Finance & Accounting / Professional Services',
        window: 'Building · Q4',
        windowKey: 'building',
        heat: 1,
        metric: 'Q4',
        metricLabel: 'demand peaks at year-end & budget season',
        hook: 'Classic year-end ramp, classic nearshore lane.',
        why: 'Demand rising for tax managers, financial managers, and procurement/sourcing managers even as other roles fall; builds toward Q4 year-end and budget season.',
        profile: 'Mid-market firms, PE-backed portfolio companies, professional-services shops.',
        signals: 'Year-end ramp; controller / FP&A / tax reqs; PE add-on acquisitions.',
        nearshore: 'Classic nearshore F&A and accounting shared services.',
      },
      {
        id: 'n-logi',
        name: '3PL / Logistics (salaried ops & analytics)',
        window: 'Now · rolling',
        windowKey: 'now',
        heat: 4,
        metric: "mid-'26",
        metricLabel: 'consolidation window pushing sellers to market',
        hook: 'Our signature lane — a fast-moving consolidation wave.',
        why: 'The sector is consolidating fast as PE rolls up mid-market independents (soft freight rates pushing sellers through mid-2026) — the durable signal. Seasonal peak activity is a softer, less-reliable secondary factor in 2026.',
        profile: 'Independent regional 3PLs & freight brokerages; salaried roles only.',
        signals: 'M&A / integration news; supply-chain analyst, transportation manager, TMS/WMS, and integration/PMO postings.',
        nearshore: 'Logistics coordination, track-and-trace, carrier comms — salaried only, no warehouse labor.',
      },
    ],
  },

  east: {
    label: 'Boston / HQ',
    tab: 'Boston / HQ',
    summary:
      'The Northeast is our home market and our densest network. The healthcare RCM cluster runs through NYC and Boston, the fintech and insurance bench is deep, and Boston-Cambridge is a top US AI and robotics hub. Compliance pressure across regional finance and healthcare keeps cyber demand structural. One caution: biotech is cooling — Massachusetts life-sciences employment dipped ~1% in 2025 — so we skip general biotech and treat only narrow specialist shortages as niche plays.',
    callout: [
      {
        company: 'Alaffia Health',
        location: 'New York, NY',
        note: '$55M Series B led by Transformation Capital, Feb 3, 2026; hiring across engineering, product, and growth. Verified across 4+ sources.',
      },
      {
        company: 'Candid Health',
        location: 'SF → new NYC office',
        note: 'Signed a 29K-SF NYC lease at 675 Avenue of the Americas, Jan 27, 2026; ~200 employees. New East Coast office = East Coast hiring.',
      },
      {
        company: 'CodaMetrix',
        location: 'Boston, MA',
        note: 'AI medical-coding platform adopted across 500+ hospitals; home-market fit. Needs a fresh perishable hook before lead outreach.',
      },
    ],
    recommendation:
      'Lead with Healthcare RCM / Payment Integrity — the freshest verified signals are here and the onshore + nearshore pitch writes itself (scale clinical-review and implementation capacity nearshore while hiring eng/product/GTM onshore). Run the account-to-campaign pipeline on Alaffia Health first. Fast-follow: seed mid-market financial-services compliance and cyber searches now for Q4 conversion.',
    segments: [
      {
        id: 'e-rcm',
        name: 'Healthcare RCM / Payment Integrity',
        window: 'Now',
        windowKey: 'now',
        heat: 5,
        metric: '×2 live',
        metricLabel: 'our two freshest funded prospects sit here',
        hook: 'Densest cluster, freshest verified signals.',
        why: 'Dense NYC/Boston health-tech cluster; CMS prior-auth rule live; our two freshest funded prospects sit here.',
        profile: 'Mid-market RCM & payment-integrity AI; regional health systems.',
        signals: 'Funding; new office / market entry; denial & audit pressure; coding & billing reqs.',
        nearshore: 'HIPAA-compliant coding, review, credentialing from Costa Rica.',
      },
      {
        id: 'e-cyber',
        name: 'Cybersecurity — GRC / Cloud / IAM',
        window: 'Rolling',
        windowKey: 'rolling',
        heat: 3,
        metric: '3 regs',
        metricLabel: 'DORA · SEC · NIS2 exposure converts to reqs',
        hook: 'Compliance-heavy NE finance + healthcare.',
        why: 'NE finance + healthcare are compliance-heavy (DORA, SEC, NIS2 exposure); cyber postings up sharply YoY.',
        profile: 'Mid-market finance, health, and gov-adjacent orgs.',
        signals: 'Breaches; compliance deadlines; CISO hires; project reqs.',
        nearshore: 'Nearshore GRC, SOC, and IAM project support.',
      },
      {
        id: 'e-fin',
        name: 'Fintech / Financial Services & Insurance',
        window: 'Building · Q4',
        windowKey: 'building',
        heat: 2,
        metric: 'Q4',
        metricLabel: 'year-end ramp; some Boston fintechs already run nearshore',
        hook: 'Deep Boston mid-market fintech bench.',
        why: 'Boston is a home-market finance hub with a deep mid-market fintech bench; some Boston fintechs already run nearshore teams.',
        profile: 'Mid-market wealth-tech, payments, insurtech, PE-backed.',
        signals: 'Year-end ramp; product launches; FP&A / controller / compliance reqs.',
        nearshore: 'F&A and policy-ops shared services from Costa Rica.',
      },
      {
        id: 'e-ai',
        name: 'Applied AI / Robotics',
        window: '30–60 days',
        windowKey: 'days',
        heat: 2,
        metric: 'A–C',
        metricLabel: 'Boston-Cambridge, a top US AI/robotics hub',
        hook: 'Series A–C hirers convert raises to headcount.',
        why: 'Boston-Cambridge is a top US AI/robotics hub; Series A–C hirers convert raises to headcount.',
        profile: 'Mid-market applied-AI & robotics with live careers pages.',
        signals: 'Fresh rounds paired with open reqs; eng / product / GTM.',
        nearshore: 'Engineering & GTM support; confirm onsite appetite.',
      },
      {
        id: 'e-bio',
        name: 'Biotech / Life Sciences (specialist pockets only)',
        window: 'Selective',
        windowKey: 'selective',
        heat: 1,
        metric: '−1%',
        metricLabel: 'MA life-sciences employment dipped in 2025',
        hook: 'Deprioritize general biotech — specialist search only.',
        why: 'Cooling headline, narrow shortage — deprioritize general biotech; only specialist search where roles fit our scope (cell/gene manufacturing, AI drug discovery, CMC regulatory).',
        profile: 'Niche only; much of it is clinical/lab and outside our rules.',
        signals: '90+ day open specialist reqs (a pain signal).',
        nearshore: 'Weak — limited nearshore fit.',
      },
    ],
  },

  midwest: {
    label: 'Midwest',
    tab: 'Midwest',
    summary:
      'The Midwest is our industrial and logistics backbone, and its defining event is 3PL consolidation: PE funds with 2020–2022 deployment deadlines are rolling up fragmented mid-market independents, and soft freight rates are pushing underwater operators toward sellers through mid-2026. Margin pressure everywhere makes our ~30%-under-market nearshore pitch an easy yes. Alongside it, Columbus has become the #2 data-center hub in the Great Lakes, with 600+ MW under development. Scope stays professional and salaried throughout — no warehouse or plant labor.',
    recommendation:
      'Work the 3PL lane you already own — Redwood Logistics is in-flight, with TransLoop, Dynamic 3PL, and Becker Logistics queued. Ride the consolidation wave: target the acquirers and healthy independents (not the distressed sellers) with the integration + nearshore-relief pitch. Fast-follow: Columbus-area data-center GCs and MEP subs for professional roles.',
    segments: [
      {
        id: 'm-3pl',
        name: '3PL / Logistics (professional layer)',
        window: 'Now · rolling',
        windowKey: 'now',
        heat: 5,
        metric: "mid-'26",
        metricLabel: 'PE roll-ups pushing sellers to market',
        hook: "Our signature lane and the region's defining event.",
        why: "Our signature lane and the region's defining event: PE roll-ups plus soft freight rates driving mid-market sellers through mid-2026. Seasonal peak activity is a softer secondary factor this year.",
        profile: 'Mid-market independent 3PLs (Chicago, Columbus, Indy, KC, Minneapolis).',
        signals: 'M&A / integration; new PE backing; TMS/WMS migration; BD & planning reqs.',
        nearshore: 'Strongest nearshore fit — margin pressure makes cost relief an easy yes.',
      },
      {
        id: 'm-dc',
        name: 'Data Center / Mission-Critical (pro layer)',
        window: 'Now',
        windowKey: 'now',
        heat: 5,
        metric: '600+ MW',
        metricLabel: 'Columbus set to pass NYC as #2 Great Lakes hub',
        hook: 'Columbus is the #2 Great Lakes hub.',
        why: 'Columbus set to pass NYC as the #2 Great Lakes hub; 600+ MW in active development; PM salaries $100–155K.',
        profile: 'Mid-market GCs, MEP subs, commissioning firms (not hyperscalers).',
        signals: 'Project awards; MEP estimator & commissioning-eng reqs (hardest to fill).',
        nearshore: 'Design, project-controls, BIM support IN; trades OUT.',
      },
      {
        id: 'm-rcm',
        name: 'Healthcare RCM / Non-Clinical',
        window: 'Now',
        windowKey: 'now',
        heat: 4,
        metric: 'H2',
        metricLabel: 'national headcount tailwind hits MW systems hard',
        hook: 'National tailwind lands on Midwest health systems.',
        why: 'National tailwind lands hard on large Midwest health systems and physician groups.',
        profile: 'Mid-market RCM vendors; regional health systems.',
        signals: 'Funding; denial & audit pressure; live coding / billing reqs.',
        nearshore: 'HIPAA-compliant back-office from Costa Rica.',
      },
      {
        id: 'm-ins',
        name: 'Insurance / Financial Services',
        window: 'Building · Q4',
        windowKey: 'building',
        heat: 2,
        metric: 'Q4',
        metricLabel: 'Columbus, Chicago, Minneapolis, Des Moines',
        hook: 'Midwest insurance & finance capitals.',
        why: 'Columbus, Chicago, Minneapolis, and Des Moines are insurance and finance capitals.',
        profile: 'Mid-market carriers; PE-backed portfolio companies.',
        signals: 'Year-end ramp; FP&A, actuarial-adjacent, and compliance reqs.',
        nearshore: 'F&A and policy-ops nearshore.',
      },
      {
        id: 'm-mfg',
        name: 'Manufacturing Engineering / PMO',
        window: 'Jul–Sep',
        windowKey: 'days',
        heat: 3,
        metric: '60d+',
        metricLabel: 'specialist eng reqs open past 60 days',
        hook: 'Reshoring drives engineering demand, not labor.',
        why: 'Auto and industrial base; reshoring drives engineering demand (not labor) on modernization and expansion.',
        profile: 'Mid-market OEMs and suppliers, $100M–$1B.',
        signals: 'Greenfield / expansion eng; controls, quality, and PMO postings open >60 days.',
        nearshore: 'Engineering design & documentation support; no plant labor.',
      },
    ],
  },

  west: {
    label: 'West Coast',
    tab: 'West Coast',
    summary:
      'A barbell market. AI capital is concentrated in a handful of mega-labs — the Bay Area absorbed roughly 68% of Q2 US venture dollars — and those winners are all large enterprises outside our rules. The play is the mid-market supplier and services ecosystem orbiting the AI and data-center boom, plus comp-squeezed mid-market software firms and MSSPs where nearshore is our strongest pure-cost pitch anywhere in the book.',
    note: 'This section is built from national AI-infrastructure and data-center intelligence rather than a dedicated West Coast run — flagged for a full deep-dive on request.',
    recommendation:
      'Target AI-infrastructure orbiter suppliers and data-center services firms — we ride the boom without touching enterprise accounts that are outside our rules. Lead the nearshore cost pitch, since mid-market West Coast tech is the most comp-squeezed segment in the country. Caution: deprioritize general West Coast corporate development — slow decision cycles burn BD time, so keep it opportunistic.',
    segments: [
      {
        id: 'w-orbit',
        name: 'AI-infrastructure “orbiters” (suppliers & services)',
        window: 'Now — Q4',
        windowKey: 'now',
        heat: 4,
        metric: '<$1B',
        metricLabel: 'independent suppliers orbiting the AI winners',
        hook: 'Ride the boom without touching enterprise accounts.',
        why: 'Every enterprise AI winner drags a supply chain of independent mid-market component, test, integration, and services firms hiring behind it.',
        profile: 'Independent suppliers, integrators, test houses; <$1B, <3,000 EEs, no subsidiaries.',
        signals: 'Suppliers named in enterprise expansion news; controls / test / automation-eng reqs; facility leases near fabs.',
        nearshore: 'Nearshore QA, test documentation, and supply-chain analysts.',
      },
      {
        id: 'w-dcserv',
        name: 'Data-center services (commissioning & PM)',
        window: 'Now — Q4',
        windowKey: 'now',
        heat: 4,
        metric: 'PM+Cx',
        metricLabel: 'commissioning & PM firms hiring behind the buildout',
        hook: 'Mid-market firms behind surging DC construction.',
        why: 'Data-center construction is surging; the engineering, commissioning, and PM firms around those projects are mid-market and hiring.',
        profile: 'Independent engineering-services & commissioning firms.',
        signals: 'Project awards; commissioning-eng and PM postings.',
        nearshore: 'Project coordination, estimating support, documentation from Costa Rica.',
      },
      {
        id: 'w-cyber',
        name: 'Mid-market software / MSSPs (cyber)',
        window: 'Rolling',
        windowKey: 'rolling',
        heat: 3,
        metric: 'vs Bay',
        metricLabel: 'strongest cost arbitrage vs. Bay Area comp',
        hook: 'Do-more-with-less cycles favor outsourcing.',
        why: 'Slow corporate cycles mean companies do more with less — exactly when they outsource. Cyber demand is steady nationally.',
        profile: 'Independent SaaS companies and MSSPs, comp-squeezed on the coast.',
        signals: 'Security team expansion; compliance deadlines; funding rounds.',
        nearshore: 'Nearshore SOC, dev, QA — strongest cost arbitrage vs. Bay Area comp.',
      },
      {
        id: 'w-ai',
        name: 'Applied AI (mid-market Series A–C)',
        window: '30–60 days',
        windowKey: 'days',
        heat: 2,
        metric: 'A–C',
        metricLabel: 'the real hirers beneath the mega-labs',
        hook: 'Verify the careers page, not just the raise.',
        why: 'Beneath the mega-labs, applied-AI companies at Series A–C are the real hirers — verify the careers page, not just the raise.',
        profile: 'Independent applied-AI firms with live reqs.',
        signals: 'Fresh rounds paired with open eng / product / GTM reqs.',
        nearshore: 'Engineering & GTM support; confirm onsite appetite.',
      },
    ],
  },
}
