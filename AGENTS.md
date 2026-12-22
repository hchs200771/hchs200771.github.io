## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## 網站規格（每次修改前先讀）

### 定位與受眾
- 一個品牌、一個網域、兩條事業線，受眾不重疊，用頁面分流：
  - 教學線 `/courses/`：教非工程師用 AI 打造自動化小幫手（校友會工作坊、一對一陪跑）。
  - 接案線 `/services/`：電商網站建置、金流串接、技術 SEO、資安健檢。賣點是正式工程能力，不是「很會架站」。
- 首頁配置（置中、仿搜尋結果頁風格）：Hero（H1 → 粒子頭像＋自介並排，頭像下有互動提示 → 導到 LINE 的提示列，右側（≥1100px）或下方放「熱門主題」文章標籤 → 課程／接案／文章三個文字連結）→ 服務（SERP 樣式三筆結果）→ 精選作品 → 公開實證（只放可查證的數據）→ 實用指南（連既有文章，不做假工具）→ 最新文章 → 常見問題（沿用課程／接案頁的問答）→ 聯絡 CTA。導覽列：首頁、課程、接案服務、作品集、部落格、關於我、聯絡。
- 對外形象是 SEO 專家，**網站本身必須是範本**：不公開「自己網站還沒做到」的健檢或待辦清單。發現缺口就直接修好；要寫就寫成「已完成＋實測數據」的案例。

### 內容規則
- 不編造任何見證、客戶名、學員數、價格、排名、證照或數據。沒有真實資料的區塊就不放（不留佔位文字）。
- 價格一律「洽詢」，CTA 導到 LINE（`SITE.social.line`）或 `/contact/`。
- 作品集只放主導、從零做的專案；只參與部分的大型專案（誠品線上、CYBERBIZ）不放。
- 部落格文章：
  - 開頭 2–3 句粗體結論。
  - 每段都能獨立看懂：段首不用「這／它／那次」等跨段指代，寫出主詞；但不要在每段重複同一個長修飾語。
  - H2 小標寫具體內容；文章目錄由版型自動從 H2 產生（3 個以上才顯示）。
  - 適合的文章結尾加「常見問題」，問題當 H3、第一句直接回答。
  - `description` ≤ 120 字，重點在前 80 字；全站不重複。
  - 只有內容實質修改才填 `updatedDate`（sitemap `<lastmod>` 依此產生）。
  - 標籤沿用既有標籤，延伸閱讀依共同標籤自動產生。
  - 預估閱讀時間由建置自動計算。
  - 新增或實質修改文章後，執行 `npm run audio -- --slug <slug>` 產生語音版（需本機 edge-tts、codex、gh 登入），review `audio/scripts/<slug>.txt` 後 commit `src/data/post-audio.json` 與稿子。
- 日期只標在需要查證的實測數據上（公開實證的數字、查核日期），讓讀者知道數字是哪天量的。一般設定與狀態變更（開了代理、改了流程）直接寫現況，不要每個動作都加日期，文案會變成工作日誌。
- 文案用繁體中文、全形標點；中英文之間留半形空格。要計算或比較的數字（價格、百分比、倍數、天數）與 10 以上的數字用阿拉伯數字；10 以下不涉及計算的、步驟序數「第一步」、成語可用國字（細則見 `blog-post` skill）。

### SEO／AEO 技術要求
`src/content/blog/seo-aeo-checklist.md` 的 44 項健檢表，本站適用的項目必須全部通過。重點：
- 每頁剛好一個 H1、有 canonical、`lang="zh-TW"`、不重複的 description。
- 分享圖：文章在建置時自動產生 1200×630（`src/pages/og/[slug].png.ts`），作品頁用作品截圖；`og:image` 附寬高。
- 結構化資料：全站 Person 用固定 `@id`（含 knowsAbout、照片 `/images/max.jpg`），文章 BlogPosting＋BreadcrumbList，關於頁 ProfilePage，首頁 WebSite。
- `llms.txt`、`llms-full.txt`、單篇 `/blog/<slug>.md`、RSS、sitemap 都自動產生，不手寫。
- 部署後 workflow 會用 IndexNow 通知 Bing 有改動的網址（`scripts/indexnow.mjs`）；Google 不支援 IndexNow，靠 sitemap 的 lastmod。
- 圖片放 `src/assets/`，用 `astro:assets` 輸出 WebP 並標寬高；首屏主圖 eager＋`fetchpriority="high"`，其餘 lazy。
- 刪除或合併文章時，在 `astro.config.mjs` 的 `redirects` 把舊網址導向新文章。

### 無障礙（Lighthouse 必須 100）
- 左右並排的卡片（一行 2 或 3 張）要用不同的淡底色（`--tint-*` 變數）區分，不要全部同色。
- 文字對比至少 4.5:1。顏色只用 `global.css` 的 CSS 變數，新增顏色前先算對比。主按鈕是深色字配品牌橘底。例外：連到 LINE 的按鈕依站主決定用 LINE 官方配色（`#06C755` 綠底白字，對比 2.26:1），不要改成深色字。
- 內文連結要有底線，不能只靠顏色區分。
- 標題層級不跳號（H1 → H2 → H3）。`PortfolioCard` 直接接在 H1 下時用 `headingLevel={2}`。
- Astro 7 預設 Markdown 處理器不支援 rehype 外掛；要改 Markdown 輸出的 HTML，用 `astro.config.mjs` 的 `astro:build:done` hook 後處理（例：健檢表打勾框的 aria-label）。

### 驗收流程
1. 開工前先 `git pull`：其他 session 或電腦可能已經推了新 commit。
2. `npx astro build` 0 錯誤。
3. Lighthouse CI 每週一 09:00（台北）自動檢查（`.github/workflows/lighthouse.yml`，行動版＋桌機版），不擋部署；未達標會開 GitHub issue 通知。效能低於 95 只警告。新增重要頁面時加進 `lighthouserc.json` 的 `url`。版面、配色、首頁結構等大改版，部署後再手動實測**正式站**；結構化資料有改動時用 validator.schema.org 驗證 0 錯誤。
4. 截圖檢查 375px 與 1280px。整頁截圖前要等淡入動畫跑完，或設定 `reducedMotion: 'reduce'`；headless Chrome 視窗最小 500px，手機寬度要用 Playwright 的 viewport。

### 需要站主自己處理（帳號層級）
- Google Search Console 提交 `sitemap-index.xml`、Bing Webmaster Tools、自有網域（換網域時同步更新 `astro.config.mjs` 的 `site` 與 `public/robots.txt`）。

### 雙語發文流程（中英文同步）
- 網站是中英雙語：中文版在根路徑，英文版在 `/en/` 底下，slug 相同以便 hreflang 配對（見 `src/i18n.ts`）。
- 之後每篇新文章或大幅更新，發文同時在 blogEn collection（`src/content/blog-en/`）建同 slug 的英文版：`title`、`description`、`tags`、圖片 alt text 都翻譯，站內連結指向 `/en/` 對應頁，封面先共用同一檔（英文封面之後再重做）。
- 文章若用 MDX 互動元件（`src/components/demo/`），英文版要傳 `lang="en"`，元件介面文字（按鈕、標籤、提示、預設值）也要是英文；新增元件時就把 `lang` prop 做進去，預設中文。
- 上線後驗證 `https://maxdoit.com/en/blog/<slug>/` 回 200 且內容正確，中文版不受影響。
- 不要改 noindex／robots 設定：有些 noindex 是刻意保留的。

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
