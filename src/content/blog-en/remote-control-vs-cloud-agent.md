---
title: "Why Use a Cloud AI Agent When You Can Remote-Control the AI on Your Computer?"
description: "Claude Code Remote Control, Codex remote, Tailscale, and cloud agents like Muse compared: does the AI use your computer or a cloud machine, and must yours stay on?"
pubDate: 2026-12-13
updatedDate: 2026-12-14
tags: [Claude Code, AI Agent, Developer Tools, Vibe Coding]
---

**Remote Control and Codex's phone remote let you "remote-control your own computer" from your phone. Cloud agents like Muse "rent a computer that never shuts down" to work for you. Neither replaces the other. The difference is which computer the AI works on, and whether you're fine leaving yours on.**

I occasionally use Claude Code's Remote Control and Codex's phone remote, and I find them handy — but when I'm out, I mostly use Muse. Someone once asked me: "If your phone can already connect back to your own computer, why would you need an AI agent like Meta's Muse?" It's a good question, because it gets at the core difference between these tools.

There are roughly three ways to control an AI agent, and getting their roles straight makes the rest easy:

- **Remote Control (remote-controlling a local session)**: the AI runs on your own computer and you pick up that session from your phone. Claude Code Remote Control and Codex's phone remote are this kind.
- **Cloud agents (like Muse)**: the AI runs on the vendor's cloud computer, so your computer can be off.
- **Tailscale (a private network)**: connect your devices into one private network, then connect in yourself. Tailscale isn't an AI feature itself; its advantages get a section below, without setup steps.

This article starts with the verdict and the trade-offs: when you'd want Remote Control, and when you need Muse. Read on for how they work and their limits; setup steps are in an appendix at the end, so you can skip them if you don't need them.


## The verdict first: ask "what does the AI need from my computer?"

Back to my friend's question: "Why use Muse when Remote Control can just connect back to your own computer?" My answer is that Remote Control and Muse handle different jobs.

- Writing code, changing your own projects, needing your local environment → Remote Control or Codex remote.
- Wanting many tools and willing to do your own setup → Tailscale + SSH.
- Computer often off, tasks unrelated to your machine, parallel work → a cloud agent.

Most of the time I use Muse. I don't want to leave my computer on: having it plugged in all the time while I'm away from home still makes me uneasy, and the electricity adds up to a real cost month after month. So when I'm out, work basically goes to the cloud. Only when the computer happens to be on and the task needs my local environment do I occasionally pick it up with Remote Control or Codex remote.

## Pros and cons: the four approaches in one table

An analogy first: Remote Control is like leaving your home computer on and using your phone as the remote. A cloud agent is like hiring an assistant who lives in a data center — they keep working even when your computer is off.

| Approach | Where the AI runs | Must your computer stay on? | Best for |
| --- | --- | --- | --- |
| Claude Code Remote Control | Your own computer | Yes, and the `claude` process must keep running | Developers already using Claude Code |
| Codex remote (ChatGPT app) | Your own computer, or a host you reach over SSH | Yes — it disconnects if the computer sleeps or the app closes | Developers already using the Codex app |
| Tailscale + SSH | Your own computer | Yes | People who want any tool and don't mind setup |
| Cloud agents | The vendor's cloud VM | No | People whose computer is often off, who run many tasks in parallel, or who aren't engineers |

Cloud agents include Muse, Claude Code on the web and cloud scheduled tasks, Codex cloud, and Google Antigravity Remote Agents.

In one line: remote-controlling your own computer (Remote Control, Codex remote, Tailscale) wins on using your local environment without putting files in the cloud, at the cost of keeping your computer on; cloud agents win on letting your computer shut down and running tasks in parallel, at the cost of no access to what's on your machine.

## When you'd want Remote Control, and when you need Muse

The test is simple: does the task need what's on your computer?

### When you'd want Remote Control

- **The files and project are local**: a half-finished project, unpushed files, a local database — painful to move to the cloud, so let the AI keep working in place.
- **You need logged-in state and your local tool environment**: private packages, logged-in accounts, or [MCP](/en/blog/mcp-server-guide/) settings that the cloud can't see.
- **You've stepped away but the computer is on, and you want to continue the local session**: hand off a long task (refactors, test runs, batch edits), and when the AI needs you to tap "allow" halfway through, approve it from your phone; while commuting or waiting in line, check which files changed and whether tests passed, and reply with a fix.
- **You don't want the whole project in the cloud**: code and keys execute on your own computer (though the conversation transcript still syncs to the vendor's servers).
- **You already have an always-on machine**: a low-power Mac mini or NAS is on 24/7 anyway, so running an AI on it costs almost nothing extra.

### When you need a cloud agent like Muse

- **It must run with your computer off**: if you have one laptop you carry around and close to sleep, no remote can reach a shut-down machine; a cloud agent doesn't care.
- **Handing off things unrelated to your machine, from anywhere**: email, organizing information, looking things up — everyday and work errands that don't need your local files, assigned the moment you think of them.
- **Scheduling and monitoring**: periodic checks, watching something over a long stretch, or running several tasks in parallel, without keeping a home computer on for it.
- **You don't want to think about whether the computer is on**: no worrying about outages, network drops, or battery — that's the cloud's biggest relief.

Tailscale is the third path: for people who want any tool and don't mind setup, connect your devices into a private network and connect in yourself. Your computer still has to be on; its advantages are covered in the Tailscale section below.

## Claude Code Remote Control: your phone is a window into your own computer

Claude Code Remote Control lets you pick up a Claude Code session running on your computer from the Claude mobile app or a browser. Run `claude remote-control` in the terminal (or type `/rc` inside a session), and a URL and QR code appear. Scan it with your phone and you're connected.

The [official docs](https://code.claude.com/docs/en/remote-control) are clear: code execution and file access stay on your machine, and the web and mobile interfaces are just "a window into that local session," so your computer has to stay on and the `claude` process has to keep running. If your laptop sleeps or the network drops, it reconnects automatically when the machine comes back online.

The security design of Remote Control: your machine only makes outbound HTTPS requests to Anthropic's servers and never opens inbound ports. In plain terms, outsiders have no door to knock on — your computer goes out and fetches its messages.

Requirements: you need to sign in with a claude.ai account (Pro, Max, Team, Enterprise, and similar plans). Setups using only an API key aren't supported. On Team and Enterprise plans it's off by default, and an admin has to turn it on.

### Remote Control limitations

- Closing the terminal or quitting the `claude` process ends remote access.
- If the computer stays awake but offline for too long (about 10 minutes), the connection can time out, and you'll need to restart it on the computer.
- Outside server mode (`claude remote-control`), each Claude Code instance supports one remote session at a time.
- A few commands (such as `/plugin` and `/resume`) only work on the computer.

### Note: `/voice` dictation in WSL doesn't just turn on

I hit this myself: I typed `/voice` in WSL to enable dictation and got told there was no audio recorder. Checking the [official docs](https://code.claude.com/docs/en/voice-dictation), dictation isn't a simple switch — your environment needs "ears" first: a local microphone and a working recording tool, so Claude Code can capture your voice and send it for transcription.

The prerequisites:

- You must sign in with a Claude.ai account; API key, Bedrock, Vertex AI, or Foundry setups don't work.
- You need a local microphone; SSH and cloud sessions can't use it. (That's an environment prerequisite, not a reason to remote-control — your phone can do dictation itself.)
- In WSL you also need WSLg (included with WSL2 installed from the Microsoft Store); on WSL1 without WSLg, use native Windows instead.
- Recording uses a built-in native module; on Linux, if that fails to load, it falls back to `arecord` (ALSA utils) or SoX's `rec`, and errors out if neither exists.

WSL has one extra trap: WSLg routes audio through PulseAudio, not ALSA. Installing `sox` alone pulls in the ALSA backend, but WSL has no `/dev/snd` device, so it still can't record. Install the PulseAudio backend explicitly:

```bash
sudo apt install sox libsox-fmt-pulse
```

Like buying a microphone and still needing the right jack: install the tool, plug into the right port, and only then does `/voice` work.

## Codex remote: control your home Codex from the ChatGPT mobile app

OpenAI launched phone control for Codex in May 2026, and it works much like Claude's: turn on "Control this Mac or PC" in the desktop app, scan the QR code with the ChatGPT mobile app to pair, and from then on you can view every thread, approve commands, switch models, or start new tasks from your phone.

Codex setup has to start in the desktop app; the CLI and IDE extension can't initiate pairing. The [official docs](https://developers.openai.com/codex/remote-connections) also note that if the computer sleeps, loses network, or closes the app, remote access stops — which is why there's a setting to prevent sleep while plugged in with remote access on.

### What you can do from your phone, and what to watch for

Once Codex remote is connected, your phone shows the terminal output, screenshots, code diffs, and test results sent back from the computer. You can also add instructions, switch models, and approve or reject actions Codex wants to run.

Phone screens are small, so before approving, check three things: which computer, which project, and the full command. For irreversible actions like mass deletions, deployments, or permission changes, it's better to confirm back at the computer.

Codex adds an SSH mode: the desktop app can connect to another host and let Codex read files and run commands there. OpenAI advises against exposing the service directly on a public network and recommends a VPN or private networking tool for access from outside. That's where Tailscale comes in.

## Tailscale: not an AI feature, but a private network for your devices

Tailscale is a VPN tool that connects your computer, phone, NAS, and home machines into one private network. Think of Tailscale as a private hallway only your household has keys to — people outside can't even see which rooms are inside.

Its advantage is in the "connecting back" itself:

- **No port forwarding, no static IP**: traditionally, reaching home from outside means opening ports on your router and dealing with a changing home IP. With Tailscale installed and signed in on both ends, devices find each other.
- **Nothing exposed to the public internet**: your machines don't have to offer services for the whole world to scan; only devices in your private network can reach them.
- **Outside feels like the same LAN**: connect back to a home or office machine to run an agent, log in over SSH, or view a locally hosted service, as if you were on the network next to that machine.

In the AI era, Tailscale's real value goes one layer further: it forms a private LAN that turns your agents into a team. If you use Muse, Claude Code, and Codex at the same time and they share one private network, they can call, delegate to, and hand off to each other instead of each being trapped in its own tool. The most practical benefit is spreading quota across tools: when Claude Code runs out, switch to Codex and keep going; let one agent be the brain that plans and another be the hands that execute; send heavy work back to your local machine and leave long-running monitoring to the cloud. Once your tools can find each other, a single tool's quota and capability ceiling stops being your ceiling.

That's why I call assembling your own agent team a hero skill for developers in the AI era: the point isn't mastering one tool, it's getting multiple agents to divide the work on one private network. Tailscale is the net that makes the team possible.

How it differs from the other two: Tailscale is the network layer and isn't tied to one tool — Claude Code, Codex CLI, Gemini CLI, even your own self-hosted sites all use the same path. Remote Control serves a single tool's session, but it's one QR code scan with a formatted conversation UI on your phone. Versus cloud agents, what you reach through Tailscale still lives on your own machines under your control; the cost is that the computer still has to be on and you do the setup yourself (install, sign in, configure SSH — no step-by-step here).

Before the official Remote Control existed, many developers coded from their phones like this: Claude Code runs on the home computer, Tailscale handles the connection, the phone runs an SSH app (Termius is common on iOS, Termux on Android), and `tmux` keeps the session alive after a disconnect. `SSH` is a way to log in to another computer remotely with text commands; `tmux` keeps a terminal window alive after you leave. Typing terminal commands on a small phone screen is a worse experience than Remote Control's app UI — that's the trade-off.

There are also third-party phone apps like Happy Coder. They also connect back to Claude Code on your computer, so the computer still has to be on.

## Cloud agents: the AI works on someone else's computer, so yours can shut down

A cloud agent means the AI runs on the vendor's cloud virtual machine, and you just give instructions from your phone or a browser. [Muse](https://about.fb.com/newsroom/introducing-muse-personal-ai-agent/), launched by Meta in September 2026, is one of these: everyone gets a dedicated cloud VM, and Muse keeps working on long tasks after you close the app, checking back with you before sending an email or making a payment.

The cloud versions engineers use most are Claude Code on the web and Codex cloud: the AI clones your GitHub repo into a cloud environment, makes changes, and opens a PR for you to review. Claude's docs draw the line this way: cloud sessions run on cloud infrastructure, while Remote Control sessions run directly on your machine.

Other common cloud options:

- **Claude Code cloud scheduled tasks**: type `/schedule` in Claude Code to run a task on a schedule in Anthropic's cloud. The [official docs](https://code.claude.com/docs/en/web-scheduled-tasks) say it keeps running even when your computer is off. Scheduled runs work on a fresh copy of the repo, not the half-finished files on your computer.
- **Google Antigravity Remote Agents**: switch Antigravity's runtime from "This Computer" to "Remote," and tasks run in a Google-managed cloud environment, continuing even when your laptop sleeps or the browser closes ([official docs](https://antigravity.google/docs/remote-agents)). It's currently limited to personal Google AI Pro and Ultra accounts.

Cloud agents have clear benefits and costs:

- **Benefits**: your computer can shut down, you can run several tasks in parallel, and closing a laptop lid doesn't break anything.
- **Costs**: no access to what's on your computer. Your local database, logged-in browser, configured dev environment, and unpushed files are invisible to the cloud unless you set them up or grant access separately.

## Does leaving the computer on hurt the battery or waste power?

Leaving the computer on is the most common objection to Remote Control. After checking the data, my conclusion: power use depends heavily on the kind of computer, and laptops need battery-protection settings.

**Power use varies a lot by machine.** Apple's published [Mac mini M4 specs](https://support.apple.com/103253) list about 4 W at idle; running 24 hours a day for a month is 4 × 24 × 30 = 2,880 Wh — under 3 kWh. A typical desktop idles at roughly 50–100 W, and a [gaming desktop idles around 60 W](https://the-gadgeteer.com/2026/12/04/how-much-electricity-does-a-gaming-pc-use/). At 60 W, a month is 60 × 24 × 30 = 43,200 Wh, about 43 kWh.

**In electricity costs.** At Taiwan Power's non-summer residential rate of NT$2.26 per kWh for the 121–330 kWh tier ([TVBS summary](https://news.tvbs.com.tw/life/3201267)), 43 kWh is about NT$98 a month, or roughly NT$1,200 a year — more if your household is already in a higher tier. Power draw is higher still while the AI is working. A low-power mini PC is barely worth worrying about, but a typical desktop left on 24/7 adds up to a noticeable bill over a year.

**For laptop batteries, the key is not sitting at 100%.** Lithium batteries age faster when kept full for long periods. macOS Optimized Battery Charging learns your habits and holds charge around 80%, and Apple silicon Macs on macOS Tahoe 26.4 or later also get a fixed Charge Limit setting ([Apple's explanation](https://support.apple.com/102338)). If a laptop will stay plugged in as a remote host, turn the charge limit on.

**The real cost is flexibility.** Keeping the computer on means you can't close the laptop and take it with you, and on a long trip you have to worry about power or network outages at home. That's where cloud agents truly win.

## FAQ

### Can I shut down my computer while using Remote Control?

No. With Remote Control, the AI runs on your own computer, so if the computer shuts down or the `claude` process quits, your phone can't reach it. If you need work to continue with the computer off, use a cloud option like Claude Code on the web or cloud scheduled tasks.

### What should I do if Remote Control disconnects?

First check that the computer is on and online. After a laptop sleeps or the network briefly drops, it reconnects automatically once the computer is back online. If the `claude` process has ended or the connection timed out, run `claude remote-control` again on the computer, or type `/rc` in the session.

### Do I still need Tailscale if I have Remote Control?

Not if you only use Claude Code or Codex. Both Remote Control and Codex remote relay through the vendor's servers, so you don't need to open ports or set up a VPN. Tailscale suits people who want other CLI tools or need to reach other services at home.

### Will keeping a laptop plugged in as a remote host ruin the battery?

Staying at 100% for long periods ages the battery faster, but settings can prevent it. On a Mac, turn on Optimized Battery Charging; with Apple silicon and macOS Tahoe 26.4 or later, you can set a charge limit directly.

### Is Muse the same as Claude Code on the web?

Both are cloud agents, but they serve different purposes. Muse is a personal assistant for everyday tasks (email, shopping, organizing information), while Claude Code on the web is a coding tool that changes GitHub projects in the cloud.


## Appendix: setup steps

Read only the part for the approach you picked; each is just a few simple steps, not a full tutorial.

### How to turn on Claude Code Remote Control

1. Update Claude Code to the latest version, type `/login` in the terminal, and sign in with your claude.ai account.
2. For a new session, run `claude --remote-control`; for a session that's already running, type `/rc`.
3. A URL and QR code appear. Scan it with the Claude mobile app, or open the Code tab in the Claude app — online local sessions show a computer icon with a green dot. Tap one to pick it up.
4. To turn on remote access for every session automatically, enable "Enable Remote Control for all sessions" in `/config`.

The Code tab in the Claude desktop app and the VS Code extension also support `/rc`, and their settings have the same default-on option. Once connected, your phone shows the same conversation as your computer. Reply on your phone and Claude Code on your computer carries on.

### How to turn on Codex remote

1. Update both devices: the Codex desktop app on your computer (macOS or Windows) and the ChatGPT app on your phone (iOS or Android).
2. In the desktop app, go to Settings → Connections → Control this Mac or PC, click Set up, and approve remote access.
3. Scan the QR code on screen with the ChatGPT mobile app and sign in to the same account.
4. Once paired, the computer shows up under Codex in the ChatGPT mobile app. It's a good idea to also turn on the option to prevent sleep while plugged in.

If you use a company ChatGPT workspace account, your admin may need to enable Remote Control access first. Each phone has to be paired with each computer separately, and OpenAI recommends pairing only devices you own and trust.

### How to start with a cloud agent

No setup on your own computer — pick a service, sign in, and hand off work:

1. Pick a service: a personal agent like Muse for everyday tasks; Claude Code on the web or Codex cloud for coding.
2. Sign in with your account and grant access to what it needs (for example a GitHub repo or your mailbox); it can't see anything you haven't granted.
3. Hand off the task. For recurring work, use its scheduling feature — it runs even with your computer off.

### How to add devices to Tailscale

1. Install Tailscale on each device you want to reach (computer, phone, NAS).
2. Sign in with the same account on each one; the devices appear in the same private network.
3. From outside, connect back using the address Tailscale assigns, as if on the same LAN. To run an agent or SSH, that machine still has to be on.

---

No tool is more advanced than the others — the only difference is which computer the AI uses. If you want AI to automate your daily work but aren't sure which approach fits, feel free to reach out through the [contact page](/en/contact/).
