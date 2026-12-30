---
title: "Website SEO/AEO Checklist: 44 Checks So Google and AI Can Find You"
description: "A 44-item SEO and AEO checklist from a real WordPress e-commerce audit, covering technical SEO, speed, content, and AI search visibility."
pubDate: 2026-12-02
updatedDate: 2026-12-22
cover: /images/seo-aeo-checklist-cover-en.webp
tags: [SEO, AEO, Website Management, WordPress]
---

**This checklist is split into four parts: SEO structure, website speed, content writing, and AEO. Every item explains why it matters and how to check it yourself, so you can work through it without knowing how to code. The most important part is the [SEO/AEO checklist](#the-checklist-copy-it-and-tick-things-off) at the end: all 44 items gathered into a list you can tick off one by one.**

> **Key point: there is a complete SEO/AEO checklist at the end of this article.** If some of the items below don't make sense yet, that's fine. Scroll to the end first, run your own website against the list item by item, and you'll know where to start fixing things.

A while ago I ran a website audit for a friend. He has no programming background and taught himself WordPress over 5 months to build an entire online store. The foundation was actually solid, but Google's backend kept throwing warnings and he didn't know where to start.

This article takes the problems found in that audit, plus the checks I normally run for SEO, and turns them into a checklist you can tick off yourself. The examples all come from that audit, and they apply just as well to websites that aren't built on WordPress.

First, two terms:

- **SEO** (search engine optimization): getting your website to rank higher in Google search.
- **AEO** (answer engine optimization): making sure AI tools like ChatGPT, Gemini, and Perplexity can read your website and are willing to cite it when they answer questions.

AEO isn't starting from scratch. AI search mostly works by searching and fetching web pages first, then assembling an answer, so **SEO is the foundation and AEO is a few extra layers built on top of it**.

## Before you start: get 4 free tools ready

| Tool | What it's for |
| --- | --- |
| [Google Search Console](https://search.google.com/search-console) | Which pages Google has indexed and which pages have problems |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Website speed — remember to check the mobile score |
| [Rich Results Test](https://search.google.com/test/rich-results) | Whether your structured data (JSON-LD) is written correctly |
| Your browser's "View page source" and developer tools | Titles, H1s, image formats, and what gets loaded |

## 1. SEO structure: help Google understand your website first

### 1. Your sitemap should only list pages worth finding

A sitemap is the directory you hand to Google, telling it which pages on your website are worth looking at.

When I checked this sitemap, the directory listed not only real products and articles, but also **demo pages that came with the theme** (filled with Lorem ipsum placeholder text), layout blocks, and pages like the cart, checkout, and my account.

Google follows the directory, finds a pile of off-topic, empty pages, and concludes the website has quite a few low-quality pages. Google also only crawls a limited amount on each visit, so wasting that budget on these pages means the products that actually matter get seen later.

**How to check**: open `your-domain/sitemap_index.xml` (common on WordPress) or `/sitemap.xml` in your browser, open each sub-sitemap, and look for:

- Demo content from your theme or plugins
- Cart, checkout, account, and thank-you pages
- Pages already set to noindex: telling Google not to index a page while also listing it in the directory is a contradiction

### 2. Every page has exactly one H1

The H1 is a page's main headline, and Google uses it to work out what the page is about.

Common gaps are homepages, shop pages, and product category pages with no H1 at all, or category pages whose H1 is the theme's default "Category Archives: [category name]".

**How to check**: right-click the page, choose "View page source", and search for `<h1`. There should be exactly one, and its content should be the topic of the page.

### 3. Don't repeat your brand name in titles

In that audit, article titles looked like this: "Article title - Brand - Brand - Brand slogan". The cause: the article title already had "- Brand" added manually, and the SEO plugin then automatically appended the full website name after it.

Titles in search results have limited length, and a repeated brand name squeezes out the keywords that actually matter. Keep your website name short, and don't add it to article titles yourself.

### 4. Write descriptions with the words customers actually search for

The description (meta description) is the two lines of small text under the title in search results.

A homepage description that tells the brand story, category pages with a single boilerplate sentence, and articles that just copy their first paragraph are all common. The description may not directly affect rankings, but **at the same ranking, a well-written description brings in more clicks**.

**How to write it**: within the first 80 characters, make clear what the page offers and who it's for, and include words customers really search for — for example, "functional clothing, moisture-wicking shirts, team uniforms".

### 5. Keep URLs clean and readable

- One page had the URL `/http-sitename-local-group-customization/`, a leftover from copying a local test URL. URLs like that need to be changed, with a 301 redirect set up to the new URL.
- Don't add serial numbers to new article URLs (like `/13-xxx`). Leave old URLs that are already indexed alone; changing them means starting over on building up their history.

### 6. Understand "not indexed" in Search Console

That website's backend showed 155 indexed pages and 299 pages not indexed. That looks alarming, but broken down by reason:

| Reason | Should you worry? |
| --- | --- |
| Excluded by 'noindex' tag | Mostly normal (cart, author pages, tag pages) — just confirm no products or articles are in there |
| Page with redirect | Normal (http to https, old URLs to new URLs) |
| **Crawled - currently not indexed** | **Deal with this first.** Google has seen these pages but judged the content too thin or too repetitive to be worth indexing |
| Not found (404) | Click through and check; set up 301 redirects from old products and articles to related new pages |
| Discovered - currently not indexed | Google knows about these pages but hasn't fetched them yet; a slow website makes this number grow |

**The rule: look at the reasons first, and don't let the total scare you.** After fixing things, remember to click "Validate fix" so Google re-checks.

### 7. Keep your 404 page light

The 404 page shown when a page can't be found measured 321KB in that audit and took 7 seconds to appear. A 404 page only needs one line of explanation, a search box, and a link back to the homepage. The lighter, the better.

### 8. Every page has a canonical URL

The same page can often be opened through several URLs — with or without a trailing slash, or with tracking parameters like `?utm_source=...` tacked on. Google sees those and assumes they're several pages with duplicate content.

The canonical URL is a line of markup in the page source that tells Google "these URLs are all the same page; treat this one as the standard". While you're at it, confirm `<html lang="zh-TW">` is present so Google knows it's a Traditional Chinese page.

**How to check**: view the page source and search for `canonical`. The URL should be the page's own full https URL.

### 9. Set up your social sharing preview image properly

When a URL is pasted into LINE (the messaging app widely used in Taiwan) or Facebook, the preview card reads Open Graph tags. Without `og:image` set, the card is just a single line of text and barely stands out.

- Use an image size of **1200×630**, which displays in full on all the major platforms
- The image URL must be a **full URL** (including https and the domain); platforms won't fill in the missing parts for you
- Include the image dimensions (`og:image:width` and `og:image:height`) so platforms can lay out the card correctly on the first fetch
- Ideally every article and product has **its own image**; one image for the whole site gives no clue which page was shared
- Set `og:type` to `article` on article pages, and include the publication time

**How to check**: paste the URL into Facebook's [Sharing Debugger](https://developers.facebook.com/tools/debug/), or simply send it to yourself on LINE and look at the preview.

### 10. Put last-updated dates in your sitemap

Each URL in a sitemap can carry a `<lastmod>` value telling Google when the page was last updated, and Google uses it to decide whether to come back and re-fetch the page.

The key is that **the date must reflect a real content change**. Some websites reset every page's date to today on every redeploy; once Google finds the dates untrustworthy, it simply stops looking at them.

**How to check**: open your sitemap and see whether article URLs have a `<lastmod>`, and whether the dates match when the articles were actually updated.

## 2. Speed: Google counts it toward rankings

Google measures website experience with three metrics (Core Web Vitals), and the passing lines are:

- **LCP** (Largest Contentful Paint): how long the largest image or block of text on screen takes to appear — within 2.5 seconds
- **INP** (Interaction to Next Paint): how long the page takes to respond after a button is clicked — within 200 milliseconds
- **CLS** (Cumulative Layout Shift): how much the layout jumps around while loading — below 0.1

Paste your URL into PageSpeed Insights and look at the mobile results. Phones have worse networks and performance than computers, so scores are usually lower — but most of your visitors arrive on phones.

### 11. Convert images to WebP or AVIF

WebP and AVIF are next-generation image formats: at the same quality, the files are usually much smaller than JPG or PNG.

On the audited website's homepage, there was a JPG about 1400 pixels wide and roughly 155KB. The browser clearly indicated it supported WebP, yet the server still returned the JPG, and no corresponding WebP file could be found.

**How to check**: press F12 to open developer tools, switch to the Network tab, filter by Img, refresh, and see whether the Type column shows webp or avif.

**How to fix it**: on WordPress, use the built-in conversion feature of a caching or image plugin to batch-convert existing images. Hero images only need to be 1200–1600 pixels wide; there's no need to upload full-resolution camera originals.

### 12. Lazy-load images — except the hero image above the fold

Lazy loading means "load it when the visitor scrolls to it", which lets the homepage download far fewer images up front.

But **the hero image that's visible as soon as the page opens must not be lazy-loaded**, or the browser fetches it last and LCP gets slower instead. That homepage had 77 images all set to lazy-load, the hero image among them, with no priority loading marked either.

**How to check**: view the source, find the hero image's `<img>` tag, and confirm:

- It should not have `loading="lazy"`
- Ideally it has `fetchpriority="high"`, telling the browser to fetch this one first
- Other images stay lazy-loaded

WordPress caching plugins usually have a lazy-load exclusion list; just add the hero image's filename to it.

### 13. Mark image width and height

When an `<img>` tag has `width` and `height`, the browser can reserve the space before the image downloads, so the layout doesn't suddenly jump downward halfway through loading (CLS).

### 14. Don't let fonts get too big

Chinese fonts contain a huge number of characters, so a complete Chinese web font easily runs to several MB, and browsers often wait for the font to download before showing any text.

**How to check**: in the developer tools Network tab, filter by Font and see how many font files load and how big each one is.

**How to fix it**:

- Only load the font weights you actually use (for example, keep just 400 and 700)
- Use the WOFF2 format and set `font-display: swap`, so text shows in a system font first and swaps when the web font arrives
- Body text in a system font (PingFang, Microsoft JhengHei) looks perfectly good too, and it's the fastest option

### 15. Reduce render-blocking CSS and JavaScript

Your theme and every plugin may bring their own CSS and JavaScript, and the browser has to download them before it starts painting the page.

PageSpeed Insights lists these as "eliminate render-blocking resources". Common fixes are compressing CSS/JS, deferring JavaScript execution, and disabling plugins you don't use.

### 16. Turn embeds into buttons, or load them on click

A Facebook Page plugin, a YouTube video, a Google Map, a customer-service chat widget — every embed drags in a big bundle of external code and images.

The audited website had a full Facebook Page feed embedded at the bottom of its homepage, and it was one of the main reasons the homepage was slow.

**How to fix it**:

- Replace the Page feed with a "Follow us on Facebook" button
- For videos and maps, show a preview image first and load the real player only when a visitor clicks

### 17. Keep only one caching plugin

Common WordPress caching plugins include LiteSpeed Cache, WP Rocket, and W3 Total Cache. **Running two caching plugins at once easily causes conflicts**, and when the layout breaks you won't be able to find the cause.

If your host runs LiteSpeed, the image conversion, compression, and lazy loading built into LiteSpeed Cache are enough; there's no need to add other speed plugins.

**Every time you change a setting, clear the cache and open the homepage on your phone** to confirm the layout hasn't broken.

## 3. Content: write for people, Google, and AI at the same time

### 18. Lead with the conclusion

Readers, Google, and AI all want to know the answer in the first paragraph. State the conclusion in two or three sentences first, then expand into the details.

### 19. Break content up with H2 and H3 subheadings

H2s are an article's subheadings, and H3s subdivide the content under them.

In that audit, one comparison article I sampled had no subheadings from start to finish, and another had only 2. **Without subheadings, Google and AI both struggle to find which section holds the answer.** Subheadings should also say something specific — "What temperatures is thermal underwear suitable for?" rather than just "Introduction" or "Conclusion".

### 20. Use tables for comparison content

For "what's the difference between A and B" content, a table lets readers grasp it at a glance, and AI can quote it directly with ease.

### 21. Group articles into topics and interlink them

That website had more than 50 articles sorted into only two categories, with very few links between articles.

Group articles into 5–6 topics instead — for example fabric technology, sportswear styling, care and washing, and group custom orders. Each article should link to at least 3 related articles and 1 related product. Once you have more articles, use **tag pages** and a **further reading** section at the bottom of each article to connect related content automatically, instead of adding links by hand every time.

**When Google sees a whole series of in-depth articles on one topic, it starts to believe you're an expert in that field.**

### 22. The author should be a visible real person

When Google assesses content credibility, it looks at experience, expertise, authoritativeness, and trustworthiness (E-E-A-T). Showing a brand name as the author amounts to having no professional endorsement at all.

Use a real person instead, with a photo, a bio, and social links, and put an author introduction at the bottom of each article.

While you're at it, check one thing: **WordPress author URLs often use the login username directly**, like `/author/your-login-username/`, and that URL gets written into the structured data of every article. That effectively publishes half of your login credentials, so change the author URL slug.

### 23. Show publication and update dates on articles

AI cares a lot about how fresh information is when answering questions. The publication date should be visible under the article title, and when the content is substantially revised, add an "updated on" date.

Wrap dates in a `<time datetime="2026-12-04">` tag so machines can read them, and make sure `datePublished` and `dateModified` in the structured data match the dates shown on the page.

## 4. AEO: make AI able to read you, and willing to cite you

### 24. Don't accidentally block AI crawlers in robots.txt

robots.txt is the notice board at your website's front door, telling each crawler where it's allowed to go. You can see it by opening `your-domain/robots.txt` in a browser.

If it contains `Disallow: /` next to an AI crawler's name, AI can't read your website. Common AI crawlers:

| Crawler name | Whose it is | Purpose |
| --- | --- | --- |
| OAI-SearchBot | OpenAI | ChatGPT search results |
| GPTBot | OpenAI | Model training |
| ClaudeBot | Anthropic | Model training |
| PerplexityBot | Perplexity | Perplexity search results |
| Google-Extended | Google | Controls whether content can be used for Gemini; doesn't affect Google Search |

If you want AI to recommend you, **at minimum don't block the search crawlers**. If your website uses Cloudflare, also check the AI crawler blocking settings in its dashboard; some are on by default. [Should You Turn On Cloudflare’s Orange Cloud?](/en/blog/cloudflare-orange-cloud-security/) covers which crawlers to allow, and [What WebMCP Is](/en/blog/webmcp-agent-ready-website/) covers letting AI operate your site directly.

Also, remember to put `Sitemap: your-domain/sitemap_index.xml` on the last line of robots.txt.

### 25. Fill in structured data (JSON-LD) fields completely

JSON-LD sits hidden in the page source. It's an ID card for machines, telling Google and AI in a fixed format: this is a product, this is the price, this is the brand, this is the star rating.

On WordPress you don't write it by hand — SEO plugins like Rank Math and Yoast generate it automatically. **The key is filling in the backend fields completely**:

| Page | Types it should have | Fields commonly missing |
| --- | --- | --- |
| Homepage | Organization, WebSite | URL uses http instead of https; sameAs doesn't list all social accounts |
| Article | Article/BlogPosting, BreadcrumbList | Author is a brand rather than a real person; no update date |
| About page | ProfilePage | No author data linking back to the website |
| Product | Product + Offer | brand, sku, reviews (aggregateRating) |
| Category page | CollectionPage, BreadcrumbList | |

In that website's Search Console product snippets report, 26 of 62 products were judged invalid because of missing fields. Invalid products can't show prices and star ratings in search results.

**How to check**:

- Paste the URL into the Rich Results Test and look for errors or warnings
- Check the Shopping or Enhancements reports on the left side of Search Console for invalid items
- Whatever the structured data says must also be visible on the page; don't write things only for machines

**Tie the author together as one person**: give the site-wide author data (Person) a fixed `@id`, point every article's author back to that `@id`, and include `knowsAbout` (topics of expertise), a photo, and social links. That way Google and AI know "the author of every article is the same person introduced on the about page", and can tell you apart from other people with the same name.

### 26. Write FAQs: AI looks for answer passages, not keywords

I want to say more about writing FAQs, because this is where traditional SEO and AEO differ the most.

In traditional search, users type keywords — "thermal underwear recommendations", say — and Google looks for which page is most relevant to those words.

When people ask AI, they type a whole question with a goal behind it, like "I'm going skiing in Hokkaido next month; should I wear thermal underwear or a wool base layer underneath?" AI isn't looking for a page containing those words; it's looking for **a passage of text that happens to solve this problem**.

AI search works by cutting web pages into passages, picking the few most relevant to the question, and assembling them into an answer. So:

- **The passage is the unit AI cites.** A paragraph that explains one thing clearly is easy to lift and use whole.
- **Passages must make sense on their own.** Taken out of context, phrases like "as mentioned above", "this", and "it" leave AI unable to tell what's being discussed. Name the subject — for example, "Thermal underwear suits everyday commuting in temperatures above 5°C."
- **Question and answer should sit together.** An FAQ is naturally "one question plus one passage of answer", which matches exactly how AI looks for answers.

**How to write a good FAQ**:

1. Make the question a subheading (H2 or H3), phrased the way customers actually ask, not "About our products"
2. Answer directly in the first sentence — "Yes, but…", "We recommend…, because…"
3. Follow with 2–4 sentences covering conditions, exceptions, and examples
4. Include numbers when you have them (temperatures, sizes, prices, days); AI prefers specific answers

**Where questions come from**:

- The questions asked most often in customer service, on LINE, and in comments
- The "People also ask" section in Google search results
- Asking ChatGPT directly: "If I wanted to buy X, what questions would I ask?"

How to tell what readers really want to ask from search results is covered in [Don't just write whatever you feel like: understand search intent first](/en/blog/search-intent/).

**About FAQ structured data**: you can use FAQPage markup to help machines recognize Q&A content, but [since May 7, 2026](https://developers.google.com/search/updates) Google no longer shows the FAQ accordion style in search results for any website. **What actually works is the Q&A content itself**, not the markup.

### 27. llms.txt: a website introduction written for AI

llms.txt is a plain text file in your website's root directory that introduces your website's highlights and lists its main pages in a format AI reads easily.

To be honest, it isn't a formal standard yet, and Google has publicly said it doesn't use it at present. But it costs very little — on WordPress, an SEO plugin's built-in feature or a dedicated plugin can generate it automatically. **Worth doing, but don't expect it to bring traffic on its own.**

You can go further and provide two more versions:

- **llms-full.txt**: the full text of every article joined into one file, so AI can grasp the whole website in a single read
- **Per-article Markdown**: each article also available at a `.md` URL, so when AI wants to read just one article it doesn't have to parse the navigation bar and footer

Whichever you provide, **generate it automatically from your website content**; don't write it by hand. A hand-written version will definitely be forgotten when you publish a new article.

### 28. Provide an RSS feed

RSS is the article list machines read most easily: titles, summaries, dates, URLs, and categories, all in a standard format. Feed readers, content aggregation services, and some AI crawlers use it to discover new articles.

WordPress has RSS built in (add `/feed/` to the URL). If you built your own website, remember to add `<link rel="alternate" type="application/rss+xml">` to the `<head>` of every page so crawlers know where the feed lives.

### 29. Connect Google Merchant Center: free product exposure

Connecting Google Merchant Center is the item e-commerce websites most often miss, and it has the highest return for the effort.

Google Merchant Center is Google's product database. Feed your product data into it and, **without running ads**, your products can appear in Google's Shopping tab, in image search, and in Google's AI shopping recommendations.

Articles catch people who are still researching how to choose; Merchant Center catches people who are ready to buy. The two complement each other.

WooCommerce connects through the official Google for WooCommerce plugin, and Shopify has the Google & YouTube app.

### 30. Register for Bing Webmaster Tools too, and let new articles get indexed automatically

Set expectations first: Bing's search market share in Taiwan is small, so traffic from Bing search alone will be limited — take "submit to Bing for free traffic" claims with a grain of salt. **The real reason to do it is that ChatGPT's search is built on Bing's index.** If your website is in Bing, ChatGPT can cite you when it answers questions. This isn't about Bing itself; it's about AI citations — the AEO this article is about.

The setup is a one-time job: sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters) with your Google account, choose "Import from Google Search Console," and your already-verified site comes straight in — no second verification needed. Then submit your sitemap URL (for example `https://yourdomain.com/sitemap-index.xml`). A few minutes and you're done. After that, Bing fetches your sitemap on its own schedule, so new articles get indexed without manual submission.

For one step further, turn on **IndexNow**. It's an open protocol: when a page is new or updated, your site proactively knocks on Bing's door (Yandex and others support it too) and says "this page changed, come and get it," instead of waiting for a crawler to wander by. You place a key file at your site root to prove ownership, then send the changed URLs to IndexNow when you publish. WordPress has plugins that do this automatically; for a static site like this one, it's a step in the deployment pipeline that submits the changed pages right after a successful deploy — set it up once, and every future post notifies Bing on its own.

In short: Bing Webmaster Tools verification plus sitemap submission is a one-time setup, and IndexNow makes every later update deliver itself. Do both, and you can cross this item off your list for good.

### 31. Final test: ask AI directly

After making your changes, ask ChatGPT, Gemini, and Perplexity directly: "What does brand X sell?" and "What X options are recommended in Taiwan?" See whether they can answer, and whether they cite your website.

AI answers differ every time, so don't draw conclusions from a single question — but asking once a month works well as a way to watch the trend.

## The checklist: copy it and tick things off

**This checklist is the most important part of the article.** The key points of the 31 sections above are condensed into the 44 checkboxes below. Bookmark this page and come back to run through it after every redesign or new article.

### SEO structure

- [ ] No demo pages, cart, checkout, or account pages in the sitemap
- [ ] No noindex pages in the sitemap
- [ ] robots.txt includes the sitemap URL
- [ ] Homepage, category pages, articles, and product pages each have exactly one H1
- [ ] Titles don't repeat the brand name
- [ ] Homepage and category page descriptions are written, with words customers search for
- [ ] No local-test leftovers in URLs; no serial numbers on new articles
- [ ] Every "Crawled - currently not indexed" item in Search Console reviewed for its reason
- [ ] The 404 page is lightweight, with a link back to the homepage
- [ ] Every page has a canonical URL and `lang="zh-TW"`
- [ ] Sharing preview images are 1200×630 with full URLs and dimensions; articles and products have their own images
- [ ] The sitemap has `<lastmod>` dates that reflect substantive updates

### Speed

- [ ] PageSpeed Insights run once on mobile, score noted down
- [ ] Images are WebP or AVIF; hero images are 1200–1600 pixels wide
- [ ] The hero image above the fold is not lazy-loaded and has `fetchpriority="high"`
- [ ] Other images are lazy-loaded
- [ ] Images have width and height set, so the layout doesn't jump while loading
- [ ] Fonts only load the weights used, or body text uses a system font
- [ ] CSS/JS is compressed and JavaScript execution is deferred
- [ ] Page feeds, videos, and maps are buttons or load on click
- [ ] Only one caching plugin is active
- [ ] Cache cleared after every change, checked on a real phone

### Content

- [ ] Articles lead with the conclusion
- [ ] Articles are broken up with H2 and H3 subheadings that say something specific
- [ ] Comparison content has tables
- [ ] Articles are grouped into 5–6 topics; each links to 3 related articles and 1 product
- [ ] The author is a real person with a photo, bio, and social links
- [ ] The author URL is not the login username
- [ ] Publication dates are visible on articles, with update dates when revised
- [ ] Tag pages or further-reading sections connect related articles automatically

### AEO

- [ ] robots.txt doesn't block search AI crawlers, and Cloudflare settings are checked too
- [ ] The homepage has Organization (Person for a personal website), the URL is https, and sameAs lists all social accounts
- [ ] Articles have BlogPosting and BreadcrumbList, with dates matching the page
- [ ] The author has a fixed `@id`, knowsAbout, and a photo; the about page has ProfilePage
- [ ] Products have brand, sku, price, stock, and reviews filled in
- [ ] The Rich Results Test shows no errors, and Search Console product snippets have no invalid items
- [ ] Important articles and product pages have FAQs, with questions as subheadings and answers in the first sentence
- [ ] Every passage makes sense on its own, with no "as mentioned above"
- [ ] An automatically generated llms.txt exists, plus llms-full.txt or per-article Markdown
- [ ] An RSS feed exists, with the feed link in every page's `<head>`
- [ ] E-commerce websites are connected to Google Merchant Center
- [ ] Registered for Bing Webmaster Tools (importable from Search Console) with the sitemap submitted
- [ ] IndexNow enabled, so new or updated pages notify Bing automatically
- [ ] AI is asked once a month to check it can introduce your website correctly

## Frequently asked questions

### Do SEO and AEO need to be done separately?

No. AI search mostly works by searching and fetching web pages first, then assembling an answer, so doing SEO well gets most of AEO done too. The extra things AEO asks for are: don't block AI crawlers, fill in structured data completely, and write content as "question plus direct answer" passages.

### Which item should I start with?

Start with the cleanup items. They can be done within half a day and have the most visible effect: tidy the sitemap, add missing H1s, fix repeated titles, and fix structured data errors. Then handle image conversion and embeds. Rewriting articles and adding FAQs comes last; that part accumulates over the long term.

### If I add FAQ structured data, will Q&A show up in search results?

No. Since May 7, 2026, Google no longer shows FAQ rich results for any website. But the Q&A content on the page itself is still the format AI cites most easily, so FAQs are worth writing — just don't write them for the sake of the markup.

### Should I block AI crawlers?

If you want AI to recommend your brand or products, don't block them — at minimum, allow the search crawlers (such as OAI-SearchBot and PerplexityBot). If your content is something you don't want summarized, like paid courses or exclusive reports, then consider blocking only the training crawlers.

### Which plugins should a WordPress site install?

One SEO plugin (Rank Math or Yoast — pick one, not both), one caching plugin, and for e-commerce websites, Google for WooCommerce to connect Merchant Center. The fewer plugins, the faster the website and the fewer things break.

### My website isn't on WordPress. Does this still apply?

Yes. Shopify, Wix, or a website you built yourself — the checklist items are the same; only the settings live in different places. If your website was built with AI-generated code, you can hand this checklist straight to the AI and ask it to check each item, with actual URLs or source code as evidence. I ran this checklist against my own Astro website too, and recorded the process in [this case study](/en/blog/seo-aeo-site-case-study/).

### What if I follow the checklist and still can't make sense of it?

Search Console warnings and PageSpeed reports really do look like a foreign language the first time. You're welcome to reach me through the [contact page](/en/contact/) — happy to talk through SEO and AEO questions.
