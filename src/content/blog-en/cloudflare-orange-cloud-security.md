---
title: "Should You Turn On Cloudflare’s Orange Cloud?"
description: "Most static sites and blogs should turn on Cloudflare’s orange cloud. Here’s 3 days of real traffic, when to wait, and what the free plan blocks."
pubDate: 2026-12-21
updatedDate: 2026-12-29
cover: /images/cloudflare-orange-cloud-security-cover-en.webp
tags: [Cloudflare, Information Security, Website Management]
draft: false
---

**Most static sites and blogs should turn on Cloudflare’s orange cloud, and the free plan is enough. The exception is when your HTTPS certificate hasn’t been issued yet. A gray cloud (DNS only) just hands out your server’s address, while an orange cloud (proxied) lets Cloudflare inspect requests first. Within 3 days of turning on the orange cloud, I saw about 492 requests scanning my site for suspicious paths.**

![What you miss with Cloudflare’s orange cloud off: Max holds an orange shield in front of a website to block scanner bots](/images/cloudflare-orange-cloud-security-cover-en.webp)

I learned this the hard way on my own site. I’d always used Cloudflare for DNS on maxdoit.com, and I’d always assumed it was blocking things for me. Then one day I wanted to know which crawlers had been hitting my site lately. I opened Cloudflare Analytics and found an empty request log. Not a single request. When I dug into the DNS settings, all 9 records showed a gray cloud (DNS only). My traffic had never gone through Cloudflare.

I’ll cover three things here. What security issues worry site owners most these days? Which ones can the orange cloud help with, and which ones are beyond its reach? How does it compare with similar services? At the end, I’ll walk you through exactly how I turned it on, including the attempt that failed.

## What’s the Difference Between the Orange Cloud and the Gray Cloud?

On the DNS page in your Cloudflare dashboard, you’ll see a cloud to the right of the records your site uses (A, AAAA, and CNAME).

- **Gray cloud (DNS only)** — Cloudflare is the phone book. Someone asks, “Where’s maxdoit.com?” Cloudflare gives them the server’s IP address, and they connect directly. Cloudflare never handles the traffic, so it can’t log or block anything.
- **Orange cloud (proxied)** — Cloudflare is the security guard at the entrance to your building. Everyone checks in with the guard before heading to your site. Analytics can show you which countries requests came from, what software they used, and which pages they asked for. The guard can turn away suspicious visitors at the door.

So when someone says, “I use Cloudflare,” my first question is, “Are you using the phone book or the security guard?”

### When should you wait before turning on the orange cloud?

In the first two cases, stay on gray until you’ve fixed the issue. In the third, you can turn it on but should leave one switch off.

- **Your HTTPS certificate hasn’t been issued.** GitHub Pages has to confirm that your domain points to it before issuing a certificate, and turning on the orange cloud too early blocks that check. The full order is in “[7 Things to Do After Connecting a Cloudflare Domain to GitHub Pages](/en/blog/cloudflare-domain-github-pages/).”
- **Your SSL/TLS mode is Flexible and your host forces HTTPS.** The two sides keep redirecting each other and the site won’t load. Switch to Full (strict) first.
- **Your site receives webhooks**, such as payment callbacks or GitHub notifications. The orange cloud is fine, but leave Bot Fight Mode off so it doesn’t block legitimate services.

## How Does Someone Replace Your Homepage?

In the early days of the web, you’d often hear about hackers replacing a site’s homepage with a manifesto of their own. That’s called defacement. A lot of people assume the hacker took over the entire virtual machine (VM). Usually, they didn’t. Think of the VM as a building and the website software as the person at the front desk who has the key to the display case. A hacker can leave the building intact. Trick the person at the desk or steal the key, and you can swap out what’s in the case — the homepage file.

Here are four common ways that happens.

1. **A vulnerability in the site’s software or a plugin.** Say a WordPress plugin has a known security flaw and you haven’t updated it. A specially crafted request can get the software to do what the hacker wants, like upload a file that gives them remote control (a web shell). From there, they can change any page.
2. **Stolen login credentials.** If you use a weak password for your admin account, FTP, or SSH, or reuse a password from another site, a hacker may get in through brute force or credential stuffing. Then they can sign in as a legitimate user and edit the homepage.
3. **Unchecked file uploads.** If a site doesn’t check file types on uploads for comments, profile pictures, or attachments, a hacker can upload code in place of an image and the server will run it.
4. **A compromised site on the same server.** Early budget shared hosting services put lots of sites on one machine. If the host didn’t properly isolate file permissions, someone who broke into a neighboring site could get to your files too.

What matters in a homepage defacement is that **the hacker got permission to write to your site’s files**. They might have tricked someone, stolen access, or gotten it from the software itself. They didn’t need control of the whole VM.

So how does the orange cloud lower the risk? In cases 1 and 3, the attack requests have to pass through Cloudflare’s WAF first. If it spots a known attack pattern, like code in an upload field or specially crafted parameters sent to a vulnerable path, it blocks the request before it reaches your server. Bot protection and rate limiting also make it slower and more expensive to automate vulnerability scans and password guessing.

**The orange cloud lowers your risk. It doesn’t make you immune.** If a hacker uses a stolen password that works or exploits a new flaw that hasn’t been disclosed yet (a zero-day vulnerability), the request can look just like a regular visitor’s. Even the guard can’t tell the difference. And if your origin IP leaks, a hacker can bypass Cloudflare and go straight to your server. You still need updates, strong passwords, two-factor authentication (2FA), and backups.

## 6 Security Issues Site Owners Worry About Most Today

I’ve grouped the concerns I hear most often into 6 categories. Here’s where the orange cloud helps with each one.

| Concern | Can the orange cloud stop it? | What else do you need? |
|---|---|---|
| 1. A DDoS attack takes the site down | Yes. Even the free plan includes unlimited DDoS protection, with no extra charges when you’re under attack. | If the usual protection can’t keep up, temporarily turn on the Under Attack Mode challenge page. |
| 2. Someone hacks the site, changes pages, or inserts spam links | Partly. The free WAF only covers high-impact vulnerabilities that attackers widely exploit. | Keep your software and plugins up to date and back up your site. These are the basics. |
| 3. AI crawlers copy the whole site | Partly. You can see and block them, but blocking them also costs you AI citations. | Decide whether you care more about traffic or preventing copying. I’ll get into that trade-off below. |
| 4. Someone brute-forces the admin password | Partly. Rate limiting can slow down repeated guesses, but it can’t stop someone who has the correct password. | Use strong passwords and 2FA, and add Turnstile to the login page. |
| 5. Form spam and credential stuffing | Partly. Rate limiting can block rapid requests. The free plan gives you 1 rule. | Add Turnstile verification to your forms. |
| 6. Members’ personal information leaks | No. That’s an issue for the application and database. | Limit access to the minimum needed, use encryption, run regular checks, and get a professional assessment if needed. |

The table sums up where the orange cloud fits. **It can filter traffic by volume and identity, so it can stop floods of requests and known bots. It can’t lock doors you’ve left open, like weak passwords, outdated plugins, and flaws in your software.** Think of it as a firewall. You’ll still need to take care of the rest of your site’s security.

### How does the orange cloud block attacks?

The orange cloud is a reverse proxy. Visitors connect to Cloudflare, and Cloudflare connects to your server. That position is what makes all the protection possible. Since traffic has to pass through Cloudflare, it can inspect, block, or distribute requests.

- **DDoS protection.** The problem in a DDoS attack is sheer volume. Cloudflare spreads the traffic across its network of locations around the world, where it absorbs and filters out attack traffic so far less of it reaches your server. Picture hundreds of guards on duty at the entrance. No matter how big the crowd gets, it can’t overwhelm the front desk. With CDN caching, Cloudflare can also serve files like images, CSS, and JavaScript directly. It doesn’t cache HTML pages by default, so that takes extra setup ([Cloudflare docs](https://developers.cloudflare.com/cache/concepts/default-cache-behavior/)).
- **Web application firewall (WAF).** The guard checks the contents of each request. If it matches a known attack pattern, like database commands in an input field (SQL injection) or code in an upload field, the guard blocks it before it reaches your server. The plan matters here. The free plan only includes the stripped-down Free Managed Ruleset, which covers high-impact, widely exploited vulnerabilities. You need Pro or higher for the full Cloudflare Managed Ruleset and the OWASP rules ([Cloudflare’s plan comparison](https://developers.cloudflare.com/waf/managed-rules/)). Cloudflare maintains and updates the rules, so when a new flaw goes public, the WAF may block attacks for a while before you update your plugins. It doesn’t replace the update.
- **Bot protection.** Cloudflare tries to tell whether there’s a person using a browser or a program making the request. It looks for signs of known bots and issues a computational challenge. A real visitor’s browser passes without the visitor noticing. A bot making lots of requests has to spend a lot of computing power, making scanning and spamming less worthwhile.
- **Rate limiting.** Cloudflare blocks requests when too many come from the same source in a short time. Brute-force password attacks and form spam both depend on sending lots of requests fast. Slow them down and they lose much of their effectiveness.
- **Hiding the origin IP.** With the orange cloud on, a public DNS lookup shows Cloudflare’s IP address and hides your server’s real IP. A hacker who wants to slip past the guard and go straight to the front desk first has to find it. That assumes your origin IP hasn’t leaked elsewhere, like in old DNS records or email headers.

The same logic explains what gets through. When a request looks perfectly normal, like a login with the right password or a properly formatted query, the guard has no reason to stop it. You have to lock those doors on the server and in your application.

## Which of the Four Levels of Orange Cloud Protection Does Your Site Need?

### Level 1 works automatically with no setup

As soon as you turn on the orange cloud, DDoS protection and the basic set of managed WAF rules kick in, even on the free plan. With CDN caching, Cloudflare can serve files like images and CSS directly. For static or mostly static sites like company websites and blogs, this level is a good place to start.

### Level 2 — Turn on Bot Fight Mode with one switch

Bot Fight Mode targets known bot behavior by issuing computational challenges that drive up the cost of sending lots of requests. It’s available on the free plan, with one big catch. **It applies to the entire domain, and you can’t make exceptions with an allowlist.** If your site uses webhooks (like payment callbacks or GitHub notifications) or uptime monitoring, it may block those legitimate services too. Your only option is to turn it off for the whole domain. You can’t let a single path through. I left it off so I could collect a few days of crawler data and see who was knocking before I decided.

### Level 3 adds custom rules and rate limiting

The free plan gives you 5 custom WAF rules and 1 rate limiting rule. You can choose what to do based on country, User-Agent, or path. You might challenge every request from a particular country, block a specific crawler outright, or block an IP that sends too many requests in a short time. You only get a few rules, so use them where they’ll count.

### Level 4 is the emergency switch, Under Attack Mode

This is the “Checking your browser” page you sometimes see before entering a site. Turn it on when you’re under a DDoS attack and the usual protection can’t keep up. Every visitor has to pass a JavaScript check first, and most bots can’t. Keep it off the rest of the time. Real visitors have to wait a few extra seconds, and search engines and AI crawlers get blocked too, which hurts both SEO and AI citations. Turn it on during the attack and off when the attack ends.

## Which Crawlers Should You Allow if You Want AI Search to Find You?

A lot of site owners want ChatGPT and Perplexity to cite them, but they’re also worried AI crawlers will copy their entire site. Block every crawler and you also reduce your chances of being cited.

You don’t have to choose one or the other. You can let crawlers used for search and citations through and block only those used exclusively for training. Anthropic, for example, uses ClaudeBot to collect training data, Claude-SearchBot for search indexing, and Claude-User to fetch pages when a user asks a question ([Anthropic’s explanation](https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)). You can also put a distinctive marker (a canary) in your content so you’ll have evidence if someone copies the site. I put citations first because the whole strategy for this site is to help people find me through AI search. If you sell courses or publish exclusive data, you might make the opposite choice. Think it through before you change the settings. It’s easy to see a “Block AI crawlers” switch and flip it out of habit.

## How Cloudflare Compares With Other Services

These services all sit in front of your website, but they serve different needs. Here are the public prices I found in December 2026.

| Service | Free tier | Starting price | Strengths | Limitations |
|---|---|---|---|---|
| Cloudflare | CDN, WAF, unlimited DDoS protection, and Bot Fight Mode | Pro averages US$20/month billed annually | Most complete free tier, works with any host | No exceptions for bot protection on the free plan. Advanced bot scores require Enterprise. |
| Vercel Firewall + BotID | BotID Basic is free | BotID Deep Analysis costs US$1 per 1,000 checks | Built into Vercel hosting, especially easy for Next.js sites | Tied to Vercel. Switch hosts and you lose it. |
| Bunny Shield | Basic is free | Advanced costs US$9.50/month (includes 50 million requests) | Lowest price among paid WAFs | You have to use Bunny’s CDN first. |
| Sucuri | No free firewall | Firewall starts at US$9.99/month | Someone can help clean up malware after a hack | Cleanup requires a platform plan starting at US$229/year. |
| AWS WAF + Shield | Shield Standard is free | Pay per request. Common Bot Control is included. Advanced protection adds US$5 per million requests. | Easy to integrate for teams already on AWS | Complicated to put together yourself, with costs that are hard to estimate for small sites. |

**For a small site, start with Cloudflare’s free tier. When you pay another provider, you’re usually buying one of two things — malware cleanup after a hack (Sucuri) or the convenience of integration with your current host (Vercel or AWS).** Enterprise services like Akamai and Imperva offer custom quotes. Personal sites and small to midsize businesses rarely need them.

## What I Recommend for Each Type of Site

- **Static company sites and blogs** (like this one) — Turn on the orange cloud. Level 1’s automatic protection is enough. Look at the data before deciding on Bot Fight Mode.
- **WordPress sites** — Turn on the orange cloud, keep plugins and WordPress core up to date, and use 2FA for admin logins. Most of the risk comes from plugin vulnerabilities and weak passwords. The orange cloud is just one layer. If you’re worried about having no one to clean up after a hack, look into Sucuri.
- **Online stores and membership sites** — Turn on the orange cloud, protect logins and forms with Turnstile, and use rate limiting. Upgrade to Cloudflare Pro when you run out of rules or need finer control over bots.

## Frequently Asked Questions

### Will turning on the orange cloud slow down my site?

Usually it won’t. It may even speed things up. The orange cloud also enables CDN caching, so visitors can get files like images and CSS from the location closest to them. The trade-off is one extra hop for requests that aren’t cached.

### Is the free plan enough?

It is for most personal and small business sites. What the free tier lacks is fine control — more rules, exceptions for bots, and advanced analytics. When you need to let a particular service through on a particular path, it’s time to upgrade to Pro. The reason to pay for Pro here is the extra control, more than the strength of the protection.

### What should I do first during a DDoS attack?

First, check that the orange cloud is on. If it’s off, the attack goes straight to the origin and Cloudflare can’t block anything. Then check Cloudflare Analytics for the countries the requests come from and the paths they hit, and use custom rules or rate limiting to block specific traffic. If the usual protection still can’t keep up, temporarily turn on Under Attack Mode, and remember to turn it off when the attack ends.

### How do I check that the orange cloud is working?

There are two ways. Check whether the cloud is orange on the DNS page in your dashboard, or open `https://your-domain/cdn-cgi/trace`. If the page returns data, your traffic is going through Cloudflare.

### I have several sites. Does turning on one orange cloud protect them all?

No. **You turn on the orange cloud one DNS record at a time. It doesn’t automatically cover every site you’ve built.** You can tell by looking at the URL. Who built the site makes no difference.

- **A path on the same domain** (like `maxdoit.com/100-up-and-down-stocks/`, where this site’s stock tool lives) shares the main site’s DNS record. Turn on the orange cloud and both are protected.
- **A subdomain** (like `shop.maxdoit.com`) has its own DNS record. You need to turn the cloud orange on that record too.
- **A different domain or a URL from a hosting platform** (like `*.workers.dev` or `*.github.io`) falls outside your domain, so your WAF and bot rules don’t apply. For example, my demo store runs on Cloudflare Workers. Its traffic already passes through Cloudflare’s edge network, so it still gets DDoS protection. To apply my own rules, I’d first have to connect it to one of my subdomains and turn on the orange cloud.
- **A client’s site** using the client’s own domain needs the orange cloud turned on in the client’s Cloudflare account. Building the site for them doesn’t automatically give them protection.

If you manage several sites, start by listing each site’s URL and the color of the cloud on its DNS record. People usually remember the main site. It’s the subdomains and platform URLs that tend to slip through the cracks.

## Conclusion

For my static blog, Cloudflare’s free plan is enough for now. It requires no code changes and gives you DDoS and basic WAF protection as soon as you turn it on. But it’s still just the guard at the entrance. It can stop a crowd from rushing in, but it can’t lock a door you left open. Start by checking whether your cloud is orange or gray. It costs nothing, and it’s the step people miss most often.

For the basics of domains and DNS, see my earlier post on [setting up a domain and Cloudflare](/en/blog/cloudflare-domain-github-pages/). For the full results of my SEO and security tests on this site, see my [SEO/AEO case study](/en/blog/seo-aeo-site-case-study/).

---

## Appendix — How I Turned On the Orange Cloud, Step by Step

Here’s what I did in the early hours of 2026-12-18, including the attempt that failed.

**I went looking for crawler activity and found no records.** I asked an AI agent to pull my crawler data from Cloudflare. The analytics were completely empty. A closer look at DNS showed gray clouds on all 9 records for maxdoit.com (4 A records and 4 AAAA records for the root domain, plus 1 CNAME for www). Cloudflare handled DNS, but my traffic had never gone through it. There was no way to look up past crawler activity. I’d have to start collecting data from the moment I turned on the proxy.

**Before turning it on, I checked the SSL mode.** My origin is GitHub Pages, with HTTPS enforced. If Cloudflare’s SSL mode is set to Flexible, it conflicts with the origin’s forced HTTPS redirect and creates a redirect loop. I confirmed my site was set to Full at the time, which avoids the loop. If your server already has a valid HTTPS certificate, choose Full (strict) so Cloudflare also verifies that the certificate is genuine.

**My first attempt through the API failed.** I asked the AI agent to switch the records to proxied through the API. Cloudflare returned a permissions error. I’d given the agent read access only, with no permission to write DNS records. Before trying another approach, I checked that all the records were unchanged and the site was untouched. That’s a mistake worth writing down. Match the permissions you give an AI agent to the job you assign it, or it may get halfway through before it finds out it can’t finish.

**On my second attempt, I started small and made the changes by hand in the dashboard.** I signed in to Cloudflare and turned on the proxy for just the www record. Once I’d checked that the site worked, I turned it on for the 8 records on the root domain. I left all the TXT records for domain verification and email (SPF, DKIM, and DMARC) alone. Those shouldn’t be proxied in the first place. I didn’t change any record values or TTLs. All I touched was the proxy switch.

**I checked the live site one page at a time.** I opened the homepage, the English homepage, and one English post. I saw no redirect loops, 52x errors, or certificate warnings, and www redirected to the root domain correctly. Finally, I opened `/cdn-cgi/trace` to confirm that traffic was going through Cloudflare (HTTPS, TLS 1.3).

**I wanted to see the data before turning on more protection.** I left Bot Fight Mode off. My plan was to collect 3 days of request data, look at traffic by country, see which crawlers visited and what share of traffic each accounted for, then decide whether to turn it on and who, if anyone, to block. There are a lot of switches. Doing things in the right order helps you avoid blocking your own services.

The part that held me up the longest was permissions. There’s no application or approval process for the orange cloud. The switch is right there on the DNS page. Turning it on was easy. The hard part was realizing I’d had it off all along.

### Follow-up after 3 days of data — I added one WAF rule

Three days after turning on the orange cloud, I pulled the request data for 2026-12-18 01:49 through 2026-12-21 09:35. What I found was completely different from what I’d been worried about.

- There were 28,581 requests in total. Subtract Cloudflare’s own performance reports (13,679 RUM beacons) and that left 14,902 actual requests.
- Traffic from China, my biggest worry, came to just 19 requests, or 0.13% of actual requests, all to the homepage. In these 3 days at least, I didn’t see a flood of requests from China.
- Recognizable automated traffic included Meta crawlers, path scanners, HeadlessChrome, and ClaudeBot (125 requests). ClaudeBot collects training data, so that number doesn’t tell me whether AI is citing my posts. For now, I’m leaving Bot Fight Mode off and letting AI crawlers through.
- The real noise came from scanners. In 3 days, about 492 requests hit paths like `wp-admin`, `.env`, and `.git`, looking for the WordPress admin area and exposed configuration files. This is a static site. None of those things are here, but the requests still come in.

So I added just one custom WAF rule to block requests for those paths at the door.

**A warning first: this site is built with Astro and has no WordPress admin. If you run WordPress, don’t copy this rule as is. `wp-admin` and `wp-login.php` are your own way in, and blocking them locks you out too.**

Here’s how I did it.

**Step 1. Open Security rules.** Select your domain in the Cloudflare dashboard. In the left sidebar, go to Security → Security rules. Under Custom rules, click Create rule. The free plan gives you 5 rules.

**Step 2. Fill in the rule.** Enter `block-scanner-paths` under Rule name. Use one expression for all the conditions. The rule matches if the URI Path contains any of the following strings.

```
(http.request.uri.path contains "wp-admin") or (http.request.uri.path contains "wp-login.php") or (http.request.uri.path contains "/.env") or (http.request.uri.path contains "/.git/")
```

Choose Block as the action. The live preview below the form shows which past requests the rule would have matched. On my site, every match was a scan. I saw no sign that the rule would block requests for legitimate pages, so I clicked Deploy.

![WAF custom rule form with the rule name block-scanner-paths and URI Path conditions for wp-admin, wp-login.php, and /.env](../../assets/blog/cloudflare-orange-cloud-security/01-waf-rule-form.png)

**Step 3. Check that the rule is active.** After deployment, the rule appeared in the Custom rules list (1/5) with the status Active.

![Custom rules list after deployment showing block-scanner-paths as active](../../assets/blog/cloudflare-orange-cloud-security/02-waf-rule-active.png)

**Step 4. Test it on the live site.** Once the rule was live, I requested both paths directly. `/wp-admin/` and `/.env` both returned 403 (blocked by Cloudflare), and the homepage still returned 200 as usual. The rule looks only at the URL path, so it blocks any visitor who matches. Before you set one up, make sure none of your real URLs contain these strings.

The value of that rule had little to do with the size of the attack it stopped. On a static site, there was nothing there to steal anyway. What used to be background noise — someone trying the back door — was now something I could see and block. Turning on the orange cloud made that possible. Back when the cloud was gray, I couldn’t even see those requests.
