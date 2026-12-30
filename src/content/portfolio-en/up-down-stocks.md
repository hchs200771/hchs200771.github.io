---
title: Taiwan Stock After-Hours Auto-Analysis Report
description: After the close, AI automatically groups stocks into sectors to find the reasons behind moves, layers on chip positioning and capital rotation, consolidates everything into a stock pool, and emails it with one command.
url: https://maxdoit.com/100-up-and-down-stocks/
cover: ../../assets/portfolio/up-down-stocks.jpg
tags: [Investing Tool, AI Analysis, Data Visualization, Automation]
order: 3
summary:
  problem: "Sorting strong and weak stocks after each market close takes over an hour, and things still get missed."
  solution: "One command gathers the data, has AI explain sector moves, then adds holdings and money rotation."
  result: "One report, sent by email and published as an interactive web page."
  status: "Personal project with a public web report."
---

## The problem this project solves

Investors who do their homework seriously repeat the same grind after every close: sorting out which stocks were strong today and which were weak, whether the strong ones belong to the same sector, what theme is behind them, and whether the move is just starting or nearly over. It takes over an hour a day, and things are easy to miss.

Worse, looking only at "what went up today" only ever shows you one day. What really drives the market is **the direction of capital rotation** and **which side the chips are on** — which sectors money is flowing out of and into, and whether big holders and institutions are accumulating or dumping. None of that shows up in a single day's percentage moves.

## My solution

Turn the whole after-hours routine into one command, `npm run report`, producing a report you can actually finish reading: emailed to your inbox and also published as an interactive web version. Run it on a schedule, and the report delivers itself after every close. The web version is organized into the following tabs, in reading order.

### 1. Today's sectors and actions

- **Rising / falling sectors**: AI groups the top and bottom 100 movers into strong and weak sectors, writes up the industry story behind each, and judges which stage capital is at — ignition, diffusion, climax, or ebb
- **0–100 entry score**: scored across trend, timing, chip positioning, and risk, with a suggested action
- **Historical context remembered**: newly emerging themes, mainstreams running for several straight days, and second waves returning after a rest are clearly distinguished in the report
- **Speculative-chip flags**: attention stocks, disposition stocks, excessive day-trading ratios, and next-day-flip dumping ("limit-up yesterday, heavy day-trading and a black close today") are all called out, never mistaken for a sector's fundamentals
- **Action suggestions**: the day's conclusions are distilled into three buckets — "can engage, keep watching, avoid"

### 2. One-day market overview

- **Global picture**: US stocks, Asian stocks, commodities, exchange rates, yields, plus a credit-spread thermometer (OAS for high-yield / investment-grade / AAA — the earliest warning of risk appetite)
- **Market overview**: index levels, advancers vs. decliners, institutional net buying/selling, day-trading ratio, micro Taiwan index futures retail long/short ratio, margin balance and maintenance ratio, foreign investors' options positions; market-sentiment charts can be switched between views
- **Index contribution breakdown**: how many points the weighted index moved is just the result — here it's decomposed back into individual stocks and industries: who's pushing the index up, and who's dragging it down

### 3. Capital rotation and chip positioning

- **Sector rotation RRG**: 33 self-built industry baskets totaling 289 constituent stocks, plotting each sector's strength and momentum relative to the market across the four quadrants — Leading, Weakening, Lagging, Improving. You can also switch to three more rotation charts (US sectors, global assets, global markets), each with 120/60/20-day windows
- **Automatic rotation-signal reading**: no need to stare at charts yourself — the script translates shifts like "mainstream topping out, momentum turning, new mainstream established, bottoming and rebounding" into text alerts; when many sectors show the same signal at once, it further distills them into a single market-level conclusion
- **Big-holder chip positioning**: weekly changes in TDCC big-holder shareholdings, switchable between two views — "divergence" finds big holders buying before the price reflects it; "alignment" finds chip positioning and technicals trending together — with thresholds selectable from 200 to 1,000 lots

### 4. Ultimate stock pool and long-term strategy

All the signals above are integrated down to the individual-stock level to select **10 long-term and 10 short-term picks**, with reasons for inclusion and entry/exit plans. The entry rules are deliberately strict: **at least two independent data sources must give positive signals at the same time** — stocks where only institutions are buying while big holders dump or the sector weakens are kept out. The whole pool is pure rules, zero AI, reproducible every day, with historical snapshots kept for future backtesting.

A separate "Long-term Strategy" tab steps back from daily noise: AI proposes long-term entry and exit ideas, cross-checked against the rule-selected pool.

### 5. Pledged shares + convertible bond candidate pool (weekly)

A standalone sub-page: companies that have both outstanding convertible bonds and directors/supervisors newly pledging shares — insiders in that situation usually have a motive to keep the share price above the conversion price. Screened weekly, scored 0–100 on priority across positioning, conversion progress, pledging momentum, and feasibility.

## Behind the scenes

- **Three-layer AI division of labor**: a large model splits 200 stocks into sector tasks, multiple small models research each sector's news online in parallel, and the large model finally consolidates everything into a summary and strategy. Both Codex CLI and Claude Code engines are supported, and the scheduler picks automatically
- **What code can do doesn't go to AI**: sector matching, capital-stage judgment, and the scoring skeleton are computed by scripts first; AI only handles the parts that need judgment — cutting the consolidation step from 957 seconds to 284 seconds
- **Blocking AI hallucinations**: mechanical fact-checking deletes plausible-looking but fabricated numbers, such as "monthly revenue that hasn't been announced yet"
- **Self-calibration**: every day, past judgments are compared against actual 1-day and 5-day performance afterward, accumulating into a sector win-rate scoreboard for AI to reference next time
- **Pipeline resilience**: the five-stage pipeline can resume from any stage; if auxiliary data fails, that section is skipped rather than dragging down the whole report
- **Data and deployment**: TypeScript fetches data from the TWSE, TPEx, TDCC, MOPS, FRED, and Yahoo Finance; the RRG is implemented in-house as an open-source approximation of the JdK RS-Ratio. Email and web versions are generated separately, with the email's section order arranged so Gmail truncation never cuts the key points; the web version is published to GitHub Pages

For more engineering detail, read this post: [Dissecting the Taiwan Stock After-Hours Report: Let AI Be the Analyst, but Don't Let It Call the Shots](/en/blog/up-down-stocks-engineering/).
