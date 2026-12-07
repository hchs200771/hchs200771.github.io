---
name: blog-post
description: 在這個網站新增或實質修改部落格文章時使用（寫文章、發文、把今天做的事寫成文章、操作教學）。涵蓋文章規格、操作流程文章的截圖規則（邊做邊截、遮蔽敏感資訊、放進 src/assets）、草稿、語音版與上線檢查。
---

# 部落格發文流程

文章放在 `src/content/blog/<slug>.md`，上線後網址是 `https://maxdoit.com/blog/<slug>/`。內容規則以 `CLAUDE.md` 的「內容規則」為準，這裡只補流程。

## 1. 先判斷文章類型

- **操作流程文**：教讀者一步步在某個介面上完成一件事（設定網域、串接服務、後台操作）。**必須附截圖**，規則見第 3 節。
- **觀念、案例、心得文**：不強制截圖；有實際畫面能幫助理解時再放。

## 2. 開頭與結構

- 檔頭：`title`、`description`（≤ 120 字，重點在前 80 字，全站不重複）、`pubDate`、`tags`（沿用既有標籤）、`draft: true`。
- 開頭 2–3 句粗體結論。
- H2 寫具體內容；操作流程文用「第一步：…」這類順序標題。
- 每段都能獨立看懂，段首不用「這／它／那次」。
- 讀者當成技術小白：專有名詞（DNS、CNAME、301、SPF、ICANN…）第一次出現時，用一句白話或生活比喻說明「它是什麼、為什麼要在意」，不要只丟名詞；指令（`curl`、`grep`）也說明用途。多個相關名詞可以集中成一段或一張「類型｜白話意思」表格。
- 適合時在結尾加「常見問題」，問題當 H3、第一句直接回答。
- 只寫實際做過、驗證過的事，附實測結果（指令輸出、分數、時間）。還沒做的步驟不要寫成已完成。

## 3. 操作流程文的截圖規則

### 邊做邊截，不要事後補

用瀏覽器（Claude in Chrome）實際操作時，每個關鍵步驟都截一張：

- 進入設定頁面的位置（讓讀者知道去哪裡找）
- 填寫或選擇的畫面（欄位、選項、要勾或不要勾的地方）
- 送出後的成功畫面（「Verified」「已成功提交」等）
- 容易出錯的地方（例如 Cloudflare 匯入時「Proxy imported DNS records」不要勾）

截圖用 `computer` 的 `screenshot` 或 `zoom`，加上 `save_to_disk: true`；只截跟步驟有關的區塊，用 `zoom` 指定範圍，不要整個螢幕。

### 遮蔽敏感資訊（上線前必做）

逐張檢查，以下內容要打馬賽克或用色塊蓋掉：

- Email、真實姓名以外的個資、帳號 ID（例如 Cloudflare 網址裡的 account ID）
- 驗證碼、Token、API Key、金鑰、DNS 驗證值（`google-site-verification=…`、`_github-pages-challenge` 的值、Bing CNAME 的隨機字串）
- 訂單編號、付款資訊、其他人的資料

用專案已安裝的 `sharp`（本機沒有 Pillow）裁切，並用 SVG 色塊 `composite` 蓋住敏感區塊；不要只靠縮小圖片。腳本放 scratchpad，用 `createRequire('<repo>/package.json')('sharp')` 載入。遮完再用 Read 看一次確認。

表格類截圖（例如 DNS 紀錄列表）只裁表格本身，去掉上方橫幅和側欄，手機上才看得清楚。

### 檔案放哪、怎麼引用

- 放在 `src/assets/blog/<slug>/`，檔名依步驟編號：`01-dns-import.png`、`02-github-verified.png`。
- 文章裡用相對路徑：`![替代文字](../../assets/blog/<slug>/01-dns-import.png)`。Astro 會自動轉 WebP、加寬高、lazy load。
- 替代文字寫「畫面上看得到什麼」，例如「Cloudflare DNS 匯入視窗，Proxy imported DNS records 未勾選」，不要寫「截圖 1」。
- 圖片下方用一句話說明讀者要注意哪裡。
- 每張圖原始寬度控制在 1600px 以內；必要時先裁切。
- 第一次在文章放圖時，確認 `global.css` 有 `.prose img { max-width: 100%; height: auto; }` 之類的規則，並檢查 375px 不會溢出。

## 4. 驗收

1. `npx astro build` 0 錯誤。
2. 截圖檢查文章頁 375px 與 1280px（見 `CLAUDE.md` 驗收流程）。
3. 把文章與截圖給站主看過，確認後才把 `draft: true` 拿掉。
4. 產生語音版：`npm run audio -- --slug <slug>`，review `audio/scripts/<slug>.txt` 後一起 commit `src/data/post-audio.json` 與稿子。
5. 站主說「推」才 commit、push。

## 5. 上線後不用手動做的事

- **sitemap**：由 `@astrojs/sitemap` 在建置時自動產生，文章的 `<lastmod>` 取自 `updatedDate`（沒有就用 `pubDate`），不用手改。
- **IndexNow**：`.github/workflows/deploy.yml` 的 `indexnow` 工作在部署後自動執行 `scripts/indexnow.mjs`，把有改動的文章網址送給 Bing。
- **Google**：不支援 IndexNow，靠 sitemap。重要的新文章可以請站主在 Search Console 用「網址審查 → 要求建立索引」加速。
- 只有內容實質修改才填 `updatedDate`；改錯字不用填。
