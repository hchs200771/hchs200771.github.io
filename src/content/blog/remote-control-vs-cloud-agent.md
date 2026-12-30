---
title: Muse 和手機遙控 AI 差在哪？電腦關機就知道
description: Muse 這類雲端 Agent 關機也會繼續跑，手機遙控 Claude Code 或 Codex 則要電腦開著。比較兩者差在哪、各適合什麼任務，以及 Tailscale 怎麼搭配。
pubDate: 2026-12-13
updatedDate: 2026-12-15
cover: /images/remote-control-vs-cloud-agent-cover.webp
tags: [Claude Code, AI Agent, 開發工具, Vibe Coding]
---

**出門前關掉電腦，Muse 還能在雲端整理你授權它讀取的訂房確認信。如果用手機接手家裡電腦上的 Claude Code 或 Codex，電腦一關，任務就停了。**

我人在外面時，大部分任務是交給 Muse；電腦剛好開著、又需要本機環境時，才偶爾用 Remote Control 或 Codex 遠端接手。有朋友問：「既然手機就能連回自己電腦，為什麼還需要 Meta 的 Muse 這種 AI Agent？」這個問題問到了重點，因為兩者處理的是不同的事。

人在外面交辦任務，先想兩件事：AI 在哪裡工作？你打算怎麼連上去？

Muse 在雲端工作，Remote Control 讓你從手機接手本機對話，Tailscale 則負責把裝置連成私人網路。這些工具可以搭配使用，例如用 Tailscale 連回家裡的主機，再透過 SSH 操作 Claude Code。

## Muse 在雲端工作，電腦關機後還能做什麼？

雲端 Agent 的意思是 AI 跑在廠商的雲端虛擬機上，你只是透過手機或網頁下指令。[Muse](https://about.fb.com/newsroom/introducing-muse-personal-ai-agent/) 是 Meta 在 2026 年 9 月推出的這一類產品：每個人有一台專屬的雲端虛擬機，你關掉 App，Muse 還會繼續處理長時間的任務，要寄信或付款前再回來問你。

雲端 Agent 的好處和代價都很明確：

- **好處**：電腦可以關機、可以同時開好幾個任務並行、不用擔心筆電闔上就斷線。
- **代價**：拿不到你電腦上的東西。本機的資料庫、已經登入的瀏覽器、設定好的開發環境、還沒 push 的檔案，雲端都看不到，要另外設定或授權。

### 人還在外面，部落格的新文章就上線了

我用 Muse 最方便的地方，是想到一個點子就能直接開口交代。像我人在外面，突然想到一個部落格題目，對著手機把想寫的方向講給 Muse 聽，它就能幫我蒐集資料、寫成文章，再發到我的部落格。等它發完，我用手機打開網站就看得到新文章，不用等回家開電腦。

改專案也一樣。Muse 有自己的雲端虛擬機（VM），只要事先讓它能存取專案、設定好部署權限，而且這次修改用不到只存在我電腦裡的檔案，我說一聲要改哪裡，它就能在雲端改完、部署。我再用手機重新整理網頁，就能直接看到改完的樣子。

### 用小帳登入 Muse，主信箱就安全了嗎？

**要看你授權 Muse 讀哪個信箱。** 就算用小帳登入 Muse，後來連結的如果是主信箱，Muse 仍能在授權範圍內讀取主信箱的信件。

假設你只想請 Muse 整理訂房確認信，有人會另外開一個信箱，或直接用現有的小帳信箱，只連結這個信箱，再把需要的幾封信轉寄過去。轉寄前先刪掉不需要的個資，因為 Muse 仍然看得到轉寄的內容。

依照 [Meta 的說明](https://about.fb.com/newsroom/introducing-muse-personal-ai-agent/)，你可以讓 Muse 只讀信，也可以授權代寄。整理訂房日期和飯店地址，只開讀信權限就夠了。

## Muse、Claude Code 和 Codex 一張表比較：誰需要你的電腦開著

Claude Code 和 Codex 其實也提供雲端執行功能，本文比較的是我平常用的手機遠端操作本機，與 Muse 這類雲端 Agent。

| 做法 | AI 在哪台電腦工作 | 你的電腦要開著嗎 | 適合誰 |
| --- | --- | --- | --- |
| Muse（雲端 Agent） | 廠商的雲端虛擬機 | 不用 | 電腦常關機、要並行跑很多任務、非工程師 |
| Claude Code Remote Control | 你自己的電腦 | 要，而且 `claude` 程式要持續執行 | 已經在用 Claude Code 的開發者 |
| Codex 遠端（ChatGPT App） | 你自己的電腦，或你用 SSH 連的主機 | 要，電腦睡眠或關 App 就斷線 | 已經在用 Codex App 的開發者 |
## 怎麼選：先問任務需不需要你電腦上的東西

判斷方法很簡單：任務不需要你電腦上的東西，就交給雲端；需要，才考慮本機的做法。

我不想讓電腦一直開著，原因是人不在家，電腦卻一直插著電，心裡還是怕怕的；耗電量一個月一個月累積下來，也是一筆不小的費用。所以人在外面時，事情基本上交給雲端跑。

### 需要 Muse 這類雲端 Agent 的時候

- **電腦關機也要能跑**：只有一台筆電而且常帶出門、闔上就睡眠，遙控再方便也連不到關機的電腦；雲端 agent 不受影響。
- **隨時隨地交辦跟本機無關的事**：寄信、整理資料、查東西這類生活和工作雜事，不需要你電腦上的檔案，在外面想到就交辦。
- **排程和監控**：定時檢查、長時間盯著一件事、同時並行好幾個任務，不用為了它讓家裡電腦一直開著。
- **根本不想管電腦開不開**：不想擔心停電、斷網、電池，這就是雲端最省心的地方。

### 會想用 Remote Control 的時候

- **檔案和專案就在本機**：改到一半的專案、還沒 push 的檔案、本機資料庫，搬到雲端很麻煩，就讓 AI 在原地繼續做。
- **需要已登入狀態和本機工具環境**：專案依賴本機的私有套件、已登入的帳號或 [MCP](/blog/mcp-server-guide/) 設定，這些雲端都看不到。
- **人離開了，但電腦開著，想接續本機 session**：交代長任務（重構、跑測試、批次修改）後離開座位，AI 跑到一半需要你按「允許執行」，手機上就能核准；通勤、排隊時也能看改了哪些檔案、測試有沒有過，有問題直接回一句修正。
- **不想把整個專案放上雲端**：程式碼和金鑰留在自己電腦上執行（不過對話紀錄仍會同步到廠商伺服器）。
- **家裡本來就有一台常開的主機**：省電的 Mac mini 或 NAS 本來就 24 小時開著，多跑一個 AI 幾乎沒有額外成本。

## Claude Code Remote Control：手機是 Claude Code 的遙控器

Claude Code Remote Control 讓你在手機的 Claude App 或瀏覽器上，接手正在你電腦上跑的 Claude Code 對話。在終端機輸入 `claude remote-control`（或在對話中打 `/rc`），畫面會出現網址和 QR code，手機掃一下就連上了。

Remote Control 的關係就像電視和遙控器：電視要插電、開著，遙控器按下去才有反應；拔掉插頭，遙控器再怎麼按都沒用。手機能做的是對 Claude Code 下指令、看進度、核准它要執行的動作，不是遙控整台桌面。

[官方文件](https://code.claude.com/docs/en/remote-control)寫得很清楚：程式碼的執行和檔案存取都留在你的電腦上，所以電腦要開著、`claude` 程式要持續執行。筆電睡眠或網路斷掉時，電腦恢復連線後會自動重連。

Remote Control 在安全上的設計是：本機只會主動往外連 Anthropic 的伺服器（HTTPS），不會在你的電腦上開任何對外的連接埠。白話說，外面的人沒有門可以敲，是你的電腦自己出去拿訊息。

使用條件：要用 claude.ai 帳號登入（Pro、Max、Team、Enterprise 等方案），只有 API Key 的設定不能用。Team 和 Enterprise 方案預設關閉，要由管理員在後台開啟。

### Remote Control 的限制

- 關掉終端機或結束 `claude` 程式，遠端就斷了。
- 電腦醒著但斷網太久（約 10 分鐘），連線可能逾時結束，要在電腦上重新啟動。
- 除了伺服器模式（`claude remote-control`），每個 Claude Code 一次只能接一個遠端對話。
- 少數指令（例如 `/plugin`、`/resume`）只能在電腦上操作。

### 備注：WSL 裡的 `/voice` 聽寫不是想開就開

這是我自己踩到的坑：在 WSL 裡打 `/voice` 想開聽寫，結果被告知沒有 audio record（錄音工具）。後來查[官方文件](https://code.claude.com/docs/en/voice-dictation)才知道，聽寫不是一個開關，而是要你的環境先「有耳朵」——本機要有麥克風和能用的錄音工具，Claude Code 才能把聲音收進去送去轉文字。

幾個前提先講清楚：

- 要用 Claude.ai 帳號登入；用 API key、Bedrock、Vertex AI 或 Foundry 的不行。
- 要本機麥克風；SSH 連線和雲端 session 用不了（這是環境前提，不是遙控的理由，手機本身也能聽寫）。
- 在 WSL 裡還需要 WSLg（WSL2 從 Microsoft Store 安裝才有）；WSL1 沒有 WSLg，就改用原生 Windows 版。
- 錄音優先用內建模組，Linux 上載入失敗會退回 `arecord`（ALSA utils）或 SoX 的 `rec`，兩個都沒有就報錯。

WSL 還有一個專屬坑：WSLg 的音訊走 PulseAudio，不是 ALSA。只裝 `sox` 會裝到 ALSA 後端，但 WSL 裡沒有 `/dev/snd` 裝置，裝了也錄不了。正確指令是連 PulseAudio 後端一起裝：

```bash
sudo apt install sox libsox-fmt-pulse
```

就像買了麥克風還要插對孔：工具裝了、孔插對了，`/voice` 才開得起來。

## Codex 遠端：從 ChatGPT 手機 App 操作家裡的 Codex

OpenAI 在 2026 年 5 月推出讓手機遙控 Codex 的功能，做法和 Claude 很像：在電腦的桌面 App 開啟「Control this Mac or PC」，手機的 ChatGPT App 掃 QR code 配對，之後就能在手機上看所有對話、核准指令、換模型或開新任務。

Codex 的設定必須從桌面 App 開始，CLI 和 IDE 外掛不能發起配對。[官方文件](https://developers.openai.com/codex/remote-connections)也提醒：電腦睡眠、斷網或關掉 App，遠端就會停止，所以設定裡有一個「插電且開啟遠端時不要睡眠」的選項。

### 手機上能做什麼、要注意什麼

Codex 遠端連上後，手機上看得到電腦傳回來的終端機輸出、截圖、程式碼差異（diff）和測試結果，也能補充指令、切換模型、核准或拒絕 Codex 要執行的動作。

手機螢幕小，核准前要看清楚三件事：是哪一台電腦、哪個專案、要執行的完整指令。大量刪除、部署上線、改權限這類回不去的動作，建議回到電腦前再確認。

Codex 多了一個 SSH 模式：桌面 App 可以連到另一台主機，讓 Codex 在那台主機上讀檔、跑指令。OpenAI 建議不要把服務直接開在公開網路上，要從外面連時改用 VPN 或私人網路工具，Tailscale 正好能補上這個需求。

## Muse 改完網頁，怎麼用 Tailscale 在手機上先驗收？

以前改完網頁或加功能，我都會先在電腦上開 localhost 點一輪，沒問題才 push。交給 Muse 完成之後，這個習慣還是不變，上線前我想在手機上再點一次。例如 Muse 在首頁新增了「報名課程」按鈕，我想確認手機往下滑時，按鈕會不會被底下的選單擋住。

假設 Muse 在雲端 VM 裡跑預覽，預覽位址是 VM 裡的 `localhost:4321`（這只是假設的例子，不是 Muse 的預設）。這個 `localhost` 只存在那台 VM 裡：手機打開它，連到的是手機自己；電腦也碰不到那台 VM 的 `localhost`。

[Tailscale 談 Meta Muse 整合的文章](https://tailscale.com/blog/meta-muse-ai-agent-tailscale)指出，官方內建的整合只允許 Muse 主動向外連線，手機不能直接連進雲端 VM。

一個做法是：我可以授權 Muse 透過 SSH 連到另一台開著的預覽主機（自己租的 VPS，或家裡的 Mac），由 Muse 在那台機器上跑預覽，再用 [Tailscale Serve](https://tailscale.com/kb/1312/serve) 給一個只有獲准裝置能打開的私人網址。4321 埠只綁在主機本機，不對外開放；手機連進來的，就是這個私人網址。

假設我人在外面，用手機跟 Muse 說：「在首頁新增一個『報名課程』按鈕，先別部署，給我私人連結。」Muse 在預覽主機上改好、把預覽跑起來，並回傳一個只有我的 tailnet 裝置打得開的網址。我用手機打開，往下滑時發現選單擋住了按鈕，就回覆：「把按鈕往上移，底下多留一點空間。」Muse 改好後，我重新整理、確認沒問題，才授權它上線。Tailscale 的價值就在這裡：上線前，我能用真手機點按鈕；在那之前，訪客看到的仍是舊版。

預覽主機可以是自己租的 VPS，家裡的 Mac 就能關機；如果把家裡的 Mac 當預覽主機，它就得醒著。

### 自組 Agent 平台：同一個按鈕，交給兩台機器分工

假設同一個「報名課程」按鈕要改，我自己組一個小型 Agent 平台來處理。Claude Code 在一台機器上讀程式、規劃修正方式，並指定分支名稱；它透過我自己設定、有授權的任務介面，把計畫和分支名稱交給另一台機器上的 Codex。Codex 在那個分支上改按鈕、跑測試，結果再經同一個介面回傳給 Claude Code 審查。

兩邊各用自己的帳號，分別計費或扣自己的額度。同一個任務，Claude Code 和 Codex 的額度都用得上，但 token 不互轉，也不交出金鑰。Tailscale 只負責網路路徑，不會合併額度，也不會替我交接任務。任務介面要事先設計好：誰能投遞、誰能領取、能讀寫哪些檔案、能執行哪些指令，都要訂清楚。

### 比較：Tailscale、Remote Control 和雲端 Agent

Tailscale 是網路層，不限單一工具，Claude Code、Codex CLI、Gemini CLI、自己架的網站都能走同一條路。Remote Control 只服務單一工具的 session，但掃 QR code 就能用，手機上是排版好的對話介面。相較於雲端 Agent，Tailscale 連回去的東西仍在自己機器上、自己掌控，代價是電腦要開著，設定也要自己來（步驟見文末附註）。

另外也有 Happy Coder 這類第三方手機 App，同樣是連回你電腦上的 Claude Code，電腦一樣要開著。

## 電腦一直開著，會不會傷電池、很耗電

電腦一直開著是 Remote Control 最常被質疑的地方。實際查過資料後，我的結論是：耗電量要看你是哪一種電腦，筆電則要開電池保護設定。

**耗電量差很大，看機型。** Apple 官方公布的 [Mac mini M4 規格](https://support.apple.com/103253)，閒置時約 4 W，24 小時開著一個月是 4 × 24 × 30 = 2,880 Wh，不到 3 度電。但一般桌機閒置時大約 50～100 W，[電競桌機閒置約 60 W](https://the-gadgeteer.com/2026/12/04/how-much-electricity-does-a-gaming-pc-use/)。用 60 W 算，一個月是 60 × 24 × 30 = 43,200 Wh，約 43 度電。

**換成電費。** 以台電非夏月住宅電價 121～330 度級距每度 2.26 元計算（[TVBS 整理](https://news.tvbs.com.tw/life/3201267)），43 度電大約 98 元，一年約 1,200 元；如果家裡用電已經落在更高的級距，每度更貴。AI 在跑任務時耗電還會更高。省電的小主機幾乎不用在意，一般桌機 24 小時開著，一年下來就是一筆看得到的費用。

**筆電電池的重點是「不要一直充到 100%」。** 鋰電池長時間維持滿電會加速老化。macOS 的「最佳化電池充電」會學習你的使用習慣，把電量停在 80% 左右；Apple 晶片的 Mac 在 macOS Tahoe 26.4 之後還多了固定的「充電上限」設定（[Apple 說明](https://support.apple.com/102338)）。如果筆電要長期插電當遠端主機，建議把充電上限打開。

**真正的代價是彈性。** 電腦要開著，代表筆電不能闔上帶走、出遠門要擔心家裡停電或網路斷線。這一點才是雲端 Agent 真正贏的地方。

## 常見問題

### Remote Control 可以讓電腦關機嗎？

不行。Remote Control 的 AI 是在你自己的電腦上執行，電腦關機或 `claude` 程式關掉，手機就連不到。需要電腦關機後也能繼續跑，就用 Muse 這類雲端 Agent。

### Remote Control 斷線了怎麼辦？

先確認電腦有沒有開著、有沒有網路。筆電睡眠或短暫斷網後，電腦恢復連線會自動重連；如果 `claude` 程式已經結束，或斷網太久逾時，就在電腦上重新執行 `claude remote-control` 或在對話中輸入 `/rc`。

### 有了 Remote Control，還需要 Tailscale 嗎？

只用 Claude Code 或 Codex 的話不需要。Remote Control 和 Codex 遠端都透過廠商的伺服器轉接，不用自己開連接埠或設 VPN。但如果想用其他 CLI 工具、連回家裡其他服務，或在手機上預覽電腦上的開發伺服器，Tailscale 就派得上用場。

### 手機打開 localhost:4321 為什麼看不到電腦上的網站？

因為手機上的 `localhost` 指的是手機自己。讓手機看到電腦上的網站，其中一種做法是用 Tailscale Serve 分享：電腦和手機加入同一個 Tailscale 網路，再用手機打開 Serve 提供的私人網址。細節見文末附註。

### 筆電一直插電當遠端主機，電池會壞嗎？

長期維持 100% 電量會加速電池老化，但可以用設定避免。在 Mac 上打開「最佳化電池充電」，Apple 晶片＋macOS Tahoe 26.4 以上可以直接設定充電上限。

## 附錄：設定步驟

決定要用哪一種，再看對應那段就好；每種都只是簡單幾步，不是完整教學。

### 怎麼用 Muse 整理訂房信

不用設定自己的電腦，登入後交辦即可：

1. 用小帳登入 Muse，只授權它讀取存放訂房確認信的信箱。
2. 把需要整理的訂房確認信轉寄到該信箱，轉寄前先刪掉不需要的個資。
3. 交辦任務，例如「整理訂房日期和飯店地址」。它在雲端持續處理，電腦關機也不影響。

### 怎麼開啟 Claude Code Remote Control

1. 先把 Claude Code 更新到最新版，在終端機輸入 `/login`，用 claude.ai 帳號登入。
2. 開新對話時輸入 `claude --remote-control`；已經在跑的對話，直接輸入 `/rc`。
3. 畫面會出現網址和 QR code，用手機的 Claude App 掃描；或打開 Claude App 的「Code」分頁，正在線上的本機對話會有一台電腦圖示和綠點，點進去就能接手。
4. 想讓每個對話都自動開啟遠端，在 `/config` 打開「Enable Remote Control for all sessions」。

Claude 桌面 App 的 Code 分頁和 VS Code 外掛也能用 `/rc`，設定裡同樣有預設開啟的選項。連上之後，手機上看到的就是電腦上同一個對話，你在手機回覆，電腦上的 Claude Code 會接著做。

### 怎麼開啟 Codex 遠端

1. 電腦和手機都更新到最新版：電腦用 Codex 桌面 App（macOS 或 Windows），手機用 ChatGPT App（iOS 或 Android）。
2. 在桌面 App 進入「Settings → Connections → Control this Mac or PC」，按「Set up」並同意開啟遠端存取。
3. 用手機的 ChatGPT App 掃描畫面上的 QR code，登入同一個帳號。
4. 配對完成後，手機 ChatGPT App 的 Codex 裡會出現這台電腦。建議同時打開「插電時不要睡眠」的選項。

如果你用的是公司的 ChatGPT 工作區帳號，可能要先請管理員開啟 Remote Control 權限。每一支手機要和每一台電腦分別配對，OpenAI 也建議只配對自己擁有、信任的裝置。

---

選擇的標準就是開頭那個問題：任務需不需要你那台電腦上的東西，以及你能不能接受電腦一直開著。工具沒有誰比較高級，差別只在 AI 用的是哪一台電腦。具體來說：整理訂房確認信，交給 Muse，電腦關著也能做；接手一個還沒 push 的專案，就用 Remote Control，出門前確認家裡電腦開著。想讓 AI 幫你把日常工作自動化、但不知道該選哪一種，歡迎透過[聯絡頁](/contact/)找我聊。

## 附註：用 Tailscale 在手機上預覽 Muse 的改版

這裡只列設定要點，不是完整教學。首次設定做一次就好，之後每次預覽照「每次預覽」的步驟操作。

### 首次設定

1. **裝置加入同一個 tailnet**：手機和專用主機（VPS 或 Mac）都安裝 Tailscale，用同一個帳號登入，裝置就會出現在同一個私人網路裡。
2. **Muse 另開 Tailscale connector**：在 Muse 另外新增 Tailscale connector，第一次連線時在畫面上核准。
3. **主機設定 SSH 受限帳號**：在主機上建一個只給 Muse 用的非管理員帳號，用金鑰登入、停用密碼登入，權限只限專案目錄，不給 `sudo`。`tailscale serve` 由主機擁有者自己執行，或事先安排成受限操作，不給 Muse 管理權。
4. **準備專案依賴與獨立分支**：在主機上 clone 專案並執行 `npm ci`。Muse 的改動一律放在獨立分支（例如 `preview/...`），不直接動 `main`。
5. **收斂 ACL**：Tailscale 預設的存取控制（ACL）通常全部放行，先檢查既有規則。針對這台預覽主機只保留兩條：Muse 的連線能到主機的 SSH（22 埠），核准的手機能到主機的 Serve HTTPS（443 埠）。其他一律不放行，包括 4321 埠，預覽只透過 Serve 進來。只針對這台預覽主機檢查疊加權限與最小授權；與這台主機無關的既有規則和管理連線保留不動。

### 每次預覽

1. **SSH 進主機，指定分支**：在專案目錄執行，分支與內容要對應這次要驗收的改動。此例假設 `preview/muse-homepage-cards` 分支已存在且包含這次的改版；若還沒建立，先從指定的基準分支建立獨立分支並完成改版。

```bash
cd ~/site                                   # 專案目錄
git fetch origin
git switch preview/muse-homepage-cards      # 這次要驗收的分支
npm ci                                      # 只有依賴變動時才需要
npx astro dev --background --host 127.0.0.1 --port 4321
npx astro dev status                        # 確認 4321 埠確實在跑
```

2. **先確認 443，再分享**：

```bash
tailscale serve status                      # 確認 443 沒被其他服務占用
tailscale serve --bg --https=443 4321       # 首次會提示啟用 HTTPS，依提示完成
```

3. **取得網址、手機驗收**：Muse 把 `tailscale serve status` 顯示的私人 HTTPS 網址回傳給你。用手機打開，檢查按鈕、版面和有沒有被遮住的元素。不滿意就請 Muse 調整，改完重新整理。
4. **若 Astro 拒絕主機名**：畫面若顯示主機名不被允許，先停掉開發伺服器，再用 `--allowed-hosts` 只放實際的完整主機名稱，不要用萬用字元：

```bash
npx astro dev stop
npx astro dev --background --host 127.0.0.1 --port 4321 --allowed-hosts mac-mini.example-tailnet.ts.net
```

5. **收尾**：驗收完只停止本次分享和開發伺服器：

```bash
tailscale serve --https=443 4321 off
npx astro dev stop
```

部署上線另外確認，不屬於預覽流程。Serve 的用法請以[官方文件](https://tailscale.com/kb/1312/serve)為準，指令參數見 [tailscale serve 指令參考](https://tailscale.com/docs/reference/tailscale-cli/serve)。
