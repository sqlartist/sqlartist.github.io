import { getCollection, type CollectionEntry } from 'astro:content';
import { execFileSync } from 'node:child_process';
import savedDates from './data/updated.json';

export type Post = CollectionEntry<'posts'>;
export type Project = CollectionEntry<'projects'>;

export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

const DAY = 24 * 60 * 60 * 1000;
const gitDates = new Map<string, Date[]>();

/** Commit dates (newest first) of a file or folder, from the site's git history. Empty if git isn't available. */
export function gitHistory(path: string): Date[] {
  if (!gitDates.has(path)) {
    let dates: Date[] = [];
    try {
      dates = execFileSync('git', ['log', '--format=%cI', '--', path], { encoding: 'utf8' })
        .split('\n').filter(Boolean).map((d) => new Date(d));
    } catch {}
    gitDates.set(path, dates);
  }
  return gitDates.get(path)!;
}

/**
 * When a story was last changed: the "Updated" field if it's filled in, otherwise the last edit after the story
 * was first added, otherwise the edit date saved in src/data/updated.json when the old history was cleared.
 * Only returned when it's at least a day after the published date.
 */
export function lastUpdated(post: Post): Date | undefined {
  let when = post.data.updated;
  if (!when && post.filePath) {
    const history = gitHistory(post.filePath);
    if (history.length > 1) when = history[0];
  }
  const saved = (savedDates.updated as Record<string, string>)[post.id];
  if (!when && saved) when = new Date(saved);
  return when && when.valueOf() - post.data.date.valueOf() >= DAY ? when : undefined;
}

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(body = ''): string {
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 238))} min read`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Project titles can cross a word out by wrapping it in ~~ (as in Markdown): "A ~~large~~ language model". */
export function titleHtml(title: string): string {
  const safe = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return safe.replace(/~~(.+?)~~/g, '<s>$1</s>');
}

/** The same title as plain text, with any crossed-out words left out. */
export function plainTitle(title: string): string {
  return title.replace(/~~.+?~~\s*/g, '');
}

export function tagSlug(tag: string): string {
  return tag.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Prefix an internal path with the configured base path. */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
