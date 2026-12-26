// Run after "npm run build". Checks internal links, anchors and basic SEO tags in dist/.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = 'dist';
if (!existsSync(root)) {
  console.error('No dist folder. Run "npm run build" first.');
  process.exit(1);
}
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const pages = walk(root).filter((f) => f.endsWith('.html'));
const problems = [];
const titles = new Map();
const descriptions = new Map();

const fileFor = (path) => {
  const target = join(root, path);
  if (existsSync(target) && statSync(target).isFile()) return target;
  const index = join(target, 'index.html');
  return existsSync(index) ? index : null;
};

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const name = relative(root, page);
  const fail = (m) => problems.push(`${name}: ${m}`);

  for (const [, url] of html.matchAll(/<(?:a|link|script|img)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    if (!url.startsWith('/') && !url.startsWith('#')) continue;
    if (url.startsWith('//')) continue;
    const [path, hash] = url.split('#');
    const file = path ? fileFor(path) : page;
    if (!file) fail(`broken link ${url}`);
    else if (hash && !readFileSync(file, 'utf8').includes(`id="${hash}"`)) fail(`missing anchor ${url}`);
  }

  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  if (!title) fail('no title');
  else if (titles.has(title)) fail(`same title as ${titles.get(title)}`);
  else titles.set(title, name);
  if (!description) fail('no description');
  else if (descriptions.has(description)) fail(`same description as ${descriptions.get(description)}`);
  else descriptions.set(description, name);
  if (name !== '404.html' && !html.includes('rel="canonical"')) fail('no canonical');
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail('should have exactly one h1');
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(json); } catch { fail('invalid JSON-LD'); }
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${pages.length} pages, no broken internal links or missing SEO tags.`);
