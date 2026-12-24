---
title: "13 Inquiry Clicks, 0 in GA4: Mark Your Key Events"
description: "GA4 collects events, but unmarked ones never count as results. What key events are and how to mark them with a star."
pubDate: 2026-12-23
cover: /images/ga4-key-events-cover-en.webp
tags: [SEO, Website Management]
draft: false
---

**In GA4, an "event" is every action your website records, while a "key event" is one of the few actions you personally circle as valuable to your business. Install events without marking them as key events, and your reports will show zero results forever — as if the site never brought in a single client. That is exactly what happened on my site: when I checked on 2026-12-23, LINE-click events had accumulated 10 times and email-click events 3 times, 13 inquiry clicks in total, yet key events in the report read 0.**

![GA4 events not marked as key events: visitors clicked LINE and email 13 times, but the report showed 0 key events](/images/ga4-key-events-cover-en.webp)

Once GA4 is installed and events start flowing in, most people assume setup is done. I wrote up the installation in "[You Already Have Search Console — Why Install GA4 Too?](/en/blog/ga4-setup/)" and set up custom events for LINE and email clicks back then. What I skipped was the final step: marking those two events as key events. Without it, the data is collected but never counted as a result.

## Events vs. Key Events: What Is the Difference?

An event is GA4's basic unit for recording visitor actions: viewing a page, scrolling, clicking a button — each is an event. A key event (formerly called a "conversion") is one you pick out of all events to mean "the visitor actually reached out," such as tapping to add you on LINE, submitting a form, or completing a purchase.

| | Event | Key event |
| --- | --- | --- |
| Who decides | Whatever your site sends, GA4 records | You circle them yourself |
| How many | Dozens of types per site | Up to 30 marked in a standard property |
| Where they show | Listed one by one under Events | Extra column in Acquisition and Landing page reports |
| What they mean | Actions that happened | Results that matter to the business |

In plain terms, events are the full ledger, and key events are the sales you circled. No matter how complete the ledger is, without circling anything, the month-end total reads zero.

## Three Things You Lose When Key Events Are Not Marked

### Reports show no results, so the site looks useless

The most prominent results column on the GA4 home screen and in Acquisition reports counts key events. Leave events unmarked and that column stays at 0 forever. My site actually had 13 inquiry clicks in 28 days (verified 2026-12-23), but anyone reading only the report would conclude "this website does nothing" and might cut content or ad budget that was actually working.

### You cannot tell which article or source brings inquiries

Once marked, GA4's Landing page and Acquisition reports show how many key events each page and each source produced. Without marking, all you have is pageviews to guess from. High pageviews do not mean clients; the articles that produce inquiries are the ones worth writing more of.

### Google Ads later cannot learn who inquires

Google Ads can create conversions from GA4 key events. Without them, the ad system knows someone clicked but not whether they inquired, so bidding optimization runs on clicks alone. Mark them only when you start advertising and past inquiries do not backfill — the ads start learning from zero.

## How to Mark Them: Admin → Data Display → Events → Star

Marking needs no code changes, as long as the event is already collecting data in GA4:

1. In GA4, click "Admin" at the bottom left.
2. Under "Data display," click "Events" and open the "Recent events" list.
3. Find the event to mark (for example `contact_line` or `contact_email`) and click the star next to its name.
4. A message confirms it is now enabled as a key event; switch to the "Key events" list to verify both are listed.

![GA4 key events list with filled stars next to contact_email and contact_line](../../assets/blog/ga4-key-events/01-key-events-starred.png)

Two caveats. First, marking only affects data from that point on — my 13 earlier inquiry clicks will not be added retroactively, so the earlier you mark, the better. Second, standard reports can take up to 24 hours to show the new numbers, while realtime reports update within minutes. Do not assume it failed just because the report still shows 0 right after marking.

## Checklist: Did Your GA4 Skip This Step?

- Under "Admin → Data display → Events," inquiry actions like LINE taps, phone taps, and form submissions each have their own event name.
- The star next to each inquiry event is filled in, meaning it is marked as a key event.
- The key events column in Acquisition reports is not 0 (wait 24 hours after marking before checking).
- The key events list contains only "visitor reached out" actions — downloads and scrolls do not belong there.
- Keep count of your own test clicks and subtract them when reading the data; do not mistake yourself for a client.

If GA4 is not installed yet, or the events are not set up, start with "[You Already Have Search Console — Why Install GA4 Too?](/en/blog/ga4-setup/)" to finish installation and LINE click tracking, then come back and mark this step.

## Frequently Asked Questions

### Are GA4 key events and conversions the same thing?

Not anymore. What GA4 used to call "conversions" are now "key events," used to read your site's results. "Conversion" now means an item created from a key event so Google Ads can measure campaigns and optimize bids ([Google's explanation](https://support.google.com/analytics/answer/13965727)). When an older tutorial says "set up a conversion in GA4," it means "mark as a key event."

### Will past inquiries be added to reports after marking?

No. Marking only affects data generated after you mark. Past event counts remain visible in the Events list, but they never become key events. That is why you should mark events the day they go live.

### How many key events can I mark?

A standard GA4 property allows up to 30 events marked as key events. In practice, mark only actions that truly represent an inquiry or a sale; marking too many buries the signal.

## Setting Up the Events: One for LINE Clicks, One for Email

Before marking, the events have to exist. GA4 only records automatic events like page views and scrolls by default; an action like "tapped Add LINE" must be sent from your own site code. My site listens to every click on the page and checks what kind of link was clicked:

```js
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || !window.gtag) return;
  // Which part of the page the link sits in: header, footer, contact…
  const link_location = link.closest('[data-track-location]')?.dataset.trackLocation || 'page';

  if (link.href.startsWith('https://lin.ee/')) {
    gtag('event', 'contact_line', { link_location });
  } else if (link.protocol === 'mailto:') {
    gtag('event', 'contact_email', { link_location });
  }
});
```

A few setup points:

- Name the event after the action, not the position: `contact_line` reads clearly in reports, while button position goes in the `link_location` parameter so you can compare header versus article-footer LINE buttons.
- One listener covers every link on the site, so new LINE buttons are tracked automatically without extra code.
- After an event is first sent to GA4, it can take up to 24 hours to appear under "Admin → Data display → Events → Recent events," and only then can it be marked. If a new event is missing, wait a day or check the realtime report to confirm it is being sent.
- On WordPress you do not need code: Google Tag Manager or a GA4 plugin can send the same custom event when a specified link is clicked.

Installing GA4 itself and consent mode are covered in "[You Already Have Search Console — Why Install GA4 Too?](/en/blog/ga4-setup/)"; this article covers the step after events exist.
