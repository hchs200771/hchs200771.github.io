---
title: Cloudflare 網域接 GitHub Pages 後要做的 7 件事
description: 用 Cloudflare 買網域接上 GitHub Pages 的實作紀錄：DNS 紀錄、為什麼先關橘色雲朵、HTTPS 憑證、Search Console 與 GitHub 網域驗證，以及防假冒寄信設定。
pubDate: 2026-12-07
updatedDate: 2026-12-22
cover: /images/cloudflare-domain-github-pages-cover.webp
tags: [Cloudflare, 網站經營, SEO]
draft: false
---

**在 Cloudflare 買的網域，接 GitHub Pages 只要三步：加 DNS 紀錄、在 GitHub 填自訂網域、等憑證核發後強制 HTTPS。最容易踩的坑是 Cloudflare 預設開啟的代理（橘色雲朵），會讓 GitHub 發不出 HTTPS 憑證。**

這個網站原本的網址是 `hchs200771.github.io`，現在搬到 `maxdoit.com`。這篇記錄實際的操作順序，以及每一步要注意的地方。從匯入 DNS 到 HTTPS 憑證核發不到半小時；加上 Search Console、Bing、GitHub 網域驗證和防假冒寄信設定，總共在 Cloudflare 加了 15 筆 DNS 紀錄。

## 為什麼在 Cloudflare 買網域

Cloudflare 用成本價賣網域，`.com` 首年和續約都是 US$11.17，不會第二年漲價，DNS 也直接由 Cloudflare 管理。和 GoDaddy、Namecheap、HiNet、捕夢網的完整價格比較，寫在〈[網域要在哪裡買？6 家 .com 價格比較](/blog/where-to-buy-domain/)〉。

網域買好後，Cloudflare 的 DNS 頁面會是空的，並提示「Visitors cannot reach maxdoit.com」。接下來就是告訴 DNS：這個網域的網站放在 GitHub Pages。

## 先看懂 DNS 紀錄是什麼

DNS 就像網域的「通訊錄」。有人在瀏覽器輸入 `maxdoit.com`，瀏覽器會先查這本通訊錄，才知道要去哪台伺服器拿網頁。通訊錄裡的每一行叫一筆「DNS 紀錄」，這篇會用到四種：

| 類型 | 白話意思 | 例子 |
| --- | --- | --- |
| A | 網域對應到哪個 IP 位址（舊式的 IPv4，像 `185.199.108.153`） | 網站放在哪台伺服器 |
| AAAA | 同上，但用新式的 IPv6 位址，比較長 | 給支援 IPv6 的網路用 |
| CNAME | 「這個名字等於另一個名字」，像轉接電話 | `www.maxdoit.com` 等於 `hchs200771.github.io` |
| TXT | 一段文字備註，給其他服務查驗用 | 證明網域是你的、寄信規則 |

紀錄的「名稱」欄位，`@` 代表網域本身（`maxdoit.com`，又叫根網域），`www` 代表 `www.maxdoit.com`。像 `www`、`blog` 這種加在網域前面的名字，叫做「子網域」。

## 第一步：在 Cloudflare 加 9 筆 DNS 紀錄

GitHub Pages 的根網域（`maxdoit.com`）要指到 GitHub 公布的 4 個 IPv4 和 4 個 IPv6 位址，`www` 則用 CNAME 指到 `帳號.github.io`。GitHub 給 4 個位址是為了備援：其中一台出問題，訪客還能連到其他台。總共 9 筆：

| 名稱 | 類型 | 內容 |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `@` | AAAA | `2606:50c0:8000::153` |
| `@` | AAAA | `2606:50c0:8001::153` |
| `@` | AAAA | `2606:50c0:8002::153` |
| `@` | AAAA | `2606:50c0:8003::153` |
| `www` | CNAME | `hchs200771.github.io` |

IP 位址以 [GitHub 官方文件](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)為準。

一筆一筆在網頁上加很容易打錯。Cloudflare 的 DNS 頁面有「Import」功能，可以上傳一個文字檔一次匯入。這種檔案的寫法叫「BIND 格式」，是 DNS 業界通用的格式，每一行就是一筆紀錄，依序是名稱、存活時間（`1` 代表交給 Cloudflare 自動決定）、`IN`、類型、內容。用記事本存成 `.txt` 就能上傳：

```text
$ORIGIN maxdoit.com.
@	1	IN	A	185.199.108.153
@	1	IN	A	185.199.109.153
@	1	IN	A	185.199.110.153
@	1	IN	A	185.199.111.153
@	1	IN	AAAA	2606:50c0:8000::153
@	1	IN	AAAA	2606:50c0:8001::153
@	1	IN	AAAA	2606:50c0:8002::153
@	1	IN	AAAA	2606:50c0:8003::153
www	1	IN	CNAME	hchs200771.github.io.
```

匯入時，**「Proxy imported DNS records」不要勾**，讓紀錄維持「DNS only」（灰色雲朵）。原因寫在下一段。

![Cloudflare DNS 頁面的 Import 視窗，已選好 zone 檔，Proxy imported DNS records 未勾選](../../assets/blog/cloudflare-domain-github-pages/02-dns-import.png)

上傳前確認下方的「Proxy imported DNS records」是空的，再按 Upload。

![Cloudflare DNS 紀錄列表，A 與 AAAA 紀錄的 Proxy status 都是 DNS only](../../assets/blog/cloudflare-domain-github-pages/01-dns-records.png)

匯入後，每一筆的 Proxy status 都要顯示灰色雲朵的「DNS only」。

## 第二步：先關掉 Cloudflare 代理，讓 GitHub 發 HTTPS 憑證

先解釋兩個名詞：

- **HTTPS 憑證**：網址列前面的鎖頭圖示，代表瀏覽器和網站之間的傳輸有加密。網站要有一張「憑證」證明身分，瀏覽器才會顯示鎖頭；沒有的話，瀏覽器會警告「不安全」。GitHub Pages 會自動向免費的憑證機構 Let's Encrypt 幫你申請，不用花錢。
- **代理（橘色雲朵）**：Cloudflare 每筆 DNS 紀錄旁邊都有一朵雲。橘色代表訪客會先連到 Cloudflare，再由 Cloudflare 轉給 GitHub，像是多了一個中間人幫你擋攻擊、加速；灰色（DNS only）代表 Cloudflare 只負責查通訊錄，訪客直接連到 GitHub。

橘色雲朵對效能和防護有好處，但在剛接網域時會擋路：GitHub 申請 HTTPS 憑證前，必須確認網域真的指向 GitHub。開著代理，外界查到的是 Cloudflare 的 IP，GitHub 就驗證不過，憑證一直卡在申請中。

所以順序是：

1. DNS 紀錄先用灰色雲朵。
2. 等 GitHub 的 HTTPS 憑證核發完成。
3. 之後若想用 Cloudflare 代理，再改成橘色雲朵，同時把 Cloudflare 的 SSL/TLS 模式設成 **Full (strict)**。

SSL/TLS 模式是在設定「Cloudflare 這個中間人和 GitHub 之間要不要加密」。Full (strict) 代表兩段路（訪客到 Cloudflare、Cloudflare 到 GitHub）都加密，而且會檢查 GitHub 的憑證是真的。

**SSL/TLS 模式不要選 Flexible。** Flexible 代表 Cloudflare 用沒加密的 HTTP 連到 GitHub，而 GitHub 開了強制 HTTPS 會叫它改走 HTTPS，兩邊來回推，結果就是瀏覽器顯示「重新導向次數過多」，網站打不開。

GitHub Pages 本身已經有 CDN（分散在世界各地的伺服器，讓各地訪客都能就近讀取網頁），不靠 Cloudflare 代理也夠快，剛接好網域時維持灰色雲朵最單純。這個網站是等憑證核發後，才把代理改成橘色雲朵。開啟後 3 天的流量實測和防護設定，寫在〈[Cloudflare 橘雲要開嗎？](/blog/cloudflare-orange-cloud-security/)〉。

## 第三步：在 GitHub 填自訂網域，再開強制 HTTPS

到 repo（放網站程式碼的 GitHub 專案）的 **Settings → Pages → Custom domain** 填入 `maxdoit.com` 並儲存。習慣用終端機的人，也可以用 GitHub 官方的指令工具 GitHub CLI（`gh`）完成：

```bash
gh api -X PUT repos/帳號/帳號.github.io/pages -f cname=maxdoit.com
```

網上很多教學會叫你在 repo 裡放一個名叫 `CNAME` 的檔案，裡面寫網域。要不要放，看網站怎麼部署（把網站發布上線的方式）：

- **用 GitHub Actions 部署**（Pages 設定的 Source 選「GitHub Actions」，由自動化流程建置網站）：**不需要** `CNAME` 檔，網域設定存在 GitHub 的 Pages 設定裡。這個網站就是這種。
- **從分支直接部署**（Source 選「Deploy from a branch」，直接發布 repo 裡的檔案）：才需要 `CNAME` 檔。

填好網域後，GitHub 會自動申請憑證。這次實測，部署跑完時憑證狀態已經是 `approved`，涵蓋 `maxdoit.com` 和 `www.maxdoit.com`。確認核發後，勾選 **Enforce HTTPS**（強制 HTTPS：有人用沒加密的 `http://` 連進來，自動轉到 `https://`）：

```bash
gh api -X PUT repos/帳號/帳號.github.io/pages -F https_enforced=true -f cname=maxdoit.com
```

最後用 `curl`（在終端機裡抓網頁的指令，`-sI` 代表只看伺服器回應的狀態）確認四種網址都會走到同一個地方。回應碼 `301` 代表「永久搬家，請改去新地址」，瀏覽器和搜尋引擎都會自動跟過去；`200` 代表正常打開：

```bash
curl -sI http://maxdoit.com/          # 301 → https://maxdoit.com/
curl -sI https://www.maxdoit.com/     # 301 → https://maxdoit.com/
curl -sI https://hchs200771.github.io/  # 301 → https://maxdoit.com/
curl -sI https://maxdoit.com/         # 200
```

![GitHub repo 的 Pages 設定，Custom domain 填 maxdoit.com 並顯示 DNS check successful，Enforce HTTPS 已勾選](../../assets/blog/cloudflare-domain-github-pages/03-github-custom-domain.png)

GitHub 的 Pages 設定頁：Source 是 GitHub Actions，Custom domain 下方出現「DNS check successful」，Enforce HTTPS 已勾選。

## 第四步：改網站裡寫死的網址

網域換了，網站自己也要知道新網址。網頁裡有很多給搜尋引擎和社群平台看的資訊，都寫著完整網址，例如：

- **canonical**：每頁告訴 Google「這一頁的正式網址是哪個」，避免同一頁被當成好幾頁。
- **sitemap**：網站的頁面清單，讓搜尋引擎知道有哪些頁面可以收錄。
- **RSS**：讓讀者用訂閱工具追蹤新文章的清單。
- **結構化資料**：用固定格式告訴搜尋引擎「這是一篇文章、作者是誰」，有機會在搜尋結果顯示更多資訊。
- **分享圖網址**：貼到 Facebook、LINE 時顯示的預覽圖。

這些如果還指著舊網域，搜尋引擎會搞混哪個才是正式網站。這個網站用 Astro（一套產生網站的工具），要改的地方是：

- `astro.config.mjs` 的 `site`：上面這些網址都從這裡產生，改一個地方就全部更新。
- `public/robots.txt` 的 `Sitemap:` 網址（`robots.txt` 是給搜尋引擎爬蟲看的說明檔）。
- 文章和作品裡寫死的完整網址。

用 `grep`（在檔案裡搜尋文字的指令）一行就能找出所有寫死的舊網址：

```bash
grep -rn "hchs200771.github.io" . --exclude-dir=node_modules --exclude-dir=dist
```

有一個好消息：同一個 GitHub 帳號底下的其他 Pages 專案（例如 `hchs200771.github.io/rrg-radar/`），會自動跟著搬到 `maxdoit.com/rrg-radar/`，舊網址也會 301 轉過去，不用每個 repo 分別設定。

## 第五步：加入 Google Search Console 並提交 sitemap

Search Console 是 Google 給網站主的免費工具，可以看到別人搜什麼關鍵字找到你、哪些頁面被收錄、哪些有問題。網站要先加成「資源」並驗證所有權，才看得到資料。

### 選「網域」資源，不選「網址前置字元」

新增資源時有兩種類型。**「網域」資源**輸入 `maxdoit.com`，一次涵蓋 `http`、`https`、`www` 和所有子網域，但只能用 DNS 驗證。「網址前置字元」只涵蓋單一網址開頭（例如只有 `https://maxdoit.com/`），驗證方式較多，例如上傳一個檔案到網站。網域在自己手上時，選網域資源最省事。

![Search Console 選取資源類型視窗，左邊網域欄位填入 maxdoit.com](../../assets/blog/cloudflare-domain-github-pages/04-gsc-property-type.png)

左邊的「網域」寫著「必須進行 DNS 驗證」，輸入時不要加 `https://`。

### 用手動 TXT 紀錄驗證，不授權 Google 存取 Cloudflare

Search Console 偵測到網域在 Cloudflare，會預設提供「自動驗證」：按下去後授權 Google 存取你的 Cloudflare DNS，它自己加紀錄。這很方便，但等於讓 Google 拿到修改 DNS 的權限。

我改選「任何 DNS 供應商」，Google 會給一串 `google-site-verification=...` 的值。原理很簡單：只有能管理網域 DNS 的人，才加得了這筆紀錄，Google 查到了就知道網域是你的。把它當成根網域（`@`）的 TXT 紀錄加到 Cloudflare，回 Search Console 按「驗證」，**DNS 生效後幾秒就顯示「已自動驗證擁有權」**。這筆 TXT 紀錄之後不能刪，刪了驗證就會失效。

![Search Console 擁有權驗證頁，顯示你是已驗證擁有者，驗證方法為網域名稱供應商](../../assets/blog/cloudflare-domain-github-pages/05-gsc-verified.png)

驗證完成後，到「設定 → 擁有權驗證」可以看到驗證方法是「網域名稱供應商」。

### 提交 sitemap

驗證完成後，到左側「Sitemap」，輸入 `https://maxdoit.com/sitemap-index.xml` 提交。Astro 的 sitemap 外掛會自動產生這個索引檔，裡面列出所有頁面。

![Search Console 已提交的 Sitemap 列表，狀態成功，系統探索到 43 個網頁](../../assets/blog/cloudflare-domain-github-pages/06-gsc-sitemap.png)

提交當天狀態就是「成功」，Google 從 sitemap 找到 43 個網頁。

### 舊網址沒有資源，就不用做「網址變更」

Search Console 有一個「網址變更」工具，可以告訴 Google 舊網站搬到新網域。但它有前提：**舊網址也必須已經在同一個帳號驗證過**。

這次打開 Search Console 時，帳號直接跳到「歡迎使用」頁，代表 `hchs200771.github.io` 從來沒加過資源，所以這一步做不了，也不需要做。舊網址已經全部用 301（永久搬家）轉到新網域，Google 重新抓取時會自己跟著轉址，把舊網址累積的排名移到新網址，只是會比主動通知慢一些。

### Bing Webmaster Tools 也要加

台灣用 Bing 搜尋的人不多，但 Bing 的索引會被 Microsoft Copilot、DuckDuckGo 等服務拿去用，想讓 AI 搜尋找得到你的文章，Bing 有收錄很重要。

Bing Webmaster Tools 是 Bing 版的 Search Console，功能差不多。Bing 提供兩種加入方式。「從 Google Search Console 匯入」最快，但要授權 Bing 讀取你的 Google 資料。我選「手動新增」，用 DNS 驗證：Bing 給一組隨機名稱，要求加一筆 CNAME 紀錄指到 `verify.bing.com`，原理和 Google 的 TXT 驗證一樣：

| 名稱 | 類型 | 內容 |
| --- | --- | --- |
| Bing 給的一串隨機字元 | CNAME | `verify.bing.com` |

加到 Cloudflare、按「Verify」後就通過了，接著在「Sitemaps」提交同一個 `sitemap-index.xml`。第一次登入 Bing Webmaster Tools 要用 Microsoft 或 Google 帳號建立帳號，這一步要自己操作。

![Bing Webmaster Tools 的 Sitemaps 頁，sitemap-index.xml 狀態為 Success](../../assets/blog/cloudflare-domain-github-pages/08-bing-sitemap.png)

Bing 也在當天讀取完成，狀態顯示 Success。

## 第六步：驗證 GitHub 網域所有權，避免被別人接管

GitHub Pages 有一個風險：如果你的 DNS 指向 GitHub，但某個時間點你的 repo 沒有設定這個網域（例如你刪了 repo，或不小心清掉自訂網域），**其他 GitHub 帳號可以把你的網域填進他們的 repo**，讓你的網域顯示他們的內容。這種攻擊叫「網域接管」，常被拿來放詐騙或釣魚網頁，訪客看到的網址卻是你的。

到 GitHub 個人帳號的 **Settings → Pages → Verified domains → Add a domain**，輸入 `maxdoit.com`。GitHub 會要求加一筆 TXT 紀錄：

| 名稱 | 類型 | 內容 |
| --- | --- | --- |
| `_github-pages-challenge-帳號名稱` | TXT | GitHub 給的一串驗證碼 |

加到 Cloudflare 後按「Verify」，DNS 生效就會顯示「Verified」。驗證後只有你的帳號能把這個網域用在 GitHub Pages 上。這筆 TXT 紀錄同樣要一直留著。

![GitHub 個人設定的 Pages 頁，Verified domains 列出 maxdoit.com 並標示 Verified](../../assets/blog/cloudflare-domain-github-pages/07-github-verified-domain.png)

這個設定在 GitHub「個人帳號」的 Settings，不是 repo 的 Settings。

另外，**不要用萬用字元 DNS 紀錄**（`*.maxdoit.com`）指到 GitHub。`*` 代表「任何子網域」，例如 `abc.maxdoit.com`、`shop.maxdoit.com` 全部都會指到 GitHub，你沒在用的子網域就可能被別人接管。GitHub 官方文件也明確警告不要這樣設。

## 第七步：沒有要收信，也要設定防假冒紀錄

Cloudflare 會提示「Email cannot reach @maxdoit.com addresses and they could be spoofed」。Email 的寄件人欄位其實可以隨便填，就像紙本信封上的寄件地址可以亂寫。網域沒設寄信規則，別人就能假冒 `任何名字@maxdoit.com` 寄詐騙信，收件人的信箱也比較難判斷真假。

收件的信箱（Gmail、Outlook）判斷真假，靠的是網域在 DNS 公開的三種規則：

- **SPF**：列出「哪些伺服器可以用這個網域寄信」，像公司公告「只有這幾位員工能代表公司發信」。
- **DKIM**：寄出的信附上一個數位簽章，收件端用 DNS 上公布的金鑰檢查，確認信件真的來自這個網域、內容沒被改過，像信封上的騎縫章。
- **DMARC**：告訴收件端「SPF 或 DKIM 檢查不過的信要怎麼處理」，可以選放行、丟垃圾信匣或直接拒收。

這個網域目前不收信、也不寄信，所以我加了三筆「什麼都不准寄」的紀錄：

| 名稱 | 類型 | 內容 | 意思 |
| --- | --- | --- | --- |
| `@` | TXT | `v=spf1 -all` | SPF：沒有任何伺服器有權用這個網域寄信 |
| `_dmarc` | TXT | `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s` | DMARC：驗證不過的信直接拒收，子網域也一樣 |
| `*._domainkey` | TXT | `v=DKIM1; p=` | DKIM：沒有任何有效的簽章金鑰 |

以後想用網域信箱收信，可以開 Cloudflare 的 Email Routing（免費的轉寄功能，寄到 `你的名字@網域` 的信會自動轉到你的 Gmail）；要寄信時，再依寄信服務的說明改這三筆紀錄。

## 公開 DNS 紀錄不危險，真正要顧的是帳號

這篇文章列出了網站的 A、AAAA、CNAME 和 TXT 紀錄，公開這些資訊並不會增加被攻擊的風險。DNS 本來就是公開的通訊錄，任何人用 `dig maxdoit.com`（查詢 DNS 紀錄的指令）或線上查詢工具，都查得到一樣的內容：

- **A、AAAA 紀錄**指向 GitHub Pages 的共用 IP，所有 GitHub Pages 網站都一樣，不是自己的主機。
- **SPF、DMARC** 的作用就是公開告訴收件端「不准用這個網域寄信」，公開才有效。
- **Google、GitHub 的驗證碼**同樣查得到，但驗證碼綁定的是原本那個帳號，別人拿到也不能拿去驗證自己的帳號。文章和截圖還是全部遮掉，多一層保險。

別人真正能動到網域的方法，是盜用帳號去改 DNS 或網站內容。這次串接用到 Cloudflare、GitHub、Google 三個帳號，要守的是它們：

1. **三個帳號都開兩步驟驗證**：登入時除了密碼，還要再過一關，密碼外洩也登不進去。優先用 Passkey（用手機或電腦的指紋、臉部辨識登入）或驗證器 App（例如 Google Authenticator，每 30 秒產生一組新號碼），不要只靠簡訊，因為簡訊有可能被攔截。Cloudflare 帳號被盜，DNS 可以整個被改走；GitHub 帳號被盜，網站內容可以被換掉。
2. **確認 Cloudflare 網域鎖有開**：網域可以從一家註冊商轉到另一家，「網域鎖」就是禁止轉出的開關，防止別人把網域偷轉走。Cloudflare 預設就會鎖住。可以在網域的「Registrations」頁面確認狀態。
3. **小心假冒的到期通知信**：知道你用 Cloudflare 的人，可能寄「網域即將到期」的釣魚信騙你登入。後台一律從書籤或自己輸入網址進去，不點信裡的連結。

## 實用技巧：所有 DNS 紀錄都用 BIND 檔匯入

這次總共在 Cloudflare 加了 15 筆紀錄：網站 9 筆、防假冒 3 筆、Google、Bing、GitHub 驗證各 1 筆。我全部寫成第一步那種 BIND 格式的文字檔，用 DNS 頁面的「Import」上傳，沒有在網頁上一筆一筆填。

好處有三個：不會打錯字、可以先檢查再匯入、檔案本身就是設定紀錄。之後換網域或重建，把第一行 `$ORIGIN`（代表這份檔案是哪個網域的）改掉就能重用。

## 搬完之後的檢查結果

- `http://maxdoit.com`、`www.maxdoit.com`、舊的 `hchs200771.github.io` 首頁，都 301 轉到 `https://maxdoit.com/`。
- 同帳號底下的作品專案也自動轉到新網域，例如 `/rrg-radar/`。
- 新網域上的首頁、課程頁、接案頁、部落格列表和一篇文章，用 Google 的網站檢測工具 Lighthouse 測試，手機版與桌機版的效能、無障礙、最佳做法、SEO 全部是 100 分（滿分）。
- 剛設好時，舊網址的 `/blog/` 還會打開舊頁面，沒有轉到新網域，因為 GitHub 的 CDN 還留著舊頁面的暫存（快取）。幾小時後再測已經變成 301 轉到 `https://maxdoit.com/blog/`，不需要手動處理。

還有兩件事要自己做：Facebook、Instagram 簡介裡的網址要手動改；已經分享過的舊連結，可以用 Facebook 的分享偵錯工具重新抓預覽。

## 常見問題

### GitHub Pages 的 HTTPS 憑證一直卡住怎麼辦？

先確認 Cloudflare 的 DNS 紀錄是灰色雲朵（DNS only）。開著橘色雲朵，GitHub 驗證不到網域，就不會核發憑證。也可以在 GitHub Pages 設定裡把自訂網域清空、儲存，再重新填一次，觸發重新申請。

### 用 GitHub Actions 部署還需要 CNAME 檔嗎？

不需要。用 GitHub Actions 部署時，自訂網域存在 GitHub 的 Pages 設定裡，`CNAME` 檔會被忽略。只有從分支直接部署的網站才需要它。

### 在文章裡公開 DNS 紀錄會有資安風險嗎？

不會。DNS 紀錄本來就是公開資料，任何人都查得到；要防的是 Cloudflare、GitHub、Google 帳號被盜，所以三個帳號都要開兩步驟驗證。

### 換網域會讓 SEO 排名歸零嗎？

不會歸零，但會有一段轉移期。只要舊網址全部用 301 轉到對應的新網址，舊網址累積的排名大部分會轉到新網域。舊網址如果在 Search Console 驗證過，再用「網址變更」工具通知 Google，可以轉得更快。
