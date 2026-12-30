---
title: RRG Capital Rotation Radar
description: See at a glance where global capital is flowing, with a capital rotation chart that updates automatically every morning.
url: https://maxdoit.com/rrg-radar/
cover: ../../assets/portfolio/rrg-radar.jpg
tags: [Investing Tool, Data Visualization, Automation]
order: 6
summary:
  problem: "Signals of money rotating between markets are scattered across dozens of tickers."
  solution: "Data is fetched automatically and each asset’s strength and momentum against its benchmark is plotted in four quadrants."
  result: "Three views and three time frames, updated automatically at 6:30 a.m. every trading day."
  status: "Personal project with a public site."
---

## The problem this project solves

Investors can see individual stocks rise and fall every day, but not the thing that matters most: **where money is flowing from, and where it's flowing to**. Are US stocks stronger than emerging markets? Is capital moving into gold or into bonds? These "rotation" signals are scattered across dozens of instruments, and staring at quotes with the naked eye will never piece together the full picture.

The RRG (Relative Rotation Graph) is a chart built for exactly this: it plots each asset's strength and momentum relative to the market across four quadrants (Leading, Weakening, Lagging, Improving), making capital flows obvious at a glance. But RRG tools on the market are either paid, or don't let you customize the instruments.

## My solution

Build my own — and make it **fully automatic**:

- Three perspectives: global asset rotation (stocks, bonds, gold, commodities, Bitcoin), the 11 US stock sectors, and major global markets (US, Europe, Japan, Taiwan, China, Korea, India)
- Three timeframes (120/60/20 days) to see long-, medium-, and short-term rotation at once
- Every trading day at 6:30 AM (after the US close), GitHub Actions automatically fetches data, recalculates, and deploys — open the page and it's always current
- Zero operating cost: data comes from Yahoo Finance, the site runs on GitHub Pages, free end to end

## Behind the scenes

Python standard library only (no third-party packages) computing an open-source approximation of the JdK RS-Ratio, output as a single self-contained HTML file; GitHub Actions handles scheduled updates.
