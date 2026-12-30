---
title: "Muse vs. Remote Control: What Runs With Your PC Off?"
description: "Muse keeps running with your computer off. Phone remote control for Claude Code or Codex needs it on. Choose by task."
pubDate: 2026-12-13
updatedDate: 2026-12-15
cover: /images/remote-control-vs-cloud-agent-cover-en.webp
tags: [Claude Code, AI Agent, Developer Tools, Vibe Coding]
---

**With your computer off, Muse can still organize the booking emails you've authorized it to read. To continue a local Claude Code or Codex session from your phone, you need to leave the computer running that session on.**

When I'm away from my desk, most tasks go to Muse. I only pick up a session with Remote Control or Codex remote when my computer happens to be on and the task needs my local setup. Someone once asked me: "If your phone can already connect back to your own computer, why do you need an AI agent like Meta's Muse?" It's a fair question, and it gets at the real difference: the two handle different jobs.

When I’m out, I ask two questions. Where is the AI doing the work? How will I connect to it?

Muse runs in the cloud. Remote Control lets me pick up a local Claude Code session from my phone. Tailscale connects devices on a private network, so I can pair it with SSH to run Claude Code on my home computer. Remote Control works without Tailscale.

## What Muse Can Do With Your Computer Off

A cloud agent means the AI runs on the vendor's cloud virtual machine, and you give instructions from your phone or a browser. [Muse](https://about.fb.com/newsroom/introducing-muse-personal-ai-agent/), launched by Meta in September 2026, is one of these: everyone gets a dedicated cloud VM, and Muse keeps working on long tasks after you close the app, checking back with you before sending an email or making a payment.

Cloud agents have clear benefits and costs:

- **Benefits**: your computer can shut down, you can run several tasks in parallel, and closing a laptop lid doesn't break anything.
- **Costs**: no access to what's on your computer. Your local database, logged-in browser, configured dev environment, and unpushed files are invisible to the cloud unless you set them up or grant access separately.

### Away From My Desk, the New Blog Post Goes Live

The best part of using Muse is that I can just say an idea out loud. When I'm away from my desk and think of a blog topic, I describe the direction I want to take into my phone. Muse gathers the material, writes the post, and publishes it to my blog. Once it's done, I open the site on my phone and the new post is already there, without waiting to get home and turn on my computer.

Changing the project works the same way. Muse has its own cloud VM. As long as I've given it access to the project and set up deploy permissions in advance, and the change doesn't need any files that exist only on my computer, I can tell it what to change, and it finishes the edit and deploys it in the cloud. Then I refresh the page on my phone and see the result right away.

### Signing in to Muse with a secondary account: is my main inbox safe?

**It depends on which inbox you connect to Muse.** Even if you sign in to Muse with a secondary account, if you later connect your main inbox, Muse can still read that inbox's mail within the permissions you grant.

Say you only want Muse to sort booking confirmation emails. You can either create a separate inbox or use an existing secondary one, connect only that inbox, and forward the few emails you need. Before forwarding, delete any unnecessary personal details, because Muse can still see the forwarded content.

Per [Meta's announcement](https://about.fb.com/newsroom/introducing-muse-personal-ai-agent/), you can let Muse only read email, or authorize it to send on your behalf. To sort booking dates and hotel addresses, read-only access is enough.

## Muse, Claude Code, and Codex in One Table: Which Ones Need Your Computer On

Claude Code and Codex also offer cloud execution, but this comparison covers what I actually use day to day: controlling my local machine from my phone versus Muse.

| Approach | Where the AI runs | Must your computer stay on? | Best for |
| --- | --- | --- | --- |
| Muse (cloud agent) | The vendor's cloud VM | No | People whose computer is often off, who run many tasks in parallel, or who aren't engineers |
| Claude Code Remote Control | Your own computer | Yes, and the `claude` process must keep running | Developers already using Claude Code |
| Codex remote (ChatGPT app) | Your own computer, or a host you reach over SSH | Yes — it disconnects if the computer sleeps or the app closes | Developers already using the Codex app |
## How to Choose: Does the Task Need Something on Your Computer?

Ask one question first: does the task need something on your computer? If not, hand it to the cloud. If so, consider a local approach. I don't want my computer running all the time, which is why I mostly use Muse. When I'm away from home, a computer left plugged in still makes me uneasy, and the electricity adds up month after month.

### When you need a cloud agent like Muse

- **It must run with your computer off**: if you have one laptop you carry around and close to sleep, no remote can reach a shut-down machine; a cloud agent doesn't care.
- **Handing off things unrelated to your machine, from anywhere**: email, organizing information, looking things up — everyday and work errands that don't need your local files, assigned the moment you think of them.
- **Scheduling and monitoring**: periodic checks, watching something over a long stretch, or running several tasks in parallel, without keeping a home computer on for it.
- **You don't want to think about whether the computer is on**: no worrying about outages, network drops, or battery — that's the cloud's biggest relief.

### When you'd want Remote Control

- **The files and project are local**: a half-finished project, unpushed files, a local database — painful to move to the cloud, so let the AI keep working in place.
- **You need logged-in state and your local tool environment**: private packages, logged-in accounts, or [MCP](/en/blog/mcp-server-guide/) settings that the cloud can't see.
- **You've stepped away but the computer is on, and you want to continue the local session**: hand off a long task (refactors, test runs, batch edits), and when the AI needs you to tap "allow" halfway through, approve it from your phone; while commuting or waiting in line, check which files changed and whether tests passed, and reply with a fix.
- **You don't want the whole project in the cloud**: code and keys execute on your own computer (though the conversation transcript still syncs to the vendor's servers).
- **You already have an always-on machine**: a low-power Mac mini or NAS is on 24/7 anyway, so running an AI on it costs almost nothing extra.

## Claude Code Remote Control: Your Phone Is the Remote for Claude Code

Claude Code Remote Control lets you pick up a Claude Code session running on your computer from the Claude mobile app or a browser. Run `claude remote-control` in the terminal (or type `/rc` inside a session), and a URL and QR code appear. Scan it with your phone and you're connected.

Remote Control works like a TV and its remote: the TV has to be plugged in and switched on for the remote to do anything. Unplug it, and pressing buttons won't help. From your phone you can send Claude Code instructions, check progress, and approve the actions it wants to run. It doesn't let you control your whole desktop.

The [official docs](https://code.claude.com/docs/en/remote-control) are clear that code execution and file access stay on your machine, so your computer has to stay on and the `claude` process has to keep running. If your laptop sleeps or the network drops, it reconnects automatically when the machine comes back online.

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

Codex adds an SSH mode: the desktop app can connect to another host and let Codex read files and run commands there. OpenAI advises against exposing the service directly on a public network and recommends a VPN or private networking tool for access from outside. Tailscale fills that gap.

## Muse Changed the Site. How Do You Check It on Your Phone With Tailscale First?

Before, I always ran web changes and new features through localhost on my computer and only pushed once they passed. With Muse making the changes, that habit stays the same: before they go live, I still want to tap through them on my phone. For example, if Muse adds an "Enroll in Course" button to the homepage, I want to check whether a menu covers it when I scroll on my phone.

Suppose Muse runs the preview inside its cloud VM, at `localhost:4321` on that VM. (This is a hypothetical example, not Muse's default.) That `localhost` exists only inside the VM. On my phone, `localhost` means the phone itself, and my computer can't reach the VM's `localhost` either.

[Tailscale's write-up on Meta's Muse integration](https://tailscale.com/blog/meta-muse-ai-agent-tailscale) says the official built-in integration only lets Muse connect outbound, so my phone can't connect directly into the Muse VM.

One approach: I can authorize Muse to SSH into another preview host that's already powered on, either a VPS I rent or the Mac at home. Muse runs the preview there, and [Tailscale Serve](https://tailscale.com/kb/1312/serve) gives me a private address that only approved devices can open. Port 4321 stays bound to the host itself and isn't exposed publicly; the phone connects to that private address.

Suppose I'm out and tell Muse by phone: "Add an 'Enroll in Course' button to the homepage. Don't deploy yet, and send me a private link." Muse makes the change on the preview host, starts the preview, and sends back a private HTTPS address that only my tailnet devices can open. I open it on my phone, scroll down, and find that a menu covers the button, so I reply: "Move the button up, and leave more space underneath." Once Muse updates it, I refresh, confirm it looks right, and only then authorize it to go live. That's the point of Tailscale here: I can tap the real button on a real phone before deploying, while visitors still see the old version.

The preview host can be a VPS you rent, so your home Mac can be off. If you use your home Mac as the preview host, it has to stay awake.

### A DIY Agent Setup: One Button, Two Machines

Suppose the same "Enroll in Course" button needs a change, and I build a small agent setup myself to handle it. Claude Code reads the code on one machine, works out the fix, and names a branch. It passes the plan and branch name to Codex on another machine through a task interface I've configured and authorized. Codex makes the change on that branch, runs the tests, and sends the results back through the same interface for Claude Code to review.

Each side bills to its own account or deducts from its own quota. On the same task, both Claude Code and Codex quotas can be put to use, but tokens never pass between them, and neither side hands over its keys. Tailscale only handles the network path: it doesn't merge quotas or hand off tasks. The task interface is yours to design. Decide in advance who can submit tasks, who can pick them up, which files can be read or written, and which commands can run.

### Comparison: Tailscale, Remote Control, and Cloud Agents

Tailscale is the network layer and isn't tied to one tool. Claude Code, Codex CLI, Gemini CLI, and your own self-hosted sites can all use the same path. Remote Control serves a single tool's session, but one QR code scan is enough and the phone shows a formatted conversation UI. Compared with cloud agents, what you reach through Tailscale still lives on your own machines under your control. The cost is that the computer has to stay on, and you do the setup yourself (steps in the note at the end).

There are also third-party phone apps like Happy Coder. They also connect back to Claude Code on your computer, so the computer still has to be on.

## Does leaving the computer on hurt the battery or waste power?

Leaving the computer on is the most common objection to Remote Control. After checking the data, my conclusion: power use depends heavily on the kind of computer, and laptops need battery-protection settings.

**Power use varies a lot by machine.** Apple's published [Mac mini M4 specs](https://support.apple.com/103253) list about 4 W at idle; running 24 hours a day for a month is 4 × 24 × 30 = 2,880 Wh — under 3 kWh. A typical desktop idles at roughly 50–100 W, and a [gaming desktop idles around 60 W](https://the-gadgeteer.com/2026/12/04/how-much-electricity-does-a-gaming-pc-use/). At 60 W, a month is 60 × 24 × 30 = 43,200 Wh, about 43 kWh.

**In electricity costs.** At Taiwan Power's non-summer residential rate of NT$2.26 per kWh for the 121–330 kWh tier ([TVBS summary](https://news.tvbs.com.tw/life/3201267)), 43 kWh is about NT$98 a month, or roughly NT$1,200 a year — more if your household is already in a higher tier. Power draw is higher still while the AI is working. A low-power mini PC is barely worth worrying about, but a typical desktop left on 24/7 adds up to a noticeable bill over a year.

**For laptop batteries, the key is not sitting at 100%.** Lithium batteries age faster when kept full for long periods. macOS Optimized Battery Charging learns your habits and holds charge around 80%, and Apple silicon Macs on macOS Tahoe 26.4 or later also get a fixed Charge Limit setting ([Apple's explanation](https://support.apple.com/102338)). If a laptop will stay plugged in as a remote host, turn the charge limit on.

**The real cost is flexibility.** Keeping the computer on means you can't close the laptop and take it with you, and on a long trip you have to worry about power or network outages at home. That's where cloud agents truly win.

## FAQ

### Can I shut down my computer while using Remote Control?

No. With Remote Control, the AI runs on your own computer, so if the computer shuts down or the `claude` process quits, your phone can't reach it. If you need work to keep running with the computer off, hand it to a cloud agent like Muse.

### What should I do if Remote Control disconnects?

First check that the computer is on and online. After a laptop sleeps or the network briefly drops, it reconnects automatically once the computer is back online. If the `claude` process has ended or the connection timed out, run `claude remote-control` again on the computer, or type `/rc` in the session.

### Do I still need Tailscale if I have Remote Control?

Not if you only use Claude Code or Codex. Both Remote Control and Codex remote relay through the vendor's servers, so you don't need to open ports or set up a VPN. Tailscale becomes useful if you want other CLI tools, need to reach other services at home, or want to preview a dev server on your computer from your phone.

### Why can't I see my computer's site at localhost:4321 on my phone?

Because `localhost` on your phone means the phone itself. One way to see your computer's site on your phone is to share it with Tailscale Serve: put both devices on the same Tailscale network, then open the private address Serve gives you on your phone. Details are in the note at the end.

### Will keeping a laptop plugged in as a remote host ruin the battery?

Staying at 100% for long periods ages the battery faster, but settings can prevent it. On a Mac, turn on Optimized Battery Charging; with Apple silicon and macOS Tahoe 26.4 or later, you can set a charge limit directly.

## Appendix: setup steps

Read only the part for the approach you picked; each is just a few simple steps, not a full tutorial.

### How to use Muse to organize booking emails

No setup on your own computer — sign in and hand off the task:

1. Sign in to Muse with a secondary account, and authorize it to read only the mailbox that holds your booking confirmations.
2. Forward the booking confirmation emails you need to that mailbox, deleting any unnecessary personal details first.
3. Hand off the task, such as "Sort booking dates and hotel addresses." It keeps working in the cloud, even with your computer off.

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

---

The test is whether the task needs something on your computer, and whether you can live with it staying on. Hand booking confirmation emails to Muse, and keep your unpushed project on Remote Control. No tool is more advanced than the others — the only difference is which computer the AI uses. If you want AI to automate your daily work but aren't sure which approach fits, feel free to reach out through the [contact page](/en/contact/).

## Note: Previewing Muse's Changes on Your Phone with Tailscale

This covers the key setup points, not a full tutorial. Do the first-time setup once; for each preview, follow the steps under "Each preview."

### First-time setup

1. **Put devices on the same tailnet**: install Tailscale on your phone and on the dedicated host (a VPS or a Mac), and sign in with the same account. The devices then appear on the same private network.
2. **Add a separate Tailscale connector for Muse**: in Muse, add a Tailscale connector, and approve the first connection on screen.
3. **Set up a restricted SSH account on the host**: create a non-admin account used only by Muse. Use key-based login, turn off password login, limit access to the project directory, and don't grant `sudo`. `tailscale serve` should be run by the host owner, or set up in advance as a restricted operation, so Muse doesn't get admin rights.
4. **Prepare project dependencies and a separate branch**: clone the project on the host and run `npm ci`. Muse's changes always go to a separate branch (for example, `preview/...`), never directly to `main`.
5. **Tighten ACLs**: Tailscale's default access controls (ACLs) usually allow everything, so check your existing rules first. For this preview host, keep only two rules: Muse's connection can reach the host's SSH (port 22), and approved phones can reach the host's Serve HTTPS (port 443). Block everything else, including port 4321, so the preview is reachable only through Serve. Only check for overlapping permissions and minimal access on this preview host; leave unrelated existing rules and management connections alone.

### Each preview

1. **SSH into the host and pick the branch**: run the following in the project directory. The branch and content should match the change you want to check. This example assumes `preview/muse-homepage-cards` already exists and contains this redesign. If it doesn't, first create a separate branch from the base branch you specify and finish the change there.

```bash
cd ~/site                                   # project directory
git fetch origin
git switch preview/muse-homepage-cards      # the branch to check
npm ci                                      # only needed when dependencies changed
npx astro dev --background --host 127.0.0.1 --port 4321
npx astro dev status                        # confirm port 4321 is running
```

2. **Check port 443, then share**:

```bash
tailscale serve status                      # confirm 443 isn't used by another service
tailscale serve --bg --https=443 4321       # the first run prompts you to enable HTTPS; follow the prompt
```

3. **Get the URL and check on your phone**: Muse sends back the private HTTPS address shown by `tailscale serve status`. Open it on your phone and check the buttons, the layout, and anything that's covered. If it's not right, ask Muse to adjust, and refresh after it's updated.
4. **If Astro rejects the host name**: if the page says the host isn't allowed, stop the dev server first, then add `--allowed-hosts` with only the full, actual host name. Don't use wildcards:

```bash
npx astro dev stop
npx astro dev --background --host 127.0.0.1 --port 4321 --allowed-hosts mac-mini.example-tailnet.ts.net
```

5. **Clean up**: once you've finished checking, stop only this share and the dev server:

```bash
tailscale serve --https=443 4321 off
npx astro dev stop
```

Deploying to the live site is a separate step that needs its own confirmation. For Serve details, see the [official docs](https://tailscale.com/kb/1312/serve), and for exact flags, the [tailscale serve CLI reference](https://tailscale.com/docs/reference/tailscale-cli/serve).
