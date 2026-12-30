---
title: Apple Detector ・ 591 Bargain Radar
description: Automatically monitors new listings and price drops on 591 (Taiwan's largest property listing site), compares them against actual transaction records, and emails you when something is cheap enough.
url: https://maxdoit.com/apple-detector/
cover: ../../assets/portfolio/apple-detector.jpg
tags: [Real Estate, Web Scraping, Automation]
order: 5
summary:
  problem: "Hundreds of listings appear on 591 every day, good ones go fast and it is hard to tell whether a price is fair."
  solution: "A daily scan of new and reduced listings, each compared with registered sale prices, with risky ones filtered out."
  result: "An email goes out only when the discount passes a threshold, with the sales used for comparison."
  status: "Personal project with a public site."
---

## The problem this project solves

Everyone house-hunting in Taiwan knows the same pain: **the good deals never reach you**. 591 gets hundreds of new listings every day, and you can't refresh it all day long; by the time you see a bargain, an agent's client has already snapped it up. Harder still — even when you do spot a listing, it's tough to judge on the spot whether the asking price is high or low compared with actual recorded transactions in the area.

## My solution

Let a program be your house-hunting assistant, patrolling automatically every day:

- **Watch new listings**: scans first-time listings in Hsinchu City and County, Taoyuan, and Miaoli daily, missing nothing posted in the last 24 hours
- **Watch price drops**: remembers every listing's price history and only alerts on genuine price cuts — fake updates where agents swap photos or tweak titles are ignored
- **Automatic price comparison**: checks each listing against actual transaction records, preferring sales in the same community, then falling back level by level to the same address, same street section, and same property type; only transactions after the September 2024 housing-market controls are used, avoiding inflated "discounts" measured against the market peak
- **Automatic red-flag filter**: listings whose descriptions mention stigmatized properties, sea-sand concrete, land-use rights only, foreclosure auctions, and similar keywords are blocked outright
- **Only notify what's worth seeing**: an email goes out only when the discount clears the threshold, with the comparable transaction details attached so you can verify it yourself

No more refreshing 591 — the cheap houses come to you.

## Behind the scenes

A Python scraper plus SQLite records, scheduled daily with cron; multi-level transaction-price comparison logic with sanity checks (abnormal floor areas and implausible discount rates are filtered out automatically).
