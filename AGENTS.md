開發伺服器用背景模式：`astro dev --background`（管理：`astro dev stop`／`status`／`logs`）。

## 定位

- 一個品牌、兩條受眾不重疊的事業線，用頁面分流：
  - 教學線 `/courses/`：教非工程師用 AI 打造自動化小幫手。
  - 接案線 `/services/`：電商網站、金流串接、技術 SEO、資安健檢。賣點是正式工程能力，不是「很會架站」。
- 首頁刻意置中、仿搜尋結果頁風格，改版時保留。
- 對外形象是 SEO 專家，**網站本身必須是範本**：不公開「自己網站還沒做到」的健檢或待辦清單。發現缺口就直接修好；要寫就寫成「已完成＋實測數據」的案例。

## 內容規則

- 不編造任何見證、客戶名、學員數、價格、排名、證照或數據。沒有真實資料的區塊就不放（不留佔位文字、不做假工具）。
- 接案價格只在 `src/data/pricing.ts` 維護，頁面與 `llms.txt` 都從那裡讀取；沒列在裡面的項目與課程費用一律「洽詢」。CTA 導到 LINE（`SITE.social.line`）或 `/contact/#project-form`。
- 合作保障（回覆時間、保固、簽約前草稿）只在 `src/data/guarantees.ts` 與 `src/i18n.ts` 的 `replyNote` 維護，不自行增加承諾。
- 需求表單的選項值要和 `apps-script/forms.gs` 完全一致，否則後端會退回。
- 作品集只放主導、從零做的專案；只參與部分的大型專案（誠品線上、CYBERBIZ）不放。
- 日期只標在需要查證的實測數據上；一般設定與狀態變更直接寫現況，不加日期。
- 繁體中文、全形標點，中英文之間留半形空格。要計算或比較的數字與 10 以上的數字用阿拉伯數字。
- 中英雙語：英文版在 `/en/` 底下、slug 相同（見 `src/i18n.ts`），改中文頁要同步英文版。
- 新增或修改部落格文章前，先讀 `.claude/skills/blog-post/SKILL.md`。

## SEO／AEO

- `src/content/blog/seo-aeo-checklist.md` 的 44 項健檢表，本站適用的項目必須全部通過。
- 每頁剛好一個 H1、有 canonical、不重複的 `description`。
- 全站 Person 結構化資料用固定 `@id`。結構化資料有改動時，用 validator.schema.org 驗證 0 錯誤。
- `llms.txt`、`llms-full.txt`、單篇 `.md`、RSS、sitemap、文章分享圖都是建置時自動產生，不手寫。
- 圖片放 `src/assets/`，用 `astro:assets` 輸出；首屏主圖 eager＋`fetchpriority="high"`，其餘 lazy。
- 刪除或合併文章時，在 `astro.config.mjs` 的 `redirects` 把舊網址導向新文章。
- 不要改 noindex／robots 設定：有些 noindex 是刻意保留的。

## 設計與無障礙（Lighthouse 無障礙必須 100）

- 並排的卡片底色不要相同：第 1 張白底，第 2 張起依序用不同的淡底色（`--tint-*`，規則在 `global.css`）。
- 重點色：教學線與全站用琥珀黃，接案線（`.theme-services`）用藍綠。
- 顏色只用 `global.css` 的 CSS 變數，文字對比至少 4.5:1。主按鈕是深色字配 `--accent` 底。連到 LINE 的按鈕用官方綠底（`#06C755`）配深色字，不要改回白字（對比不足，無障礙拿不到 100）。
- 外站連結一律開新分頁：元件裡寫 `target="_blank" rel="noopener"`，Markdown 內文由 `astro.config.mjs` 建置後自動補。站內連結不開新分頁。
- 內文連結要有底線。標題層級不跳號；`PortfolioCard` 直接接在 H1 下時用 `headingLevel={2}`。
- Astro 7 預設 Markdown 處理器不支援 rehype 外掛；要改輸出的 HTML，用 `astro.config.mjs` 的 `astro:build:done` hook 後處理。

## 驗收

1. 開工前先 `git pull`：其他 session 或電腦可能已經推了新 commit。
2. `npx astro build` 0 錯誤。
3. 截圖檢查 375px 與 1280px，用 Playwright 的 viewport（headless Chrome 視窗最小 500px）並設 `reducedMotion: 'reduce'`，避免截到淡入動畫中途。
4. Lighthouse CI 每週自動檢查，不擋部署。新增重要頁面時加進 `lighthouserc.json` 的 `url`；大改版部署後再手動實測**正式站**。
