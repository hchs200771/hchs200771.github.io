---
title: "A slope monitoring platform beyond status lights: surveys, 3D point clouds and AI in one view"
description: GeoTwin is a slope and rail monitoring platform I built from scratch, combining three-level alerts, rainfall warnings, survey XYZ data, multi-epoch 3D point clouds and AI trend forecasts. What each feature is for and how it differs.
pubDate: 2026-12-19
cover: /images/geotwin-slope-monitoring-ai-cover-en.webp
tags: [Vibe Coding, Claude Code, AI Agent]
---

**A typical slope monitoring platform shows status lights and sends alarms. GeoTwin aims to let an engineer answer three questions on one screen: where is the ground moving, why, and will it get worse? So it brings together automated monitoring, manual surveys, 3D point clouds, public map layers and AI trend forecasts, designed around Taiwan's alert conventions.**

GeoTwin is a demo platform I built from scratch, with three fictional sites: a mountain highway slope, a metro line and a railway slope. Pick a role on the [demo](https://maxdoit.com/slope-monitor-demo/) login screen to try it (the interface is in Traditional Chinese), or read the [portfolio entry](/en/portfolio/slope-monitor/). This post covers the platform's features, what each one is for, how it differs from typical monitoring platforms, and how I built it.

## Why a monitoring and alert platform is needed

Slope monitoring means installing instruments on hillsides, retaining walls and next to metro excavations to keep measuring whether the ground is sliding or deforming, so warning signs show up before a collapse. Common instruments:

| Instrument | What it measures |
| --- | --- |
| Inclinometers (IPI, SAA) | Which direction and how far the ground moves at different depths |
| GNSS, survey prisms | XYZ changes of surface points, measured by satellite or total station |
| Crack meters | Whether cracks in structures or rock are widening |
| Rain gauges | How much rain has fallen; most landslides in Taiwan follow heavy rain |
| Strut load cells | How much force the steel struts holding back excavation walls carry |

The problem is the data lives everywhere: automated readings in a vendor's system, survey XYZ results in spreadsheets, point clouds and aerial imagery in other software, rainfall on the weather agency's site. To decide whether to raise an alarm, an engineer has to piece it all together.

I built this platform because a friend in surveying and 3D modeling wants a monitoring platform he can sell to multiple clients. He planned three parts: a monitoring database, a 3D digital twin and AI inference. A digital twin is a 3D copy of the real site on screen, with live monitoring values shown on the copy.

## GeoTwin's features and what each one solves

![GeoTwin overview dashboard with a site-wide alarm banner at the top and four stat cards: monitoring points, normal, alarm or action, and highest 24-hour rainfall, above a road rainfall warning bar](../../assets/blog/geotwin-slope-monitoring-ai/01-dashboard.jpg)

The overview dashboard shows at a glance how many points are in alarm, whether rainfall has crossed road thresholds, and which alarms nobody has acknowledged yet.

| Feature | What it's for | Main users |
| --- | --- | --- |
| Overview dashboard | Grasp site status in 10 seconds, for morning checks or client briefings | Monitoring engineers, owners |
| Map | Instrument status, displacement direction and rainfall on Taiwan's national base maps and aerial imagery | Monitoring engineers |
| Alarm center | Handle alarms across sites: acknowledge, add notes, close, mark false, with every step logged | On-duty engineers |
| Point analysis | Time series, rates and depth profiles for one instrument, to tell real deformation from bad readings | Monitoring engineers |
| Survey database | Import each survey's XYZ results and calculate displacement against baseline and the previous survey | Surveyors |
| Data quality | Completeness, battery, signal and calibration schedule, to rule out device faults before judging the ground | Maintenance staff |
| 3D digital twin | Point clouds, models and monitoring points along a route, comparing terrain across surveys | Engineers, owners |
| AI assistant | Ask for rankings, trend forecasts, rainfall correlation and risk scores | All roles |
| Reports | Daily, weekly, monthly and incident reports, printed or saved as PDF for clients | Monitoring engineers |

### Three alert levels, following Taiwan's conventions

Each instrument has three thresholds, preset limits that trigger reporting or action when crossed:

- **Alert**: values start to drift; watch more closely
- **Alarm**: notify the relevant parties and prepare to respond
- **Action**: start responding, such as closing a road or evacuating

GeoTwin checks both cumulative values and rate of change. Even if the total hasn't crossed a threshold, a sudden jump within a day still raises a flag. Rainfall has separate 1-hour and 24-hour road thresholds, so gauges light up one by one during heavy rain.

### 3D digital twin: see where the ground is settling along a route

![GeoTwin 3D digital twin with point clouds and monitoring points along a highway over aerial imagery, route sections on the left and baseline, second and third survey tabs at top right](../../assets/blog/geotwin-slope-monitoring-ai/02-3d-twin.jpg)

A point cloud is millions of 3D coordinates from laser scanning or drone surveys that "photograph" terrain as a digital model. GeoTwin's 3D scene is built on CesiumJS, an open-source library for rendering 3D globes and terrain in the browser:

- **Fly along the route**: inspect highways, railways and metro lines section by section by chainage, with each section's alarm status shown along the way
- **Compare surveys**: switch between the baseline and later point clouds and see by color where ground has settled or heaved
- **Surrounding hazards**: overlay active faults, soil liquefaction potential, landslide-sensitive zones and urban zoning
- **Measure and profile**: distances, height differences and cross-sections right in the scene, without opening desktop software

### AI assistant: code does the math, the model never invents numbers

What you can ask:

| You can ask | How it's computed |
| --- | --- |
| Which points moved the most? | Ranked by displacement over the period |
| What will happen to this point? | 7-day linear regression with a 95% prediction interval and when each threshold will be reached; when movement accelerates, the Fukuzono inverse-velocity method takes over |
| Is rainfall related to movement? | Lagged correlation between rainfall and displacement, finding how long after rain the ground starts moving |
| How risky is this project? | A weighted 0 to 100 score from alarm level, displacement trend, recent rainfall, distance to faults and liquefaction potential |

The Fukuzono inverse-velocity method is a common empirical tool in slope engineering: a slope about to fail moves faster and faster, so plotting the inverse of velocity and extrapolating to zero gives a possible failure window.

Every answer includes its reasoning: which data period, which method and which parameters. The demo reasons with rules and statistics in the browser. In production, these analysis functions become tools for a large language model: **the model understands the question and explains the result, and every number comes from code.** Engineering monitoring numbers affect safety, so a model must not guess them.

## How it differs from typical monitoring platforms

Before building, I had AI compile public information on 11 international commercial monitoring platforms, including Senceive, Leica, Trimble and Worldsensing, plus slope monitoring cases and alert terminology in Taiwan. These vendors are mature on alarms, reports and permissions, and GeoTwin covers those basics too. The difference is how much it brings together:

| Aspect | Typical platforms | GeoTwin |
| --- | --- | --- |
| Data scope | Mainly automated instruments | Automated instruments, manual survey XYZ, point clouds, aerial imagery and public layers in one platform |
| 3D | Mostly floor plans, photos or 2D maps; a few have 3D viewers | Route inspection, multi-survey point cloud comparison, measuring and profiles in a 3D scene |
| AI | The vendor pages reviewed barely mention AI | Trend forecasts, rainfall correlation and risk scores, with reasoning shown |
| Localization | Foreign products need extra setup | Taiwan's three alert levels, TWD97 coordinates, national base maps, road rainfall thresholds |
| Hazard layers | Rare | Faults, liquefaction, landslide-sensitive zones and zoning overlaid in the 3D scene |

The comparison is based on vendor marketing pages, not hands-on use; "not mentioned" doesn't mean a product lacks it.

## GeoTwin's advantages

- **Survey data is first-class**: many platforms only ingest automated instruments. GeoTwin treats periodic total station and GNSS surveys as core data and checks imports for missing, duplicate and outlier values. For a surveying firm, the platform sells its strongest capability.
- **One screen answers "why is it moving"**: displacement, rainfall, geological sensitivity and faults side by side, to tell a short-term rain response from ongoing deformation driven by geology.
- **Rule out device problems before judging the ground**: the data quality page flags completeness, battery, signal and instruments due for calibration, so a faulty sensor isn't mistaken for a landslide warning.
- **Alarms don't flood the on-duty engineer**: the demo data started with 30 unacknowledged alarms. Testing showed that would numb anyone on duty, so it keeps only the 6 that truly need action, with handling notes on the rest.
- **Every view has a shareable URL**: each instrument and page has its own address, so a colleague opens exactly the same screen.
- **Owners can follow it too**: every page has a "what this does and what you get" guide, and the owner role can view and produce reports without changing settings.

## How I built it

1. **Split into three phases**: the monitoring dashboard is phase one, the 3D scene is phase two, and AI trend forecasting is phase three. I built a clickable phase one for my friend first, because a screen someone can click gets them to say what they really want faster than ten pages of discussion.
2. **Research before writing the spec**: the comparison table above is the result. Three alert levels, the site-wide alarm banner, handling records and scheduled reports all came from commercial products.
3. **Answer open questions with defaults**: for example, data sources assume automated stations reporting periodically over LoRaWAN (a low-power, long-range wireless protocol) plus manual surveys, and public layers start as labeled illustrative data. People give feedback on a finished product much faster than they fill in a questionnaire.
4. **Claude plans, Codex and sub-agents build**: Claude Code wrote the spec and shared interfaces; Codex built multi-project support, alarms, the survey database and reports; three sub-agents built the 3D twin, the AI assistant and the data catalog. Defining shared interfaces first is like fixing where the plumbing goes before several crews work on a house at once.
5. **Test and fix**: after integration, every page was used on desktop and mobile, fixing too many alarms, flat-terrain point clouds turning into noise when colored by elevation, and help text taking too much room on phones.

For another project built with the same division of labor, read [How I used prompts to build a secure, fast e-commerce site](/en/blog/prompt-ecommerce-security-performance/).

## FAQ

### Is GeoTwin a real, running monitoring system?

No, GeoTwin is currently a demo platform. The three sites, readings, thresholds and external layers are fictional, and the simulation advances 15 minutes every 5 seconds. A production version would connect to field instrument data and real open data, with thresholds set for each client.

### Who is a slope monitoring platform for?

It suits organizations that monitor ground or structural deformation over the long term: highway and railway maintenance agencies, metro construction, hillside developments, and surveying or geotechnical firms that provide monitoring services. The multi-project portal lets one monitoring firm serve several clients on the same platform.

### Why not just use Streamlit?

Streamlit is a Python tool for building data pages quickly, and it suits internal analysis. Multiple projects, role-based access, a 3D scene and a mobile layout still call for a proper web front end. GeoTwin is built with Leaflet, ECharts and CesiumJS, so maps, charts and 3D all run smoothly in the browser.

### What's needed before going live for real?

Mainly data integration and a back end: an API to receive instrument data, a database, real LINE or email notifications, account login, and connections to official geological and land-use open data. If the client is a public works agency, security rules and the hosting environment need to be confirmed first, since they affect the quote.

If you have a monitoring, dashboard or digital twin project, [get in touch](/en/contact/).
