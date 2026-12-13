import { site, fallbackPosts } from '../data/site';

export type Post = { title: string; url: string; date: string; summary?: string };

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();

const tag = (item: string, name: string) => decode(item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? '');

const formatDate = (raw: string) =>
  new Date(raw).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// Pinned posts first, then the latest ones, from the AINave blog feed at build time.
export async function getPosts(): Promise<{ pinned: Post[]; latest: Post[] }> {
  const all = await fetchPosts();
  const pinned = site.blog.pinned.map((url) => all.find((p) => p.url === url)).filter((p): p is Post => Boolean(p));
  const latest = all.filter((p) => !site.blog.pinned.includes(p.url)).slice(0, site.blog.count);
  return { pinned, latest };
}

async function fetchPosts(): Promise<Post[]> {
  try {
    const res = await fetch(site.blog.rss);
    if (!res.ok) throw new Error(`RSS ${res.status}`);
    const xml = await res.text();
    const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, item]) => ({
        title: tag(item, 'title'),
        url: tag(item, 'link'),
        date: formatDate(tag(item, 'pubDate')),
        summary: tag(item, 'description'),
      }))
      .filter((p) => p.title && p.url);
    if (!posts.length) throw new Error('RSS had no items');
    return posts;
  } catch (err) {
    console.warn(`[posts] using fallback list: ${(err as Error).message}`);
    return fallbackPosts;
  }
}
