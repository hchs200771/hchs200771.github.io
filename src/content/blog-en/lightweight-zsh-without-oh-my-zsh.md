---
title: Old Mac Terminal Feeling Slow? Replace Oh My Zsh with Two Lightweight Packages
description: Keep syntax highlighting, autosuggestions, and zsh's built-in Git prompt to improve zsh performance and cut startup load on an old Mac terminal.
pubDate: 2026-07-06
cover: /images/lightweight-zsh-without-oh-my-zsh-cover-en.webp
tags: [zsh, Terminal, Tools, Developer Tools]
---

**After I replaced Oh My Zsh on my old Mac, the terminal opens faster. Two lightweight packages plus zsh's built-in Git prompt kept the syntax highlighting, autosuggestions, and branch name I use most.**

If you are starting to build websites with Claude Code, you will probably find yourself opening the terminal more and more often. My computer is a 2015 Intel MacBook Pro with only 8GB of memory. Before, every time I opened a new terminal window, I had to wait half a second to a second, and the fan would spin up along with it.

Later, I replaced Oh My Zsh with two lightweight packages plus zsh's built-in Git prompt, and kept the features I use most every day. This is my experience on an old Mac; if your terminal also feels slow to start, this approach may be worth a try.

## Why replace Oh My Zsh?

Oh My Zsh is feature-rich, but it is a whole framework. When it loads, it runs plugin and theme logic, and on an older machine that can mean a noticeable delay at startup.

I took stock of what I actually use, and it came down to just three things:

1. Syntax highlighting: as you type a command, color helps you judge whether the command exists — for example, showing it in red when it is wrong.
2. Autosuggestions: based on your history, a gray suggestion appears, and pressing the right arrow key accepts it.
3. Git status prompt: showing the current branch in the prompt.

The first two features each take one package to install, and the third uses zsh's built-in `vcs_info`, with nothing extra to install.

## Install the two packages

On macOS, install them with Homebrew:

```bash
brew install zsh-syntax-highlighting zsh-autosuggestions
```

`zsh-syntax-highlighting` handles syntax highlighting, and `zsh-autosuggestions` handles autosuggestions.

## Edit .zshrc

`~/.zshrc` is zsh's configuration file. If you previously had Oh My Zsh enabled, you first need to disable the existing setup that loads it, then switch to the configuration below, in order to actually replace it.

### Load syntax highlighting and autosuggestions

On an Intel Mac, add this to the very bottom of `~/.zshrc`:

```bash
source /usr/local/share/zsh-syntax-highlighting/zsh-syntax-highlighting.zsh
source /usr/local/share/zsh-autosuggestions/zsh-autosuggestions.zsh
```

If you have an Apple Silicon model, replace `/usr/local/` in the paths with `/opt/homebrew/`:

```bash
source /opt/homebrew/share/zsh-syntax-highlighting/zsh-syntax-highlighting.zsh
source /opt/homebrew/share/zsh-autosuggestions/zsh-autosuggestions.zsh
```

Just pick one of the two sets above, according to your model.

### Add the Git branch prompt

Next, add the configuration for zsh's built-in `vcs_info`:

```bash
autoload -Uz vcs_info
precmd() { vcs_info }
zstyle ':vcs_info:git:*' formats ' (%b)'
setopt PROMPT_SUBST
PROMPT='%F{blue}%~%f%F{green}${vcs_info_msg_0_}%f %# '
```

The `vcs_info` configuration shows the current path in the prompt, and when you enter a Git project, it also shows the branch you are on.

After saving, reload the configuration:

```bash
source ~/.zshrc
```

## How does this differ from Oh My Zsh?

From my experience on this old Mac, the difference is mainly in startup load and how you configure things. The everyday features are still there, but you do not have to load an entire framework.

| Comparison | Oh My Zsh | Two lightweight packages plus vcs_info |
| --- | --- | --- |
| Startup feel | Slower on my old Mac | Faster on my old Mac |
| Configuration and maintenance | Framework, plugins, and themes — more complex for me | A few lines of configuration handle the everyday features |
| Syntax highlighting | Available with a plugin | zsh-syntax-highlighting |
| Autosuggestions | Available with a plugin | zsh-autosuggestions |
| Git branch prompt | Available through a theme or configuration | zsh's built-in vcs_info |

## A note on installing Starship on older macOS

Many tutorials recommend using Starship to beautify the prompt. But it is written in Rust, and on older versions of macOS, Homebrew may not have a prebuilt version you can install directly. Installing it then means compiling locally, which may also pull in toolchains such as Rust, LLVM, and Python.

If you only want to see the current Git branch, I would start with the built-in `vcs_info`. If a previous Starship install failed, you can also check `~/Library/Caches/Homebrew/downloads/` and clean up the download files that install left behind.

## Summary

A terminal does not need a whole framework to be pleasant to use. For my old Mac, syntax highlighting, autosuggestions, and the built-in Git branch prompt are already enough for daily use. If you are also hitting startup delays, first take stock of the features you need, then decide which settings to keep.

Once your terminal feels right, the GitHub CLI is worth installing next. You can open PRs and check CI without switching to a browser: [What Is the GitHub CLI?](/en/blog/github-cli-intro/)

If you have questions, feel free to reach me through the [contact page](/en/contact/).
