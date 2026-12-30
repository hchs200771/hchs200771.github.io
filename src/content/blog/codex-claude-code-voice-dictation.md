---
title: "Codex 為什麼會回話？從 Claude Code 聽寫說起"
description: "Claude Code 聽寫沒列中文，為什麼英文模式還能聽懂國語？分享繁簡混用的實測經驗，比較 Codex CLI、桌面版和 Mac 的語音設定。"
pubDate: 2026-12-14
cover: /images/codex-claude-code-voice-dictation-cover.webp
tags: [Claude Code, AI Agent, 開發工具, Vibe Coding]
draft: true
---

**我在 Claude Code 長按空白鍵，放開後拿到一段可以修改的文字。在 Codex 開啟即時語音對話，說完一句就聽到 AI 回話。Codex 桌面版也有能先看文字再送出的聽寫，入口在訊息輸入框。**

## 我只是想少打幾個字，Codex 卻開始跟我聊天

我在 Claude Code 的終端機輸入 `/voice`，按住空白鍵等一下再開口。放開之後，剛講的話留在輸入框。我可以接著打字，也可以改掉聽錯的詞，最後自己決定什麼時候按 Enter。

換到 Codex，我原本也在等一段文字，結果它直接回答我，感覺就像在跟 ChatGPT 用語音聊天。我後來才分清楚，說完一句只是把話交給對方，整場語音對話還在繼續。我卡住的地方正是這裡：在 Claude Code，手一放開，這段口述就結束了。在 Codex 的即時語音裡，我還得另外結束對話。

我會把聽寫想成**口述一封還沒寄出的信**。文字先留在手上，確認收件人、補一句交代，再決定要不要寄。即時語音比較像**打電話**，一句說完就輪到對方，聽完可以接著追問。

## 同樣用麥克風，說完一句會發生什麼？

| 功能 | 說完一句後，還要注意什麼？ |
| --- | --- |
| Claude Code 聽寫 | 預設放開空白鍵就能改稿。官方未列中文，我用英文模式講國語，遇過辨識錯誤，也看過繁體和簡體兩種結果。 |
| Codex 桌面聽寫 | 送出前可以改字。即使語音偏好選了繁中，逐字稿仍可能出現簡體字。 |
| Codex 桌面語音 | AI 會接話。停下來想下一句時，語音對話仍在進行。 |
| Codex CLI 語音 | AI 會接話。0.177.4 版可以選聲音，公開設定裡找不到指定中文辨識或鎖定繁體字的選項。 |
| Mac 內建聽寫 | 文字插入游標所在的文字欄位。 |

## Claude Code 為什麼要多按住空白鍵一下？

Claude Code 的預設按住模式會等終端機送出連續的按鍵事件，才知道你在**長按**空白鍵。輕按一下仍然是打空格。錄音開始前，畫面底部會先提示繼續按住，接著才顯示正在聆聽。看到開始聆聽再開口，放開空白鍵就能結束這次錄音。想明確指定按住模式，可以用 `/voice hold`，要停用功能則用 `/voice off`。 [Claude Code 聽寫文件](https://code.claude.com/docs/en/voice-dictation)

## Claude Code 聽寫沒列中文，英文模式聽得懂國語嗎？

我把 Claude Code 的聽寫語言留在英文，直接講國語，輸入框裡還真的出現了中文。只是我用下來，辨識沒那麼準，轉出來的字有時是繁體，有時又變成簡體。

用「幫我把這段改成繁體中文」當例子。假如輸入框顯示「帮我把这段改成繁体中文」，每個字都聽對了，整句卻還得轉成繁體。**聽懂我說的話，跟打出我想用的字，是兩件事。**

Claude Code 終端機版會讀取 `/config` 裡的語言設定，留空時預設用英文聽寫。官方聽寫清單目前沒有中文。即使把回覆語言設成中文，啟用 `/voice` 時也會提示聽寫改用英文，Claude 仍然可以用中文回覆。 [Claude Code 聽寫語言設定](https://code.claude.com/docs/en/voice-dictation#change-the-dictation-language)

## Codex 桌面版要找「聽寫」還是「語音對話」？

想讓 Codex 把話打成字，在桌面版的訊息輸入框找 **Dictate（聽寫）**。文字會回到輸入框，你可以先改檔名、補限制條件，再送出。想直接討論一件事，就開啟 **Start voice chat**，結束時選 **Stop voice chat**。 [OpenAI 聽寫說明](https://learn.chatgpt.com/docs/prompting) · [OpenAI 語音對話說明](https://learn.chatgpt.com/docs/features/voice)

## Codex 可以把預設語言設成繁體中文嗎？

**桌面版**可以到「設定 → 語音（Voice）→ 語言（Language）」選偏好的語言。部分版本提供「繁體中文（台灣）」。有人在 Windows 桌面版選了繁中，聽寫結果仍然出現簡體字。需要直接貼進文章的內容，我會在送出前先看一眼。 [OpenAI 語音偏好設定](https://help.openai.com/en/articles/20001274-chatgpt-voice) · [桌面版使用者回報](https://github.com/openai/codex/issues/56758)

**終端機版（Codex CLI）**的 `/voice settings` 可以選說話的聲音。我用的 0.177.4 版，公開設定裡找不到指定中文辨識或固定輸出繁體字的選項。想改的是 AI 回話的方式，可以直接說「請用國語回答，文字請用台灣繁體中文」。這句要求管的是 AI 的回覆，輸入框裡的逐字稿仍可能出現簡體字。 [Codex CLI 指令說明](https://github.com/openai/codex/blob/rust-v0.177.4/codex-rs/tui/src/slash_command.rs) · [同版本設定清單](https://github.com/openai/codex/blob/rust-v0.177.4/codex-rs/core/config.schema.json)

## Mac 聽寫適合在不同工具之間切換

Mac 的內建聽寫跟著文字游標走。到「系統設定 → 鍵盤 → 聽寫」開啟後，只要焦點在可輸入文字的欄位，就能用鍵盤上的麥克風鍵或設定好的快捷鍵開始。想在終端機、Codex 或筆記 App 沿用同一種輸入方式，可以從 Mac 的系統聽寫試起。 [Apple 的 Mac 聽寫說明](https://support.apple.com/zh-tw/guide/mac-help/mh40584/27/mac/27)

## 常見問題

### 我想口述一篇文章，該用哪個模式？

想把腦中的段落一口氣講完，我會用聽寫。講到一半停下來想下一句，文字還在，等我把繁簡字和產品名稱改好再送出。要是連開頭都還拿不定主意，我會開語音對話，直接問「你覺得這篇應該從哪裡講起？」

### Codex CLI 和 Claude Code 的 `/voice` 都是長按空白鍵聽寫嗎？

Claude Code 的 `/voice` 用於聽寫，按住模式可以用空白鍵錄音。Codex CLI 的 `/voice` 用來開始或結束即時語音對話。 [Claude Code 聽寫文件](https://code.claude.com/docs/en/voice-dictation) · [Codex CLI 指令說明](https://github.com/openai/codex/blob/rust-v0.177.4/codex-rs/tui/src/slash_command.rs)

### 舊教學說開啟 `voice_transcription` 就能長按空白鍵，還能用嗎？

我查的 Codex CLI 0.177.4 版已經沒有列出 `voice_transcription`。如果你習慣在終端機裡先看稿、再送出，可以把游標放在輸入欄，用 Mac 的聽寫快捷鍵口述。等你確認繁簡字、檔名和指令都正確，再按 Enter。 [Codex CLI 0.177.4 設定清單](https://github.com/openai/codex/blob/rust-v0.177.4/codex-rs/core/config.schema.json) · [Apple 聽寫說明](https://support.apple.com/zh-tw/guide/mac-help/mh40584/27/mac/27)

延伸閱讀〈[能遙控電腦裡的 AI，為什麼還要雲端 AI Agent？](/blog/remote-control-vs-cloud-agent/)〉。
