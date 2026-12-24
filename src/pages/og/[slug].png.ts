import type { APIRoute } from 'astro';
import { getPostPaths, type Post } from '../../blog';
import { ogSize } from '../../og';
import { ogCard, renderPng } from '../../og-render';

export const getStaticPaths = getPostPaths;

// 無封面文章的分享圖：標題＋Max 頭像＋品牌版型（有 cover 的文章優先用 cover，見 BlogPostPage）
export const GET: APIRoute<{ post: Post }> = ({ props: { post } }) =>
  renderPng(
    ogCard({ title: post.data.title, footer: 'Max · AI agent 教練｜網站製作' }) as Parameters<typeof renderPng>[0],
    ogSize,
  );
