// All page content lives here. Edit this file to update the site.

export const site = {
  name: 'Ramit Koul',
  title: 'Ramit Koul · Engineer turned founder',
  description:
    'I build products end to end, from the database schema to pricing, SEO and the launch. Founder of AINave, co-founder of HuntYourTribe, ex-Scaler.',
  email: 'ramitkaul@gmail.com',
  github: 'rkwap',
  links: {
    github: 'https://github.com/rkwap',
    linkedin: 'https://www.linkedin.com/in/ramitkoul',
    x: 'https://x.com/RAMITKOUL',
  },
  blog: {
    url: 'https://ainave.com/blog',
    rss: 'https://ainave.com/blog/rss.xml',
    count: 4,
    // Shown first, in its own card. Match by URL.
    pinned: ['https://ainave.com/blog/rails-to-rust-migration-with-claude-code'],
  },
};

export const principles = [
  {
    title: 'Own the architecture',
    body: 'I decide the data model, the boundaries and the infra. AI agents write most of the code, and I read and review what they ship.',
  },
  {
    title: 'Painkiller or vitamin',
    body: 'Before I build or sell anything, I check which one it is. Without that answer, I don’t build it.',
  },
  {
    title: 'Ship the whole product',
    body: 'Code is one part of it. I also run the SEO, pricing, analytics and launches myself.',
  },
];

export const jobs = [
  {
    dates: 'February 2024 - Present',
    title: 'Founder',
    org: 'AINave', url: 'https://ainave.com',
    current: true,
    points: [
      'Built it as a side project in June 2023 and went full-time in February 2024. I run product, code, infra, SEO and revenue alone.',
      'Moved the backend from Rails to Rust in 9 days. Average server time dropped from 32 ms to 10.3 ms on the same servers.',
      'Rebuilt the site in October 2026. Google traffic went from near zero back to 6K+ visitors a week.',
    ],
  },
  {
    dates: 'January 2025 - Present',
    title: 'Co-founder & CTO',
    org: 'HuntYourTribe', url: 'https://huntyourtribe.com',
    current: true,
    points: [
      'Took the product from a job feed to a profile builder to a full ATS with pipelines, roles and collaboration.',
      'Built a job board for India that pulls roles straight from startup careers pages.',
      'Went through the Build3 accelerator and ran hiring pilots with early customers.',
    ],
  },
  {
    dates: 'January 2023 - June 2024',
    title: 'Software Engineer II',
    org: 'Scaler', url: 'https://www.scaler.com',
    points: [
      'Built hybrid video streaming for Scaler Topics that cut costs by 90%, from $10K to $1K a year.',
      'Built Cue Cards and Digital Goodies in Drona, raising mentee session time by 20%.',
      'Mentored juniors, planned sprints and took part in hiring drives.',
    ],
  },
  {
    dates: 'July 2021 - December 2022',
    title: 'Software Engineer',
    org: 'Scaler', url: 'https://www.scaler.com',
    points: [
      'Started out building Scaler Topics from scratch. It grew to 3M+ monthly users.',
      'Built a sitemap generator that grew organic traffic 5x.',
    ],
  },
  {
    dates: 'January - July 2021',
    title: 'Business Technology Solutions Associate (Intern)',
    org: 'ZS Associates', url: 'https://www.zs.com',
    points: ['Built performance review and contest design systems for two pharma clients.'],
  },
];

export const skills = [
  { name: 'Languages', items: ['Ruby', 'Python', 'TypeScript', 'Rust', 'Go', 'Swift'] },
  { name: 'Backend', items: ['Rails', 'Node.js', 'Fastify', 'FastAPI', 'Flask'] },
  { name: 'Frontend', items: ['Next.js', 'React', 'Astro', 'Tailwind CSS', 'shadcn/ui'] },
  { name: 'Data', items: ['PostgreSQL', 'pgvector', 'MySQL', 'Redis / Valkey'] },
  { name: 'Infra', items: ['AWS', 'Hetzner', 'Cloudflare', 'bunny.net', 'Dokploy'] },
  { name: 'AI', items: ['Claude Code', 'Codex', 'Agno', 'OpenRouter'] },
  { name: 'Growth', items: ['SEO', 'Search Console', 'PostHog', 'Metabase'] },
];

export const sideProjects: { name: string; desc: string; tech: string; url?: string }[] = [
  { name: 'Loadline', desc: 'Activity Monitor, reimagined for macOS', tech: 'Swift' },
  { name: 'Diffchecker', desc: 'Compare two texts and see what changed', tech: 'Next.js', url: 'https://diffchecker.net' },
  { name: 'clipsync', desc: 'One clipboard across my Linux box and Mac', tech: 'Rust', url: 'https://github.com/rkwap/clipsync' },
  { name: 'Capstone Management Portal', desc: 'Digitised capstone evaluation for TIET’s CSE department, 800+ users a semester', tech: 'Flask · MySQL', url: 'https://github.com/rkwap/Capstone_Portal_Showcase' },
  { name: 'TIET Publications', desc: 'A database and site for TIET’s publications, 1500+ users a month', tech: 'PHP · MySQL', url: 'https://github.com/rkwap/TIET_Publications_Showcase' },
  { name: 'SentiENT', desc: 'Sentiment analysis of Amazon and Flipkart product reviews, with a GraphQL API', tech: 'Flask · Python', url: 'https://github.com/dpmittal/SentiEnt' },
];

export const openSource = [
  { name: 'hench', where: 'crates.io', lang: 'Rust', url: 'https://github.com/rkwap/hench', desc: 'Background jobs for Rust on Sidekiq’s design. Running jobs survive a crashed process.' },
  { name: 'bunnysdk', where: 'crates.io', lang: 'Rust', url: 'https://github.com/rkwap/bunnysdk-rs', desc: 'Async Rust SDK for the bunny.net APIs. About 350 endpoints, kept in sync with the official specs.' },
  { name: 'saq-board', where: 'GitHub', lang: 'JavaScript', url: 'https://github.com/rkwap/saq-board', desc: 'A cleaner dashboard for SAQ, the Python job queue.' },
  { name: 'active_storage_bunny', where: 'rubygems', lang: 'Ruby', url: 'https://github.com/rkwap/active_storage_bunny', desc: 'An Active Storage service for BunnyCDN storage.' },
  { name: 'bunny_storage_client', where: 'rubygems', lang: 'Ruby', url: 'https://github.com/rkwap/bunny_storage_client', desc: 'A Ruby client for the BunnyCDN Storage API.' },
  { name: 'rating-system', where: 'rubygems', lang: 'Ruby', url: 'https://github.com/rkwap/rating-system', desc: 'Codeforces-style skill ratings for players in contests and tournaments.' },
];

export const publication = {
  title: 'Design and Development of Open-Source Capstone Project Management Portal',
  meta: '2021 - 2022 · Co-author',
  summary: 'A paper on the open-source capstone portal we built at TIET, shared at two capstone conferences.',
  venues: [
    { kind: 'Paper', name: '2022 Capstone Design Conference, Dallas, TX, USA · June 2022', url: 'https://capstonedesigncommunity.org/sites/default/files/proceedings_papers/Mittal_EtAl_OpenSourcePMPortal_CDC22.pdf' },
    { kind: 'Abstract', name: 'PICUP 2021 Virtual Capstone Conference · August 2021', url: 'https://www.compadre.org/picup/events/2021-Capstone/abstracts/Detail.cfm?id=8413' },
  ],
};

// Used only if the AINave RSS feed can't be reached at build time.
export const fallbackPosts: { date: string; title: string; url: string; summary?: string }[] = [
  { date: 'Dec 12, 2026', title: 'How I moved AINave from Rails to Rust with Claude Code in 9 days', url: 'https://ainave.com/blog/rails-to-rust-migration-with-claude-code', summary: 'How I moved AINave’s backend from Rails to Rust in 9 days with Claude Code: the method, what the AI got wrong, and the production numbers.' },
  { date: 'Nov 28, 2026', title: 'Agent memory: we traced one fact through the code of 5 memory systems', url: 'https://ainave.com/blog/agent-memory' },
  { date: 'Nov 26, 2026', title: 'Claude Code permission modes: what each one lets the agent do', url: 'https://ainave.com/blog/claude-code-permission-modes' },
  { date: 'Nov 24, 2026', title: 'What is an agent harness? We read the source code of 5 to find out', url: 'https://ainave.com/blog/what-is-an-agent-harness' },
];
