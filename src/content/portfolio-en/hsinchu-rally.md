---
title: Hsinchu Rally | A 3D browser racing game through Hsinchu, Taiwan
description: Drive a little truck loaded with rice noodles from Beipu Old Street to Nanliao Harbor and collect 10 Hsinchu badges. Plays in the browser on desktop and mobile.
url: https://rally.maxdoit.com/
cover: ../../assets/portfolio/hsinchu-rally.jpg
video:
  id: UZhEL5LSCOM
  poster: ../../assets/portfolio/hsinchu-rally-video.jpg
tags: [Browser Game, 3D, Three.js, Local Culture]
order: 8
summary:
  problem: "Local sights are usually presented as text and photos, which are easy to forget and rarely show how places connect."
  solution: "A real road network is compressed into one race track that passes 10 Hsinchu landmarks."
  result: "It opens in a browser, supports keyboard and touch, and ships as 1 HTML file."
  status: "Live and free to play."
---

## The problem this project solves

Hsinchu has an old street, grassland, a lake, a city gate and a fishing harbor, yet most people have visited only a few of them and couldn't say how they connect on a map. Hsinchu Rally strings them into a single race: **finish one run and you have a rough picture of the city.**

## How to play

- **Pick a car**: 6 vehicles, from a sports car to a small truck piled with rice noodles, plus driver outfits such as Hakka indigo, a cleanroom suit or a baseball jersey
- **Collect along the way**: every stop has its own item, such as Beipu's dried persimmons for repairs or a clock tower ticket for speed at Hsinchu Station
- **Watch the wind**: Hsinchu's seasonal monsoon pushes your car sideways, so steer against it, and dodge the convoy that cuts across lanes
- **Choose a route**: at the East Gate roundabout, take Zhongzheng Road for supplies or Minzu Road for the shortcut

![Route map with 10 stops from Beipu Old Street to Nanliao Harbor](../../assets/portfolio/hsinchu-rally-map.jpg)

The route follows real roads from OpenStreetMap, with about 47.7 km compressed into a 6.32 km track.

## Explore without racing

The 3D tour lets you step through each landmark model, with its street and the details to look for.

![Yingxi Gate in the 3D tour, with a caption noting that it stands in the middle of the East Gate roundabout](../../assets/portfolio/hsinchu-rally-gate.jpg)

Positions, scale and buildings are adapted for gameplay, so use it to get to know the area, not to navigate.

## Behind the scenes

- **Nothing to install**: Three.js renders the 3D scene live in the browser
- **Packed into 1 file**: code, font and 3D engine all sit in the same HTML file, which also plays offline once downloaded
- **No external assets**: scenery, cars and items are built in code, and the browser generates the sound in real time
- **Scores stay local**: best times are kept only in the player's own browser

## Where else this approach fits

The same approach works for tourism guides, exhibition interactives or small branded games: visitors scan a QR code and play, with no app to download.

[Open Hsinchu Rally](https://rally.maxdoit.com/), or watch the [32-second vertical clip](https://youtube.com/shorts/ze4TA3ugXig) first. The game's interface is in Traditional Chinese.

Road network and geographic data © OpenStreetMap contributors (ODbL).
