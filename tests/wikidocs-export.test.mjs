import assert from 'node:assert/strict';
import test from 'node:test';
import { anchorMap, bookUrl, checkBook, convertDoc, readBook } from '../scripts/wikidocs-export.mjs';

test('WikiDocs export converts every handbook document without unresolved links or Starlight syntax', () => {
  assert.deepEqual(checkBook(), []);
});

test('WikiDocs titles keep the site sidebar order under name sorting', () => {
  const { pages } = readBook();
  assert.equal(pages.length, 58);
  const groups = [pages.filter(page => !page.parentPath), ...pages.filter(page => !page.parentPath).map(parent => pages.filter(page => page.parentPath === parent.path))];
  for (const group of groups) {
    const titles = group.map(page => page.wikidocsTitle);
    assert.deepEqual([...titles].sort(), titles);
  }
  assert.equal(pages.find(page => page.path === '03-full-stack/http-request-response.md').wikidocsTitle, '03-2. HTTP 요청과 응답');
});

test('WikiDocs heading IDs match the IDs observed on the published learning paths page', () => {
  const page = readBook().pages.find(item => item.path === 'start-here/learning-paths.md');
  assert.deepEqual([...anchorMap(page.body)], [
    ['빠른-지도-전체-지형부터', '_1'],
    ['검색-기반-경로-지금-막힌-문제부터', '_2'],
    ['build-track-작은-서비스를-끝까지', 'build-track'],
    ['deep-track-트레이드오프를-설명하기', 'deep-track'],
    ['권장-학습-리듬', '_3'],
  ]);
});

test('WikiDocs conversion reports missing page IDs and diagram URLs instead of publishing broken pages', () => {
  const book = readBook();
  const page = book.pages.find(item => item.path === '04-backend-data/api-database-auth.md');
  const { markdown, errors } = convertDoc(page, book, () => undefined, doc => (doc === book.home ? bookUrl : undefined));
  assert.ok(errors.some(error => error.includes('이미지 주소가 없습니다')));
  assert.ok(errors.some(error => error.includes('페이지 ID가 없습니다')));
  assert.match(markdown, /^\[\[TIP\("현재 관리형 도구 예시는 따로 읽습니다"\)\]\]$/m);
  assert.doesNotMatch(markdown, /^:::/m);
});
