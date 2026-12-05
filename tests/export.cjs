/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadContent } = require('../lib/read-content.cjs');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'out');
const { projects } = loadContent(root);
const pages = ['/', '/academic/', '/experience/', '/projects/'];
for (const project of projects) {
  if (project.article) pages.push('/projects/' + project.id + '/');
}

test('Static pages, local links, fragments and assets resolve from the export', () => {
  for (const route of pages) {
    const html = fs.readFileSync(path.join(out, route, 'index.html'), 'utf8');
    assert.match(html, /<h1[\s>]/);
    for (const [, attribute] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const url = new URL(attribute.replaceAll('&amp;', '&'), 'https://check.invalid' + route);
      if (url.origin !== 'https://check.invalid') continue;
      let target = path.join(out, decodeURIComponent(url.pathname));
      if (fs.statSync(target, { throwIfNoEntry: false })?.isDirectory()) target = path.join(target, 'index.html');
      assert.ok(fs.statSync(target, { throwIfNoEntry: false })?.isFile(), route + ' links to ' + attribute);
      if (url.hash && target.endsWith('.html')) {
        assert.ok(fs.readFileSync(target, 'utf8').includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), route + ' links to missing ' + attribute);
      }
    }
  }
  assert.ok(fs.existsSync(path.join(out, '404.html')));
});

test('Crawler directives and canonical URLs agree with the exported sitemap', () => {
  const robots = fs.readFileSync(path.join(out, 'robots.txt'), 'utf8');
  const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
  if (!locations.length) assert.match(robots, /Disallow: \//);
  else {
    assert.deepEqual(locations.map(url => url.pathname).sort(), [...pages].sort());
    assert.ok(robots.includes(locations[0].origin + '/sitemap.xml'));
  }
  for (const route of pages) {
    const html = fs.readFileSync(path.join(out, route, 'index.html'), 'utf8');
    assert.match(html, /property="og:title"/);
    assert.match(html, /name="twitter:card"/);
    if (locations.length) {
      assert.ok(html.includes('rel="canonical" href="' + locations[0].origin + route + '"'));
    } else {
      assert.match(html, /name="robots" content="noindex, nofollow"/);
      assert.doesNotMatch(html, /rel="canonical"/);
    }
  }
});
