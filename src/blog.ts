import { getCollection, type CollectionEntry } from 'astro:content';
import { articleText, countArticleText } from './article-text';

export type Post = CollectionEntry<'blog'>;
export type PostEn = CollectionEntry<'blogEn'>;
export type AnyPost = Post | PostEn;

export function readingMinutes(body: string): number {
  const { cjk, latin } = countArticleText(articleText(body));
  return Math.max(1, Math.ceil(cjk / 400 + latin / 200));
}

export async function getPosts() {
  return (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPostPaths() {
  return (await getPosts()).map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

export const postPath = (slug: string) => `/blog/${slug}/`;
export const markdownPath = (slug: string) => `/blog/${slug}.md`;
export const ogPath = (slug: string) => `/og/${slug}.png`;
export const tagSlug = (tag: string) =>
  tag.replace(/[^\p{L}\p{N} -]/gu, (character) => `_${character.codePointAt(0)!.toString(16)}_`);
export const tagPath = (tag: string) => `/blog/tags/${encodeURIComponent(tagSlug(tag))}/`;
export const formatDate = (date: Date) => date.toISOString().slice(0, 10);

export function latestPostDate(posts: Post[]) {
  const dates = posts.map(({ data }) => +(data.updatedDate ?? data.pubDate));
  return dates.length > 0 ? new Date(Math.max(...dates)) : undefined;
}

export async function getTagGroups() {
  const groups = new Map<string, Post[]>();
  for (const post of await getPosts()) {
    for (const tag of new Set(post.data.tags)) {
      const posts = groups.get(tag) ?? [];
      posts.push(post);
      groups.set(tag, posts);
    }
  }
  return [...groups].sort(([a], [b]) => a.localeCompare(b, 'zh-TW'));
}

export async function getRelatedPosts(post: Post) {
  const tags = new Set(post.data.tags);
  return (await getPosts())
    .filter(({ id }) => id !== post.id)
    .map((candidate) => ({
      candidate,
      shared: [...new Set(candidate.data.tags)].filter((tag) => tags.has(tag)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}

// ---- 英文版（/en/blog/），slug 與中文版相同 ----
export async function getPostsEn() {
  return (await getCollection('blogEn', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPostPathsEn() {
  return (await getPostsEn()).map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

export const postPathEn = (slug: string) => `/en/blog/${slug}/`;
export const tagPathEn = (tag: string) => `/en/blog/tags/${encodeURIComponent(tagSlug(tag))}/`;

export async function getTagGroupsEn() {
  const groups = new Map<string, PostEn[]>();
  for (const post of await getPostsEn()) {
    for (const tag of new Set(post.data.tags)) {
      const posts = groups.get(tag) ?? [];
      posts.push(post);
      groups.set(tag, posts);
    }
  }
  return [...groups].sort(([a], [b]) => a.localeCompare(b, 'en'));
}

export async function getRelatedPostsEn(post: PostEn) {
  const tags = new Set(post.data.tags);
  return (await getPostsEn())
    .filter(({ id }) => id !== post.id)
    .map((candidate) => ({
      candidate,
      shared: [...new Set(candidate.data.tags)].filter((tag) => tags.has(tag)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}
