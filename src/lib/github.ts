import { site } from '../data/site';

export type Week = { month: string; days: number[] };
export type Contributions = { total: number; weeks: Week[] };

const LEVELS: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionLevel } }
      }
    }
  }
}`;

// Last 12 months of GitHub contributions, fetched at build time.
// Needs GITHUB_TOKEN (set automatically in GitHub Actions). Returns null if unavailable,
// and the page hides the heatmap.
export async function getContributions(): Promise<Contributions | null> {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (!token) {
    console.warn('[github] no GITHUB_TOKEN, hiding heatmap');
    return null;
  }
  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: QUERY, variables: { login: site.github } }),
    });
    const json = await res.json();
    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) throw new Error(JSON.stringify(json?.errors ?? json).slice(0, 200));

    let lastMonth = -1;
    const raw = calendar.weeks as { contributionDays: { date: string; contributionLevel: string }[] }[];
    const weeks = raw.map((w, i) => {
      const month = new Date(w.contributionDays[0].date).getUTCMonth();
      const label = month !== lastMonth && i < raw.length - 1 ? MONTHS[month] : '';
      lastMonth = month;
      return { month: label, days: w.contributionDays.map((d) => LEVELS[d.contributionLevel] ?? 0) };
    });
    return { total: calendar.totalContributions, weeks };
  } catch (err) {
    console.warn(`[github] hiding heatmap: ${(err as Error).message}`);
    return null;
  }
}
