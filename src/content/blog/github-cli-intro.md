---
title: 什麼是 GitHub CLI？Vibe Coding 必備的命令列工具
description: 認識 gh 指令：不用開瀏覽器就能開 PR、管 issue、看 CI，讓你和 AI 協作寫程式時效率翻倍。
pubDate: 2026-07-19
updatedDate: 2026-12-02
cover: /images/github-cli-intro-cover.webp
tags: [GitHub, 工具, Vibe Coding, 開發工具]
---

**GitHub CLI（指令是 `gh`）是 GitHub 官方的免費命令列工具，讓你和 AI 助手不用離開終端機，就能開 Pull Request、管 issue、看 CI 結果。用 Claude Code 這類工具寫程式的人，裝好 `gh` 並登入，AI 就能直接幫你操作 GitHub。**

## GitHub CLI 是什麼？

GitHub CLI（指令是 `gh`）是 GitHub 官方出的命令列工具。以前你要開 Pull Request、看 issue、查 CI 狀態，都得打開瀏覽器點來點去；有了 `gh`，這些事情一行指令就能完成。

## 安裝

macOS 用 Homebrew：

```bash
brew install gh
```

裝好之後先登入：

```bash
gh auth login
```

跟著提示走，選 GitHub.com、用瀏覽器授權，一分鐘搞定。

## 最常用的幾個指令

### 建立 Repo

```bash
gh repo create my-project --public --source=. --push
```

一行就把本地專案推上 GitHub，不用去網頁上點「New repository」。

### 開 Pull Request

```bash
gh pr create --title "新增登入功能" --body "實作 email 登入流程"
```

### 看 CI 跑得怎麼樣

```bash
gh run watch
```

即時看著 GitHub Actions 跑，失敗了直接看 log：

```bash
gh run view --log-failed
```

### 管理 Issue

```bash
gh issue list
gh issue create --title "修正手機版排版" --body "在 iPhone 上按鈕跑版"
```

## 為什麼 Vibe Coding 特別需要它？

當你用 Claude Code 這類 AI 工具開發時，AI 是在終端機裡工作的。如果操作 GitHub 要靠你手動開瀏覽器，整個流程就斷掉了。有了 `gh`，AI 可以直接：

1. 幫你開好分支、發 PR、寫好 PR 描述
2. 盯著 CI 跑完，失敗了自己讀 log 修好
3. 從 issue 讀需求，做完自動關聯

換句話說，`gh` 就是 AI 和 GitHub 之間的橋樑。裝好它，你的 AI 助手才能真正「一條龍」把事情做完。

## 常見問題

### GitHub CLI 和 Git 有什麼不一樣？

Git 管的是你電腦上的程式碼版本，例如 commit、分支、合併。GitHub CLI（`gh`）管的是 GitHub 網站上的東西，例如 Pull Request、Issue、GitHub Actions。兩個通常一起用：Git 負責存檔，`gh` 負責和 GitHub 協作。

### 用 GitHub CLI 要付費嗎？

不用。GitHub CLI 是 GitHub 官方出的免費開源工具，有 GitHub 帳號就能用。

### Windows 可以用 GitHub CLI 嗎？

可以。Windows 用 `winget install --id GitHub.cli` 安裝，Linux 也有官方套件。裝好之後一樣先執行 `gh auth login` 登入。

### 為什麼 Claude Code 會建議我安裝 gh？

因為 Claude Code 在終端機裡工作，開 PR、看 CI 失敗的 log 都需要 `gh` 當橋樑。裝好並登入之後，AI 才能自己完成「開分支、發 PR、看 CI、修錯」整個流程，不用你開瀏覽器接手。

## 小結

GitHub CLI 學習成本很低，但對開發流程的加速非常有感。先把 `gh auth login` 做完，接著在日常開發裡刻意用 `gh pr create` 和 `gh run watch` 取代開瀏覽器，一兩週後你就回不去了。

AI 能幫你推程式碼之後，下一步是別把金鑰一起推上去，做法在〈[用 AI 做網站前，一定要知道的 5 個資安秘訣](/blog/ai-website-security-5-tips/)〉；想讓 AI 少花額度，看〈[7 個省 Token 必須知道的秘訣](/blog/save-tokens-7-tips/)〉。

有問題歡迎透過[聯絡頁](/contact/)找我聊。
