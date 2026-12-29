---
title: MCP 是什麼？讓 AI 連上你的工具和資料，一篇搞懂
description: MCP 是讓 AI 連接外部工具與資料的開放標準。說明 MCP server 是什麼、跟 Gmail 連接差在哪，以及在 Claude Code 串接的完整步驟。
pubDate: 2026-12-24
cover: /images/mcp-server-guide-cover.webp
tags: [Claude Code, AI Agent, 開發工具]
draft: false
---

**MCP（Model Context Protocol）是一套讓 AI 連接外部工具和資料的開放標準。你可以把 MCP 想成插座規格：支援同一套規格的 AI 和工具可以直接接起來，不用每一組都重新開發。對一般使用者來說，最實用的地方是讓 AI 查得到你自己的資料，例如工作文件、訂單或行事曆。**

![MCP 是什麼：Max 把插頭插進標示 MCP 的面板，連上檔案、日曆、郵件與資料庫工具](/images/mcp-server-guide-cover.webp)

很多人第一次聽到 MCP 會以為它又是某家公司的專屬功能。其實 MCP 由 Anthropic 在 2024 年底提出、開源，現在 Claude、ChatGPT、Codex、Gemini 等主流 AI 工具都支援，已經是整個生態系的共同語言。這篇用白話講清楚 MCP 是什麼、MCP server 在做什麼、跟你已經在用的 Gmail 連接差在哪，最後實際示範在 Claude Code 裡串接一個 MCP server。

## 用新員工比喻：門禁卡加工具櫃

把 AI 想成一個很聰明的新員工。員工再聰明，沒有門禁卡進不了辦公室，沒有工具櫃鑰匙也做不了事，只能坐在會議室跟你聊天——這就像沒有連接任何工具的 AI：知識很多，但碰不到你的檔案、你的訂單、你的行事曆。

MCP 就是公司發給這位員工的門禁卡加工具櫃鑰匙，而且規格是全業界統一的。AI 連上一個 MCP server，等於拿到一張新的門禁卡：連上檔案系統的 server，它就能讀寫你指定的資料夾；連上資料庫的 server，它就能查你的訂單；連上政府開放資料的 server，它就能查法規、採購標案。

重點是「規格統一」四個字。以前每家 AI 連每個服務都要客製開發，N 個 AI 乘以 M 個服務，要寫 N×M 套整合。MCP 把介面標準化之後，服務端只要做一個 MCP server，支援 MCP 的 AI 就能沿用同一套接法，N×M 變成 N+M。實際能用哪些功能，還是要看各家 AI 的支援程度和你的授權。

## MCP server 是什麼？把工具提供給 AI 的程式

MCP server 是按照 MCP 規格提供工具或資料的程式，可以裝在自己的電腦，也可以連到別人架好的服務。一個 server 通常圍繞一項服務提供多個工具，常見的例子：

| MCP server | 負責的事 | 例子 |
| --- | --- | --- |
| 檔案系統 | 讀寫你指定的資料夾 | 官方 filesystem server |
| GitHub | 讀寫程式碼倉庫、開 issue | GitHub 官方 server |
| 台灣開放資料 | 查法規、政府採購、實價登錄 | Twinkle Hub |
| 資料庫 | 查詢訂單、客戶資料 | 各資料庫的官方 server |
| 瀏覽器 | 開網頁、擷取內容 | fetch、Playwright 類 server |

連接的過程也很直觀：AI 連上 server 之後，會先問它「你有哪些工具」，server 把工具清單回給 AI，AI 就知道自己多了什麼能力、什麼時候該用。就像新員工報到時，公司給他一張「你可以使用這些系統」的清單。

MCP server 有兩種形態。一種是跑在你自己電腦上的程式（stdio），例如檔案系統 server，你給它一個資料夾路徑，這個 server 只會存取那個資料夾以內的檔案。另一種是網路上的遠端服務（HTTP），例如 Twinkle Hub、GitHub，你登入授權或填入 API key（服務用來辨識你身分的一組金鑰）之後，AI 就能用你的權限查資料。

## 跟 Gmail、日曆連接差在哪

你可能已經在用 AI 連 Gmail、Google 日曆、Notion，覺得「這不就是同一件事嗎」。本質上是的：都是 AI 連到別人的服務去讀寫資料。差別在「誰包的、怎麼連」。

平台幫你包好的連接（例如在 ChatGPT 或 [Muse 這類雲端 Agent](/blog/remote-control-vs-cloud-agent/) 裡按授權連 Gmail），你不用管技術細節，但能連什麼、怎麼連，是平台決定的。MCP 是開放標準，任何人都能做一個 server：你的公司內部系統、你自己的資料庫、台灣的政府開放資料，只要包成 MCP server，你的 AI 就能連，不用等平台幫你做。

換句話說，平台連接是「別人幫你接好的插座」，MCP 是「插座規格本身」。學會 MCP 之後，你能自己決定 AI 要連上什麼，這是把 AI 用進自己工作流程的關鍵一步。

## 實際串接：在 Claude Code 加一個 MCP server

以下用 macOS 和官方的檔案系統 server 示範，這個 server 不需要額外的帳號或金鑰，適合第一次練習。開始前，電腦要先裝好並登入 Claude Code，也要有 Node.js，才能用 `npx` 下載並啟動範例程式。Claude Code 的 MCP 指令在一般終端機執行，不是在 `claude` 對話裡面打。

第一步，先準備一個資料夾（下面用 `~/notes`，沒有就執行 `mkdir ~/notes` 建一個，再放一兩個文字檔），然後在終端機加入 server。`--` 後面是啟動這個 server 的指令，最後的路徑是這個 server 可以存取的資料夾。要注意，這個範圍只限制檔案系統 server；Claude Code 本身也有讀寫檔案的工具，權限要另外管理。第一次練習，資料夾裡放沒有個資的測試文件就好：

```bash
claude mcp add filesystem -- npx -y @modelcontextprotocol/server-filesystem ~/notes
```

第二步，確認連上了：

```bash
claude mcp list
```

清單裡看到 `filesystem` 顯示 Connected，就代表串接成功。第一次執行時 `npx` 需要下載套件，可能要等幾秒；如果第一次顯示連線失敗，先再跑一次 `claude mcp list`，不要急著除錯。

![在 Claude Code 串接 filesystem MCP server 的指令與連上後工具清單示意](../../assets/blog/mcp-server-guide/01-filesystem-connected.png)

第三步，在同一個資料夾啟動 `claude`（這樣加入的 server 預設只在執行指令的那個專案資料夾生效），直接用講的使喚它：「用 filesystem 工具列出 notes 資料夾裡的檔案，告訴我每個檔案在寫什麼。」AI 會自己呼叫 server 提供的 `list_directory`、`read_text_file` 等工具，你不用背工具名稱。

遠端 MCP server 的授權方式各有不同。以台灣開放資料服務 Twinkle Hub 為例，在 Claude Code 手動串接要先取得 API key，登入[官方文件頁](https://hub.twinkleai.tw/zh-TW/docs?aud=claude)後會顯示對應的設定指令。API key 要自己保管，不要貼到公開文章或截圖裡。

## 最新進展：server 現在還能附操作手冊

MCP 生態最近長大了一步：Claude Code 的「Skills from MCP servers」已經可用。以前 MCP server 只給工具，AI 要自己想怎麼組合使用；現在 server 還能附帶 skill——等於工具櫃裡同時附一本操作手冊，寫明「做這件事的標準流程是這五步」。工具和用法一起交付，你不用每次自己拼 prompt 和檢查清單。

版本門檻要留意：使用 MCP server 的 skill 需要 Claude Code v2.1.331 以上，claude.ai connectors 的 skill 需要 v2.1.347 以上（[官方 skills 文件](https://code.claude.com/docs/en/skills)）。個人的 Pro、Max 方案預設開啟；Team 和 Enterprise 方案目前預設關閉，要由管理者開啟，官方預告 2027-01-21 起改為預設開啟（[官方 MCP 文件](https://code.claude.com/docs/en/mcp)）。

現在真正附了 skill 的 MCP connector，[Anthropic 的公告](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)舉了三家為例：Shopify 的 skill 教 Claude 從頭到尾設計、更新商家商店；HubSpot 的 skill 教 Claude 幫新客戶完成導入設定；Atlassian 的 skill 教 Claude 用公司內部的專案脈絡做分析。Carta 的股權發行 skill 則還在「即將推出」。

用法不用另外學：在 claude.ai 的 connectors 連上這些服務，或在 Claude Code 加上 server，之後在 Claude Code 打 `/` 或 `/skills` 就能看到 skill 清單。skill 的命名是 `server:skill`，connector 的會加前綴，例如 `claude_ai_Docs:pdf`；也可以在 `/mcp` 裡點每個 server 的 View skills，看它帶了什麼。你不用背名稱，Claude 判斷任務需要時會提出載入；在手動核准模式下會先跳出詢問，你同意之後才載入。

拿 Shopify 當例子：只有工具時，Claude 能查產品、改價格、建頁面，但開店要先做什麼、後做什麼，得由它自己安排或由你一步步交代。Shopify 附上 skill 之後，等於把設計和更新商店的做法一起交給 Claude 參考。準備正式開賣前，商品價格、運費、稅務和付款設定仍要自己逐項確認。

有兩個坑先講清楚。第一，MCP skill 會忽略本地 skill 的一些功能，包括 `allowed-tools`、`hooks`、`!` 指令和 `@` 檔案引用，所以你自己寫的本地 skill 不能原封不動搬到 server 上。第二，skill 的內容是 server 提供的，等於別人在指揮你的 AI 怎麼做事，所以只連你信任的 server，來路不明的不要接。

## 常見問題

### MCP 安全嗎？AI 會不會亂動我的資料？

權限由你控制。檔案系統 server 只會存取你指定的資料夾，但 Claude Code 自己的檔案工具不受這個範圍限制，執行前會依你的權限設定詢問。需要帳號的遠端服務，要登入授權或填入 API key 才能用。真正的風險是連到不可信的 server：它提供的工具說明和 skill 可能夾帶惡意指示，所以只連官方或你信任的來源。

### MCP 是免費的嗎？

MCP 協定本身免費、開源。費用來自兩端：AI 工具本身的訂閱（例如 Claude Code 需要付費方案，或用 API 按量計費），以及某些 MCP server 的服務費（例如資料服務的進階方案）。官方範例 server 和許多開放資料 server 是免費的，但 Claude Code 的用量仍依你的方案計算。

### 我不會寫程式，也用得到 MCP 嗎？

用得到。裝好 Claude Code 和 Node.js 之後，串接多半是複製一行指令，之後用講的使喚 AI 即可，不需要自己寫 server。想把 AI 連上公司內部系統這類客製需求，才需要工程師把系統包成 MCP server。還沒想到要讓 AI 做什麼，可以先從報價單這種每週重複的工作試起，範例在〈[AI 會取代我的工作嗎？](/blog/vocational-skill-plus-ai/)〉。

### MCP 跟外掛、API 有什麼不同？

API 是給程式呼叫的介面，每家格式不同，AI 要逐一適配。MCP 是專門為 AI 設計的統一介面，AI 連上之後可以向 server 查詢「有哪些工具、每個工具怎麼用」，AI 不用事先寫死整合邏輯。外掛通常綁單一平台，MCP server 則可以給不同的 AI 工具使用。

想把 AI 真正接進你的工作流程，或想學怎麼用 Claude Code 打造自己的自動化小幫手，歡迎[跟我聊聊](/contact/)，課程與陪跑方式都可以先問清楚再決定。
