---
title: "Why Does Codex Talk Back? Voice Chat and Dictation"
description: "I tried Mandarin in Claude Code’s English dictation mode. Here’s how language settings differ in Codex CLI and desktop."
pubDate: 2026-12-14
cover: /images/codex-claude-code-voice-dictation-cover-en.webp
tags: [Claude Code, AI Agent, Developer Tools, Vibe Coding]
draft: true
---

**When I held Space in Claude Code and let go, I got text I could edit. When I finished a sentence in Codex voice chat, the AI answered out loud. Codex on desktop also has a Dictate button that lets you review the text before you send it.**

## I wanted to type less. Codex started a conversation.

In a Claude Code terminal session, I entered `/voice`, held Space for a moment, and spoke. When I let go, my words stayed in the prompt box. I could keep typing, correct a word the tool had misheard, or press Enter when I was ready.

In Codex, I expected to see text first. Instead, it answered me, and it felt like talking with ChatGPT. The part that tripped me up was stopping. In Claude Code, releasing the key ended that recording. In Codex voice chat, finishing a sentence handed over the turn, and the session kept going until I ended it.

I think of dictation as **drafting an email out loud**. I can read it back, add a detail, and choose when to hit Send. Live voice is closer to **a phone call**. I can listen to the answer and ask a follow-up right away.

## What happens when you finish speaking?

| Feature | What to expect |
| --- | --- |
| Claude Code | Release Space to review the text by default. Chinese is absent from the dictation list. Speaking Mandarin in English mode, I saw recognition errors and got both Traditional and Simplified text. |
| Codex Dictate | On desktop, you can edit before sending. Even with Traditional Chinese selected, the transcript may use Simplified characters. |
| Codex voice chat | On desktop, Codex can reply aloud. Pausing to think leaves the conversation open. |
| Codex CLI voice | Codex can reply aloud. Version 0.177.4 lets you choose a voice. I found no documented setting to select Mandarin recognition or require Traditional Chinese transcripts. |
| Mac Dictation | Text appears at the cursor in the active text field. |

## Why does Claude Code need a longer press on Space?

In its default hold mode, Claude Code waits for repeated keystrokes from the terminal to tell that you're holding Space. A quick tap still types a space. The footer tells you to keep holding, then shows that it's listening. Start speaking when recording begins and release Space when you're done. Use `/voice hold` to select hold mode explicitly and `/voice off` to disable voice dictation. [Claude Code voice dictation docs](https://code.claude.com/docs/en/voice-dictation)

## Can Claude Code pick up Mandarin in English dictation mode?

I left Claude Code’s dictation language set to English, spoke Mandarin, and got Chinese text in the prompt box. In my experience, recognition was less reliable than I’d hoped. Sometimes I got Traditional Chinese, sometimes Simplified.

Take the phrase “幫我把這段改成繁體中文” (“Convert this paragraph to Traditional Chinese”). A transcript that reads “帮我把这段改成繁体中文” captures every word correctly, yet I still have to convert the characters. **Recognizing spoken Mandarin and choosing a writing system are separate problems.**

Claude Code’s terminal app uses the language preference in `/config` and defaults to English for dictation when it’s empty. Chinese is currently absent from the supported dictation languages. If you choose Chinese for replies, `/voice` warns you that dictation falls back to English. Claude can still reply in Chinese. [Claude Code dictation languages](https://code.claude.com/docs/en/voice-dictation#change-the-dictation-language)

## Which button should you use in Codex on desktop?

To turn speech into text, use **Dictate** in the desktop message box. You can fix a filename or add a constraint before you send the prompt. To discuss something out loud, select **Start voice chat**. When you're ready to end the session, select **Stop voice chat**. [OpenAI dictation guide](https://learn.chatgpt.com/docs/prompting) · [OpenAI voice chat guide](https://learn.chatgpt.com/docs/features/voice)

## Can I set Traditional Chinese as the default in Codex?

**On desktop**, choose a preferred language under **Settings → Voice → Language**. Some versions offer Traditional Chinese (Taiwan). A Windows user reported getting Simplified Chinese transcripts even with that preference selected. I’d check the characters before using the text in an article. [OpenAI voice preferences](https://help.openai.com/en/articles/20001274-chatgpt-voice) · [Desktop user report](https://github.com/openai/codex/issues/56758)

**In Codex CLI**, the terminal version, `/voice settings` lets you pick a speaking voice. I couldn’t find a documented setting in version 0.177.4 to specify Mandarin recognition or force Traditional Chinese transcripts. For replies, try saying “Speak Mandarin and write in Traditional Chinese as used in Taiwan.” That guides the AI’s replies. The transcript of your own words may still contain Simplified characters. [Codex CLI commands](https://github.com/openai/codex/blob/rust-v0.177.4/codex-rs/tui/src/slash_command.rs) · [Version 0.177.4 settings](https://github.com/openai/codex/blob/rust-v0.177.4/codex-rs/core/config.schema.json)

## Mac Dictation works across text fields

Mac Dictation follows the text cursor. Turn it on in **System Settings → Keyboard → Dictation**, then use the keyboard's microphone key or your configured shortcut with the cursor in a text field. It's an option if you want the same way to dictate in a terminal, Codex, or a notes app. [Apple’s Mac Dictation guide](https://support.apple.com/en-gb/guide/mac-help/mh40584/mac)

## Frequently asked questions

### Which mode would I use to draft an article out loud?

I’d use dictation to get a paragraph down. I can pause to think, then check the Chinese characters and product names before sending. If I’m still figuring out the opening, I’d start a voice chat and ask, “Where do you think this article should start?”

### Do Codex CLI and Claude Code both use `/voice` for hold-Space dictation?

Claude Code uses `/voice` for dictation, with Space as the default key in hold mode. In Codex CLI, `/voice` starts or stops a live voice conversation. [Claude Code voice dictation docs](https://code.claude.com/docs/en/voice-dictation) · [Codex CLI commands](https://github.com/openai/codex/blob/rust-v0.177.4/codex-rs/tui/src/slash_command.rs)

### Can I still enable hold-Space dictation with `voice_transcription`?

Codex CLI 0.177.4 no longer lists `voice_transcription` in its settings. To review a prompt before sending it from a Mac terminal, focus the input field and use your Mac Dictation shortcut. Check the Chinese characters, filenames, and commands before pressing Enter. [Codex CLI 0.177.4 settings](https://github.com/openai/codex/blob/rust-v0.177.4/codex-rs/core/config.schema.json) · [Apple’s Dictation guide](https://support.apple.com/en-gb/guide/mac-help/mh40584/mac)

Further reading: [If You Can Control an AI on Your Computer, Why Use a Cloud Agent?](/en/blog/remote-control-vs-cloud-agent/)
