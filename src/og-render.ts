import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import fontUrl from './assets/fonts/NotoSansTC-Bold.otf?inline';
import colors from './styles/global.css?raw';

const font = Buffer.from(fontUrl.slice(fontUrl.indexOf(',') + 1), 'base64');

// 作者頭像（public/images/max.jpg），build 時讀入內嵌，讓分享圖一眼認得出是 Max
const avatar = `data:image/jpeg;base64,${readFileSync(join('public', 'images', 'max.jpg')).toString('base64')}`;

export const color = (name: string) => colors.match(new RegExp(`--${name}: (#[0-9a-f]+);`, 'i'))![1]!;

export async function renderPng(markup: Parameters<typeof satori>[0], size: { width: number; height: number }) {
  const svg = await satori(markup, {
    ...size,
    fonts: [{ name: 'Noto Sans TC', data: font, weight: 700 }],
  });
  const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}

/**
 * 全站共用 OG 分享圖版型（1200×630）：暖米底＋品牌橘、右側 Max 頭像（橘框圓形）、
 * 左側站名／主標／定位句。無封面文章圖使用，確保分享出去一眼認得出 maxdoit.com。
 */
export function ogCard({ title, footer }: { title: string; footer: string }) {
  // 長標題自動縮小字級，避免溢出左欄
  const titleUnits = Array.from(title).reduce((width, char) => width + (/^[\x00-\x7F]$/.test(char) ? 0.65 : 1), 0);
  const fontSize = Math.min(66, Math.floor(360 / Math.sqrt(Math.max(1, titleUnits))));
  const textColumn = { position: 'absolute' as const, left: 76, width: 700 };
  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        position: 'relative',
        width: 1200,
        height: 630,
        backgroundColor: color('bg'),
        color: color('text'),
        borderTop: `16px solid ${color('accent')}`,
        fontFamily: 'Noto Sans TC',
        overflow: 'hidden',
      },
      children: [
        // 右上品牌橘色塊（頭像背後的襯底）
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              right: -140,
              top: -140,
              width: 560,
              height: 560,
              borderRadius: 280,
              backgroundColor: color('accent-soft'),
            },
          },
        },
        {
          type: 'img',
          props: {
            src: avatar,
            width: 330,
            height: 330,
            style: {
              position: 'absolute',
              right: 76,
              top: 130,
              width: 330,
              height: 330,
              borderRadius: 165,
              border: `10px solid ${color('accent')}`,
              objectFit: 'cover',
            },
          },
        },
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              right: 76,
              top: 492,
              width: 330,
              display: 'flex',
              justifyContent: 'center',
              fontSize: 30,
              color: color('accent-dim'),
            },
            children: 'Max',
          },
        },
        {
          type: 'div',
          props: {
            style: { ...textColumn, top: 62, fontSize: 34, color: color('accent-dim') },
            children: 'maxdoit.com',
          },
        },
        {
          type: 'div',
          props: {
            style: {
              ...textColumn,
              display: 'flex',
              alignItems: 'center',
              top: 127,
              height: 343,
              fontSize,
              lineHeight: 1.25,
              wordBreak: 'break-word',
              whiteSpace: 'pre-line',
            },
            children: title,
          },
        },
        {
          type: 'div',
          props: {
            style: {
              ...textColumn,
              bottom: 56,
              fontSize: 28,
              color: color('text-muted'),
              borderTop: `2px solid ${color('border')}`,
              paddingTop: 25,
            },
            children: footer,
          },
        },
      ],
    },
  };
}

// 首頁分享圖：內容全部留在中間 630×630，Facebook 手機版留言裁成正方形也完整
export function homeOgCard(line1: string, line2: string) {
  const gradient = colors.match(/--dark-gradient: (.+);/)![1]!;
  return {
    type: 'div',
    props: {
      style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 1200, height: 630, backgroundImage: gradient, color: color('bg'), fontFamily: 'Noto Sans TC' },
      children: [
        { type: 'img', props: { src: avatar, width: 320, height: 320, style: { width: 320, height: 320, borderRadius: 168, border: `8px solid ${color('accent')}` } } },
        { type: 'div', props: { style: { marginTop: 24, fontSize: 70, lineHeight: 1.25 }, children: line1 } },
        { type: 'div', props: { style: { fontSize: 70, lineHeight: 1.25, color: color('accent') }, children: line2 } },
      ],
    },
  };
}
