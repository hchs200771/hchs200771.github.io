import type { APIRoute } from 'astro';
import { ogSize } from '../../og';
import { homeOgCard, renderPng } from '../../og-render';

// 全站預設分享圖（首頁與無專屬圖頁面）：深色底＋彩色頭像＋兩行標語，內容置中，裁成正方形也完整
export const GET: APIRoute = () =>
  renderPng(homeOgCard('AI 幫你省時間', '網站幫你做生意') as Parameters<typeof renderPng>[0], ogSize);
