import type { APIRoute } from 'astro';
import { formatDate, getPostPaths, postPath, type Post } from '../../blog';
import { SITE } from '../../consts';
import { toPlainMarkdown } from '../../llms';
import { getPostAudio } from '../../post-audio';

export const getStaticPaths = getPostPaths;

export const GET: APIRoute<{ post: Post }> = ({ props: { post }, site }) => {
  const { title, description, pubDate, updatedDate } = post.data;
  const audio = getPostAudio(post.id);
  const body = [
    `# ${title}`,
    '',
    `> ${description}`,
    '',
    `- 作者：${SITE.author}`,
    `- 發佈日期：${formatDate(pubDate)}`,
    ...(updatedDate ? [`- 更新日期：${formatDate(updatedDate)}`] : []),
    `- 原文：${new URL(postPath(post.id), site)}`,
    ...(audio ? [`- 語音版：${audio.url}`] : []),
    '',
    toPlainMarkdown(post.body ?? ''),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
