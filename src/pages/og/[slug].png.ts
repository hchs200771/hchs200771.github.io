import type { APIRoute } from 'astro';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import fontUrl from '../../assets/fonts/NotoSansTC-Bold.otf?inline';
import { getPostPaths, type Post } from '../../blog';
import { SITE } from '../../consts';
import { ogSize } from '../../og';
import colors from '../../styles/global.css?raw';

export const getStaticPaths = getPostPaths;

const font = Buffer.from(fontUrl.slice(fontUrl.indexOf(',') + 1), 'base64');
const color = (name: string) => colors.match(new RegExp(`--${name}: (#[0-9a-f]+);`, 'i'))![1]!;
const textColumn = { position: 'absolute' as const, left: 76, width: ogSize.width - 152 };

export const GET: APIRoute<{ post: Post }> = async ({ props: { post } }) => {
  const { title } = post.data;
  // Give longer titles room to wrap without reducing the size of ordinary titles.
  const titleUnits = Array.from(title).reduce((width, char) => width + (/^[\x00-\x7F]$/.test(char) ? 0.65 : 1), 0);
  const fontSize = Math.min(64, Math.floor(400 / Math.sqrt(Math.max(1, titleUnits))));
  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          display: 'flex',
          position: 'relative',
          ...ogSize,
          backgroundColor: color('bg'),
          color: color('text'),
          borderTop: `16px solid ${color('accent')}`,
          fontFamily: 'Noto Sans TC',
        },
        children: [
          {
            type: 'div',
            props: { style: { ...textColumn, top: 62, fontSize: 27, color: color('accent-dim') }, children: SITE.name },
          },
          {
            type: 'div',
            props: { style: {
              ...textColumn,
              display: 'flex',
              alignItems: 'center',
              top: 127,
              height: 343,
              fontSize,
              lineHeight: 1.22,
              wordBreak: 'break-word',
            }, children: title },
          },
          {
            type: 'div',
            props: {
              style: {
                ...textColumn,
                bottom: 56,
                fontSize: 28,
                borderTop: `2px solid ${color('border')}`,
                paddingTop: 25,
              },
              children: `作者 · ${SITE.author}`,
            },
          },
        ],
      },
    },
    { ...ogSize, fonts: [{ name: 'Noto Sans TC', data: font, weight: 700 }] },
  );

  const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
