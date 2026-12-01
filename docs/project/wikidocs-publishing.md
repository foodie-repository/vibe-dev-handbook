# 위키독스판 갱신 절차

이 문서는 GitHub Pages에 배포한 핸드북 원고를 위키독스 책 [바이브 코딩 개발 핸드북](https://wikidocs.net/book/22310)에 다시 반영하는 절차입니다. 원고의 기준은 이 저장소이고, 위키독스 책은 [scripts/wikidocs-export.mjs](../../scripts/wikidocs-export.mjs)로 변환해 올린 사본입니다. 위키독스에서 본문을 직접 고치면 다음 반영 때 저장소 원고로 덮어써집니다.

## 반영 순서

1. 원고 변경을 저장소 검사(`npm run check`)와 GitHub Pages 배포까지 마칩니다.
2. `node scripts/wikidocs-export.mjs check`로 모든 문서가 오류 없이 변환되는지 확인합니다. 이 검사는 네트워크를 쓰지 않습니다.
3. 위키독스 CLI(`@wikidocs/cli`)가 책 22310의 소유 계정으로 로그인되어 있는지 `wikidocs --json books list`로 확인합니다. 목록에 책이 없으면 다른 계정으로 로그인된 것이므로, 소유 계정의 [API 토큰](https://wikidocs.net/profile/edit/token)으로 `wikidocs login --api-token`을 다시 실행합니다.
4. `node scripts/wikidocs-export.mjs publish --renderer <HTML을 PNG로 저장하는 명령> --work <작업 폴더>`를 실행합니다. 새 문서의 페이지를 만들고, 바뀐 도표만 PNG로 저장해 올리고, 제목·위치·본문이 바뀐 페이지만 갱신합니다. 진행 결과는 페이지마다 [scripts/wikidocs-page-map.json](../../scripts/wikidocs-page-map.json)에 기록되므로 중간에 멈춰도 다시 실행하면 이어서 진행합니다.
5. 홈 문서(`src/content/docs/index.md`)가 바뀌었다면 작업 폴더의 `book-summary.md`를 위키독스 책 수정 화면의 「책 요약」에 붙여 넣습니다. 책 소개문을 바꾸는 CLI 도구는 없습니다.
6. 갱신된 페이지를 데스크톱과 휴대폰 너비에서 확인하고, 바뀐 페이지 ID 기록 파일을 커밋합니다.
7. 기록 파일을 푸시하면 배포 워크플로가 [scripts/build-wikidocs-gateway.mjs](../../scripts/build-wikidocs-gateway.mjs)로 GitHub Pages 안내 사이트를 다시 만듭니다. 새 장이 있으면 안내 홈의 목차와 이동 페이지에도 반영됩니다. 위키독스 페이지 ID가 없는 장이 있으면 안내 사이트 생성이 실패하므로, 새 장은 위키독스에 먼저 올린 뒤 푸시합니다.

## 알려진 제약

- 위키독스는 짧은 시간에 요청이 몰리면 HTTP 429로 요청을 막습니다. `publish`는 요청 사이에 1.5초 간격을 두고 429 응답을 받으면 30초부터 두 배씩 늘려 다섯 번까지 다시 시도합니다. 2026-11-30에는 CLI 요청 경로가 15분 넘게 막혀 남은 41개 페이지를 웹 편집기로 갱신했습니다. 이때도 기록 파일의 내용 해시를 함께 갱신해야 다음 `publish`가 같은 페이지를 다시 올리지 않습니다.
- 위키독스는 같은 단계의 페이지를 제목 이름순으로 정렬합니다. 새 장을 추가하면 스크립트가 사이트 사이드바 순서에 맞춰 `03-4.`처럼 번호를 붙이므로, 뒤에 오는 장의 번호와 제목도 함께 바뀔 수 있습니다.
- 페이지를 지우는 CLI 도구는 없습니다. 원고에서 장을 지웠다면 위키독스 웹 화면에서 해당 페이지를 지우고 기록 파일의 항목도 지웁니다.

## 책 설정

- 공개 여부, 광고, 「커피 한잔 선물받기」, 저작권은 위키독스 책 수정 화면에서 관리합니다. 광고와 「커피 한잔 선물받기」는 켜 두고, 저작권은 저장소의 콘텐츠 라이선스와 같은 CC BY-NC 4.0으로 둡니다. 책에는 GitHub Pages 주소를 넣지 않습니다.
- 책 수정 화면의 「사용자 스타일」에는 다음 규칙을 둡니다. 열이 많은 표를 휴대폰에서 볼 때 한글만 있는 열이 한 글자 폭으로 줄어들지 않게 하는 규칙입니다.

```css
.page-content table th, .page-content table td { min-width: 6em; word-break: keep-all; }
```
