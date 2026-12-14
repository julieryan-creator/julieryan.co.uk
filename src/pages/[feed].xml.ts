import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/content';
import { site } from '../site';

// /rss.xml only exists once writing is live.
export async function getStaticPaths() {
  return (await getPosts()).length > 0 ? [{ params: { feed: 'rss' } }] : [];
}

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${site.name}: writing`,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      link: `/writing/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>en-gb</language>',
  });
}
