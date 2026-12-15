// All page content lives here so a template owner edits one file.

export const brand = {
  name: "Nexcy",
  wordmark: "NEXCY",
  tagline: "Digital trust, enforced.",
  line: "Building_an_internet_worth_trusting",
};

export const navLinks = [
  { id: "platform", title: "Platform" },
  { id: "solutions", title: "Solutions" },
  { id: "compare", title: "Compare" },
  { id: "industries", title: "Industries" },
  { id: "resources", title: "Resources" },
  { id: "labs", title: "Labs" },
];

// Marquee of surfaces the fleet watches
export const surfaces = [
  "Social",
  "Domains",
  "Paid ads",
  "Marketplaces",
  "Dark web",
  "App stores",
  "Forums",
  "Paste sites",
  "Creators",
  "News",
  "Messaging",
  "Short links",
];

export const problemStats = [
  {
    id: "stat-1",
    value: "×14",
    label: "drop in the cost of a convincing impersonation since 2024",
  },
  {
    id: "stat-2",
    value: "9 in 10",
    label: "social engineering attempts now begin with a lookalike identity",
  },
  {
    id: "stat-3",
    value: "Days",
    label: "median lifetime of a fake storefront before anyone acts on it",
  },
];

export const platformFeatures = [
  {
    id: "feature-1",
    title: "Threat graphing",
    body: "Every domain, handle, ad and listing joins one graph. One node explains the next.",
  },
  {
    id: "feature-2",
    title: "Attribution",
    body: "We cluster infrastructure to the operator behind it, not just the artifact in front of it.",
  },
  {
    id: "feature-3",
    title: "Autonomous takedowns",
    body: "Agents file, argue and confirm with registrars, platforms and marketplaces until the campaign is down.",
  },
];

export const protectionTiles = [
  { id: "tile-1", icon: "brand", title: "Brand", note: "Lookalikes · Fraud" },
  { id: "tile-2", icon: "executive", title: "Executive", note: "Doxxing · Deepfakes" },
  { id: "tile-3", icon: "location", title: "Location", note: "Venue risk · Disruption" },
  { id: "tile-4", icon: "product", title: "Product", note: "License abuse · Token fraud" },
];

export const metrics = [
  { id: "metric-1", value: "3 min", label: "median signal-to-case" },
  { id: "metric-2", value: "4.8 hrs", label: "median time to takedown" },
  { id: "metric-3", value: "0", label: "analyst queues" },
];

export const solutions = [
  {
    id: "solution-1",
    icon: "brand",
    title: "Brand Protection",
    body: "Lookalike domains, cloned apps, poisoned ads. We trace each artifact to the operation behind it, then take the operation down.",
    tags: ["Domains", "Apps", "Ads", "Counterfeits"],
  },
  {
    id: "solution-2",
    icon: "executive",
    title: "Executive Protection",
    body: "Doxxing, deepfake audio, coordinated harassment. Threats against your leaders are found and neutralized before they surface.",
    tags: ["PII", "Deepfakes", "Extortion"],
  },
  {
    id: "solution-3",
    icon: "location",
    title: "Location Protection",
    body: "Event risk, venue impersonation, on-the-ground chatter. We map the threat landscape around a place and a time.",
    tags: ["Events", "Venues", "Travel"],
  },
  {
    id: "solution-4",
    icon: "product",
    title: "Product Protection",
    body: "Unauthorized resale, trial farming, stolen tokens. We find the abuse ring and close it at the source.",
    tags: ["Resale", "Tokens", "Trials"],
  },
];

export const outcomes = [
  {
    id: "outcome-1",
    value: "Hours",
    label: "from first signal to confirmed takedown, not weeks",
  },
  {
    id: "outcome-2",
    value: "180+",
    label: "surfaces indexed for every protected entity",
  },
  {
    id: "outcome-3",
    value: "Millions",
    label: "of agent decisions a day, each one training the next",
  },
  {
    id: "outcome-4",
    value: "Zero",
    label: "queues, tickets or handoffs between detection and action",
  },
];

export const consoleCases = [
  { id: "case_1042", name: "northwind-login.top", status: "Takedown confirmed", tone: "ok", age: "4h 12m" },
  { id: "case_1043", name: "app.northwind-secure.app", status: "Contained", tone: "warn", age: "2h 05m" },
  { id: "case_1044", name: "@northwind_support", status: "Open", tone: "accent", age: "41m" },
  { id: "case_1045", name: "ads cluster / 88", status: "Escalated", tone: "danger", age: "12m" },
];

export const consoleLog = [
  { t: "04:02:11", src: "agent.recon", msg: "new domain registered · northwind-login.top" },
  { t: "04:02:48", src: "agent.attribution", msg: "infrastructure matched · cluster_22" },
  { t: "04:05:03", src: "agent.takedown", msg: "abuse report filed · registrar" },
  { t: "04:12:33", src: "system", msg: "takedown confirmed · case_1042 closed" },
];

export const industries = [
  {
    id: "financial",
    icon: "financial",
    name: "Financial services",
    threat: "cloned banking apps, fake login pages",
  },
  {
    id: "government",
    icon: "government",
    name: "Government",
    threat: "benefit scams, spoofed portals",
  },
  {
    id: "consumer",
    icon: "consumer",
    name: "Consumer brands",
    threat: "lookalike shops, paid ad abuse",
  },
  {
    id: "media",
    icon: "media",
    name: "Media & entertainment",
    threat: "leaked cuts, fake talent pages",
  },
  {
    id: "crypto",
    icon: "crypto",
    name: "Crypto & fintech",
    threat: "fake support desks, drainer links",
  },
  {
    id: "health",
    icon: "health",
    name: "Healthcare",
    threat: "prescription fraud, fake clinics",
  },
  {
    id: "sports",
    icon: "sports",
    name: "Sports & venues",
    threat: "counterfeit tickets, fake streams",
  },
  {
    id: "nonprofit",
    icon: "nonprofit",
    name: "Nonprofits",
    threat: "donation theft, spoofed campaigns",
  },
];

export const resources = [
  {
    id: "note-1",
    tag: "Case note",
    ref: "nexcy.labs / case_note_014",
    title: "A cloned bank app, from ad impression to takedown",
    summary: "One ad led to a storefront, a kit and a support desk. Here is the graph that connected them.",
    body: "A single targeted ad pointed to a storefront that shipped a cloned banking app. The app phoned home to a host that also served the phishing kit, and the kit's operator ran support from a public channel. Mapping those three nodes turned four scattered reports into one case with one owner, and the storefront, the host and the channel came down together.",
  },
  {
    id: "note-2",
    tag: "Research",
    ref: "nexcy.labs / research_007",
    title: "Why impersonation is now a supply chain",
    summary: "Kits, one-time-password relays and rented infrastructure make fakes cheap. Defense has to get cheaper.",
    body: "Phishing kits are sold with dashboards, updates and support. One-time-password relays defeat codes that used to stop account takeover. Infrastructure is rented by the hour. When the cost of a convincing fake falls, the only sustainable answer is automation on the defense side: fewer analysts, more agents, and a graph that remembers every operator you have already met.",
  },
  {
    id: "note-3",
    tag: "Playbook",
    ref: "nexcy.labs / playbook_021",
    title: "Attribution before action",
    summary: "Taking down one artifact is a chore. Taking down the operator is a result.",
    body: "Collect hosting, certificates, payment trails, kit fingerprints and reuse patterns before you file. A report that names one domain gets one domain removed. A report that shows a cluster gets the registrar, the host and the platform to act at once. Slow down for an hour, then move once.",
  },
];

export const labsTerminal = [
  { prompt: true, text: "nexcy labs --latest" },
  { prompt: false, text: "pattern filed .. otp relay kits" },
  { prompt: false, text: "eval run ....... recon v14" },
  { prompt: false, text: "note published . attribution before action" },
];

export const demoPoints = [
  {
    id: "demo-1",
    title: "Millions of agents",
    body: "One platform. Autonomous agents detect, investigate and dismantle across every surface. No analyst queue.",
  },
  {
    id: "demo-2",
    title: "Hours, not weeks",
    body: "Legacy tools add analysts. Nexcy adds agents, so operations are dismantled at machine speed.",
  },
  {
    id: "demo-3",
    title: "A platform that compounds",
    body: "Every threat closed, every operator attributed, every pattern surfaced makes the next case faster.",
  },
];

export const coverageGroups = [
  {
    id: "public-web",
    title: "Public web",
    note: "what anyone can find",
    items: ["Domains", "Lookalike sites", "Press releases", "Paste sites", "Short links"],
  },
  {
    id: "social",
    title: "Social & messaging",
    note: "where a story moves",
    items: ["Profiles", "Creator accounts", "Messaging channels", "Forums", "Video"],
  },
  {
    id: "commerce",
    title: "Commerce",
    note: "where money changes hands",
    items: ["Marketplaces", "App stores", "Paid ads", "Classifieds", "Resale sites"],
  },
  {
    id: "closed",
    title: "Closed sources",
    note: "what is meant to stay hidden",
    items: ["Dark web markets", "Credential dumps", "Invite forums", "Leak channels", "Threat chatter"],
  },
];

export const narrativeStages = [
  {
    id: "seed",
    title: "Seed",
    body: "A claim appears in a small set of pages and accounts, written to look like an ordinary post.",
    tag: "origin",
  },
  {
    id: "amplify",
    title: "Amplify",
    body: "Coordinated accounts repeat it in the same window, each one adding a little reach to the same story.",
    tag: "distribution",
  },
  {
    id: "launder",
    title: "Launder",
    body: "The claim resurfaces as a question or a complaint, far from where it started and harder to dismiss.",
    tag: "reuse",
  },
];

export const narrativeOutputs = [
  "The pages and accounts that carried it first",
  "The links between them, not just the posts",
  "A removal record for every surface that acted",
];

export const casefilePhases = [
  {
    id: "signal",
    title: "Signal",
    body: "A lookalike domain shows up in a sweep. It is one artifact, with no story behind it yet.",
    tag: "detected",
    tone: "accent",
  },
  {
    id: "attribution",
    title: "Attribution",
    body: "Hosting, certificates and kit fingerprints link it to a cluster already seen against another name.",
    tag: "clustered",
    tone: "warn",
  },
  {
    id: "filing",
    title: "Filing",
    body: "One case file goes to the registrar, the host and the platform, with the evidence each one needs.",
    tag: "filed",
    tone: "ok",
  },
  {
    id: "confirmation",
    title: "Confirmation",
    body: "Each surface is checked again before the case closes. The record stays in your workspace.",
    tag: "verified",
    tone: "ok",
  },
];

export const casefileRecord = [
  { label: "artifact", value: "lookalike domain", tone: "accent" },
  { label: "operator", value: "infrastructure cluster", tone: "warn" },
  { label: "action", value: "filed and tracked", tone: "ok" },
  { label: "state", value: "dismantled", tone: "ok" },
];

export const footerColumns = [
  {
    title: "Meet Nexcy",
    links: [
      { name: "Home", href: "#top" },
      { name: "Platform", href: "#platform" },
      { name: "Coverage", href: "#coverage" },
      { name: "Solutions", href: "#solutions" },
      { name: "Industries", href: "#industries" },
      { name: "Book a demo", href: "#demo" },
    ],
  },
  {
    title: "How we work",
    links: [
      { name: "Deployment", href: "#deploy" },
      { name: "Case file", href: "#casefile" },
      { name: "Compare", href: "#compare" },
      { name: "Engagements", href: "#engagements" },
      { name: "FAQ", href: "#faq" },
      { name: "Resources", href: "#resources" },
      { name: "Labs", href: "#labs" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { name: "Brand Protection", href: "#solutions" },
      { name: "Executive Protection", href: "#solutions" },
      { name: "Location Protection", href: "#solutions" },
      { name: "Product Protection", href: "#solutions" },
      { name: "Narrative intelligence", href: "#narrative" },
    ],
  },
];

export const socials = [
  { id: "social-1", label: "X", href: "https://x.com/" },
  { id: "social-2", label: "LinkedIn", href: "https://www.linkedin.com/" },
  { id: "social-3", label: "GitHub", href: "https://github.com/" },
];

export const legal = {
  terms: {
    title: "Terms of Service",
    body: "This is a template. Replace this text with your own Terms of Service before you launch. The dialog is a working example: it uses the native dialog element, traps nothing it should not, and closes with Escape, the close button, or a click outside.",
  },
  privacy: {
    title: "Privacy Policy",
    body: "This is a template. Replace this text with your own Privacy Policy before you launch. Describe what you collect, why, how long you keep it and who you share it with. If your form sends data anywhere, say where.",
  },
};
