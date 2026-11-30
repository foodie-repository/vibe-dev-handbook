// Converts the published handbook into WikiDocs pages and publishes them with the WikiDocs CLI.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from './content-validation.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const docsDir = join(root, 'src/content/docs');
const diagramsDir = join(root, 'src/assets/diagrams');
export const bookId = 22310;
export const bookUrl = `https://wikidocs.net/book/${bookId}`;
export const pageMapPath = join(root, 'scripts/wikidocs-page-map.json');
// The home page links to the WikiDocs edition, which is pointless inside that edition.
const homeWikidocsSentence = /^같은 내용을 위키독스의 .*에서도 읽을 수 있습니다\.\n\n/m;
const diagramWidthRatio = 0.65;

const sha256 = data => createHash('sha256').update(data).digest('hex');
const escapeHtml = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Site URL of a document, for example start-here/index.md -> /start-here/.
function docUrl(path) {
  return '/' + path.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/');
}

function readDoc(path) {
  const source = readFileSync(join(docsDir, path), 'utf8');
  const { data, body } = parseFrontmatter(source);
  const order = source.match(/^sidebar:\n\s+order:\s*(\d+)/m)?.[1];
  return { path, title: data.title, order: order === undefined ? undefined : Number(order), body, url: docUrl(path) };
}

// Starlight sorts entries by sidebar order and puts entries without an order last.
function bySidebarOrder(a, b) {
  return (a.order ?? Infinity) - (b.order ?? Infinity) || a.title.localeCompare(b.title, 'ko');
}

// WikiDocs sorts sibling pages by title, so every title starts with its position in the site sidebar.
export function readBook() {
  const config = readFileSync(join(root, 'astro.config.mjs'), 'utf8');
  const directories = [...config.matchAll(/directory: '([^']+)'/g)].map(match => match[1]);
  const pages = [];
  directories.forEach((directory, position) => {
    const prefix = directory === 'reference' ? '부록' : String(position).padStart(2, '0');
    const docs = readdirSync(join(docsDir, directory)).filter(name => name.endsWith('.md')).map(name => readDoc(`${directory}/${name}`));
    const indexDoc = docs.find(doc => doc.path.endsWith('/index.md'));
    const chapters = docs.filter(doc => doc !== indexDoc).sort(bySidebarOrder);
    pages.push({ ...indexDoc, wikidocsTitle: `${prefix}. ${indexDoc.title.replace(/^\d+\.\s*/, '')}`, parentPath: null });
    chapters.forEach((doc, index) => {
      const number = prefix === '부록' ? `부록 ${index + 1}` : `${prefix}-${index + 1}`;
      pages.push({ ...doc, wikidocsTitle: `${number}. ${doc.title}`, parentPath: indexDoc.path });
    });
  });
  return { home: readDoc('index.md'), pages };
}

function headingTexts(body) {
  const texts = [];
  let inFence = false;
  for (const line of body.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    const match = !inFence && line.match(/^#{1,6}\s+(.+?)\s*$/);
    if (match) texts.push(match[1].replace(/\*\*|`/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'));
  }
  return texts;
}

// Heading IDs on the site follow github-slugger.
function starlightSlug(text) {
  return text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '').replace(/ /g, '-');
}

// Heading IDs on WikiDocs follow Python-Markdown: ASCII only, and Korean-only headings become _1, _2, ...
function wikidocsSlug(text) {
  return text.normalize('NFKD').replace(/[^\x00-\x7F]/g, '').replace(/[^\w\s-]/g, '').trim().toLowerCase().replace(/[-\s]+/g, '-');
}

function uniqueWikidocsId(id, used) {
  while (used.has(id) || !id) {
    const match = id.match(/^(.*)_([0-9]+)$/);
    id = match ? `${match[1]}_${Number(match[2]) + 1}` : `${id}_1`;
  }
  used.add(id);
  return id;
}

// Maps each site heading anchor of a document to the matching WikiDocs heading ID.
export function anchorMap(body) {
  const siteCounts = new Map();
  const wikidocsIds = new Set();
  const anchors = new Map();
  for (const text of headingTexts(body)) {
    const slug = starlightSlug(text);
    const count = siteCounts.get(slug) ?? 0;
    siteCounts.set(slug, count + 1);
    anchors.set(count ? `${slug}-${count}` : slug, uniqueWikidocsId(wikidocsSlug(text), wikidocsIds));
  }
  return anchors;
}

export function diagramNames(body) {
  return [...body.matchAll(/!\[[^\]]*\]\([^)\s]*\/([^/)\s]+)\.svg\)/g)].map(match => match[1]);
}

function diagramSize(name) {
  const svg = readFileSync(join(diagramsDir, `${name}.svg`), 'utf8');
  const [width, height] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
  return { svg, width, height };
}

// Converts one document. imagesOf(name) returns the uploaded diagram URL, pageUrlOf(doc) the WikiDocs page URL.
export function convertDoc(doc, book, imagesOf, pageUrlOf) {
  const errors = [];
  const docsByUrl = new Map([book.home, ...book.pages].map(item => [item.url, item]));
  let body = doc.body.replace(homeWikidocsSentence, '');
  body = body.replace(/^:::note(?:\[(.+)\])?$/gm, (all, title) => (title ? `[[TIP("${title}")]]` : '[[TIP]]')).replace(/^:::$/gm, '[[/TIP]]');
  body = body.replace(/!\[([^\]]*)\]\([^)\s]*\/([^/)\s]+)\.svg\)/g, (all, alt, name) => {
    const url = imagesOf(name);
    if (!url) errors.push(`${doc.path}: 도표 ${name}의 위키독스 이미지 주소가 없습니다.`);
    const width = Math.round(diagramSize(name).width * diagramWidthRatio);
    return `<p align="center"><img src="${url}" alt="${escapeHtml(alt)}" width="${width}"></p>`;
  });
  body = body.replace(/(?<!!)\]\(([^)\s]+)\)/g, (all, ref) => {
    if (/^(https?:|mailto:)/.test(ref)) return all;
    const resolved = new URL(ref, `https://handbook.invalid${doc.url}`);
    const target = docsByUrl.get(resolved.pathname);
    if (!target) {
      errors.push(`${doc.path}: 링크 ${ref}의 대상 문서를 찾지 못했습니다.`);
      return all;
    }
    const base = ref.startsWith('#') ? '' : pageUrlOf(target);
    if (base === undefined) {
      errors.push(`${doc.path}: ${target.path}의 위키독스 페이지 ID가 없습니다.`);
      return all;
    }
    if (!resolved.hash) return `](${base})`;
    const anchor = anchorMap(target.body).get(decodeURIComponent(resolved.hash.slice(1)));
    if (!anchor) errors.push(`${doc.path}: 링크 ${ref}의 제목을 대상 문서에서 찾지 못했습니다.`);
    return `](${base}#${anchor})`;
  });
  for (const leftover of body.match(/(?<!!)\]\((?!https?:|mailto:|#|https:\/\/wikidocs\.net\/)[^)]*\)|^:::.*$/gm) ?? []) {
    errors.push(`${doc.path}: 변환하지 못한 문법이 남았습니다: ${leftover}`);
  }
  return { markdown: body.replace(/^\n+/, '').replace(/\n*$/, '\n'), errors };
}

export function readPageMap() {
  return JSON.parse(readFileSync(pageMapPath, 'utf8'));
}

function savePageMap(pageMap) {
  writeFileSync(pageMapPath, JSON.stringify(pageMap, null, 2) + '\n');
}

const pageUrlFrom = (book, pageMap) => doc => (doc === book.home ? bookUrl : pageMap[doc.path]?.id && `https://wikidocs.net/${pageMap[doc.path].id}`) || undefined;

// Converts every document with placeholder IDs and image URLs so conversion errors surface before publishing.
export function checkBook() {
  const book = readBook();
  const pageUrlOf = doc => (doc === book.home ? bookUrl : `https://wikidocs.net/${900000 + book.pages.indexOf(doc)}`);
  const imagesOf = name => `https://static.wikidocs.net/images/page/0/${name}.png`;
  return [book.home, ...book.pages].flatMap(doc => convertDoc(doc, book, imagesOf, pageUrlOf).errors);
}

const sleep = milliseconds => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, milliseconds);
const requestInterval = 1500;
const rateLimitRetries = 5;

// WikiDocs rate-limits bursts of requests (HTTP 429), so requests are spaced out and retried with a doubling wait.
function wikidocs(args) {
  for (let attempt = 0; ; attempt += 1) {
    sleep(requestInterval);
    try {
      const output = execFileSync('wikidocs', ['--json', '--timeout', '120', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      return { output, result: JSON.parse(output) };
    } catch (error) {
      if (!String(error.stderr).includes('(429)') || attempt === rateLimitRetries) throw error;
      const wait = 30_000 * 2 ** attempt;
      console.log(`요청 속도 제한으로 ${wait / 1000}초 기다린 뒤 다시 시도합니다.`);
      sleep(wait);
    }
  }
}

function renderDiagram(name, workDir, renderer) {
  const { svg, width, height } = diagramSize(name);
  // WikiDocs shows diagrams on a white background, so the dark-mode colors are removed.
  const lightSvg = svg.replace(/@media\s*\(prefers-color-scheme:\s*dark\)[\s\S]*?(?=<\/style>)/, '');
  const html = join(workDir, `${name}.html`);
  const png = join(workDir, `${name}.png`);
  writeFileSync(html, `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:white}svg{display:block}</style>${lightSvg}`);
  execFileSync(renderer, [html, png, '--width', String(width), '--height', String(height), '--scale', '2'], { stdio: 'inherit' });
  return png;
}

// Creates missing pages, uploads changed diagrams and updates changed pages. Safe to run again after a failure.
export function publish({ renderer, workDir }) {
  const book = readBook();
  const pageMap = readPageMap();
  mkdirSync(workDir, { recursive: true });

  for (const page of book.pages) {
    if (pageMap[page.path]?.id) continue;
    const args = ['pages', 'create', '--book-id', String(bookId), '--subject', page.wikidocsTitle, '--content', '준비 중입니다.'];
    if (page.parentPath) args.push('--parent-id', String(pageMap[page.parentPath].id));
    const { output, result } = wikidocs(args);
    const id = result.id ?? result.page_id ?? result.page?.id ?? Number(output.match(/"(?:page_)?id"\s*:\s*(\d+)/)?.[1]);
    if (!Number.isInteger(id)) throw new Error(`페이지 ID를 응답에서 찾지 못했습니다: ${output}`);
    pageMap[page.path] = { id };
    savePageMap(pageMap);
    console.log(`페이지 생성: ${page.wikidocsTitle} (${id})`);
  }

  // The home page becomes the book summary, so its diagrams are attached to the first section page.
  const imageOwner = doc => (doc === book.home ? book.pages[0] : doc);
  for (const doc of [book.home, ...book.pages]) {
    const entry = (pageMap[doc.path] ??= {});
    for (const name of diagramNames(doc.body)) {
      const sourceHash = sha256(readFileSync(join(diagramsDir, `${name}.svg`)));
      if (entry.images?.[name]?.sourceHash === sourceHash) continue;
      const png = renderDiagram(name, workDir, renderer);
      const { output } = wikidocs(['pages', 'upload-image', String(pageMap[imageOwner(doc).path].id), '--file', png]);
      const url = output.match(/https?:\/\/[^"\s]+\.png/)?.[0];
      if (!url) throw new Error(`이미지 주소를 응답에서 찾지 못했습니다: ${output}`);
      entry.images = { ...entry.images, [name]: { sourceHash, url } };
      savePageMap(pageMap);
      console.log(`도표 업로드: ${doc.path} ${name}`);
    }
  }

  const pageUrlOf = pageUrlFrom(book, pageMap);
  const converted = [book.home, ...book.pages].map(doc => ({ doc, ...convertDoc(doc, book, name => pageMap[doc.path]?.images?.[name]?.url, pageUrlOf) }));
  const errors = converted.flatMap(item => item.errors);
  if (errors.length) throw new Error(errors.join('\n'));

  writeFileSync(join(workDir, 'book-summary.md'), converted[0].markdown);
  for (const { doc, markdown } of converted.slice(1)) {
    const entry = pageMap[doc.path];
    const parentId = doc.parentPath ? pageMap[doc.parentPath].id : -1;
    const contentHash = sha256(JSON.stringify([doc.wikidocsTitle, parentId, markdown]));
    if (entry.contentHash === contentHash) continue;
    const file = join(workDir, `${entry.id}.md`);
    writeFileSync(file, markdown);
    wikidocs(['pages', 'update', String(entry.id), '--subject', doc.wikidocsTitle, '--parent-id', String(parentId), '--content-file', file]);
    entry.contentHash = contentHash;
    savePageMap(pageMap);
    console.log(`페이지 갱신: ${doc.wikidocsTitle}`);
  }
  console.log(`완료. 책 소개문 원고: ${join(workDir, 'book-summary.md')}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [command, ...args] = process.argv.slice(2);
  const option = name => args[args.indexOf(name) + 1];
  if (command === 'check') {
    const errors = checkBook();
    console.log(errors.length ? errors.join('\n') : `변환 검사 통과: 페이지 ${readBook().pages.length}개와 책 소개문`);
    process.exitCode = errors.length ? 1 : 0;
  } else if (command === 'publish' && option('--renderer') && option('--work')) {
    publish({ renderer: option('--renderer'), workDir: option('--work') });
  } else {
    console.log('사용법: node scripts/wikidocs-export.mjs check | publish --renderer <이미지 렌더러> --work <작업 폴더>');
    process.exitCode = 2;
  }
}
