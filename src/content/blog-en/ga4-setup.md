---
title: You Already Have Search Console — Why Install GA4 Too? From Creating a Property to Tracking LINE Clicks
description: GA4 setup guide — how GA4 differs from Search Console, what you miss without it, plus cookie consent and LINE click tracking, step by step.
pubDate: 2026-12-09
cover: /images/ga4-setup-cover-en.webp
tags: [SEO, Website Management]
draft: false
---

**Search Console tells you "how many times people saw you on Google and how many clicked through," while GA4 tells you "what those people did after arriving, where they came from, and whether they eventually contacted you." With only Search Console, you see just one entrance — Google search. With GA4 installed, you can also tell how many inquiries come from social posts, AI search, and each individual article. This post explains how the two differ, and walks through the full steps I used to install GA4 on my own website.**

When most people launch a website, the first thing they set up is Google Search Console, so Google indexes the site. That step matters, and I covered it in "[7 Things to Do After Connecting a Cloudflare Domain to GitHub Pages](/en/blog/cloudflare-domain-github-pages/)". But Search Console only handles "search." The questions you care about most as your site grows — such as "which article brings in clients" — are ones it cannot answer.

## How Search Console and GA4 Differ

First, the two tools in plain language:

- **Google Search Console**: Google's "search report card" for site owners. It records how many times your site appeared in Google search results (impressions), how many times it was clicked (clicks), and what terms people searched to find you.
- **GA4 (Google Analytics 4)**: a "visitor recorder" installed on your website. It records where each visitor came from, which pages they viewed, how long they stayed, and which buttons they clicked.

| | Search Console | GA4 |
| --- | --- | --- |
| Which stage it covers | **Before** arrival: being seen and clicked on Google | **After** arrival: what visitors viewed and did |
| Sources it can see | Google search only | Every source: Google, Facebook, Threads, LINE, ChatGPT, direct URL entry |
| Code to install on the site | None — just verify the domain | Yes — a tracking snippet on every page |
| Cookie consent needed | No | Recommended (it stores cookies in visitors' browsers) |
| Questions it answers well | "Where do I rank on Google, and what terms bring people in?" | "Which source and which article bring in inquiries?" |

The two tools do not replace each other; they connect end to end. Search Console handles "how people find you," and GA4 handles "whether they become clients once they do."

## Without GA4, You Miss These 4 Things

### Whether social posts actually bring people in

When you post on Facebook or Threads with a link to your website, Search Console sees none of that traffic, because it did not come from Google search. GA4's "Traffic acquisition" report lists how many people each referring site sent you — for example, `facebook.com` or `threads.net`.

### Which article brings in inquiries

In GA4, you can mark actions like "tapping to add you on LINE" (LINE is the messaging app most widely used in Taiwan) or "tapping your email address" as **key events** (called "conversions" in the older version) — meaning "actions that have business value." Once that is set up, you can see whether it was "How Website Costs Are Calculated" or "SEO Health Check" that made someone press the contact button, and write more of that kind of article.

### Whether AI search is citing you

When someone clicks your link inside an answer from ChatGPT, Perplexity, or Gemini, GA4 records the source domain, such as `chatgpt.com`. If you want to know whether your AEO work (getting AI to cite your content) is paying off, this is the most direct data there is.

### How each line of business performs

If your website has two lines of business — say, "courses" and "client work" — GA4 lets you look at each page's traffic and contact count separately, so you know which line your website is serving more effectively.

## Know GA4's Limitations Up Front, Too

- **Very little data at first**: a new website might get only dozens to a few hundred visits a month, so conclusions are hard to draw in the first few months. But the earlier you install it, the more historical data you accumulate.
- **It undercounts some visitors**: people who decline cookies or use an ad blocker are not recorded, so GA4 numbers are usually lower than reality.
- **The reports take some learning**: GA4 has a lot of menus, and beginners get lost easily. My approach is to connect the official GA4 MCP later, so I can query reports just by asking an AI.
- **It loads an extra script**: the GA4 tracking code is a few dozen KB, which has some effect on page speed. The approach below loads it only after a visitor consents, so people who decline are not affected at all.

## Step 1: Create a GA4 Property

Go to [analytics.google.com](https://analytics.google.com/) and sign in with your Google account. The first time, you will be asked to create an "account." An account is like a folder that can hold many "properties," and one property corresponds to one website. I already had an account, so I clicked "Create → Property" in the top-left corner.

![The Create menu in the top-left of Google Analytics, expanded to show Account and Property options](../../assets/blog/ga4-setup/01-create-property.png)

If you already have an account, choose "Property." First-time users start from "Account," which adds one step for entering an account name.

Enter a property name, set the time zone to Taiwan, and set the currency to New Taiwan dollars. The property name is only for your own reference; I simply used my domain.

![The Create property screen, with maxdoit.com as the property name, Taiwan as the reporting time zone, and New Taiwan dollars as the currency](../../assets/blog/ga4-setup/02-property-details.png)

The time zone affects how each "day" is calculated. Get it wrong and your report dates will be off by 8 hours.

Next, fill in your business details: industry category and company size, which GA4 uses for peer comparisons. As a one-person studio, I chose "Small."

![The Business details screen, with Internet and telecommunications as the industry category and Small, 1 to 10 employees, as the business size](../../assets/blog/ga4-setup/03-business-details.png)

You can select multiple business objectives. My website relies on contact inquiries for client work and course enrollment, so I chose "Generate leads" and "Understand web traffic."

![The Choose your business objectives screen, with Generate leads and Understand website and app traffic checked](../../assets/blog/ga4-setup/04-objectives.png)

Business objectives only affect which reports GA4 shows on its home page by default, and you can change them later, so do not overthink it. Click "Create property" and you are done.

## Step 2: Create a Web Data Stream and Get Your Measurement ID

A "data stream" is a source of data; a website, an Android app, and an iOS app each count as one kind. Choose "Web."

![The Start collecting data screen, offering Web, Android app, and iOS app as platform choices](../../assets/blog/ga4-setup/05-platform-web.png)

Enter your website URL and a stream name. Leave "Enhanced measurement" below turned on: it automatically records scrolling, outbound link clicks, site search, file downloads, and more, with no extra code needed.

![The Set up web stream screen, with maxdoit.com entered as the URL and Enhanced measurement on, measuring page views, scrolls, outbound clicks, and more](../../assets/blog/ga4-setup/06-web-stream.png)

After creating the stream, a "Set up a Google tag" dialog appears showing a snippet that starts with `GTM-`. You can use that snippet directly, but I needed "load only after consent," so I closed the dialog and went to "Admin → Data streams → click into the web stream" to find the **measurement ID starting with `G-`**.

![The web stream details, showing the stream name, stream URL, stream ID, and the measurement ID starting with G](../../assets/blog/ga4-setup/07-measurement-id.png)

The measurement ID ends up in your page source, so it is public by nature — it is not a password, and there is no need to hide it.

## Step 3: Add a Cookie Consent Prompt, and Load GA4 Only After Consent

A cookie is a small file a website stores in a visitor's browser. GA4 uses it to recognize "this is the same visitor coming back a second time." The EU's GDPR requires consent before storing cookies like this. Taiwan's Personal Data Protection Act does not spell out a requirement for a prompt, word for word, but informing visitors first and letting them choose is more respectful to readers, and it is standard practice on many websites.

My approach is a bar at the bottom of the screen:

![The cookie consent bar at the bottom of the website, explaining the use of Google Analytics, with Accept and Decline buttons on the right](../../assets/blog/ga4-setup/09-consent-banner.png)

- Before a visitor clicks "Accept," GA4 is **not loaded at all**, and no cookies are stored.
- The choice is saved in the browser (`localStorage`), so visitors are not asked again.
- The footer has a "Cookie settings" link to change the choice at any time; switching to decline deletes the GA cookies already stored.
- A separate "Privacy Policy" page explains what data is collected and what it is used for.

The core code is this: only after the visitor clicks "Accept" does it insert the GA4 script into the page.

```js
function enableAnalytics() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  // 只開啟分析用的 Cookie，廣告相關一律關閉
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  gtag('js', new Date());
  gtag('config', 'G-你的評估ID', { allow_google_signals: false });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-你的評估ID';
  document.head.append(tag);
}
```

`gtag` is GA4's command function. The `config` line means "start recording this website," and `allow_google_signals: false` keeps the data out of cross-device advertising tracking.

If you use WordPress, you do not need to write this yourself: Google's official Site Kit plugin connects GA4 directly, and you can add a separate consent management plugin for the cookie prompt.

## Step 4: If Your Site Changes Pages Without Reloading, Prevent Double Counting

This step only applies to websites that change pages without a full refresh — for example, sites built with Astro's ClientRouter, React, or Vue. On these sites, clicking a link changes the URL but the page does not truly reload.

GA4's enhanced measurement has an option, "Page changes based on browser history events," which automatically records a page view when the URL changes. If your site code also sends a page view record on navigation, **one page change gets counted twice**.

My site code sends its own page view records on navigation, so I went to "Data streams → Enhanced measurement → Page views → Show advanced settings" and unchecked that option.

![The advanced settings for Page views in Enhanced measurement, with page loads still checked and page changes based on browser history events unchecked](../../assets/blog/ga4-setup/08-history-off.png)

For typical WordPress or Wix sites, where every navigation reloads the page, just leave the default as is.

## Step 5: Track LINE and Email Clicks

By default, GA4 only knows "someone viewed this page" — not "someone tapped to add me on LINE." You have to send an **event** yourself when the click happens. An event is a record that "something happened," and you choose its name.

I use one click listener for the whole page that checks what kind of link was clicked:

```js
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || !window.gtag) return;
  // 找出連結在頁面的哪個區塊：header、footer、contact…
  const link_location = link.closest('[data-track-location]')?.dataset.trackLocation || 'page';

  if (link.href.startsWith('https://lin.ee/')) {
    gtag('event', 'contact_line', { link_location });
  } else if (link.protocol === 'mailto:') {
    gtag('event', 'contact_email', { link_location });
  }
});
```

`link_location` records where on the page the button sits, so later you can compare whether "the LINE button in the header" or "the LINE button at the bottom of the article" gets more taps. GA4 attaches the current page automatically, so there is no need to send it yourself.

Within 24 hours of an event first reaching GA4, it appears under "Admin → Events → Recent events." Click the star next to `contact_line` and `contact_email` to mark them as key events, and from then on your reports will show directly how many contacts each source and each article brings in. This step is easy to miss, and I missed it myself. The full steps and checks are in [GA4 Logged 13 Contact Clicks. Why 0 Key Events?](/en/blog/ga4-key-events/)

## Step 6: Confirm GA4 Is Receiving Data

After installing, I tested locally:

1. Open the website and the consent prompt appears at the bottom; at this point, the "Network" tab in developer tools shows no requests to `googletagmanager.com` at all.
2. Click "Accept" and the GA4 script loads; navigate to two pages within the site, and each page sends exactly one `page_view`.
3. Click the LINE and email links, and each sends one `contact_line` and one `contact_email` respectively.
4. Back on the GA4 home page, "Active users in last 30 minutes" on the right shows 1 user, located in Taiwan.

GA4's standard reports take 24–48 hours to show data, while the realtime report shows it within seconds. After installing, check the realtime report first to confirm everything works.

## Frequently Asked Questions

### Does GA4 cost money?

No. GA4 is free, and a typical website's traffic is far below the free tier's limits. Only enterprises that need much larger data volumes and guaranteed service use the paid GA4 360.

### Do I have to show a cookie consent prompt?

If you have visitors from the EU, GDPR requires obtaining consent first. If your visitors are only in Taiwan, the Personal Data Protection Act does not explicitly require a prompt, but visitors still need to know what you collect. I chose "load only after consent": it is the clearest approach for readers, and it does not slow down the page for people who decline.

### Why don't the Search Console and GA4 numbers match?

The two tools count differently. A Search Console "click" means someone clicked your link on Google; a GA4 "session" means a visitor actually arrived on the site and consented to cookies. If someone clicks but leaves before the page finishes loading, or declines cookies, GA4 does not count them — so GA4's numbers are usually lower.
