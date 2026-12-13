# ramit.in

Personal site of Ramit Koul, built with Astro and deployed to GitHub Pages.

- Content: `src/data/site.ts` (work, skills, projects, open source, research).
- Blog posts: pulled from `https://ainave.com/blog/rss.xml` at build time.
- GitHub heatmap: pulled from the GitHub GraphQL API at build time. Needs `GITHUB_TOKEN`; without it the heatmap is hidden.
- The deploy workflow runs on every push to `main` and once a day, so new posts and the heatmap stay current.

```bash
bun install
GITHUB_TOKEN=$(gh auth token) bun run dev
```

Live at https://ramit.in. The custom domain is set in the repo's Pages settings; `public/CNAME` mirrors it.
