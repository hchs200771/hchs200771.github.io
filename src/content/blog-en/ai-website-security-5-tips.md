---
title: 5 Website Security Tips to Know Before Building a Website with AI
description: "Website security checks for AI-built websites: API keys, Git history, password hashing, and access control, plus a pre-launch checklist and AI prompts."
pubDate: 2026-11-02
updatedDate: 2026-12-02
cover: /images/ai-website-security-5-tips-cover-en.webp
tags: [Information Security, Vibe Coding, Claude Code, Website Management]
---

**Building a website with AI is not the same as launching it safely. Even if you have never learned to code, you can start by checking five things: API keys, Git history, password hashing, unauthorized access, and maintenance after launch.**

PHP, Java, and Go have all recently released emergency security updates. PHP had a vulnerability that could let attackers run code remotely, while Java and Go issued urgent updates over an HTTPS certificate trust issue.

That is a reminder of one thing: **building a website with AI is not the same as launching it safely.**

This article covers five checks you can do even without a programming background, and ends with:

- **A pre-launch security checklist**: tick each item off one by one, plus a prompt you can paste directly into Claude Code or Codex to have AI scan your whole project
- **Automatic key blocking before every commit**: so your computer checks automatically before each save, instead of relying on your memory

## 1. Don't Expose Your API Keys

An API key is like the key to a paid service. When you use AI to connect an email, maps, or AI service, if someone gets hold of your key, they can use your quota and the bill lands on you.

**Keep secret keys on the backend**, stored in environment variables or a dedicated secrets service. Don't write them into your web pages, and don't put them in a public GitHub project.

Pay special attention to variable name prefixes. When you build a site with Next.js or Vite, keys usually live in a `.env` file, and there is one rule that applies when the site is bundled:

- Variables without a prefix stay on the server only, out of visitors' reach
- Variables starting with `NEXT_PUBLIC_` or `VITE_` mean "this value is safe to make public." They get bundled straight into the web page, and anyone can see them by pressing F12 to open the browser's developer tools

Here is a trap AI falls into often: you ask AI to add a feature to the page that calls an AI service, the page can't read the key, the code doesn't run, and to make it work the AI renames the variable to start with `NEXT_PUBLIC_`. The feature works, but the key is now public too.

The right approach is to put the code that calls external services on the backend, and have the page talk only to your own backend. The test is simple: **if a stranger got this value, could it cost you money or expose your data?** If yes, it must not have that kind of prefix.

If you use Supabase, be clear about its two keys:

- **anon key (publishable key)**: designed to appear in the frontend, so don't panic if you see it in your pages; security depends on the RLS rules covered in point four
- **service_role key (secret key)**: can bypass every permission rule and **must never appear in the frontend or a public repo**

`.env` is a common configuration file that usually holds keys, so add it to `.gitignore` to keep it from being uploaded. Also check your past Git history to confirm it was never uploaded.

**If a key has already leaked, revoke it with that service immediately and get a new one.** Deleting the file alone does nothing: the old key stays valid, and it can still be found in the Git history.

## 2. Your Prompts and Git History Can Be Seen Too

First, two terms:

- **repo**: where a project is stored, for example a project on GitHub
- **Git history**: Git keeps the content and timestamp of every change, including old versions you later deleted

Normally, the prompts you type to AI in a chat box don't end up in your project. But in a recent election website incident, prompts were uploaded along with a public repo, and together with Git's timestamps, the whole development process was laid out in the open.

How do prompts end up in a project? There are three common ways:

- **Chat history saved as files**: some AI tools or extensions automatically save your conversations with AI as files inside the project folder
- **Requirements documents**: you ask AI to organize your requirements into a `task.md` or spec document, which contains your instructions, client requirements, and even test accounts
- **AI tool configuration files**: instruction files for AI such as `CLAUDE.md` and `AGENTS.md` are themselves prompts, and they usually get uploaded along with the project

Any file containing prompts that isn't excluded gets saved when you commit, and uploaded when you push.

- Don't put client data, internal requirements, or test credentials in prompts or documents, and don't paste them into AI services your company hasn't approved
- Add the chat-history folders that AI tools generate automatically to `.gitignore` so they aren't uploaded
- Before every push, ask AI to check whether what you're about to upload contains chat history, client names, internal project codenames, or test credentials. The "have AI take one more look before you push" prompt later in this article already includes this step
- If you find leaked credentials, revoke and replace them first

## 3. Never Store Passwords in Plain Text

Having a member login screen doesn't mean passwords are properly protected. If the database stores users' actual passwords and that data is stolen, the accounts where those users reused the same password on other sites are compromised too.

Passwords should be stored as "**juice, not fruit**": blend the password into juice, then store the juice.

At login, blend the password the user types again; if the juice matches, let them in. If the database is stolen, all the attacker gets is juice, which can't be turned back into the original password. This "blending into juice" is technically called **hashing**.

- Ask AI to use a dedicated password hashing method such as **bcrypt** or **Argon2id**, not fast ones like MD5 or SHA-1
- An even easier option is to use a ready-made login service such as Supabase Auth and not handle passwords yourself at all
- Personal data like names, phone numbers, and addresses can't be hashed, because you need to read it back later; instead, **store less of it, encrypt it, and control who can see it**

## 4. Being Logged In Doesn't Mean You Can't See Other People's Data

Imagine you built a booking website. User A logs in, changes the booking number in the URL to User B's, and sees B's name and booking details.

That means the site verified "who you are" but not "whether this data is yours to see." This is one of the most common vulnerabilities in AI-written websites, technically known as IDOR or broken access control.

- Every time the backend reads or modifies data, it must verify that the user has permission; merely hiding a button on the page is not enough
- Prepare two test accounts and try reading and modifying each other's data to confirm both attempts are blocked

If you use Supabase, check **RLS (Row Level Security)**. It controls which data each user can read and modify.

- Every table that stores user data must have RLS enabled
- After enabling it, confirm the rules are set correctly; a table with no rules means nobody can read it, while rules that are too broad mean everybody can
- RLS rules are often configured in the Supabase dashboard rather than in code, so an AI scan of your project may not see them; remember to check the dashboard yourself

## 5. Launch Is Not the Finish Line

The PHP, Java, and Go incidents are a reminder: **even if you change no code at all, vulnerabilities can still appear underneath.** The packages and runtime environment your site uses need ongoing maintenance.

- Enable **Dependabot** on GitHub to receive package vulnerability and update notifications
- Check for and apply package and runtime updates regularly, instead of only waiting for notifications
- Patch major vulnerabilities promptly, and redeploy after confirming everything still works

## Pre-Launch Security Checklist

Before launching, work through the list below one item at a time:

**1. API keys**

- [ ] All secret keys are on the backend, not written into web pages
- [ ] No secret key is named with a `NEXT_PUBLIC_` or `VITE_` prefix
- [ ] `.env` is in `.gitignore` and has never appeared in the Git history
- [ ] Any key that ever leaked has been revoked and replaced

**2. Prompts and Git history**

- [ ] Documents and AI configuration files in the project contain no client data, internal requirements, or test credentials
- [ ] Chat history automatically generated by AI tools has not been uploaded

**3. Passwords and personal data**

- [ ] Passwords are handled with bcrypt or Argon2id, or delegated to a ready-made login service such as Supabase Auth
- [ ] Only necessary personal data is stored, with encryption and access controls in place

**4. Data permissions**

- [ ] Two test accounts have been used to confirm neither can read or modify the other's data
- [ ] If using Supabase, every table storing user data has RLS enabled and its rules verified
- [ ] The Supabase service_role key does not appear in the frontend

**5. Maintenance after launch**

- [ ] Dependabot is enabled on GitHub
- [ ] There is a regular schedule for checking and updating packages

### Don't Want to Check Item by Item? Hand It to AI

The prompt below has AI scan your project from end to end and produce a report based on the five areas above.

How to use it:

1. Open your website project in Claude Code or Codex
2. Switch to read-only mode first, so AI cannot modify any files in that mode; this is more reliable than just asking it in the prompt not to make changes
   - Claude Code: press `Shift+Tab` to switch to **Plan mode** (plan mode will show at the bottom of the screen)
   - Codex: set permissions to Read Only mode
3. Paste the text below and send it, read the full report, then decide what to fix

```txt
You are a senior Web Application Security Engineer.
Please perform a "read-only" security review of this website project. Produce a report first; do not modify any files, create commits, deploy, or upload project content to external services.
You may run official package vulnerability checks such as npm audit and pip-audit, and read-only commands such as git log.

Please check the following areas:

1. API key / secret / token leakage
   - Check the source code, .env, configuration files, README, frontend build output, and Git history.
   - Determine whether any secret could reach the browser (for example variables starting with NEXT_PUBLIC_ or VITE_, paying special attention to secret keys renamed with such a prefix so the frontend could read them), or be committed to a public repository.
   - Confirm that .env and similar files are listed in .gitignore and have never been committed.
   - Do not print full keys in the report; if you find a suspected leak, list the file path and safe remediation steps (including revoking/rotating the key).

2. Secrets in prompts, documents, and development history
   - Check CLAUDE.md, AGENTS.md, README, Markdown documents, prompt files, and development records for sensitive information such as client personal data, internal requirements, contracts, or test credentials.
   - Point out where a leak may occur, without copying the secret content into the report.
   - Do not read files unrelated to this project.

3. Password and personal data security
   - Check whether passwords are stored with Argon2id, bcrypt, or an equivalent dedicated password hashing mechanism; confirm there are no plain-text passwords or unsuitable fast hashes such as MD5 or SHA-1.
   - For personal data that needs to be read back, such as names, phone numbers, and addresses, check encryption, least-privilege access, storage practices, and whether it needs to be stored at all.
   - If a third-party login service manages this (for example Supabase Auth), describe where its responsibility ends and which settings still need checking.

4. Authentication and broken access control
   - Check whether APIs, Server Actions, the backend, and the database verify user identity and data ownership on the server side.
   - Design IDOR / BOLA test cases with two test accounts, A and B, to confirm data cannot be read or modified across accounts.
   - If Supabase is used: check the RLS configuration in the code and migrations; confirm the service_role (secret) key does not appear in the frontend; if RLS rules may be configured in the dashboard and cannot be confirmed from code, list them under "requires manual verification."
   - Only propose safe verification methods; without explicit authorization, do not run any attack tests against the production environment.

5. Package and runtime security
   - Inventory the framework, dependency, runtime, and container image versions, and check for known vulnerabilities and patch recommendations.
   - Distinguish confirmed vulnerabilities, suspected risks, and items that cannot be confirmed.
   - Recommend regression tests and redeployment steps; do not upgrade anything directly.

Please output the report with these fields:
- Number
- Risk level: Critical / High / Medium / Low
- Problem description and impact (explained so someone who has never learned to code can understand)
- Location found (file path / component, without printing the secret itself)
- Evidence or verification method
- Recommended fix
- Confirmation status: confirmed / to be verified / cannot confirm

Finally, organize:
A. Must-fix items before launch (Blocking)
B. Items that can be scheduled for later
C. Information I need to provide, or items requiring manual verification

Stay read-only throughout. Report the results first and wait for my review before making any changes.
```

The review results still need human confirmation. AI can miss problems, and it can also flag things that are fine as risks.

## Let Your Computer Block Keys Automatically Before Every Save

A security review is something you do once before launch. But key leaks often happen in everyday careless moments, like pasting a key straight into the code while testing one day and uploading it without removing it.

Memory alone won't stop key leaks; the better approach is to **let your computer check automatically every time**.

### Three Terms in Plain Language First

If you have never touched Git, think of it this way:

| Term | Plain meaning | Analogy |
| --- | --- | --- |
| commit | Create a save point on your own computer | Saving a game |
| push | Upload the save to the cloud, such as GitHub | Uploading a save to the cloud |
| hook | A check that runs automatically before a commit or push | An airport security gate |

What we're installing is a **pre-commit hook**: before every commit, it automatically checks whether the content you're about to save contains a key, and if it does, it blocks the save.

Why block at commit time instead of waiting until push? Because once a key enters the save history, it can still be found in that history even after you delete it, and cleaning it up is a hassle. **Blocking it before the save is the cleanest option.**

### What Is gitleaks?

The checking tool is [gitleaks](https://github.com/gitleaks/gitleaks), a free, open-source key detection tool. It recognizes what keys from hundreds of services look like, runs entirely on your own computer without uploading your code anywhere, and finishes in under a second, so running it on every commit never feels like a drag.

gitleaks only recognizes "strings that look like keys." It can't spot an ordinary password like `admin1234`, or the permission problems from point four. So it's a first line of defense, not the whole thing.

### Setup Prompt

You don't need to learn how to set this up yourself. Paste the text below into Claude Code and it will walk you through it step by step. It will ask you before installing any software.

```txt
Please add a "check for keys automatically before commit" mechanism to this project. I have never learned to code, so please explain in plain language at each step what you're doing and why.

Rules:
- Before installing any software or changing settings outside this project, tell me what you plan to do and why, and wait for my agreement.
- Do not commit or push for me, and do not delete any existing files.
- Do not display full keys on screen; if you find a suspected key, show only the file location and the type of service.

Steps:
1. Confirm the environment
   - Confirm whether the current folder is a Git project. If it isn't, first explain in plain language what Git is and ask whether I want to initialize it; don't decide for me.
   - Confirm my operating system (Windows / macOS / Linux) and whether gitleaks is already installed.
   - Confirm whether the project already uses a hook tool such as husky, lefthook, or pre-commit, or already has core.hooksPath configured. If so, integrate with the existing setup instead, and tell me your plan first.

2. Install gitleaks
   - Suggest the simplest official installation method for my operating system (for example Homebrew on macOS, winget on Windows), and install it only after I agree.
   - After installing, run gitleaks version to confirm it worked.

3. Create the pre-commit hook
   - Create .githooks/pre-commit in the project so that before each commit it scans only the content being committed (staged changes) and redacts key contents.
   - Choose the correct command for the installed gitleaks version: try gitleaks git --help first; if it runs, use the newer command gitleaks git --pre-commit --staged --redact --no-banner -v, otherwise use the older command gitleaks protect --staged --redact --no-banner -v. The -v flag is essential so it lists which file and line has the problem.
   - When a key is found, block the commit and print in English: which file has the problem and what to do about it (move the key into .env; if it was already uploaded, revoke and replace it with that service; if it's definitely a false positive, add a gitleaks:allow comment on that line).
   - If gitleaks can't be found on the computer, print a reminder in English and block the commit; don't silently let it through.
   - Confirm the hook file has execute permission, then run git config core.hooksPath .githooks to enable it.

4. Check .gitignore
   - Confirm that files storing keys, such as .env and .env.local, are listed in .gitignore; add them if they're missing.
   - Use git ls-files to check whether those files are already tracked by Git; if they are, tell me and don't handle it yourself.
   - Check whether the project contains chat-history folders or files automatically generated by AI tools (for example a .specstory folder storing chat records). If it does, tell me and ask whether I want to add it to .gitignore.

5. Scan past history
   - Use gitleaks to scan the entire Git history (with --redact) and list the results.
   - If anything is found, tell me which service's key it is and in which file, and remind me: deleting it from history is not enough; revoke and replace it with that service first.

6. Test it for real
   - Create a test file containing a fake key: a randomly generated string formatted like a GitHub token (ghp_ followed by 36 alphanumeric characters). Don't include words like fake or test in the string, or gitleaks may simply ignore it. Stage it, try to commit, and confirm the commit is blocked and the file name is listed.
   - After testing, remove the test file from the staging area and delete it, and confirm git status is back to how it was before the test.
   - Then temporarily remove gitleaks from PATH and run the hook directly to confirm that when gitleaks can't be found, it also blocks and prints a reminder.

7. Add a short section to the README explaining: this project checks for keys before commit; the check only applies to this copy of the project on this computer, and after switching computers or re-cloning the project, you need to install gitleaks and run git config core.hooksPath .githooks once more.

Finally, summarize in plain language: what was installed, what will happen when I commit from now on, and what I should do if a commit is blocked. Also remind me: git commit --no-verify skips the check, but that is like removing the security gate, so don't use it to bypass a real key.
```

Once it's set up, if a commit gets blocked, just follow the on-screen guidance: move the key into `.env` and commit again. Don't ask AI to "skip the check" for you; that's like tearing down the security gate.

### My Test Results

I actually ran the gitleaks setup prompt on this blog's project:

- The project's entire history scanned in under 1 second, with no leaked keys found
- When I deliberately added a fake key and committed, it was blocked immediately, and the screen showed which file and which line
- Normal changes passed as usual, with no sense of an extra check

I also hit a snag while testing: with the default settings, a blocked commit only says "there's a problem" without saying which file. The prompt above already fixes that, so just copy it as is.

### Advanced: Have AI Take One More Look Before You Push (Optional)

gitleaks only recognizes keys. It can't spot the chat history and client names from point two, or logic problems like "change the URL and see someone else's data" from point four; those need AI review.

AI review is slower (tens of seconds to a few minutes) and uses your AI tool quota, so it isn't suited to running on every commit. The better moment is **before you push**, checking only the changes you're about to upload.

AI judgment also isn't perfectly consistent, and it can produce false alarms. So this layer **only warns; it doesn't block**. If you set it up so AI saying "problem" means no push allowed, you'll soon get into the habit of skipping the check, and the whole mechanism stops working.

Both Claude Code and Codex have a "run without interaction, then exit" mode that can be used inside a hook. This prompt first checks which one is installed on your computer, then uses that one for the review.

If you'd like to add it, paste the text below into the AI tool you normally use:

```txt
Please add a pre-push hook in this project's .githooks/ folder: before every push, have AI check the changes being pushed for security problems. I have never learned to code, so please explain what you're doing in plain language.

Rules:
- Do not commit or push for me, and do not delete any existing files.
- Ask me before installing any software or changing settings outside the project.

Requirements:
- First check which AI command-line tools are installed on my computer: Claude Code (claude) and Codex (codex). Tell me which ones you found and ask which one I want to use; if the tool I chose can't be found when the hook runs, fall back to the other one.
- Use each tool's --help to confirm the current version's "non-interactive mode" and "read-only / restricted permission" flags (for example claude -p, or codex exec with a read-only sandbox); don't write flags from memory.
- Check only the commit diff being pushed: first read the ref information Git passes in via stdin, compute the diff from the remote and local commits, and don't scan the whole project. For a new branch with no commit on the remote yet, compare against the default branch.
- If the diff is empty, skip straight away.
- Give AI only the diff as text; don't give it permission to modify files or run commands (this also prevents it from running git inside the hook and triggering it repeatedly).
- First ask me which keywords must not be made public (for example client names or internal project codenames), store them in a local file in the project, and add that file to .gitignore so the keyword list itself is never uploaded.
- Have AI look for: hard-coded keys, APIs without permission checks (broken access control), SQL injection, XSS, and secret configuration placed in the frontend; plus, in the files being uploaded, any AI chat history, prompt drafts, test credentials, or words from the keyword list. Output an English bullet list, each item with a file location and risk level; if nothing is found, say so.
- Warn only, never block: whatever the result, the hook must let the push continue (exit 0). If the review takes longer than 3 minutes, no AI tool can be found, or the tool isn't logged in, skip it and print a reminder in English.
- Skip the review when the environment variable SKIP_AI_REVIEW=1 is set.
- Once it's added, run the hook script directly to simulate it for me; don't actually push.
- In the README's hook section, add what this does, which tool it uses, and how to skip it.

Finally, summarize in plain language: what I'll see when I push from now on, and how I should judge a warning when I see one.
```

A few reminders:

- When you push from a graphical interface such as VS Code or GitHub Desktop, the hook may not find the AI tool or its login session; in that case it just prints a reminder and skips. To make sure you see the review results, push from the terminal.
- Every push uses that tool's quota, and large changes take a little longer.

Note: this layer sends your code changes to an AI service for review. If it's a company project, first confirm whether your company allows code to be shared with external AI services.

## Frequently Asked Questions

### What security problems show up most often in AI-built websites?

The most common are key leaks and broken access control. A key leak means an API key written into the frontend or uploaded to public GitHub; broken access control means changing the number in the URL after logging in lets you see someone else's data. You can check both yourself with the checklist above.

### If I accidentally upload an API key to GitHub, is deleting the file enough?

No. Git keeps a record of every change, so after you delete the file, the key can still be found in the old version. The right move is to revoke the old key with that service immediately and get a new one.

### Is it a leak if Supabase's anon key appears in my web pages?

No. The anon key (publishable key) is designed to live in the frontend, and security depends on the RLS permission rules. The one that must never be public is the service_role key (secret key), because it can bypass every permission rule.

### Can I do a security check myself if I've never learned to code?

You can cover most of it. Every item on the checklist above is in plain language, and it comes with a review prompt you can paste directly into Claude Code or Codex to have AI scan your whole project. But settings that live in a dashboard, like RLS, may not be visible to an AI scanning your code, so check those in the dashboard yourself.

## Conclusion

AI can speed up how fast you build a website; security decides how far it can go.

In my AI teaching and AI Agent client work, I also include keys, data permissions, and post-launch maintenance in the checks. If you're not sure how to read your review results, or you'd like someone to check your project before launch, feel free to reach me through the [contact page](/en/contact/).

To see how to write these requirements into your prompts from day one, read [How I Used Prompts to Build an E-Commerce Website That Balances Security and Performance](/en/blog/prompt-ecommerce-security-performance/).

How many of these five checks has your website passed so far?
