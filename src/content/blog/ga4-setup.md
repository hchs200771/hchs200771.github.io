---
title: 已經有 Search Console，為什麼還要裝 GA4？從建立資源到追蹤 LINE 點擊
description: Search Console 只看得到 Google 搜尋，GA4 看得到所有來源和進站後的行為。說明兩者差在哪、沒裝會少知道什麼，以及實際安裝 GA4、Cookie 同意提示和 LINE 點擊追蹤的完整步驟。
pubDate: 2026-12-09
cover: /images/ga4-setup-cover.webp
tags: [SEO, 網站經營]
draft: false
---

**Search Console 告訴你「別人在 Google 上看到你幾次、點進來幾次」，GA4 告訴你「這些人進站後做了什麼、從哪裡來、最後有沒有聯絡你」。只裝 Search Console，你只看得到 Google 搜尋這一個入口；裝了 GA4，才知道社群貼文、AI 搜尋和每篇文章各帶來多少詢問。這篇說明兩者差在哪，以及我替自己網站安裝 GA4 的完整步驟。**

大部分人架好網站，第一件事是設定 Google Search Console，讓網站被 Google 收錄。這一步很重要，我在〈[Cloudflare 網域接 GitHub Pages 後要做的 7 件事](/blog/cloudflare-domain-github-pages/)〉也有寫。但 Search Console 只負責「搜尋」，網站經營到後來最想知道的問題，例如「哪篇文章帶來客人」，它回答不了。

## Search Console 和 GA4 差在哪

先用白話說明兩個工具：

- **Google Search Console**：Google 給網站主的「搜尋成績單」，記錄網站在 Google 搜尋結果出現幾次（曝光）、被點了幾次（點擊）、別人搜什麼字找到你。
- **GA4（Google Analytics 4）**：裝在網站上的「訪客記錄器」，記錄每位訪客從哪裡來、看了哪些頁面、停留多久、點了哪些按鈕。

| | Search Console | GA4 |
| --- | --- | --- |
| 看的是哪一段 | 進站**之前**：在 Google 上被看到、被點擊 | 進站**之後**：看了什麼、做了什麼 |
| 看得到的來源 | 只有 Google 搜尋 | 所有來源：Google、Facebook、Threads、LINE、ChatGPT、直接輸入網址 |
| 要不要在網站裝程式 | 不用，驗證網域就好 | 要，在每一頁放一段追蹤碼 |
| 需不需要 Cookie 同意 | 不需要 | 建議要（會在訪客瀏覽器存 Cookie） |
| 適合回答的問題 | 「我在 Google 排第幾、搜什麼字進來」 | 「哪個來源、哪篇文章帶來詢問」 |

兩個工具不是互相取代，而是接在一起：Search Console 管「怎麼讓人找到你」，GA4 管「找到之後有沒有變成客人」。

## 沒裝 GA4，你會少知道這 4 件事

### 社群貼文到底有沒有帶人來

在 Facebook、Threads 發文附上網站連結，Search Console 完全看不到這些流量，因為它們不是從 Google 搜尋來的。GA4 的「流量開發」報表會列出每個來源網站帶來多少人，例如 `facebook.com`、`threads.net`。

### 哪篇文章帶來詢問

GA4 可以把「點 LINE 加好友」「點 Email」這類動作設成**重要事件**（舊版叫「轉換」），意思是「對生意有價值的動作」。設好之後，就看得出是〈網站製作費用怎麼算〉還是〈SEO 健檢表〉讓人按下聯絡按鈕，以後就多寫那一類文章。

### AI 搜尋有沒有引用你

有人在 ChatGPT、Perplexity、Gemini 的回答裡點了你的連結，GA4 會記錄來源網域，例如 `chatgpt.com`。想知道 AEO（讓 AI 引用你的內容）做得有沒有效，這是最直接的數據。

### 不同業務線各自的成效

如果網站同時有「課程」和「接案」兩條業務線，GA4 可以分開看每個頁面的流量和聯絡次數，知道哪一條線的網站經營比較有效。

## GA4 的限制，也要先知道

- **初期數據很少**：新網站一個月可能只有幾十到幾百人次，前幾個月很難下結論。但越早裝，累積的歷史資料越多。
- **會漏算一部分人**：拒絕 Cookie、用廣告封鎖器的人不會被記錄，所以 GA4 的數字通常比實際少。
- **報表不好上手**：GA4 的介面選單很多，新手容易迷路。我的做法是之後串接官方的 GA4 MCP，直接用問的讓 AI 查報表。
- **會多載入一段程式**：GA4 的追蹤碼大約幾十 KB，對網站速度有一點影響。下面的做法是「訪客同意後才載入」，沒同意的人完全不受影響。

## 第一步：建立 GA4 資源

到 [analytics.google.com](https://analytics.google.com/) 用 Google 帳號登入。第一次使用會先請你建立「帳戶」，帳戶像資料夾，底下可以放很多「資源」，一個資源對應一個網站。我已經有帳戶，所以直接按左上角「建立 → 資源」。

![Google Analytics 左上角建立選單，展開後有帳戶和資源兩個選項](../../assets/blog/ga4-setup/01-create-property.png)

已經有帳戶的人選「資源」；第一次用的人會從「帳戶」開始，流程多一步填帳戶名稱。

填資源名稱，時區選台灣、貨幣選新台幣。資源名稱只是給自己看的，我直接用網域。

![建立資源畫面，屬性名稱填 maxdoit.com，報表時區台灣，貨幣新台幣](../../assets/blog/ga4-setup/02-property-details.png)

時區會影響「每天」的計算方式，選錯了報表的日期會差 8 小時。

接著填商家資料：產業類別和公司規模，GA4 用這些資料提供同業比較。一人工作室選「小」。

![商家詳細資料畫面，產業類別選網際網路與電信，商家規模選小 1 到 10 名員工](../../assets/blog/ga4-setup/03-business-details.png)

業務目標可以複選。我的網站靠聯絡詢問接案和招生，所以選「產生待開發客戶」和「瞭解網站流量」。

![選擇業務目標畫面，勾選產生待開發客戶和瞭解網站和應用程式流量](../../assets/blog/ga4-setup/04-objectives.png)

業務目標只影響 GA4 首頁預設顯示哪些報表，之後都能改，不用想太久。按「建立資源」就完成了。

## 第二步：建立網頁資料串流，拿到評估 ID

「資料串流」是資料的來源，網站、Android App、iOS App 各算一種。選「網站」。

![著手收集資料畫面，可選擇網站、Android 應用程式、iOS 應用程式三種平台](../../assets/blog/ga4-setup/05-platform-web.png)

填網站網址和串流名稱。下面的「加強型評估」保持開啟，它會自動記錄捲動、外部連結點擊、站內搜尋、檔案下載等動作，不用另外寫程式。

![設定網頁串流畫面，網址填 maxdoit.com，加強型評估開啟，正在評估網頁瀏覽、捲動、外連點擊等](../../assets/blog/ga4-setup/06-web-stream.png)

建立後會跳出「設定 Google 代碼」的視窗，顯示一段 `GTM-` 開頭的程式碼。這段可以直接用，但我需要「同意後才載入」，所以關掉視窗，到「管理 → 資料串流 → 點進網站串流」找 **`G-` 開頭的評估 ID**。

![網頁串流詳情，顯示串流名稱、串流網址、串流 ID 和 G 開頭的評估 ID](../../assets/blog/ga4-setup/07-measurement-id.png)

評估 ID 會寫在網頁原始碼裡，本來就是公開的，不是密碼，不用遮。

## 第三步：加上 Cookie 同意提示，同意後才載入 GA4

Cookie 是網站存在訪客瀏覽器裡的小檔案。GA4 用它認出「這是同一位訪客第二次來」。歐盟的 GDPR 規定要先取得同意才能存這類 Cookie；台灣的個資法沒有逐字規定要跳出提示，但先告知、讓訪客選擇，是比較尊重讀者的做法，也是很多網站的標準做法。

我的做法是在畫面底部放一條提示：

![網站底部的 Cookie 同意提示條，說明使用 Google Analytics，右側有同意和不同意兩個按鈕](../../assets/blog/ga4-setup/09-consent-banner.png)

- 按「同意」之前，**完全不載入** GA4，也不存任何 Cookie。
- 選擇存在瀏覽器裡（`localStorage`），之後不再詢問。
- 頁尾有「Cookie 設定」可以隨時改；改成不同意時，會刪掉已經存的 GA Cookie。
- 另外寫一頁〈隱私權政策〉，說明收集哪些資料、做什麼用。

核心程式碼是這段：訪客按「同意」後，才把 GA4 的程式插進網頁。

```js
function enableAnalytics() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  // 只開啟分析用的 Cookie，廣告相關一律關閉
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  gtag('js', new Date());
  gtag('config', 'G-你的評估ID', { allow_google_signals: false });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-你的評估ID';
  document.head.append(tag);
}
```

`gtag` 是 GA4 的指令函式，`config` 那行代表「開始記錄這個網站」，`allow_google_signals: false` 是不把資料拿去做跨裝置的廣告追蹤。

用 WordPress 的話不用自己寫程式：Google 官方的 Site Kit 外掛可以直接連 GA4，Cookie 提示再另外裝同意管理外掛。

## 第四步：網站換頁不跳轉的話，要防重複計算

這一步只有「換頁不重新整理」的網站需要處理，例如用 Astro 的 ClientRouter、React、Vue 做的網站。這類網站點連結時，網址變了但網頁沒有真的重新載入。

GA4 的加強型評估有一個選項「頁面根據瀏覽器記錄事件而變更」，會在網址改變時自動記一次瀏覽。如果網站程式自己也在換頁時送瀏覽紀錄，就會**一次換頁記兩次**。

我在網站程式裡自己送換頁紀錄，所以到「資料串流 → 加強型評估 → 網頁瀏覽 → 顯示進階設定」，把這個選項取消勾選。

![加強型評估的網頁瀏覽進階設定，載入網頁維持勾選，頁面根據瀏覽器記錄事件而變更已取消勾選](../../assets/blog/ga4-setup/08-history-off.png)

一般 WordPress、Wix 這類每次換頁都重新載入的網站，維持預設就好。

## 第五步：追蹤 LINE 和 Email 點擊

GA4 預設只知道「有人看了這頁」，不知道「有人按了加 LINE」。要自己在點擊時送一個**事件**，事件就是「發生了一件事」的紀錄，名稱自己取。

我用一個監聽整個網頁的點擊函式，判斷點的是哪種連結：

```js
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || !window.gtag) return;
  // 找出連結在頁面的哪個區塊：header、footer、contact…
  const link_location = link.closest('[data-track-location]')?.dataset.trackLocation || 'page';

  if (link.href.startsWith('https://lin.ee/')) {
    gtag('event', 'contact_line', { link_location });
  } else if (link.protocol === 'mailto:') {
    gtag('event', 'contact_email', { link_location });
  }
});
```

`link_location` 記錄按鈕在頁面的哪個位置，之後就能比較「頁首的 LINE 按鈕」和「文章底部的 LINE 按鈕」哪個比較多人按。GA4 會自動附上所在頁面，不用另外傳。

事件第一次送到 GA4 後，最多 24 小時會出現在「管理 → 事件 → 近期事件」。在 `contact_line` 和 `contact_email` 旁邊按星號，就會標成重要事件，之後報表會直接顯示每個來源、每篇文章帶來幾次聯絡。這一步很容易漏，我自己就漏過，完整步驟和檢查方法寫在〈[GA4 有 13 次聯絡點擊，重要事件怎麼是 0？](/blog/ga4-key-events/)〉。

## 第六步：確認 GA4 有收到資料

裝好後在本機測試：

1. 打開網站，底部出現同意提示；這時開發者工具的「網路」分頁沒有任何 `googletagmanager.com` 的請求。
2. 按「同意」，GA4 的程式載入；在站內換兩頁，每頁剛好送出一次 `page_view`（網頁瀏覽）。
3. 點 LINE 和 Email 連結，各送出一次 `contact_line`、`contact_email`。
4. 回到 GA4 首頁，右側「過去 30 分鐘內的活躍使用者」出現 1 位，地區是台灣。

GA4 的一般報表要 24～48 小時才會出現數據，即時報表則是幾秒內就有，裝好後先看即時報表確認。

## 常見問題

### 裝 GA4 要錢嗎？

不用。GA4 免費，一般網站的流量遠低於免費版的上限。需要更大量資料和保證服務的企業，才會用付費的 GA4 360。

### 一定要放 Cookie 同意提示嗎？

如果有歐盟的訪客，依 GDPR 要先取得同意。只有台灣訪客的話，個資法沒有逐字規定一定要跳出提示，但要讓訪客知道你收集了什麼。我選擇「同意後才載入」，對讀者最清楚，也不會影響沒同意的人的網頁速度。

### Search Console 和 GA4 的數字為什麼對不起來？

兩個工具算法不同。Search Console 的「點擊」是在 Google 上點了你的連結；GA4 的「工作階段」是真的進站、而且同意了 Cookie 的訪客。有人點了但還沒載入完就離開，或拒絕 Cookie，GA4 就不會算到，所以 GA4 的數字通常比較少。
