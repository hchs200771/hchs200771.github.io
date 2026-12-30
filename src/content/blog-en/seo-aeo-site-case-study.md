---
title: "Auditing My Own Site with My SEO/AEO Checklist: Lighthouse Scores of 100 Across All Four Categories on Key Pages"
description: I ran my own SEO/AEO checklist audit on this Astro site, fixed the gaps, and reached Lighthouse scores of 100 in all four categories on key pages.
pubDate: 2026-12-05
cover: /images/seo-aeo-site-case-study-cover-en.webp
tags: [SEO, AEO, Astro, Website Management]
---

**I checked this website against my own [SEO/AEO checklist](/en/blog/seo-aeo-checklist/) and closed the gaps in three rounds. The homepage, services page, and portfolio page on the live site now score 100 in all four Lighthouse categories — performance, accessibility, best practices, and SEO — and the structured data validates with 0 errors.**

I put the checklist together after auditing a friend's WordPress e-commerce site. Before teaching anyone else how to do this, I ran the same list against my own website to confirm every item was achievable, and that it produced results.

This site is built with Astro and deployed on GitHub Pages, with no SEO plugins at all. That means every item on the list had to be written into the code by hand. This post records what I added, how I verified it, and which items do not apply.

## 1. The starting point: the basics were there, but incomplete

From the start, the site had titles, descriptions, canonical URLs, a sitemap, and robots.txt, so Google could find it. Working through the checklist item by item, what was missing fell into three areas: being shareable, being citable by AI, and looking trustworthy:

| Item | At the start | Now |
| --- | --- | --- |
| Social share preview image | None; pasting a link into LINE (the messaging app most people in Taiwan use) showed a single line of text | A dedicated image auto-generated for each post, with width and height declared |
| Article structured data | Only a minimal Article | BlogPosting + BreadcrumbList, with dates matching what is shown on the page |
| Author data | Name only | A fixed `@id`, areas of expertise, and a photo; the about page has a ProfilePage |
| Sitemap update dates | None | Generated from each post's actual update date |
| RSS | None | Yes, with a subscription link in every page's `<head>` |
| llms.txt | Hand-written, posts not listed | Auto-generated, plus a full-text version and per-post Markdown |
| 404 page | GitHub Pages' default English page | A custom Chinese page with links back to the homepage and posts |
| Portfolio images | PNG/JPG with no width or height | WebP, responsive sizes, width and height declared |
| Links between posts | Manual | Tag pages + automatic related reading |
| Accessibility score | 87 | 100 |

## 2. Round one: giving sharing and machine reading something to read

The first round fixed "does it exist at all" problems.

**Social share preview images**: when a URL is pasted into LINE or Facebook, the platform reads the Open Graph tags. I made each post auto-generate a 1200×630 share image from its title at build time, with the Chinese font bundled in the project rather than downloaded over the network during the build. Portfolio pages use the portfolio screenshots directly.

**Structured data**: post pages now use BlogPosting, with the URL, image, and publish and update dates, plus a BreadcrumbList so search results show the "Home › Blog › Post" hierarchy.

**RSS and llms.txt**: RSS is generated with Astro's official `@astrojs/rss`. The llms.txt file went from hand-written to auto-generated from post and portfolio data, so adding a post no longer means going back to edit it.

## 3. Round two: from "does it exist" to "is it complete enough"

The second round checked whether what existed was good enough, and the gaps it found were finer:

- **Author identification**: "Max" is a very common name, so with a name alone, AI has a hard time telling me apart from other people with the same name. The author data now includes a personal description, topics of expertise (`knowsAbout`), and a photo, and every post's author points back to the about page with the same `@id`.
- **Per-post Markdown**: in addition to the site-wide full text in `llms-full.txt`, each post is also available at `/blog/<slug>.md`. When an AI only wants to read one post, it does not have to parse the navigation bar and footer.
- **Sitemap dates**: an update date is only filled in when a post is substantively revised, and the sitemap generates `<lastmod>` from that date, so deployments do not reset every post to today.
- **Titles and summaries**: the page title suffix shrank from the full site name to "| Max", descriptions are kept within 120 characters with the key points in the first 80.
- **Lead with the conclusion**: each post now opens with a two- or three-sentence summary of the key points, using only content already in the post.
- **Paragraphs that stand on their own**: AI search splits pages into paragraphs and cites them. For paragraphs that opened with "this," "it," or "that time" and only made sense after the previous paragraph, I replaced the pronouns with concrete subjects — 19 paragraphs in total.
- **Tag pages and related reading**: three related posts are listed automatically based on the number of shared tags, so links do not have to be added by hand to each post.

## 4. Round three: tools measured gaps the checklist had not covered

After the first two rounds, the SEO score was already 100, but when I measured the live site with Lighthouse, the checklist post itself scored only **87 on accessibility**. There were four reasons for the lost points:

1. **Insufficient text contrast**: the gray supporting text and orange links had a contrast ratio of only about 3:1, against a standard of 4.5:1. I darkened the colors and changed the primary button from white text to dark brown text, keeping the original brand orange.
2. **Checkboxes without labels**: a screen reader would read the checklist's checkboxes as nothing but "checkbox." After the build, an "item to check" label is added automatically.
3. **In-text links without underlines**: links distinguished from regular text by color alone cannot be told apart by readers with color vision deficiency. In-text links now have underlines.
4. **Skipped heading levels**: the portfolio and contact pages jumped straight from H1 to H3; they now use H2.

**The lesson of this round: a checklist is only a starting point; in the end, you have to measure the live site with tools.** A checklist reminds you what to check, but details like contrast ratios and skipped heading levels only show up when you measure with a tool.

## 5. How I verified: the live site, not just the code

After making the changes, everything I verified was the deployed live website, not the local code.

**Lighthouse 12 measured on the live site** (2026-12-05):

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP |
| --- | --- | --- | --- | --- | --- | --- |
| Homepage | Mobile | 100 | 100 | 100 | 100 | 1.1 s |
| Homepage | Desktop | 100 | 100 | 100 | 100 | 0.7 s |
| Services | Mobile | 100 | 100 | 100 | 100 | 0.8 s |
| 海風日常 portfolio page | Mobile | 100 | 100 | 100 | 100 | 1.1 s |
| SEO/AEO checklist | Mobile | 98 | 100 | 100 | 100 | 1.2 s |
| SEO/AEO checklist | Desktop | 100 | 100 | 100 | 100 | 0.3 s |

CLS (layout shift) was 0 on every page. The checklist's mobile performance score was 98 because that post is long, and the main thread had 150 milliseconds of blocking time under mobile device emulation.

**Structured data**: I checked the homepage (WebSite), a post page (BlogPosting, BreadcrumbList), and the about page (ProfilePage) with the [Schema.org validator](https://validator.schema.org/) — all 0 errors, 0 warnings.

**Page-by-page check across the whole site**: a script scanned every HTML page produced by the build, confirming each page has exactly one H1, a canonical, `lang="zh-TW"`, a share image with width and height, and a unique description.

## 6. Which items do not apply

The checklist came out of experience with a WordPress e-commerce site, so a few items do not apply to this website:

- **Only one caching plugin enabled** and **author URL is not the login account**: this is a static site with no WordPress and no login system.
- **Product structured data** and **Google Merchant Center**: this site does not sell products.
- **Cloudflare AI crawler blocking settings**: this site is deployed on GitHub Pages, and its DNS runs through the Cloudflare proxy (orange cloud), so traffic passes through Cloudflare. AI crawler blocking stays off, though: this site's strategy is to let AI search cite its content. The crawler data behind that decision is in [Should You Turn On Cloudflare’s Orange Cloud?](/en/blog/cloudflare-orange-cloud-security/)

Settings that live in admin dashboards, such as Search Console and Bing Webmaster Tools, are also outside the website code, so this post only records what the site itself achieves.

## Frequently asked questions

### Does a Lighthouse score of 100 guarantee good search rankings?

No. Lighthouse measures a website's technical quality: speed, accessibility, and basic SEO setup. Search rankings also depend on whether the content answers the user's question and whether other websites cite you. A high technical score means the website is not holding the content back, but it cannot replace good content.

### If SEO is already at 100, why bother with accessibility?

Good accessibility makes a site easier for both readers and machines to understand. Correct heading levels help Google and AI understand the article structure; sufficient contrast keeps text readable on a phone in bright sunlight outdoors. These changes may not directly raise rankings, but they make the website easier to use.

### How long do these changes take?

Most of the changes on this site were written once into shared templates, and every new post now applies them automatically. Share images, structured data, RSS, llms.txt, and sitemap dates no longer need manual maintenance. The only part that needs ongoing effort is the content itself: leading with the conclusion, writing clear paragraphs, and adding FAQs to suitable posts.

### I want to run the same check on my website. Where do I start?

Work through the [SEO/AEO checklist](/en/blog/seo-aeo-checklist/) item by item, then measure the live site with [PageSpeed Insights](https://pagespeed.web.dev/) or Lighthouse. The checklist tells you what to check; the tools tell you how you actually did. If you would like help with the check, take a look at my [services](/en/services/), or reach me through the [contact page](/en/contact/).
