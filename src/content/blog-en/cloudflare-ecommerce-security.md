---
title: "Building an E-commerce Store from Scratch on Cloudflare: Handling Overselling, Duplicate Orders, and Security"
description: How I built a Cloudflare e-commerce store that prevents overselling and duplicate orders, with Durable Objects, idempotency keys, and security details.
pubDate: 2026-10-01
cover: /images/cloudflare-ecommerce-security-cover-en.webp
tags: [Cloudflare, Architecture, Information Security, E-commerce, Website Management]
---

**When I build e-commerce, I treat correctness and security as requirements from day one. For Haifeng Daily, I used Durable Objects to prevent overselling, idempotency keys to prevent duplicate orders, and two timers to release stock held by unpaid orders.**

The portfolio page for [Haifeng Daily](/en/portfolio/ecommerce-shop/) — a Taiwanese lifestyle-goods shop — describes what it does: browsing products, choosing variants, cart, checkout, and admin management. This post is about the invisible side: **where an e-commerce system is genuinely hard, and how I handled it**.

The feature list for e-commerce looks simple, but it is one of the few systems where a single mistake costs real money: overselling means apologizing to customers, duplicate charges mean refunds, and a password leak is a crisis of trust. So this project treated **correctness** and **security** as primary requirements from day one, not as things to bolt on after the features were done.

## 1. The Whole Site Runs on Cloudflare

First, the stage. The entire system rents no servers at all; it is assembled entirely from Cloudflare services:

| Need | Service used | Purpose |
| --- | --- | --- |
| Storefront, admin, API | Workers | Three programs deployed separately, calling each other via Service Bindings |
| Members, products, orders | D1 (SQLite) | The main relational data |
| Login state | KV | Stores sessions; fast reads, supports expiry |
| Product photos | R2 | Image storage with no egress fees |
| Stock, cart | Durable Objects | Places that need "one request at a time" |
| Unpaid orders | Workflows | Wait 30 minutes, then auto-cancel on timeout |

The upside of Cloudflare is that low traffic costs almost nothing, and high traffic does not require scaling servers yourself. The trade-off is that every service has its own limits, and the design has to work with their characteristics — as you will see several times below.

## 2. Overselling: Let Each Product Queue on Its Own

One item left, and two people hit order at the same time. If the code is "check stock, then deduct stock," both requests may see "1 left" at the same moment, both succeed in deducting, and stock becomes -1.

The usual fix is a database transaction with locking, but D1 does not support that kind of interactive transaction. Here I used a **Durable Object** instead: the same object exists in only one place in the world, and it handles only one request at a time. So I gave **each product variant** (for example, "white T-shirt, size M") its own stock object:

```ts
async reserve(orderId: string, qty: number): Promise<ReserveResult> {
  const existing = this.findReservation(orderId)
  if (existing) {
    // 重試：已經預留就視為成功；已釋放的訂單不能再預留
    return existing.status === 'released'
      ? { ok: false, available: this.getStock().available }
      : { ok: true }
  }

  const { available } = this.getStock()
  if (available < qty) return { ok: false, available }

  this.sql.exec(
    `INSERT INTO reservations (order_id, qty, status, expires_at)
     VALUES (?, ?, 'reserved', ?)`,
    orderId, qty, Date.now() + RESERVATION_TTL_MS,
  )
  // ...
}
```

There is no waiting between "check stock" and "write the reservation," so no other request can cut in between. And because there is one object per variant, selling T-shirts and selling canvas shoes never interfere with each other — the whole site does not end up in a single queue.

This cannot rest on reasoning alone, so there are matching tests: **30 requests racing for 5 items in stock must produce exactly 5 successes**; another test has 8 people checking out at once for the last 3 items, and exactly 3 orders must be created.

## 3. Duplicate Orders: The Same Request Has Only One Outcome

A customer clicks "confirm order," the network stalls, and they click again. If the server treats both as new orders, two identical orders appear.

The fix is an **idempotency key**: when the checkout page opens, it generates a random ID and sends it along with the order. When the server sees the same user with the same ID, it simply returns the order created the first time. The database also has a `UNIQUE (user_id, idempotency_key)` constraint, so even if two requests truly arrive at the same moment, only one can be written; the other falls back to reading the winning order.

Order status has a similar problem. "Customer clicks cancel" and "payment success notification" can arrive at the same time — which one wins? My approach is to write every status transition as a **conditional update**:

```ts
await db
  .update(orders)
  .set({ status: to, updatedAt: new Date() })
  .where(and(eq(orders.id, orderId), eq(orders.status, from)))
  .returning({ id: orders.id })
```

"Only change to cancelled if it is still awaiting payment." When two requests arrive together, only one actually changes the data; the other gets "0 rows updated" and knows it lost. So a paid order can never be cancelled, and an order cannot be cancelled twice, releasing stock twice.

## 4. Unpaid Orders: Two Timers

Reserving stock the moment an order is placed means the customer immediately knows whether it succeeded or the item is out of stock — a good experience. But if the customer places an order and then disappears, that item stays held forever.

The first line of defense is **Workflows**: when each order is created, a waiting workflow starts alongside it, waiting for a "paid" or "cancelled" event for up to 30 minutes. On timeout, it automatically cancels the order and releases the stock.

But what if that workflow itself fails? So the stock object has a **second timer**: every reservation records an expiry time (35 minutes), and a Durable Object alarm periodically clears expired reservations. The two defenses are independent of each other; if either one fails, stock never stays stuck forever.

## 5. Account Security: Every Detail of the Password

### Password Hashing

Passwords must never be stored in plain text — everyone knows that. But which algorithm to use has real constraints on Workers: bcrypt and argon2 need a lot of CPU time and do not fit the Workers execution model. In the end I chose **PBKDF2-SHA256**, which Web Crypto supports natively:

- Each account gets a 16-byte random salt, so identical passwords do not look the same in storage
- 100,000 iterations (the PBKDF2 limit on Workers), raising the cost of brute-force attacks
- The stored format is `pbkdf2-sha256$100000$salt$hash`, recording the algorithm and iteration count together so old formats can be recognized when upgrading later

### Leaking No Clues During Comparison

When verifying a password, the comparison uses `crypto.subtle.timingSafeEqual`. Ordinary string comparison stops at the first differing character, and an attacker could theoretically infer the answer from response timing; constant-time comparison takes the same time no matter where the difference is.

There is another easily overlooked hole: **when the account does not exist, the response is faster**. Because no hash needs to be computed, the server can immediately return "error," and an attacker can use that to probe which email addresses are registered. So when the account does not exist, the code still runs a full hash computation, making the timing and message of both failures identical:

```ts
/** 帳號不存在時也跑一次雜湊，讓回應時間與「密碼錯誤」相同，避免被用來探測帳號是否存在 */
export async function burnPasswordCheck(password: string): Promise<void> {
  await derive(password, new Uint8Array(SALT_BYTES), ITERATIONS)
}
```

### Rate Limiting

Both login and registration use Cloudflare Rate Limiting: at most 10 attempts per minute from the same IP. Brute-forcing an account might originally allow hundreds of tries per second; now it allows only 600 per hour.

## 6. Sessions: Useless Even If the Data Leaks

After a successful login, the server generates 32 bytes of cryptographic randomness as the session token and puts it in a cookie. Here is a small design I particularly like: **what KV stores is not the token itself, but the token's SHA-256**.

```ts
/**
 * Session 存在 KV。KV 的 key 是 token 的 SHA-256，
 * 就算 KV 內容外洩，也拿不到可用的 cookie 值。
 */
```

Looking up a session by its hash follows the same principle as not storing passwords in plain text: the browser presents the original token, the server hashes it once and looks it up. If the storage ever leaks, all an attacker gets is a pile of hash values, which cannot be used to impersonate anyone.

The cookie settings themselves are all locked down too:

- **HttpOnly**: JavaScript on the page cannot read it, so even an XSS vulnerability cannot steal it
- **Secure**: sent only over HTTPS
- **SameSite=Lax**: forms submitted from other sites do not carry this cookie, reducing CSRF risk

Two more details: logging in again first invalidates the old session, preventing session fixation attacks; and every request re-reads the account record from the database, so if an admin demotes or suspends someone, it takes effect on the next request without waiting for the session to expire.

## 7. A Few More Lines of Defense

- **Permission checks live in the API**: the admin screens block non-admins, but that is only convenience. The real check is in the API — every admin API verifies admin identity first, so calling the API directly gets you nowhere
- **You cannot see other people's orders**: looking up someone else's order always returns 404, not 403. A 403 tells the other party "this order exists, you just cannot see it," which makes order numbers enumerable
- **Amounts do not trust the frontend**: prices, shipping, and totals are all recalculated by the server from the database; editing the numbers on the page does nothing
- **All input is validated first**: every API checks the parameter structure with zod, and anything that fails gets a 400
- **SQL injection prevention**: all queries are parameterized; `%` and `_` in search keywords are escaped first so they are not treated as wildcards
- **Upload allowlist, and no SVG**: only common raster image formats are accepted, up to 5MB, with filenames generated by the server. SVG is an image format, but it can carry JavaScript, and served from the same domain that means XSS — so it is deliberately excluded; images are also served with `X-Content-Type-Options: nosniff`
- **Open redirect prevention**: the "return to the original page after login" parameter accepts only internal paths, so URLs cannot be used to send people to phishing sites
- **Errors do not leak internal details**: for unexpected errors, the API returns only an error code and a trace ID; the full error message and stack go only to the server logs, where the trace ID can be used to look them up
- **Ops commands are injection-proof too**: the command that promotes an account to admin builds SQL, so the email passes a strict format check before it is allowed through

## 8. Tests Must Run in a Real Environment

Many Cloudflare projects test against fake objects simulating databases and storage, but that cannot surface real concurrency behavior. This project uses Cloudflare's official Vitest integration, and **all 51 tests run in a local Workers runtime**, with real D1, KV, Durable Objects, and Workflows:

- 30 requests racing for 5 items in stock; 8 people checking out at once for 3 items
- Resending the same idempotency key produces only one order
- After a reservation expires, the stock timer releases it automatically
- Forcing a Workflow to "time out" and confirming the order is cancelled and stock returns
- Other people's orders cannot be found; non-admins calling admin APIs are rejected

Every push to GitHub triggers CI to run type checking, tests, and the build automatically.

## 9. What Is Not Done Yet

An honest list of what remains unfinished — all of it is planned:

- **Payments**: integrating ECPay (綠界, a major Taiwanese payment provider), including verifying signatures on payment notifications and handling retries
- **Another door on the admin**: protecting the admin with Cloudflare Access, plus two-factor authentication
- **Bot checks**: adding Turnstile to registration and login to block automated scripts
- **Shipping and notifications**: the shipping flow and email notifications

## Summary: A Few Principles Worth Taking Away

1. **Find the places where one mistake costs money first**, and treat correctness as a requirement, not an optimization
2. **Solve concurrency problems by design**: let things that need to queue queue themselves (one object per variant); do not rely on "it probably will not happen at the same time"
3. **Any request that might be resent must be idempotent**, and any status transition that might happen simultaneously must be a conditional update
4. **Important cleanup needs a second line of defense**; do not rely on a single schedule
5. **Hash everything that should not be stored in plain text** — not just passwords, but sessions too
6. **Leak no clues when things fail**: timing differences, error messages, and the difference between 403 and 404 are all clues
7. **Put permission checks on the server**; hidden buttons in the UI are only about experience

The demo site is [here](https://ecommerce-storefront.ecommerce-api.workers.dev/) — feel free to browse, add items to the cart, and place an order (payment is not available yet, and orders auto-cancel after 30 minutes). If you would like a similar system, get in touch via the [contact page](/en/contact/).

For the prompts behind this design, see [How I Used Prompts to Build an E-Commerce Website That Balances Security and Performance](/en/blog/prompt-ecommerce-security-performance/).
