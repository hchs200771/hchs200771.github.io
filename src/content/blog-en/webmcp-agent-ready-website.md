---
title: "After GEO, Your Website Should Let AI Operate It: What WebMCP Is"
description: "WebMCP is a W3C draft browser API that lets a website register search, favorites, and checkout as tools an AI agent can call directly — no screenshot guessing. How it relates to SEO and GEO, Shopify's test numbers, and where support stands today."
pubDate: 2026-12-13
cover: /images/webmcp-agent-ready-website-cover-en.webp
tags: [SEO, AEO, AI Agent, Website Management]
draft: false
---

**SEO gets Google to find your website. GEO gets AI to understand and cite it when answering questions. WebMCP goes one step further: it lets an AI agent actually operate your website. WebMCP is a draft browser API being developed at the W3C. Your site registers what it can do — search, save to favorites, check out — as a list of tools, and the AI in the browser calls them directly instead of squinting at screenshots and guessing where the button is.**

Let me be upfront about the current state: WebMCP is not a finished standard yet, and Chrome requires an experimental flag to use it. This is the layout phase, not the mainstream phase. This post summarizes Kuro Hsu's WebConf Taiwan 2026 talk, "Building Agent-Ready Websites with WebMCP," plus Shopify's published test results, to help you decide what your site should do now — and what can wait.

![After GEO, let AI operate your website: a small robot assistant tapping Search, Favorite, and Checkout tool buttons on a website panel](/images/webmcp-agent-ready-website-cover-en.webp)

## SEO, GEO, and WebMCP each do a different job

The three terms blur together easily. Think of a customer walking into a shop:

| Approach | In plain words | Problem it solves |
| --- | --- | --- |
| SEO | Your shop shows up on the map and in search results | Google can find you |
| GEO / AEO | The clerk (AI) can describe what makes you good | AI cites you in answers |
| WebMCP | You hand the AI a service menu | AI gets things done for the customer |

GEO and AEO are two names for the same idea: making sure ChatGPT, Gemini, and similar AIs can read your site and are willing to mention it. I covered the fundamentals in the [SEO/AEO checklist](/en/blog/seo-aeo-checklist/), and how search intent works in [What Is Search Intent](/en/blog/search-intent/). WebMCP doesn't replace any of that. It is the next layer on top of the foundation: the AI doesn't just read your site, it can act on it.

## How AI uses websites today is honestly clumsy

You may have seen demos of an AI agent driving a browser: take a screenshot, look at the screen, guess which box is the search field, click, screenshot again to confirm. Kuro Hsu spelled out the cost in his talk:

- **Slow and expensive**: every step needs a screenshot for a vision model, round after round.
- **It misreads screens**: similar-looking buttons or a popup in the way, and the AI clicks the wrong thing.
- **Redesigns break it**: much automation hard-codes element positions (selectors). Rename a CSS class and it gets lost.
- **Some screens can't be read at all**: maps and drawing canvases have no text structure, so the AI is purely guessing.

It's like asking an assistant to buy something for you, but they can't use the service bell at the counter — they have to stand outside the glass door, look at the shelves, and point: "Probably that button, right?" It works, but slowly and with mistakes.

## What WebMCP is: your site hands over a tool list

WebMCP flips the approach. The website registers what it can do as tools with the browser. Each tool has a name, a description, a parameter format, and the function that actually runs. The AI agent in the browser gets the list, picks a tool, fills in the parameters, calls it, and the site reports the result back — "saved to favorites," for example.

I like Kuro Hsu's analogy: HTML and ARIA labels (for screen readers) were written for people and visually impaired users; WebMCP adds one more layer written for AI. And there's a division of labor worth keeping straight:

- **MCP**: the AI works "for" you on its own server. Your website isn't present.
- **WebMCP**: the AI works "with" you inside your browser tab, using the login state you already have.

Technically there are only four methods. Site owners don't need to memorize them — just the idea:

| Method | Used by | What it does |
| --- | --- | --- |
| `registerTool` | Website | Adds a tool to the list |
| `waitForToolsUntil` | Website | Tells the browser "wait until I've registered everything" |
| `getTools` | AI agent | Gets the currently available tools |
| `executeTool` | AI agent | Calls a tool and gets the result |

The key point: behind each tool runs the code your site already has. A search tool wraps the same function your search box uses — it's not a second implementation. The screen and the AI share one source of truth.

## Why e-commerce should care: Shopify's numbers

Concepts are cheap; numbers are better. Shopify Engineering published a test in December 2026: an AI agent shopping and checking out in the buyer's browser, switched from screen-watching to WebMCP tool calls —

- Checkout **2.7× faster** (10.3 seconds vs. 27.4 seconds watching the screen)
- **58% cheaper**
- **60 out of 60** runs succeeded (screen-watching managed 56/60)

For store owners, the real point isn't speed. It's that the customer stays in your shop. In an era where AI buys things for people, customers may never open your site at all. But if the AI completes checkout on your page, using tools you provide, the brand, the customer data, and the checkout flow all stay in your hands. Shopify provides the tools at the platform level and merchants change no code — a sign that big platforms are already positioning for this.

On the security side, I previously wrote about [Cloudflare e-commerce security settings](/en/blog/cloudflare-ecommerce-security/) — that's about keeping bad actors out. WebMCP is about deciding which doors to open for AI. You need to think about both together.

## Before opening doors: sort tools into three risk tiers

The fear with letting AI operate your site is that it clicks the wrong thing. The talk's framework sorts tools by risk, and site owners can borrow it directly to inventory their own features:

1. **Read-only**: search, lookups, lists. Nothing changes. Lowest risk — start here.
2. **Reversible writes**: add to favorites, fill a form draft (fill, don't submit). Mistakes can be undone.
3. **Needs the user's nod**: submit, pay, delete. The key design here: before the user confirms, this tool simply doesn't exist in the list, so the AI has no chance to call it. It appears only after confirmation.

Two security threats to plan for. First, **prompt injection**: text outsiders can write — comments, reviews — may hide instructions telling the AI to do something else, so tool results must clearly separate data from commands. Second, **third-party scripts impersonating tools**: ads and chat widgets run in the same page as your site, so in principle they could register fake tools to mislead the AI. The practical conclusion: high-risk actions must always be re-verified on the server, never trusted from the front end alone.

## The honest status: a draft, with a few early movers

- **The spec**: a W3C community group draft, not a formal standard. Details will change.
- **Chrome**: requires the WebMCP experimental flag in `chrome://flags`, with a matching DevTools panel. Regular users can't use it yet.
- **Already working**: Opera's built-in AI and the ChatGPT desktop app's built-in browser recognize tools a page registers.
- **Proof of interest**: OpenAI ran the WebMCP Challenge in 2026 — over 7,000 participants and nearly 2,500 entries. CodePen and Shopify have both publicly shipped support or test results.

So claiming "WebMCP is everywhere" today would be false. But "ignore it completely" is also wrong. Browsers and big platforms are moving this way; the right posture for site owners is to get the foundation solid and the feature inventory done, so you can plug in quickly when support lands.

## Three things site owners can do now

**First, finish the SEO/GEO fundamentals.** Before AI can operate your site, it has to find and understand it. Titles, structured data, content writing — work through the [SEO/AEO checklist](/en/blog/seo-aeo-checklist/) item by item. That matters more than rushing to write tools.

**Second, inventory your site's features by risk tier.** List them on paper: read-only lookups (stock checks, article search), reversible actions (favorites, add to cart), and needs-a-nod actions (checkout, form submission). That list is your future tool list. Think it through now; implementation later is mostly wrapping code you already have.

**Third, developers who want to experiment can start with the polyfill.** `@w3c/webmcp-polyfill` lets you register tools on your own site and see what the list looks like. One caveat: the polyfill only enables registering and testing — an AI actually calling the tools still needs native browser support. Start with read-only tools; don't open up checkout first.

## FAQ

### How is WebMCP different from MCP?

MCP lets an AI call tools on a server to work for you, with your website not present. WebMCP lets an AI inside your browser tab call tools your website registered, using your existing login, with the screen updating in sync. They can coexist; neither replaces the other.

### Does my website need WebMCP right now?

Most sites don't need to implement it yet — the spec is a draft and mainstream browsers don't support it officially. Do the SEO/GEO fundamentals and the feature inventory now. E-commerce and tool-like sites (editors, maps, lookup systems) can trial read-only tools with the polyfill.

### Will WebMCP replace SEO and GEO?

No. SEO gets Google to find you, GEO gets AI to understand and cite you, and WebMCP lets AI operate your site — three different layers. Without the first two, the AI can't even find your door.

## Closing

A good interface lets AI find the button; good tools mean AI doesn't have to guess the result. The next competition for websites isn't just being found or being cited — it's being smoothly *used* by AI.

Want to check whether your site's foundation is solid, or talk through how an e-commerce site should prepare for the AI era? Reach me on the [contact page](/en/contact/).

## Sources

- Kuro Hsu, "Building Agent-Ready Websites with WebMCP," WebConf Taiwan 2026: [slides](https://webconf-2026-webmcp.vercel.app/1)
- Shopify Engineering, WebMCP checkout test (2026-12-01), figures as compiled in the slides above
