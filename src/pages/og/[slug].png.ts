import type { APIRoute } from 'astro';
import { getPostPaths, type Post } from '../../blog';
import { SITE } from '../../consts';
import { ogSize } from '../../og';
import { color, renderPng } from '../../og-render';

export const getStaticPaths = getPostPaths;

const textColumn = { position: 'absolute' as const, left: 76, width: ogSize.width - 152 };

export const GET: APIRoute<{ post: Post }> = ({ props: { post } }) => {
  const { title } = post.data;
  // Give longer titles room to wrap without reducing the size of ordinary titles.
  const titleUnits = Array.from(title).reduce((width, char) => width + (/^[\x00-\x7F]$/.test(char) ? 0.65 : 1), 0);
  const fontSize = Math.min(64, Math.floor(400 / Math.sqrt(Math.max(1, titleUnits))));
  return renderPng(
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
    ogSize,
  );
};
