---
title: 7 Things to Do After Connecting a Cloudflare Domain to GitHub Pages
description: "Connecting a Cloudflare domain to GitHub Pages: DNS records, the orange cloud, HTTPS, Search Console verification, and anti-spoofing email records."
pubDate: 2026-12-07
updatedDate: 2026-12-22
cover: /images/cloudflare-domain-github-pages-cover-en.webp
tags: [Cloudflare, Website Management, SEO]
draft: false
---

**Connecting a domain bought on Cloudflare to GitHub Pages takes just three steps: add the DNS records, enter the custom domain in GitHub, and enforce HTTPS once the certificate is issued. The easiest trap to fall into is Cloudflare's proxy (the orange cloud), which is on by default and prevents GitHub from issuing an HTTPS certificate.**

This website used to live at `hchs200771.github.io` and has now moved to `maxdoit.com`. This post records the actual order of operations and what to watch out for at each step. From importing the DNS records to having the HTTPS certificate issued took less than half an hour; with Search Console, Bing, GitHub domain verification, and anti-spoofing email settings included, I added 15 DNS records in Cloudflare in total.

## Why buy the domain on Cloudflare

Cloudflare sells domains at cost: a `.com` is US$11.17 for the first year and for renewal, with no price hike in the second year, and DNS is managed directly by Cloudflare. A full price comparison with GoDaddy, Namecheap, HiNet, and 捕夢網 (two Taiwan-based registrars) is in "[Where Should You Buy a Domain? Comparing .com Prices at 6 Registrars](/en/blog/where-to-buy-domain/)".

After you buy the domain, Cloudflare's DNS page will be empty and will warn that "Visitors cannot reach maxdoit.com". The next step is to tell DNS that this domain's website lives on GitHub Pages.

## First, understand what DNS records are

DNS is like a domain's "address book". When someone types `maxdoit.com` into a browser, the browser first looks up this address book to find out which server to fetch the page from. Each line in the address book is called a "DNS record", and this post uses four types:

| Type | Plain-language meaning | Example |
| --- | --- | --- |
| A | Which IP address the domain maps to (the older IPv4 format, like `185.199.108.153`) | Which server the website lives on |
| AAAA | Same as above, but using the newer, longer IPv6 address format | For networks that support IPv6 |
| CNAME | "This name equals that name", like call forwarding | `www.maxdoit.com` equals `hchs200771.github.io` |
| TXT | A text note that other services can check | Proving the domain is yours, email rules |

In a record's "Name" field, `@` means the domain itself (`maxdoit.com`, also called the root domain), and `www` means `www.maxdoit.com`. Names added in front of the domain, like `www` and `blog`, are called "subdomains".

## Step 1: Add 9 DNS records in Cloudflare

The root domain (`maxdoit.com`) for GitHub Pages must point to the 4 IPv4 and 4 IPv6 addresses GitHub publishes, while `www` uses a CNAME pointing to `帳號.github.io`. GitHub provides 4 addresses for redundancy: if one server goes down, visitors can still reach the others. That makes 9 records in total:

| Name | Type | Content |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `@` | AAAA | `2606:50c0:8000::153` |
| `@` | AAAA | `2606:50c0:8001::153` |
| `@` | AAAA | `2606:50c0:8002::153` |
| `@` | AAAA | `2606:50c0:8003::153` |
| `www` | CNAME | `hchs200771.github.io` |

Use the IP addresses in [GitHub's official documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) as the source of truth.

Adding records one by one in the web interface is error-prone. Cloudflare's DNS page has an "Import" feature that lets you upload a text file and import everything at once. This file format is called "BIND format", the standard format used across the DNS industry. Each line is one record, in the order: name, time to live (`1` means let Cloudflare decide automatically), `IN`, type, and content. Save it as a `.txt` file in a text editor and upload it:

```text
$ORIGIN maxdoit.com.
@	1	IN	A	185.199.108.153
@	1	IN	A	185.199.109.153
@	1	IN	A	185.199.110.153
@	1	IN	A	185.199.111.153
@	1	IN	AAAA	2606:50c0:8000::153
@	1	IN	AAAA	2606:50c0:8001::153
@	1	IN	AAAA	2606:50c0:8002::153
@	1	IN	AAAA	2606:50c0:8003::153
www	1	IN	CNAME	hchs200771.github.io.
```

When importing, **do not check "Proxy imported DNS records"**, so the records stay on "DNS only" (the grey cloud). The reason is explained in the next section.

![The Import dialog on Cloudflare's DNS page, with the zone file selected and Proxy imported DNS records unchecked](../../assets/blog/cloudflare-domain-github-pages/02-dns-import.png)

Before uploading, confirm that "Proxy imported DNS records" below is unchecked, then click Upload.

![Cloudflare's DNS record list, with the Proxy status of the A and AAAA records all set to DNS only](../../assets/blog/cloudflare-domain-github-pages/01-dns-records.png)

After importing, every record's Proxy status should show the grey cloud, "DNS only".

## Step 2: Turn off the Cloudflare proxy first so GitHub can issue the HTTPS certificate

First, two terms:

- **HTTPS certificate**: the padlock icon in front of the address bar, meaning traffic between the browser and the website is encrypted. A website needs a "certificate" to prove its identity before the browser will show the padlock; without one, the browser warns that the site is "not secure". GitHub Pages automatically requests one for you from Let's Encrypt, a free certificate authority, so it costs nothing.
- **Proxy (the orange cloud)**: every DNS record in Cloudflare has a cloud next to it. Orange means visitors connect to Cloudflare first, and Cloudflare forwards them to GitHub — like a middleman who blocks attacks and speeds things up for you. Grey (DNS only) means Cloudflare only handles the address-book lookup, and visitors connect directly to GitHub.

The orange cloud helps with performance and protection, but it gets in the way when you first connect a domain: before GitHub requests an HTTPS certificate, it must confirm that the domain really points to GitHub. With the proxy on, the outside world sees Cloudflare's IP address, GitHub's verification fails, and the certificate stays stuck in the pending state.

So the order is:

1. Start with the grey cloud for the DNS records.
2. Wait for GitHub's HTTPS certificate to be issued.
3. Afterwards, if you want to use the Cloudflare proxy, switch to the orange cloud and set Cloudflare's SSL/TLS mode to **Full (strict)**.

The SSL/TLS mode controls whether traffic between Cloudflare (the middleman) and GitHub is encrypted. Full (strict) means both legs of the journey (visitor to Cloudflare, and Cloudflare to GitHub) are encrypted, and GitHub's certificate is verified as genuine.

**Do not choose Flexible for the SSL/TLS mode.** Flexible means Cloudflare connects to GitHub over unencrypted HTTP, while GitHub, with HTTPS enforced, tells it to use HTTPS instead. The two keep bouncing the request back and forth, and the browser ends up showing "too many redirects" — the website won't open.

GitHub Pages already has a CDN (servers spread around the world so visitors everywhere can load pages from somewhere nearby), so it's fast enough without the Cloudflare proxy. Staying on the grey cloud is the simplest setup when you first connect a domain. This website switched to the orange cloud only after the certificate was issued. For 3 days of traffic data and the protection settings I chose, see [Should You Turn On Cloudflare’s Orange Cloud?](/en/blog/cloudflare-orange-cloud-security/)

## Step 3: Enter the custom domain in GitHub, then enforce HTTPS

Go to the repo's (the GitHub project holding the website code) **Settings → Pages → Custom domain**, enter `maxdoit.com`, and save. If you're comfortable in the terminal, you can also do this with GitHub CLI (`gh`), GitHub's official command-line tool:

```bash
gh api -X PUT repos/帳號/帳號.github.io/pages -f cname=maxdoit.com
```

Many tutorials online tell you to put a file named `CNAME` containing the domain in your repo. Whether you need it depends on how the website is deployed (how it's published online):

- **Deploying with GitHub Actions** (the Pages Source is set to "GitHub Actions", and an automated workflow builds the website): **no** `CNAME` file is needed; the domain setting lives in GitHub's Pages settings. This website works this way.
- **Deploying directly from a branch** (the Source is set to "Deploy from a branch", publishing the files in the repo directly): only then do you need the `CNAME` file.

Once the domain is entered, GitHub automatically requests a certificate. In this run, by the time the deployment finished, the certificate status was already `approved`, covering both `maxdoit.com` and `www.maxdoit.com`. Once you've confirmed it's issued, check **Enforce HTTPS** (anyone connecting over unencrypted `http://` is automatically redirected to `https://`):

```bash
gh api -X PUT repos/帳號/帳號.github.io/pages -F https_enforced=true -f cname=maxdoit.com
```

Finally, use `curl` (a terminal command for fetching web pages; `-sI` means show only the server's response status) to confirm that all four URL variants end up in the same place. Response code `301` means "permanently moved, please use the new address", and browsers and search engines follow it automatically; `200` means the page opened normally:

```bash
curl -sI http://maxdoit.com/          # 301 → https://maxdoit.com/
curl -sI https://www.maxdoit.com/     # 301 → https://maxdoit.com/
curl -sI https://hchs200771.github.io/  # 301 → https://maxdoit.com/
curl -sI https://maxdoit.com/         # 200
```

![The Pages settings of the GitHub repo, with maxdoit.com entered as the Custom domain, showing DNS check successful, and Enforce HTTPS checked](../../assets/blog/cloudflare-domain-github-pages/03-github-custom-domain.png)

GitHub's Pages settings page: the Source is GitHub Actions, "DNS check successful" appears under Custom domain, and Enforce HTTPS is checked.

## Step 4: Update the hardcoded URLs in the website

The domain has changed, and the website itself needs to know its new address. Pages contain a lot of information aimed at search engines and social platforms, all written as full URLs, for example:

- **canonical**: each page tells Google "this is my official URL", so the same page isn't treated as several different pages.
- **sitemap**: the website's list of pages, so search engines know which pages they can index.
- **RSS**: a list that lets readers follow new posts with a subscription tool.
- **Structured data**: tells search engines in a fixed format "this is an article, and this is the author", which can earn extra information in search results.
- **Share image URLs**: the preview image shown when a link is posted to Facebook or LINE (the messaging app widely used in Taiwan).

If these still point to the old domain, search engines get confused about which one is the real website. This website uses Astro (a tool for generating websites), and the places to change are:

- The `site` value in `astro.config.mjs`: all of the URLs above are generated from here, so changing one place updates everything.
- The `Sitemap:` URL in `public/robots.txt` (`robots.txt` is an instruction file for search engine crawlers).
- Full URLs hardcoded in posts and portfolio pieces.

One `grep` command (a command for searching text inside files) finds every hardcoded old URL:

```bash
grep -rn "hchs200771.github.io" . --exclude-dir=node_modules --exclude-dir=dist
```

There's good news: other Pages projects under the same GitHub account (for example `hchs200771.github.io/rrg-radar/`) automatically move along to `maxdoit.com/rrg-radar/`, and the old URLs 301-redirect there too, with no per-repo setup needed.

## Step 5: Add the site to Google Search Console and submit the sitemap

Search Console is Google's free tool for website owners. It shows which search terms people use to find you, which pages are indexed, and which have problems. You first have to add the website as a "property" and verify ownership before you can see any data.

### Choose a "Domain" property, not a "URL prefix" property

When adding a property, there are two types. A **"Domain" property** takes `maxdoit.com` and covers `http`, `https`, `www`, and all subdomains at once, but can only be verified via DNS. A "URL prefix" property covers only one URL prefix (for example, just `https://maxdoit.com/`), but offers more verification methods, such as uploading a file to the website. If the domain is in your hands, a Domain property is the least hassle.

![The Search Console property type dialog, with maxdoit.com entered in the Domain field on the left](../../assets/blog/cloudflare-domain-github-pages/04-gsc-property-type.png)

The "Domain" option on the left says DNS verification is required. Don't include `https://` when entering the domain.

### Verify with a manual TXT record instead of authorizing Google to access Cloudflare

Search Console detects that the domain is on Cloudflare and offers "automatic verification" by default: click through, authorize Google to access your Cloudflare DNS, and it adds the record itself. That's convenient, but it means giving Google permission to modify your DNS.

I chose "Any DNS provider" instead, and Google gave me a `google-site-verification=...` value. The principle is simple: only someone who manages the domain's DNS can add this record, so when Google finds it, it knows the domain is yours. Add it to Cloudflare as a TXT record on the root domain (`@`), go back to Search Console, and click "Verify" — **within seconds of the DNS taking effect, it showed ownership as automatically verified**. This TXT record must not be deleted afterwards; deleting it invalidates the verification.

![The Search Console ownership verification page, showing you as a verified owner with the verification method listed as domain name provider](../../assets/blog/cloudflare-domain-github-pages/05-gsc-verified.png)

After verification, under "Settings → Ownership verification" you can see the verification method is "Domain name provider".

### Submit the sitemap

Once verified, go to "Sitemaps" on the left and submit `https://maxdoit.com/sitemap-index.xml`. Astro's sitemap plugin generates this index file automatically, listing all pages.

![The submitted sitemaps list in Search Console, with a Success status and 43 pages discovered](../../assets/blog/cloudflare-domain-github-pages/06-gsc-sitemap.png)

The status was "Success" on the day of submission, and Google found 43 pages from the sitemap.

### If the old URL has no property, there's no need for the "Change of Address" tool

Search Console has a "Change of Address" tool that tells Google an old website has moved to a new domain. But it has a prerequisite: **the old URL must already be verified under the same account**.

This time, opening Search Console landed directly on the "Welcome" page, meaning `hchs200771.github.io` had never been added as a property, so this step couldn't be done — and didn't need to be. The old URLs all 301-redirect (permanent move) to the new domain, so when Google re-crawls them it follows the redirects on its own and transfers the rankings the old URLs had built up to the new ones. It just takes a bit longer than notifying Google proactively.

### Add Bing Webmaster Tools too

Not many people in Taiwan search with Bing, but Bing's index is used by services like Microsoft Copilot and DuckDuckGo. If you want AI search to find your articles, being indexed by Bing matters.

Bing Webmaster Tools is Bing's version of Search Console, with similar features. Bing offers two ways to add a site. "Import from Google Search Console" is the fastest, but it requires authorizing Bing to read your Google data. I chose "Add manually" and verified via DNS: Bing gives you a random name and asks you to add a CNAME record pointing to `verify.bing.com`. The principle is the same as Google's TXT verification:

| Name | Type | Content |
| --- | --- | --- |
| The random string Bing gives you | CNAME | `verify.bing.com` |

After adding it to Cloudflare and clicking "Verify", it passed. Then I submitted the same `sitemap-index.xml` under "Sitemaps". The first time you sign in to Bing Webmaster Tools, you create an account with a Microsoft or Google account; that step you have to do yourself.

![The Sitemaps page in Bing Webmaster Tools, with sitemap-index.xml showing a Success status](../../assets/blog/cloudflare-domain-github-pages/08-bing-sitemap.png)

Bing also finished reading it the same day, with the status showing Success.

## Step 6: Verify GitHub domain ownership to prevent takeover

GitHub Pages carries a risk: if your DNS points to GitHub but at some point your repo no longer has the domain configured (for example, you deleted the repo or accidentally cleared the custom domain), **another GitHub account can enter your domain in their repo** and make your domain display their content. This attack is called "domain takeover" and is often used for scam or phishing pages — while the address visitors see is still yours.

Go to your GitHub personal account's **Settings → Pages → Verified domains → Add a domain** and enter `maxdoit.com`. GitHub will ask you to add a TXT record:

| Name | Type | Content |
| --- | --- | --- |
| `_github-pages-challenge-帳號名稱` | TXT | The verification code GitHub gives you |

Add it to Cloudflare and click "Verify"; once the DNS takes effect, it shows "Verified". After verification, only your account can use this domain on GitHub Pages. This TXT record also has to stay in place permanently.

![The Pages page in GitHub personal settings, with maxdoit.com listed under Verified domains and marked Verified](../../assets/blog/cloudflare-domain-github-pages/07-github-verified-domain.png)

This setting is in your GitHub "personal account" Settings, not the repo's Settings.

Also, **don't point a wildcard DNS record** (`*.maxdoit.com`) **to GitHub**. The `*` means "any subdomain" — `abc.maxdoit.com`, `shop.maxdoit.com`, and everything else would all point to GitHub, and subdomains you aren't using could be taken over by someone else. GitHub's official documentation also explicitly warns against setting it up this way.

## Step 7: Even if you don't receive email, set up anti-spoofing records

Cloudflare warns that "Email cannot reach @maxdoit.com addresses and they could be spoofed". The sender field of an email can actually say anything, just like the return address on a paper envelope can be made up. If a domain has no email rules set, anyone can spoof mail from `任何名字@maxdoit.com` to send scams, and recipients' mailboxes have a harder time telling real from fake.

Mailboxes (Gmail, Outlook) judge authenticity using three rules the domain publishes in DNS:

- **SPF**: lists "which servers may send mail using this domain", like a company announcing "only these employees may speak for the company".
- **DKIM**: outgoing mail carries a digital signature, and the receiving side checks it against a key published in DNS to confirm the mail really came from this domain and wasn't altered — like the seal stamped across an envelope flap.
- **DMARC**: tells the receiving side "what to do with mail that fails the SPF or DKIM check" — let it through, send it to spam, or reject it outright.

This domain currently neither receives nor sends email, so I added three "nothing is allowed to send" records:

| Name | Type | Content | Meaning |
| --- | --- | --- | --- |
| `@` | TXT | `v=spf1 -all` | SPF: no server is authorized to send mail using this domain |
| `_dmarc` | TXT | `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s` | DMARC: mail that fails verification is rejected outright, subdomains included |
| `*._domainkey` | TXT | `v=DKIM1; p=` | DKIM: there is no valid signing key |

If you later want to receive mail at your domain, you can enable Cloudflare's Email Routing (a free forwarding feature: mail sent to `你的名字@網域` is automatically forwarded to your Gmail). When you want to send mail, update these three records following your email service's instructions.

## Publishing DNS records isn't dangerous; what you really need to protect is your accounts

This post lists the website's A, AAAA, CNAME, and TXT records, and publishing this information does not increase the risk of attack. DNS is a public address book by design: anyone can run `dig maxdoit.com` (a command for querying DNS records) or use an online lookup tool and see exactly the same content:

- **A and AAAA records** point to GitHub Pages' shared IPs, the same for every GitHub Pages website — not your own server.
- **SPF and DMARC** work precisely by publicly telling receiving mailboxes "this domain must not be used to send mail"; they only work if they're public.
- **Google and GitHub verification codes** are likewise publicly visible, but a code is tied to the original account; someone else getting hold of it can't use it to verify their own account. The post and screenshots still mask them anyway, as an extra layer of safety.

The real way someone could take over your domain is by hijacking an account and changing the DNS or the website content. This setup involved three accounts — Cloudflare, GitHub, and Google — and those are what you need to guard:

1. **Enable two-step verification on all three accounts**: signing in requires a second check beyond the password, so even a leaked password isn't enough to get in. Prefer a Passkey (signing in with your phone's or computer's fingerprint or face recognition) or an authenticator app (such as Google Authenticator, which generates a new code every 30 seconds); don't rely on SMS alone, since text messages can be intercepted. If your Cloudflare account is hijacked, your DNS can be redirected wholesale; if your GitHub account is hijacked, your website content can be replaced.
2. **Confirm the Cloudflare domain lock is on**: a domain can be transferred from one registrar to another, and the "domain lock" is the switch that prohibits transfers out, preventing someone from stealing the domain. Cloudflare locks it by default. You can check the status on the domain's "Registrations" page.
3. **Watch out for fake expiration notices**: someone who knows you use Cloudflare might send a phishing email claiming your "domain is about to expire" to trick you into signing in. Always reach the dashboard from a bookmark or by typing the address yourself; never click links in email.

## A practical tip: import all DNS records from a BIND file

In total, I added 15 records in Cloudflare this time: 9 for the website, 3 for anti-spoofing, and 1 each for Google, Bing, and GitHub verification. I wrote them all into a BIND-format text file like the one in Step 1 and uploaded it through the DNS page's "Import", instead of filling them in one by one in the web interface.

This has three benefits: no typos, you can review everything before importing, and the file itself serves as a record of the configuration. If you change domains or rebuild later, just change the first line, `$ORIGIN` (which states which domain the file belongs to), and reuse it.

## Check results after the move

- `http://maxdoit.com`, `www.maxdoit.com`, and the old `hchs200771.github.io` homepage all 301-redirect to `https://maxdoit.com/`.
- Portfolio projects under the same account also moved to the new domain automatically, for example `/rrg-radar/`.
- The homepage, courses page, services page, blog index, and one article on the new domain were tested with Lighthouse, Google's website testing tool: performance, accessibility, best practices, and SEO all scored 100 (a perfect score) on both mobile and desktop.
- Right after setup, the old `/blog/` URL still opened the old page instead of redirecting to the new domain, because GitHub's CDN still held a cached copy of the old page. A few hours later it had become a 301 redirect to `https://maxdoit.com/blog/`, with no manual intervention needed.

Two things still need doing by hand: the URLs in the Facebook and Instagram bios have to be updated manually, and previously shared old links can have their previews re-fetched with Facebook's Sharing Debugger.

## Frequently asked questions

### What if the GitHub Pages HTTPS certificate is stuck?

First confirm that the Cloudflare DNS records use the grey cloud (DNS only). With the orange cloud on, GitHub can't verify the domain and won't issue the certificate. You can also clear the custom domain in the GitHub Pages settings, save, and enter it again to trigger a new request.

### Do I still need a CNAME file when deploying with GitHub Actions?

No. When deploying with GitHub Actions, the custom domain lives in GitHub's Pages settings and the `CNAME` file is ignored. Only websites deployed directly from a branch need it.

### Is publishing DNS records in an article a security risk?

No. DNS records are public data that anyone can look up. What you need to guard against is your Cloudflare, GitHub, and Google accounts being hijacked, which is why all three should have two-step verification enabled.

### Will changing domains reset my SEO rankings to zero?

No, they won't reset to zero, but there will be a transition period. As long as every old URL 301-redirects to the corresponding new URL, most of the rankings the old URLs had built up will transfer to the new domain. If the old URL was verified in Search Console, using the "Change of Address" tool to notify Google makes the transfer faster.
