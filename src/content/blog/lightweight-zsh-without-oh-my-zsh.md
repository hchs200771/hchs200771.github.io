---
title: 舊 Mac 終端機變慢？用兩個輕量套件取代 Oh My Zsh
description: 用語法高亮、自動建議與 zsh 內建 Git 提示，保留常用功能，減少舊 Mac 終端機的啟動負擔。
pubDate: 2026-07-06
cover: /images/lightweight-zsh-without-oh-my-zsh-cover.webp
tags: [zsh, 終端機, 工具, 開發工具]
---

**我的舊 Mac 換掉 Oh My Zsh 之後，終端機開得比較快。兩個輕量套件加上 zsh 內建的 Git 提示，就留住了我最常用的語法高亮、自動建議和分支名稱。**

如果你開始用 Claude Code 做網站，應該也會越來越常打開終端機。我的電腦是 2015 年的 Intel MacBook Pro，只有 8GB 記憶體，之前每次開新的終端機視窗，都要等個半秒到一秒，風扇也跟著轉起來。

後來我把 Oh My Zsh 換成兩個輕量套件，加上 zsh 內建的 Git 提示，就保留了日常最常用的功能。這是我在舊 Mac 上的使用心得，如果你也覺得終端機啟動慢，可以參考這個做法。

## 為什麼換掉 Oh My Zsh？

Oh My Zsh 功能很豐富，但它是一整套框架。載入時會執行外掛和主題的邏輯，對比較舊的機器來說，啟動時就可能感受到延遲。

我整理了一下，自己平常最常用的其實只有三件事：

1. 語法高亮：輸入指令時，用顏色協助判斷指令是否存在，例如錯誤時顯示紅色。
2. 自動建議：依照使用紀錄，顯示灰色的指令建議，按向右方向鍵就能接受。
3. Git 狀態提示：在提示字元顯示目前所在的分支。

前兩個功能各裝一個套件就能用，第三個用 zsh 內建的 `vcs_info`，不需要另外安裝。

## 安裝兩個套件

macOS 用 Homebrew 安裝：

```bash
brew install zsh-syntax-highlighting zsh-autosuggestions
```

`zsh-syntax-highlighting` 負責語法高亮，`zsh-autosuggestions` 負責自動建議。

## 修改 .zshrc

`~/.zshrc` 是 zsh 的設定檔。如果你原本有啟用 Oh My Zsh，要先停用原本載入它的設定，再改用下面這組，才能達到取代的目的。

### 載入語法高亮與自動建議

Intel Mac 在 `~/.zshrc` 最底部加入：

```bash
source /usr/local/share/zsh-syntax-highlighting/zsh-syntax-highlighting.zsh
source /usr/local/share/zsh-autosuggestions/zsh-autosuggestions.zsh
```

如果是 Apple Silicon 機型，把路徑中的 `/usr/local/` 換成 `/opt/homebrew/`：

```bash
source /opt/homebrew/share/zsh-syntax-highlighting/zsh-syntax-highlighting.zsh
source /opt/homebrew/share/zsh-autosuggestions/zsh-autosuggestions.zsh
```

上面兩組依照自己的機型選一組就好。

### 加上 Git 分支提示

接著加入 zsh 內建的 `vcs_info` 設定：

```bash
autoload -Uz vcs_info
precmd() { vcs_info }
zstyle ':vcs_info:git:*' formats ' (%b)'
setopt PROMPT_SUBST
PROMPT='%F{blue}%~%f%F{green}${vcs_info_msg_0_}%f %# '
```

`vcs_info` 設定會在提示字元顯示目前路徑，進入 Git 專案時，再顯示所在的分支。

存檔後，重新載入設定：

```bash
source ~/.zshrc
```

## 跟 Oh My Zsh 差在哪？

以我這台舊 Mac 的使用經驗來看，差異主要在啟動負擔與設定方式。常用功能還在，但不必載入整套框架。

| 比較項目 | Oh My Zsh | 兩個輕量套件加 vcs_info |
| --- | --- | --- |
| 啟動感受 | 我的舊 Mac 上較慢 | 我的舊 Mac 上較快 |
| 設定與維護 | 框架、外掛與主題，對我來說較複雜 | 幾行設定即可處理常用功能 |
| 語法高亮 | 可搭配外掛 | zsh-syntax-highlighting |
| 自動建議 | 可搭配外掛 | zsh-autosuggestions |
| Git 分支提示 | 可透過主題或設定提供 | zsh 內建 vcs_info |

## 舊 macOS 安裝 Starship 要留意

很多教學會推薦用 Starship 美化提示字元。不過它是用 Rust 寫的，在較舊的 macOS 上，Homebrew 可能沒有可直接安裝的預編譯版本，安裝時就得在本機編譯，也可能帶入 Rust、LLVM、Python 等工具鏈。

如果只是想看到目前的 Git 分支，我會先用內建的 `vcs_info`。若你之前裝 Starship 失敗，也可以檢查 `~/Library/Caches/Homebrew/downloads/`，清理那次安裝留下的下載檔案。

## 小結

終端機不一定要裝一整套框架才好用。對我這台舊 Mac 來說，語法高亮、自動建議，再加上內建的 Git 分支提示，就已經足夠日常使用。如果你也遇到啟動延遲，可以先整理自己需要的功能，再決定留下哪些設定。

終端機順手之後，下一個值得裝的是 GitHub CLI，開 PR、看 CI 都不用再切到瀏覽器，見〈[什麼是 GitHub CLI？](/blog/github-cli-intro/)〉。

有問題歡迎透過[聯絡頁](/contact/)找我聊。
