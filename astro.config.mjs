// @ts-check
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

/** @type {URL} */
let buildDir;

export default defineConfig({
  site: 'https://maxdoit.com',
  // 全站 CSS 壓縮後不到 10 KB，直接內嵌，首屏少等一趟請求
  build: { inlineStylesheets: 'always' },
  // 舊的健檢文章已併入 SEO／AEO 健檢表，舊網址導向新文章
  redirects: {
    '/portfolio/dragon-boat-game/': '/portfolio/',
    '/en/portfolio/dragon-boat-game/': '/en/portfolio/',
    '/en/blog/tags/Website Operations/': '/en/blog/tags/Website Management/',
    '/en/blog/tags/Development Tools/': '/en/blog/tags/Developer Tools/',
    '/blog/seo-aeo-for-personal-site/': '/blog/seo-aeo-checklist/',
    '/blog/seo-aeo-second-audit/': '/blog/seo-aeo-checklist/',
    '/en/blog/seo-aeo-for-personal-site/': '/en/blog/seo-aeo-checklist/',
    '/en/blog/seo-aeo-second-audit/': '/en/blog/seo-aeo-checklist/',
    '/blog/claude-code-token-architecture/': '/blog/save-tokens-7-tips/',
    '/en/blog/claude-code-token-architecture/': '/en/blog/save-tokens-7-tips/',
  },
  integrations: [
    {
      // 健檢表的打勾框（GFM task list）沒有文字標籤，build 後補上 aria-label，讓螢幕閱讀器讀得懂
      name: 'task-list-labels',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const files = await readdir(dir, { recursive: true });
          for (const file of files.filter((f) => f.endsWith('.html'))) {
            const url = new URL(file, dir);
            const html = await readFile(url, 'utf8');
            if (!html.includes('type="checkbox"')) continue;
            const en = file.startsWith('en/');
            const labeled = html
              .replace(/<input type="checkbox" checked disabled>/g, `<input type="checkbox" checked disabled aria-label="${en ? 'Completed check item' : '已完成的檢查項目'}">`)
              .replace(/<input type="checkbox" disabled>/g, `<input type="checkbox" disabled aria-label="${en ? 'Pending check item' : '待檢查項目'}">`);
            if (labeled !== html) await writeFile(url, labeled);
          }
        },
      },
    },
    {
      // 外站連結一律開新分頁，讀者才回得來；Markdown 內文的連結也在這裡補上
      name: 'external-links-new-tab',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const files = await readdir(dir, { recursive: true });
          const pages = new Set(files.map((f) => `/${f}`));
          // 同網域但不是本站產生的頁面（例如 /rrg-radar/ 等獨立作品）也算外站
          const isExternal = (/** @type {string} */ href) => {
            const url = new URL(href.replaceAll('&amp;', '&'));
            if (url.hostname !== 'maxdoit.com') return true;
            const path = decodeURIComponent(url.pathname);
            return !pages.has(path) && !pages.has(`${path.replace(/\/$/, '')}/index.html`);
          };
          for (const file of files.filter((f) => f.endsWith('.html'))) {
            const url = new URL(file.split('/').map(encodeURIComponent).join('/'), dir);
            const html = await readFile(url, 'utf8');
            const linked = html.replace(/<a\s[^>]*?href="(https?:\/\/[^"]+)"[^>]*>/g, (tag, href) =>
              /\starget=/.test(tag) || !isExternal(href)
                ? tag
                : `<a target="_blank"${/\srel=/.test(tag) ? '' : ' rel="noopener"'}${tag.slice(2)}`);
            if (linked !== html) await writeFile(url, linked);
          }
        },
      },
    },
    {
      name: 'sitemap-build-dir',
      hooks: {
        'astro:build:done': ({ dir }) => { buildDir = dir; },
      },
    },
    sitemap({
      filter: (url) => !/^\/404(?:\.html|\/)?$/.test(new URL(url).pathname),
      async serialize(item) {
        const { pathname } = new URL(item.url);
        if (!/^\/(en\/)?blog\/.+\/$/.test(pathname)) return item;

        // 文章頁使用文章日期，標籤頁使用該標籤下最新的文章日期。
        const html = await readFile(new URL(`.${pathname}index.html`, buildDir), 'utf8');
        const lastmod = html.match(/<meta property="article:modified_time" content="([^"]+)"/)?.[1]
          ?? html.match(/<meta property="article:published_time" content="([^"]+)"/)?.[1]
          ?? html.match(/"dateModified":"([^"]+)"/)?.[1];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    mdx(),
  ],
});
