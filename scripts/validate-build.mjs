import { readdir, readFile } from 'node:fs/promises';
import { relative, resolve, sep } from 'node:path';
import { parse } from 'parse5';

const directory = resolve(process.argv[2] ?? 'dist');
const origin = new URL(process.env.PORTFOLIO_SITE ?? 'https://jasimraza.com').origin;
const base = (process.env.PORTFOLIO_BASE ?? '/').replace(/\/$/, '') + '/';
const files = new Set(
  (await readdir(directory, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => relative(directory, resolve(entry.parentPath, entry.name)).split(sep).join('/')),
);
const pages = new Map();
const external = new Set();
const issues = [];
let internalCount = 0;

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const route = base + file.replace(/(^|\/)index\.html$/, '$1');
  const nodes = [...elements(parse(await readFile(resolve(directory, file), 'utf8')))]
    .map((node) => ({
      tag: node.tagName,
      attributes: Object.fromEntries(node.attrs.map(({ name, value }) => [name, value])),
      text: node.childNodes.map((child) => child.value ?? '').join(''),
    }));
  pages.set(route, {
    nodes,
    ids: new Set(nodes.map(({ attributes }) => attributes.id).filter(Boolean)),
  });
}

function checkTarget(value, route, label, allowSibling = false) {
  let target;
  try {
    if (!value) throw new Error('Empty reference');
    target = new URL(value, origin + route);
    if (!['http:', 'https:', 'mailto:', 'tel:', 'data:'].includes(target.protocol)) {
      throw new Error('Unsupported URL scheme');
    }
    if (target.protocol === 'mailto:') {
      if (!target.pathname.includes('@')) throw new Error('Missing email address');
      return;
    }
    if (target.protocol === 'tel:' || target.protocol === 'data:') return;
    if (target.origin !== origin ||
        (allowSibling && URL.canParse(value) && !target.pathname.startsWith(base))) {
      external.add(target.href);
      return;
    }
    if (!target.pathname.startsWith(base)) throw new Error('Outside the build base');
    const path = decodeURIComponent(target.pathname);
    const page = pages.get(path) ?? pages.get(path + '/');
    const fragment = decodeURIComponent(target.hash.slice(1));
    if (page) {
      if (fragment && !page.ids.has(fragment)) throw new Error('Missing anchor');
    } else if (!files.has(path.slice(base.length))) {
      throw new Error('Missing page or asset');
    }
    internalCount++;
  } catch (error) {
    issues.push(`${route}: ${label} "${value ?? ''}" (${error.message})`);
  }
}

for (const [route, { nodes }] of pages) {
  for (const { tag, attributes } of nodes) {
    for (const key of ['href', 'src', 'poster']) {
      if (key in attributes) checkTarget(attributes[key], route, `${tag} ${key}`, tag === 'a' && key === 'href');
    }
    if (tag === 'img' && !('alt' in attributes)) issues.push(`${route}: image is missing alt`);
  }
  const link = (rel) => nodes.find(({ tag, attributes }) => tag === 'link' && attributes.rel === rel)?.attributes.href;
  const meta = (name) => nodes.find(({ tag, attributes }) => tag === 'meta' &&
    (attributes.property === name || attributes.name === name))?.attributes.content;
  const title = nodes.find(({ tag }) => tag === 'title')?.text.trim();
  if (!title || !meta('description')?.trim()) issues.push(`${route}: missing title or description`);
  if (link('canonical') !== origin + route || meta('og:url') !== origin + route) {
    issues.push(`${route}: canonical and Open Graph URLs must match ${origin + route}`);
  }
  if (meta('og:title') !== title || !meta('og:description') || !meta('og:image:alt')) {
    issues.push(`${route}: incomplete Open Graph metadata`);
  }
  const image = meta('og:image');
  if (!image?.startsWith(origin + base)) issues.push(`${route}: social preview must use an absolute image URL on this site`);
  checkTarget(image, route, 'social preview');
  if (!link('icon') || meta('twitter:card') !== 'summary_large_image') {
    issues.push(`${route}: missing favicon or social card type`);
  }
}

if (!pages.has(base)) issues.push(`Missing index page under ${base}`);
if (!files.has('.nojekyll')) issues.push('Missing .nojekyll');
if (origin === 'https://jasimraza.com' && base === '/') {
  if (!files.has('CNAME') || (await readFile(resolve(directory, 'CNAME'), 'utf8')).trim() !== 'jasimraza.com') {
    issues.push('Missing or incorrect production CNAME');
  }
} else if (files.has('CNAME')) {
  issues.push('An alternate build must not carry the production CNAME');
}

if (issues.length) {
  console.error(issues.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${pages.size} pages and ${internalCount} internal links and assets for ${origin}${base}.`);
  console.log('External destinations for a separate availability check:');
  for (const url of [...external].sort()) console.log(`  ${url}`);
}
