---
title: "What Is MCP? How AI Connects to Your Tools and Data"
description: "MCP is the open standard linking AI to tools and data. What an MCP server does and how to add one in Claude Code."
pubDate: 2026-12-24
cover: /images/mcp-server-guide-cover-en.webp
tags: [Claude Code, AI Agent, Developer Tools]
draft: false
---

**MCP (Model Context Protocol) is an open standard for connecting AI to outside tools and data. Think of it as a power-outlet spec: AI apps and tools that support the same spec can plug into each other without custom work for every pair. For most people, the practical benefit is letting AI look up your own information, such as work files, orders, or your calendar.**

![What is MCP: Max plugging a connector into an MCP panel linked to file, calendar, mail, and database tools](/images/mcp-server-guide-cover-en.webp)

Many people first hear about MCP and assume it is one company's proprietary feature. In fact, Anthropic proposed and open-sourced MCP in late 2024, and Claude, ChatGPT, Codex, Gemini, and other mainstream AI tools now support it — it has become the ecosystem's common language. This post explains in plain terms what MCP is, what an MCP server does, how it differs from the Gmail connection you already use, and finally walks through adding an MCP server in Claude Code.

## The new-employee analogy: badge plus tool cabinet

Think of AI as a very smart new employee. No matter how smart, without a badge they cannot enter the office, and without the tool-cabinet key they cannot get work done — they can only sit in the meeting room and chat. That is like AI with no tool connections: lots of knowledge, but no access to your files, your orders, or your calendar.

MCP is the badge and tool-cabinet key the company issues to that employee, with a spec shared across the whole industry. When AI connects to an MCP server, it gains a new badge: connect a filesystem server and it can read and write the folder you specify; connect a database server and it can query your orders; connect a government open-data server and it can look up regulations and procurement tenders.

The key phrase is "shared spec." Before, every AI needed custom integration work for every service: N AIs times M services meant N×M integrations. MCP standardizes the interface, so a service builds one MCP server and MCP-capable AI apps can reuse the same connection method. N×M becomes N+M. Which features you actually get still depends on each AI app and the access you grant.

## What is an MCP server? A program that gives AI its tools

An MCP server is a program that provides tools or data following the MCP spec. You can run one on your own computer or connect to one someone else hosts. A server usually offers several tools built around one service. Common examples:

| MCP server | What it handles | Example |
| --- | --- | --- |
| Filesystem | Read/write a folder you specify | Official filesystem server |
| GitHub | Read/write code repos, open issues | Official GitHub server |
| Taiwan open data | Regulations, procurement, real-estate prices | Twinkle Hub |
| Database | Query orders and customer data | Official servers per database |
| Browser | Open pages, extract content | fetch, Playwright-style servers |

The connection flow is intuitive: after connecting, the AI asks the server "what tools do you have," the server returns its tool list, and the AI knows what new abilities it has and when to use them — like the list of systems a new employee is allowed to use.

MCP servers come in two shapes. One is a program running on your own computer (stdio), such as the filesystem server: you give it a folder path and this server only accesses files inside that folder. The other is a remote service on the internet (HTTP), such as Twinkle Hub or GitHub: once you sign in or add an API key (a secret that identifies you to the service), the AI queries data with your permissions.

## How it differs from Gmail and Calendar connections

You may already use AI connected to Gmail, Google Calendar, or Notion and wonder if this is the same thing. At the core, yes: both are AI connecting to someone else's service to read and write data. The difference is who packaged it and how you connect.

Platform-packaged connections (such as authorizing Gmail inside ChatGPT or a [cloud agent like Muse](/en/blog/remote-control-vs-cloud-agent/)) hide the technical details, but the platform decides what you can connect and how. MCP is an open standard anyone can build a server for: your company's internal system, your own database, Taiwan's government open data — package it as an MCP server and your AI can connect, without waiting for a platform to build it for you.

In short, platform connections are outlets someone wired for you; MCP is the outlet spec itself. Learning MCP means you decide what your AI connects to, which is the key step in putting AI into your own workflow.

## Hands-on: add an MCP server in Claude Code

This walkthrough uses macOS and the official filesystem server, which needs no extra account or API key and is good for a first try. Before you start, install and sign in to Claude Code, and install Node.js so `npx` can download and start the example server. Claude Code MCP commands run in your regular terminal, not inside the `claude` conversation.

Step one: pick a folder (this example uses `~/notes`; if you do not have one, run `mkdir ~/notes` and drop in a text file or two), then add the server in your terminal. Everything after `--` is the command that starts the server, and the path at the end is the folder this server may access. That limit applies only to the filesystem server. Claude Code has its own tools for reading and writing files, with separate permissions. For a first try, use test files with no personal data:

```bash
claude mcp add filesystem -- npx -y @modelcontextprotocol/server-filesystem ~/notes
```

Step two: confirm it connected:

```bash
claude mcp list
```

Seeing `filesystem` listed as Connected means the setup worked. On the first run, `npx` needs to download the package and may take a few seconds; if the first check shows a failed connection, run `claude mcp list` again before debugging.

![Illustration of the commands for adding the filesystem MCP server in Claude Code and the tool list after connecting](../../assets/blog/mcp-server-guide/01-filesystem-connected.png)

Step three: start `claude` in the same folder (a server added this way works only in the project folder where you ran the command) and ask in plain words: "Use the filesystem tools to list the files in the notes folder and tell me what each file is about." The AI calls the server's `list_directory` and `read_text_file` tools itself; you do not need to memorize tool names.

Remote MCP servers handle authorization in different ways. Twinkle Hub, a Taiwan open-data service, requires an API key when you set it up manually in Claude Code; sign in to its [official docs](https://hub.twinkleai.tw/zh-TW/docs?aud=claude) to see the exact command. Keep your API key private, and never paste it into a public post or screenshot.

## Latest development: servers can now ship an instruction manual

The MCP ecosystem recently grew a step: Claude Code's "Skills from MCP servers" is now available. Before, an MCP server only provided tools and the AI had to figure out how to combine them. Now a server can also ship a skill — like an instruction manual inside the tool cabinet that says "the standard procedure for this job is these five steps." Tools and know-how are delivered together, so you no longer have to assemble prompts and checklists every time.

Mind the version requirements: using skills from MCP servers requires Claude Code v2.1.331 or later, and skills from claude.ai connectors require v2.1.347 or later ([official skills docs](https://code.claude.com/docs/en/skills)). They are on by default for individual Pro and Max plans. On Team and Enterprise plans they are currently off until an admin enables them, with default-on planned for January 21, 2027 ([official MCP docs](https://code.claude.com/docs/en/mcp)).

As for connectors that actually ship skills today, [Anthropic's announcement](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) gives three examples: Shopify's skill teaches Claude to design and update a merchant's store end to end; HubSpot's skill teaches Claude to onboard new customers and get them set up; Atlassian's skill teaches Claude to draw on a company's project context for analysis. Carta's equity-issuance skill is still marked coming soon.

Using them takes nothing extra to learn: connect the service in claude.ai connectors, or add the server in Claude Code, then type `/` or `/skills` in Claude Code to see the skill list. Skills are named `server:skill`, and connector skills get a prefix, such as `claude_ai_Docs:pdf`. You can also open each server's page in `/mcp` and use View skills to see what it brings. You do not need to memorize skill names; Claude asks to load one when the task calls for it, and in manual approval mode you see a prompt first.

Take Shopify. With tools alone, Claude can look up products, change prices, and create pages, but it has to work out the order itself or have you spell it out. When Shopify ships a skill, Claude also gets guidance on designing and updating a store. Before you open for business, still check product prices, shipping, taxes, and payment settings yourself.

Two gotchas to know upfront. First, MCP skills ignore some local-skill features, including `allowed-tools`, `hooks`, `!` commands, and `@` file references, so a local skill you wrote cannot be moved onto a server unchanged. Second, the skill content comes from the server — someone else is telling your AI how to work — so only connect servers you trust, never unknown ones.

## FAQ

### Is MCP safe? Will AI mess with my data?

You control the permissions. The filesystem server only accesses the folder you specify, but Claude Code's own file tools are not bound by that limit; they ask according to your permission settings. Remote services that need an account require you to sign in or add an API key. The real risk is connecting an untrusted server: its tool descriptions and skills could carry malicious instructions, so only connect official or trusted sources.

### Is MCP free?

The MCP protocol itself is free and open source. Costs come from the two ends: your AI tool subscription (Claude Code requires a paid plan or pay-as-you-go API billing) and any service fees from specific MCP servers (such as premium data plans). Official example servers and many open-data servers are free, but Claude Code usage still counts against your plan.

### I don't write code. Can I still use MCP?

Yes. Once Claude Code and Node.js are installed, connecting is usually one copied command, and after that you direct the AI in plain words — you never need to write a server yourself. Custom needs, like connecting AI to an internal company system, are where an engineer packages that system as an MCP server. If you are not sure what to hand to AI, start with a task you repeat every week, such as quotes: [Will AI Take Your Job?](/en/blog/vocational-skill-plus-ai/) has an example.

### How is MCP different from plugins and APIs?

An API is an interface for programs to call, with a different format per provider that AI must adapt to one by one. MCP is a unified interface designed for AI: once connected, the AI can ask the server which tools it has and how each one works, so no integration logic needs to be hard-coded in advance. Plugins are usually tied to one platform; an MCP server can work with different AI apps.

Want to connect AI into your real workflow, or learn to build your own automation helpers with Claude Code? [Get in touch](/en/contact/) — happy to explain course and coaching options before you decide anything.
