import type { APIRoute } from 'astro';
import { ogSize } from '../../og';
import { ogCard, renderPng } from '../../og-render';

// 全站預設分享圖（首頁與無專屬圖頁面）：頭像＋定位句，一眼認得出是 Max / maxdoit.com
export const GET: APIRoute = () =>
  renderPng(
    ogCard({
      title: '讓 AI 幫你省時間，\n讓網站幫你做生意',
      footer: 'AI agent 教練｜電商／個人品牌網站開發',
    }) as Parameters<typeof renderPng>[0],
    ogSize,
  );
