---
title: What Is the GitHub CLI? The Essential Command-Line Tool for Vibe Coding
description: "Meet the GitHub CLI (gh): open PRs, manage issues and watch CI from your terminal — no browser needed, and a must-have for Vibe Coding with AI."
pubDate: 2026-07-19
updatedDate: 2026-12-02
tags: [GitHub, Tools, Vibe Coding, Development Tools]
---

If you're writing code with AI (what people call Vibe Coding), the GitHub CLI is a tool you need to know. It lets you — and your AI assistant — handle most GitHub tasks without leaving the terminal.

## What Is the GitHub CLI?

The GitHub CLI (the command is `gh`) is GitHub's official command-line tool. Opening a Pull Request, checking an issue or looking at CI status used to mean opening a browser and clicking around; with `gh`, each of those takes a single command.

## Installation

On macOS, use Homebrew:

```bash
brew install gh
```

Once it's installed, log in first:

```bash
gh auth login
```

Follow the prompts, choose GitHub.com and authorize in your browser — done in a minute.

## The Commands You'll Use Most

### Create a Repo

```bash
gh repo create my-project --public --source=. --push
```

One line pushes your local project to GitHub — no need to click "New repository" on the website.

### Open a Pull Request

```bash
gh pr create --title "新增登入功能" --body "實作 email 登入流程"
```

### Check How CI Is Doing

```bash
gh run watch
```

Watch GitHub Actions run in real time, and if something fails, read the log directly:

```bash
gh run view --log-failed
```

### Manage Issues

```bash
gh issue list
gh issue create --title "修正手機版排版" --body "在 iPhone 上按鈕跑版"
```

## Why Does Vibe Coding Need It in Particular?

When you develop with an AI tool like Claude Code, the AI works inside the terminal. If operating GitHub means you manually opening a browser, the whole flow breaks. With `gh`, the AI can directly:

1. Create a branch for you, open a PR and write the PR description
2. Watch CI run to completion, and if it fails, read the log and fix it itself
3. Read requirements from an issue and link them automatically when the work is done

In other words, `gh` is the bridge between AI and GitHub. Install it, and your AI assistant can truly see a task through from start to finish.

## Frequently Asked Questions

### How Is the GitHub CLI Different from Git?

Git manages the versions of the code on your computer — commits, branches and merges, for example. The GitHub CLI (`gh`) manages the things on the GitHub website, such as Pull Requests, Issues and GitHub Actions. The two are usually used together: Git handles saving your work, and `gh` handles collaborating on GitHub.

### Does the GitHub CLI Cost Anything?

No. The GitHub CLI is a free, open-source tool from GitHub itself; all you need is a GitHub account.

### Can I Use the GitHub CLI on Windows?

Yes. On Windows, install it with `winget install --id GitHub.cli`; Linux has official packages too. Once installed, run `gh auth login` to log in, just like on other platforms.

### Why Does Claude Code Recommend Installing gh?

Because Claude Code works in the terminal, and opening PRs or reading CI failure logs needs `gh` as the bridge. Once it's installed and you're logged in, the AI can complete the whole flow itself — create a branch, open a PR, watch CI, fix errors — without you stepping in through the browser.

## Summary

The GitHub CLI has a very low learning curve, but the speedup it brings to your development workflow is easy to feel. Get `gh auth login` done first, then deliberately use `gh pr create` and `gh run watch` in your daily development instead of opening the browser. A week or two later, you won't want to go back.

If you have questions, feel free to reach me through the [contact page](/en/contact/).
