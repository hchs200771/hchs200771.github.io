import { execFileSync } from 'node:child_process';

const siteOrigin = 'https://maxdoit.com';
const key = '572398a091fba274b0fd01821f373c88';
const keyLocation = `${siteOrigin}/${key}.txt`;
const maxUrls = 10_000;

function git(...args) {
  return execFileSync('git', args, {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

function routeForFile(file) {
  const post = file.match(/^src\/content\/blog\/([^/]+)\.mdx?$/);
  if (post) return [`/blog/${encodeURIComponent(post[1])}/`, '/blog/'];

  const project = file.match(/^src\/content\/portfolio\/([^/]+)\.md$/);
  if (project) return [`/portfolio/${encodeURIComponent(project[1])}/`, '/portfolio/'];

  const page = file.match(/^src\/pages\/([^\[\]]+)\.astro$/);
  if (!page) return [];

  const segments = page[1].split('/');
  if (segments.at(-1) === 'index') segments.pop();
  return [segments.length ? `/${segments.map(encodeURIComponent).join('/')}/` : '/'];
}

function changedUrls(base, head) {
  const fields = git('diff', '--name-status', '-z', '--find-renames', base, head, '--').split('\0');
  const changed = new Map();
  const listings = new Set();

  function add(file, removed) {
    const [route, listing] = routeForFile(file);
    if (!route) return;

    const url = `${siteOrigin}${route}`;
    if (!removed || !changed.has(url)) changed.set(url, removed);
    if (listing) listings.add(`${siteOrigin}${listing}`);
  }

  for (let index = 0; index < fields.length - 1;) {
    const status = fields[index++][0];
    const file = fields[index++];
    if (status === 'R' || status === 'C') {
      if (status === 'R') add(file, true);
      add(fields[index++], false);
    } else {
      add(file, status === 'D');
    }
  }

  for (const url of listings) {
    if (!changed.has(url)) changed.set(url, false);
  }

  return changed;
}

async function sitemapLocations(url, entryTag) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`Sitemap ${url} returned HTTP ${response.status}`);

  const xml = await response.text();
  const locations = new RegExp(`<${entryTag}>\\s*<loc>\\s*([^<]+?)\\s*</loc>`, 'g');
  return Array.from(xml.matchAll(locations), ([, location]) => location.replaceAll('&amp;', '&'));
}

async function submit(baseRef, headRef, dryRun) {
  let base;
  if (baseRef && !/^0+$/.test(baseRef)) {
    try {
      base = git('rev-parse', '--verify', '--end-of-options', `${baseRef}^{commit}`).trim();
    } catch {
      // A force push can leave the previous commit unavailable in the checkout.
    }
  }

  if (!base) {
    console.log('IndexNow: missing or unavailable base commit, nothing to submit.');
    return;
  }

  const head = git('rev-parse', '--verify', '--end-of-options', `${headRef}^{commit}`).trim();
  const changed = changedUrls(base, head);
  if (!changed.size) {
    console.log('IndexNow: nothing to submit.');
    return;
  }

  const children = await sitemapLocations(`${siteOrigin}/sitemap-index.xml`, 'sitemap');
  const indexableUrls = new Set((await Promise.all(children.map((url) => sitemapLocations(url, 'url')))).flat());
  const urlList = Array.from(changed)
    .filter(([url, removed]) => removed || indexableUrls.has(url))
    .map(([url]) => url)
    .slice(0, maxUrls);

  if (!urlList.length) {
    console.log('IndexNow: nothing to submit.');
    return;
  }

  const body = { host: new URL(siteOrigin).host, key, keyLocation, urlList };
  console.log(`IndexNow: ${urlList.length} URL(s)${dryRun ? ' (dry run)' : ''}\n${urlList.join('\n')}`);
  if (dryRun) {
    console.log(JSON.stringify(body, null, 2));
    return;
  }

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  console.log(`IndexNow: HTTP ${response.status}`);
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`Submission returned HTTP ${response.status}`);
  }
}

const [baseRef, headRef, dryRunFlag] = process.argv.slice(2);
if (baseRef === '--key-location') {
  console.log(keyLocation);
} else {
  try {
    await submit(baseRef, headRef, dryRunFlag === '--dry-run');
  } catch (error) {
    console.warn(`IndexNow warning: ${error.message}`);
  }
}
