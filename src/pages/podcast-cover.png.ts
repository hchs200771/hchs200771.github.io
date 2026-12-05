import type { APIRoute } from 'astro';
import { SITE } from '../consts';
import { color, renderPng } from '../og-render';

const size = { width: 1400, height: 1400 };

export const GET: APIRoute = () => renderPng(
  {
    type: 'div',
    props: {
      style: {
        ...size,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        padding: 108,
        gap: 38,
        backgroundColor: color('bg'),
        color: color('text'),
        borderTop: `28px solid ${color('accent')}`,
        fontFamily: 'Noto Sans TC',
      },
      children: [
        {
          type: 'div',
          props: { style: { fontSize: 56, color: color('accent-dim') }, children: SITE.name },
        },
        {
          type: 'div',
          props: {
            style: { width: '100%', borderTop: `4px solid ${color('border')}`, paddingTop: 38, fontSize: 244 },
            children: '語音版',
          },
        },
      ],
    },
  },
  size,
);
