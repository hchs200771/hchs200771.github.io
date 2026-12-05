import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import fontUrl from './assets/fonts/NotoSansTC-Bold.otf?inline';
import colors from './styles/global.css?raw';

const font = Buffer.from(fontUrl.slice(fontUrl.indexOf(',') + 1), 'base64');

export const color = (name: string) => colors.match(new RegExp(`--${name}: (#[0-9a-f]+);`, 'i'))![1]!;

export async function renderPng(markup: Parameters<typeof satori>[0], size: { width: number; height: number }) {
  const svg = await satori(markup, {
    ...size,
    fonts: [{ name: 'Noto Sans TC', data: font, weight: 700 }],
  });
  const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
