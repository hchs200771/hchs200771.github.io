---
title: GeoTwin | Slope and rail monitoring alerts with a 3D digital twin
description: A monitoring platform for slopes, metro lines and railways, built from scratch. Three-level alerts, rainfall warnings, and multi-epoch 3D point cloud comparison.
url: https://maxdoit.com/slope-monitor-demo/
cover: ../../assets/portfolio/slope-monitor.jpg
tags: [Monitoring Alerts, 3D Digital Twin, Data Visualization, Web App]
order: 1
summary:
  problem: "Monitoring data sits in different vendors’ systems and spreadsheets, so engineers piece it together before deciding whether to raise an alert."
  solution: "Instruments, maps, rainfall and 3D point clouds share one platform with three-level threshold alerts."
  result: "You can see at once which instrument passed its threshold, which way it is moving and whether rainfall is related."
  status: "Public demo site. The work sites and monitoring data are fictional."
---

## The problem this project solves

Monitoring a slope, a metro corridor or a railway means inclinometers, GNSS receivers, survey prisms, crack meters and rain gauges. Their data usually sits in separate vendor systems and spreadsheets, so an engineer deciding "is something moving, and do we need to report it?" has to piece numbers, maps and rainfall together by hand.

GeoTwin puts all of it in one platform: **which instrument has crossed its threshold, which way the ground is moving, and whether rainfall is driving it, visible as soon as you open it.**

The three demo sites (a mountain highway slope, a metro line with stations, and a railway slope on LoRaWAN), their readings and thresholds are all fictional. The simulation advances 15 minutes every 5 seconds.

## Monitoring and alerts

- **Three alert levels**: alert, alarm and action thresholds, checked against both cumulative values and rate of change
- **Rainfall warnings**: 1-hour and 24-hour road rainfall thresholds flagged per rain gauge
- **Alarm handling**: a cross-project queue of alarms to acknowledge, handling notes, close or mark as false, notification log and audit trail
- **Maps**: Taiwan NLSC base maps and aerial imagery, instrument status markers, displacement vectors and a rainfall layer

## 3D digital twin

Built on CesiumJS, the 3D scene layers point clouds, route models, aerial orthophotos and monitoring points together:

- **Fly along the route**: inspect a highway, railway or metro line by chainage, with each section's status shown along the way
- **Multi-epoch point cloud comparison**: switch between the baseline and later surveys and see by color where ground has settled or heaved
- **Surrounding hazard layers**: active faults, soil liquefaction potential, landslide-sensitive zones and urban zoning (illustrative data in the demo)
- **Measure and profile**: distances, height differences and cross-sections inside the scene, no desktop GIS needed

## Point analysis and data quality

- **Per-point analysis**: time series, rates, IPI/SAA depth profiles, GNSS and prism XYZ displacement
- **Data quality**: data flags, completeness heat map, device battery and signal, calibration schedule and maintenance notes
- **Survey database**: TWD97 TM2 coordinates compared with baseline and previous surveys; CSV import checks for missing, duplicate and outlier values

## AI assistant

Ask questions about the monitoring data: displacement ranking, trend forecasts, rainfall-to-displacement lag correlation, risk scores and weekly summaries.

- **Trend forecasts**: 7-day linear regression; when movement accelerates, the inverse-velocity method (Fukuzono 1989) estimates a possible failure window
- **Rainfall scenarios**: finds the lag between rainfall and displacement response and simulates the next storm's effect

The demo reasons with rules and statistics in the browser. The production plan is a large language model with tool calls into the monitoring database.

## Reports and roles

- **Reports**: daily, weekly, monthly and incident reports; pick sections, then print or save as PDF
- **Three roles**: administrator, monitoring engineer and owner (read-only), each with different permissions
- **Navigation**: cross-project search (⌘/Ctrl + K), and every view has its own URL, so you can share a link to a single instrument

## Under the hood

- **Front end**: plain JavaScript modules, no framework, deployable straight to GitHub Pages
- **Maps and charts**: Leaflet and ECharts; the 3D scene runs on CesiumJS
- **Data**: a fixed random seed generates reproducible simulated data; user actions are stored in the browser's localStorage

[Open the demo](https://maxdoit.com/slope-monitor-demo/) and pick a role on the login screen to start. The interface is in Traditional Chinese.

For what each feature is for, how it compares with typical monitoring platforms, and how it was built, read [A slope monitoring platform beyond status lights](/en/blog/geotwin-slope-monitoring-ai/).
