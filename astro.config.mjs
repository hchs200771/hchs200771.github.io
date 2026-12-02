// @ts-check
import { readFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

/** @type {URL} */
let buildDir;

// TODO: 買好網域後，把 site 換成你的正式網址（sitemap 與 canonical 都依賴它）
export default defineConfig({
  site: 'https://hchs200771.github.io',
  integrations: [
    {
      name: 'sitemap-build-dir',
      hooks: {
        'astro:build:done': ({ dir }) => { buildDir = dir; },
      },
    },
    sitemap({
      async serialize(item) {
        const { pathname } = new URL(item.url);
        if (!/^\/blog\/.+\/$/.test(pathname)) return item;

        // 文章頁的 meta 日期來自 blog collection 的 updatedDate 和 pubDate。
        const html = await readFile(new URL(`.${pathname}index.html`, buildDir), 'utf8');
        const lastmod = html.match(/<meta property="article:modified_time" content="([^"]+)"/)?.[1]
          ?? html.match(/<meta property="article:published_time" content="([^"]+)"/)?.[1];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    mdx(),
  ],
});
