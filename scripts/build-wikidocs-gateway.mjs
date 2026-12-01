// Builds the GitHub Pages site as a gateway to the WikiDocs edition.
// The home page keeps a short introduction and the table of contents, and every former chapter URL redirects to its WikiDocs page.
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bookUrl, readBook, readPageMap } from './wikidocs-export.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const bookTitle = '바이브 코딩 개발 핸드북';
const escapeHtml = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const style = `
:root { color-scheme: light dark; --accent: #2458d3; --accent-high: #16316f; --text: #1b2333; --muted: #4c5870; --line: #d9dfeb; --bg: #ffffff; }
@media (prefers-color-scheme: dark) { :root { --accent: #8eafff; --accent-high: #dbe5ff; --text: #e8ecf4; --muted: #aab4c8; --line: #2f3a50; --bg: #141a26; } }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--text); font-family: Pretendard, Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.7; word-break: keep-all; }
main { max-width: 760px; margin: 0 auto; padding: 56px 24px 72px; }
.kicker { margin: 0; color: var(--accent); font-weight: 700; }
h1 { margin: 8px 0 16px; color: var(--accent-high); font-size: clamp(2rem, 6vw, 2.8rem); line-height: 1.2; }
.intro { margin: 0 0 28px; color: var(--muted); font-size: 1.05rem; }
.read { display: inline-block; padding: 12px 22px; border-radius: 8px; background: var(--accent); color: var(--bg); font-weight: 700; text-decoration: none; }
h2 { margin: 56px 0 8px; font-size: 1.4rem; }
section { padding: 20px 0; border-top: 1px solid var(--line); }
h3 { margin: 0 0 8px; font-size: 1.1rem; }
ul { margin: 0; padding-left: 1.2em; }
li { margin: 4px 0; }
a { color: var(--accent); }
footer { margin-top: 48px; padding-top: 20px; border-top: 1px solid var(--line); color: var(--muted); font-size: 0.9rem; }
`;

function homeHtml(sections, repositoryUrl) {
  const toc = sections.map(section => `<section>
<h3><a href="${section.url}">${escapeHtml(section.title)}</a></h3>
<ul>
${section.chapters.map(chapter => `<li><a href="${chapter.url}">${escapeHtml(chapter.title)}</a></li>`).join('\n')}
</ul>
</section>`).join('\n');
  const repository = repositoryUrl ? ` 원고와 사이트 코드는 <a href="${repositoryUrl}">GitHub 저장소</a>에서 관리합니다.` : '';
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${bookTitle}</title>
<meta name="description" content="비개발자가 AI와 함께 소프트웨어를 설계·검증·배포하기 위해 알아야 할 개발 지식을 위키독스에서 연재합니다.">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<style>${style}</style>
</head>
<body>
<main>
<p class="kicker">비개발자를 위한 소프트웨어 개발 온보딩</p>
<h1>${bookTitle}</h1>
<p class="intro">AI가 만든 소프트웨어의 구조를 이해하고, 그 결과를 질문하고 검토하고 검증하는 방법을 다룹니다. 본문은 위키독스에서 연재합니다.</p>
<a class="read" href="${bookUrl}">위키독스에서 읽기</a>
<h2>목차</h2>
${toc}
<footer>콘텐츠는 CC BY-NC 4.0, 사이트 코드는 MIT 라이선스를 따릅니다.${repository}</footer>
</main>
</body>
</html>
`;
}

function redirectHtml(title, target) {
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)} | ${bookTitle}</title>
<link rel="canonical" href="${target}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${target}">
</head>
<body>
<p>이 장은 위키독스에서 읽을 수 있습니다: <a href="${target}">${escapeHtml(title)}</a></p>
</body>
</html>
`;
}

// Every chapter must already have a WikiDocs page; a missing ID stops the build instead of publishing a broken redirect.
export function gatewayPages(repositoryUrl) {
  const book = readBook();
  const pageMap = readPageMap();
  const pageUrl = doc => {
    const id = pageMap[doc.path]?.id;
    if (!id) throw new Error(`${doc.path}의 위키독스 페이지 ID가 없습니다.`);
    return `https://wikidocs.net/${id}`;
  };
  const sections = book.pages.filter(doc => !doc.parentPath).map(parent => ({
    title: parent.title,
    url: pageUrl(parent),
    chapters: book.pages.filter(doc => doc.parentPath === parent.path).map(doc => ({ title: doc.title, url: pageUrl(doc) })),
  }));
  const files = { 'index.html': homeHtml(sections, repositoryUrl), '404.html': redirectHtml(bookTitle, bookUrl) };
  for (const doc of book.pages) files[`${doc.url.slice(1)}index.html`] = redirectHtml(doc.title, pageUrl(doc));
  return files;
}

export function buildGateway(outDir, repositoryUrl) {
  rmSync(outDir, { recursive: true, force: true });
  for (const [path, html] of Object.entries(gatewayPages(repositoryUrl))) {
    mkdirSync(dirname(join(outDir, path)), { recursive: true });
    writeFileSync(join(outDir, path), html);
  }
  copyFileSync(join(root, 'public/favicon.svg'), join(outDir, 'favicon.svg'));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDir = process.argv[2];
  if (!outDir) {
    console.log('사용법: node scripts/build-wikidocs-gateway.mjs <출력 폴더>');
    process.exitCode = 2;
  } else {
    const repository = process.env.GITHUB_REPOSITORY;
    buildGateway(outDir, repository ? `https://github.com/${repository}` : undefined);
    console.log(`위키독스 안내 사이트 생성: ${outDir}`);
  }
}
