import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

// Drafts show up in `npm run dev` and never in the live build.
const showDrafts = import.meta.env.DEV;
const visible = (e: { data: { draft: boolean } }) => showDrafts || !e.data.draft;

export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'writing'>;

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', visible);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Homepage: featured projects first, then the newest, up to `n`. */
export async function getHomeProjects(n = 3): Promise<Project[]> {
  const all = await getProjects();
  return [...all.filter((p) => p.data.featured), ...all.filter((p) => !p.data.featured)].slice(0, n);
}

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('writing', visible);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Writing (nav link, /writing, RSS) only exists once there's at least one visible post. */
export async function writingIsLive(): Promise<boolean> {
  return (await getPosts()).length > 0;
}

export async function getNow() {
  return getEntry('now', 'now');
}

export function readingTime(body = ''): string {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
export const formatDate = (d: Date) => fmt.format(d);

export const statusLabel: Record<Project['data']['status'], string> = {
  live: 'Live',
  'in-progress': 'In progress',
  archived: 'Archived',
};
