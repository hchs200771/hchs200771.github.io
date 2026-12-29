---
title: "GA4 Logged 13 Contact Clicks. Why 0 Key Events?"
description: "GA4 recorded LINE and email clicks, but key events read 0. How to star the right events and confirm it worked."
pubDate: 2026-12-23
cover: /images/ga4-key-events-cover-en.webp
tags: [SEO, Website Management]
draft: false
---

**On December 23, 2026, I checked the last 28 days in GA4 for my site. It had recorded 10 clicks on my LINE link and 3 on my email link, yet key events read 0. I had set up click tracking but forgot to mark those two events as key events. All 13 clicks were still there; they just weren't counted as key events.**

![GA4 events not marked as key events: visitors clicked LINE and email 13 times, but the report showed 0 key events](/images/ga4-key-events-cover-en.webp)

I wrote about tracking LINE and email clicks in "[You Already Have Search Console — Why Install GA4 Too?](/en/blog/ga4-setup/)" and even told readers to click the star. Then I checked my own GA4 and found I had skipped that step myself.

## Events vs. Key Events: What Is the Difference?

An event is GA4's basic unit for recording visitor actions: viewing a page, scrolling, clicking a button — each is an event. A key event (formerly called a "conversion") is one you pick out of all events because it matters to your goals, such as clicking your LINE link, submitting a form, or completing a purchase.

| | Event | Key event |
| --- | --- | --- |
| Who decides | Whatever your site sends, GA4 records | You circle them yourself |
| How many | Dozens of types per site | Up to 30 marked in a standard property |
| Where they show | Listed one by one under Events | Extra column in Acquisition and Landing page reports |
| What they mean | Actions that happened | Actions you want counted separately |

Think of GA4 as a ledger: every event is an entry, and key events are the entries you star because you want them totaled separately. A click on your LINE link does not mean the visitor sent a message, so treat key events as a signal, not a count of inquiries or sales.

## What Your Reports Gain Once Events Are Marked

### The key events column starts to fill in

The GA4 home screen and Traffic acquisition report both have a key events column that counts only marked events. By default, GA4 treats only events like `purchase` as key events. On a site like mine, where people get in touch through LINE and email, the column stays at 0 until you mark them yourself, and you have to dig through the event list to see the clicks.

### You can compare which articles and sources lead to contact clicks

Even without key events, the event count in the Pages and screens report shows which page a visitor was on when they clicked LINE. Once events are marked, the Landing page and Traffic acquisition reports list key events directly, so you can compare which articles and sources bring in visitors who click to contact you. Say someone arrives on an SEO article and later clicks LINE on the contact page: the landing page is the SEO article, and the click happened on the contact page.

### You can reuse these events for Google Ads later

If you plan to measure Google Ads with GA4 data, you can create Google Ads conversions from your key events so the ad system knows which clicks led to a contact action. Google Ads can also track conversions on its own, so if you already track the same action there, check your setup to avoid counting it twice.

## How to Mark Them: Admin → Data Display → Events → Star

Marking needs no code changes, but you need the Editor role on the GA4 property. For events that are already collecting data:

1. In GA4, click "Admin" at the bottom left.
2. Under "Data display," click "Events" and open the "Recent events" list.
3. Find the event to mark (for example `contact_line` or `contact_email`) and click the star next to its name.
4. A message confirms it is now enabled as a key event; switch to the "Key events" list to verify both are listed.

![GA4 key events list with filled stars next to contact_email and contact_line](../../assets/blog/ga4-key-events/01-key-events-starred.png)

If you just set up an event and it is not in the list yet, you do not have to wait. On the same page, click "Create event," enter exactly the same name your site sends (for example `contact_line`), turn on "Mark as key event," and create it. Counting starts with the first event that arrives ([Google's instructions](https://support.google.com/analytics/answer/13128484)).

Two caveats. First, marking only affects data from that point on. My 13 earlier clicks will not be added, and neither will clicks from earlier the same day. Second, standard reports can take up to 24 hours to show the new numbers, while realtime reports update within minutes. Do not assume it failed just because the report still shows 0 right after marking.

## How to Confirm It Worked

1. Open the "Key events" list and check that the stars next to `contact_line` and `contact_email` are filled in.
2. Open your own site, accept analytics cookies, and click your LINE link once.
3. Wait a few minutes, then check the realtime report for `contact_line` and a key event.
4. Allow up to 24 hours for standard reports. If nobody has clicked since you marked the events, 0 is normal.

My site is about client work and course inquiries, so I mark contact clicks. An online store might mark purchases, and a site offering an e-book might mark downloads. Subtract your own test clicks so you do not count yourself as a client.

If GA4 is not installed yet, or you cannot find an event like `contact_line`, start with Step 5 of "[You Already Have Search Console — Why Install GA4 Too?](/en/blog/ga4-setup/)" `contact_line` is a name I chose, so your site may not have it. GA4's enhanced measurement may already record LINE links as `click`, but do not mark `click` itself as a key event, or other outbound links will be counted too.

## Frequently Asked Questions

### Are GA4 key events and conversions the same thing?

Not anymore. What GA4 used to call "conversions" are now "key events," used to read your site's results. A "conversion" is now what you use to measure ad campaigns and optimize bids, and you can create one from a key event ([Google's explanation](https://support.google.com/analytics/answer/13965727)). When an older tutorial says "set up a conversion in GA4," it means "mark as a key event."

### Will past clicks be added to reports after marking?

No. Marking only affects data generated after you mark. Past event counts remain visible in the Events report, but they never become key events. That is why you should mark events the day they go live.

### How many key events can I mark?

A standard GA4 property allows up to 30 events marked as key events. In practice, mark only the actions you really want to track; marking too many buries the signal.

Once key events start showing numbers, look at which articles bring in contacts and write more on those topics. "[Understand Search Intent First](/en/blog/search-intent/)" explains how to choose them.
