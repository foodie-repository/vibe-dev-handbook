import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { buildGateway, gatewayPages } from '../scripts/build-wikidocs-gateway.mjs';
import { bookUrl, readBook, readPageMap } from '../scripts/wikidocs-export.mjs';

test('GitHub Pages gateway redirects every former chapter URL to its WikiDocs page', () => {
  const book = readBook();
  const pageMap = readPageMap();
  const files = gatewayPages();
  assert.equal(Object.keys(files).length, book.pages.length + 2);
  for (const doc of book.pages) {
    const html = files[`${doc.url.slice(1)}index.html`];
    const target = `https://wikidocs.net/${pageMap[doc.path].id}`;
    assert.ok(html.includes(`<meta http-equiv="refresh" content="0; url=${target}">`), doc.path);
    assert.ok(html.includes(`<link rel="canonical" href="${target}">`), doc.path);
  }
});

test('GitHub Pages gateway home links the book and every chapter on WikiDocs', () => {
  const book = readBook();
  const home = gatewayPages('https://github.com/example/handbook')['index.html'];
  const links = [...home.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  assert.ok(links.includes(bookUrl));
  assert.equal(links.filter(link => /^https:\/\/wikidocs\.net\/\d+$/.test(link)).length, book.pages.length);
  assert.deepEqual(links.filter(link => !link.startsWith('https://')), ['favicon.svg']);
});

test('GitHub Pages gateway writes the home, 404, favicon and chapter redirect files', () => {
  const outDir = mkdtempSync(join(tmpdir(), 'wikidocs-gateway-'));
  try {
    buildGateway(outDir);
    for (const path of ['index.html', '404.html', 'favicon.svg', '03-full-stack/http-request-response/index.html']) {
      assert.ok(existsSync(join(outDir, path)), path);
    }
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
});
