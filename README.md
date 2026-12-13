# ramit.in

Personal site of Ramit Koul, built with Astro and deployed to GitHub Pages.

- Content: `src/data/site.ts` (work, skills, projects, open source, research).
- Blog posts: pulled from `https://ainave.com/blog/rss.xml` at build time.
- GitHub heatmap: pulled from the GitHub GraphQL API at build time. Needs `GITHUB_TOKEN`; without it the heatmap is hidden.
- The deploy workflow runs on every push to `main` and once a day, so new posts and the heatmap stay current.

```bash
npm install
GITHUB_TOKEN=$(gh auth token) npm run dev
```

When this replaces `rkwap.github.io`: set `base` to `'/'` in `astro.config.mjs` and add `public/CNAME` with `ramit.in`.
