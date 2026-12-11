---
title: "Stop Using Your Agent Like a Chatbot: 7 Architecture Habits for Controlling Tokens"
description: Seven AI agent architecture habits for controlling Claude Code tokens — concise output, file memory, prompt caching, and choosing models by task.
pubDate: 2026-10-24
tags: [Claude Code, Token, AI Agent, Development Tools]
---

**If you want an AI agent to spend fewer tokens, writing shorter prompts is not enough — you have to work on the workflow itself. I keep output concise, store what needs remembering in files, and hand different tasks to the right models.**

When you develop with Claude Code or Codex, have you run into this: halfway through a conversation, the context is nearly full, the AI starts forgetting what was said earlier, and you have to spend time explaining it all again?

Think of a token, for now, as the unit of measure the model uses to read and write content, and context as the material that fits into the current piece of work. Managing them is not just about writing shorter prompts — it also depends on how you organize the whole workflow.

The seven things below are all adjustments I only started making after learning the hard way.

## 1. Remember That Output Accumulates

The model's reply in this round usually becomes content it has to read again in later rounds. So one unnecessary pleasantry does not just add to this round's output — it may stay in the context for everything that follows.

Output tokens can also cost more per unit than input tokens. At a model rate where output costs roughly five times as much as input, keeping replies concise makes even more sense. Actual prices depend on the model, though, so do not apply that multiple to every tool and plan.

I add concise-output rules to my config file:

```text
回答直接說重點，不需要寒暄。
不要重述已經做過的事情。
修改程式時，不要重印沒有變動的程式碼。
```

The point is not to make the AI say so little that it becomes hard to understand, but to save the space for information you actually need to judge.

## 2. Track Progress in Files

Do not treat the whole conversation as your only work record. Plan first, write the conclusions into `task.md`, then clear the conversation and let the AI continue implementing from the file.

My workflow is roughly:

1. Discuss the plan first.
2. Write the requirements and steps into `task.md`.
3. Clear the conversation with `/clear`.
4. Ask the AI to read `task.md` and implement according to the plan.
5. Verify the result; when it is done, commit the version with Git, then clear the conversation again.

That way, progress is kept by the file and by Git, and you do not have to carry all the earlier discussion on your back as you go.

## 3. Know the Difference Between /compact and /clear

### What Is the Cache Actually Saving?

Over multiple rounds of work, the model repeatedly reads your settings, tool descriptions, and earlier conversation. Prompt caching reuses an eligible prefix whose content is identical, so that content does not have to be paid for at the full input rate every time.

Caching requires the prefix to match, so "it has seen this before" does not directly mean "there is definitely a discount this time." See [Anthropic's prompt caching documentation](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

### How to Choose Between the Two Commands

`/compact` condenses the earlier conversation into a summary, then continues working from that summary. It takes extra processing to produce the summary, but it preserves the task context.

`/clear` wipes the conversation history, which suits the moment when one thing is finished and you are starting something unrelated.

So I first ask myself: do I still need the earlier context?

- Same task, halfway through, context nearly full: use `/compact`, and specify which conclusions to keep.
- Task finished, starting something unrelated: use `/clear`.

For example:

```text
/compact 保留目前的需求、已確認的決策，以及還沒完成的項目
```

Do not choose a command just by guessing whether the cache will expire. Caching is also tied to the model, so when you switch models back and forth, do not assume the original cache necessarily carries over.

## 4. Choose the Model by the Nature of the Task

I built a tool that produces an after-market report on Taiwan stocks. It has two kinds of work: classifying 100 stocks by the day's themes, and fetching a news summary for each stock from the web.

At first, to save money, I gave everything to Haiku. The classification quality suffered: it failed to recognize new themes, and many stocks got dumped into "Other." But the part that fetched news by a fixed procedure had no such problem.

That classification failure is what pushed me to divide work by the nature of the task:

- Work that requires judgment, classification, and trade-offs goes to a stronger model.
- Fetching data and following a fixed procedure can go to a lightweight model.
- Use a subagent — a helper with its own separate context — for well-defined small tasks, and let the main conversation receive only the conclusions.

You can also have the strong model write a clear `SPEC.md` first, spelling out the requirements, and then let a lightweight model implement from it. The key is how much judgment the task needs, not a simple split of "strong model for thinking, weak model for execution."

## 5. Do Not Stuff CLAUDE.md All at Once

`CLAUDE.md` holds the project rules Claude Code reads. Even with a cache discount, always-on settings still occupy context, and too much content makes the truly important rules harder to notice.

I organize it in a few ways:

- Keep the main file within 1,000 tokens, with only the commonly used rules.
- Split detailed procedures into Skills, so the model first sees a short description and reads the full content only when needed.
- For `.claude/rules/*.md` files that apply only to specific files, add `paths:` to limit their scope.

I have forgotten to add `paths:` myself, which loaded irrelevant rules into every session. More rules is not better; rules should appear when they are needed.

## 6. Organize Your Questions, Then Ask Them Together

Take Anthropic's five-minute prompt cache rates as an example: writing to the cache costs 1.25 times the regular input rate, a cache-hit read costs 0.1 times, and the two differ by a factor of 12.5; a hit also refreshes the expiry. That is a comparison of specific cache rates — it does not mean the bill for the whole piece of work differs by that much. See the [official cache pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

This is also why I try to organize my questions and send them in one go. Three related small questions split across three rounds produce three replies; combined into one round, the AI can handle them together, with less back-and-forth.

If you stop to think for a long while, do not assume the whole old conversation still gets a cache discount when you come back. Rather than tossing out one sentence at a time as you think, get the requirements clear first.

## 7. Before You Leave, Decide Who Remembers for You

Before stopping, I ask myself: "Will I still need this context when I come back?" Then I pick one approach:

- No longer needed: use `/clear`, and start the next thing fresh.
- Still needed, and the key points are clear: write the conclusions and progress into `task.md`, then clear the conversation.
- Still needed, but the context is messy: use `/compact`, specify what to keep, and let the model produce the summary.

Organizing the file yourself saves the processing of asking the model to summarize; handing it to `/compact` trades extra processing for the time you would spend organizing. The most wasteful option is leaving nothing behind, coming back after a while, and having to re-read a big pile of conversation to understand it again.

## Summary

Context is a staging area, not a hard drive. Writing progress into files, loading rules on demand, and choosing models by task are easier to put into practice than constantly telling the AI to "save tokens." You do not need to change all seven things at once — start with writing `task.md` and stating your requirements clearly in one go.

Questions are welcome — reach me through the [contact page](/en/contact/) for a chat.
