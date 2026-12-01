# 변경 기록

2026-12-01: 위키독스 책 [바이브 코딩 개발 핸드북](https://wikidocs.net/book/22310)을 공개했습니다. GitHub Pages는 소개와 목차만 있는 안내 홈과, 기존 장 주소를 대응하는 위키독스 페이지로 넘기는 이동 페이지로 바꿨습니다([ADR-0002](docs/adr/0002-github-pages-wikidocs-gateway.md)).

2026-12-01: 직접 작성한 콘텐츠의 라이선스를 CC BY 4.0에서 [CC BY-NC 4.0](LICENSE-CONTENT)으로 바꿨습니다. 이날 이후 판부터 상업적 이용에는 별도 허락이 필요하고, 그 전에 CC BY 4.0으로 받은 판에는 그 조건이 유지됩니다. 사이트 코드의 MIT 라이선스는 바꾸지 않았습니다.

2026-11-30: 홈 문서의 소개 문단 뒤에 위키독스판 [바이브 코딩 개발 핸드북](https://wikidocs.net/book/22310) 주소를 추가했습니다.

2026-11-29: 공개 제목을 `바이브 개발 핸드북`에서 `바이브 코딩 개발 핸드북`으로 바꿨습니다. 사이트 이름, 홈 문서 제목, 학습 지도와 아이콘의 접근성 제목, README와 기준 문서의 공개 제목을 함께 수정했고, 본문 내용과 URL은 바꾸지 않았습니다.

이 프로젝트는 의미 있는 공개 변경을 버전별로 기록합니다.

## 미출시

### 변경

- 데스크톱 본문의 하위 소제목(H3)을 기본 글꼴 기준 29px에서 24px로 줄였습니다.

- 공개 페이지에서 원고 검토 배지와 홈의 배지 안내를 제거했습니다. 왼쪽 전체 목차도 접고 펼치거나 경계선의 드래그 및 방향키로 너비를 바꿀 수 있습니다. 좌우 목차 설정은 각각 저장합니다.

- 페이지 제목과 흐름도의 표시 크기를 줄였습니다. 넓은 화면에서는 전체 학습 지도와 Git 흐름도를 가로로 읽을 수 있습니다. 데스크톱 오른쪽 목차는 접고 펼칠 수 있고, 경계선을 드래그하거나 경계선에 키보드 초점을 두고 좌우 방향키를 눌러 너비를 조절할 수 있습니다.

- 공개 베타 1의 [Pages 배포 대상](https://foodie-repository.github.io/vibe-dev-handbook/)을 지정했습니다. 원고와 도표는 로컬 릴리스 후보와 같으며, 이 스냅샷에는 원격 배포 결과를 미리 기록하지 않습니다.

- 공개 베타 1의 로컬 릴리스 후보를 검증했습니다. 59개 원고가 두 배포 경로의 검색 색인에 모두 포함되며, 검색 결과 이동과 404 홈 복귀가 동작합니다. 실제 배포는 별도입니다.

- 승인 원고 59개의 본문은 유지하고 검토 상태를 로컬 `출판 준비`로 전이했습니다. 이 표시는 배포 완료를 뜻하지 않습니다.

- R09 빌드·배포·도메인·DNS의 같은 저장 reviewer 후속·완료 검토 PASS C0/I0/M0을 연결하고 본문·그림 불변의 review 전이와 행렬·계획·콘텐츠 지도 정합성을 확인했습니다. 최초 NEEDS CHANGES와 종료 응답 미회수 한계는 보존하며 R01~R09 done·draft50/review9/ready0만 인정합니다. M5 전체·ready·공개 승인은 미완료입니다.

- 2026-11-15 R08 완료 정리: 본문·그림 불변 review 전이와 행렬 done, 공개59개 draft51/review8/ready0을 연결함. 최초 완료 검토 PASS Minor1의 당시/현재 상태 문장을 좁게 구분하고 [같은 reviewer 후속 PASS C0/I0/M0](docs/project/reviews/public-beta-1/r08-closeout-rereview.md)으로 해소함. 최초 NEEDS CHANGES·Fix1 PASS·인접 R21 국소 해소와 R21 전체 미완료를 구분하며 R09 이후·M5 전체·ready·공개 승인은 미완료로 유지함.

- 2026-11-15 R08 수정: untracked 표시·로컬/원격 병합·부분 스테이징 후보 검증과 pull·HEAD·diff 순변화를 보완하고 인접 R21 문맥의 PR 증거·사례·링크명을 좁게 교정함. [같은 reviewer 후속 PASS C0/I0/M0·18/18](docs/project/reviews/public-beta-1/r08-git-github-codex-rereview.md)으로 지정 지적9건을 해소했으며 최초 NEEDS CHANGES와 R21 전체 미완료를 보존함. 원고 draft·R08 controller closeout·M5·ready·공개 승인은 별도임.

- 2026-11-15 R08 입력·최초 검토: Git/GitHub 원문·근거·원본PNG18을 고정하고 실제 fresh 저장 reviewer의 [NEEDS CHANGES](docs/project/reviews/public-beta-1/r08-git-github-codex-review.md)를 보존함. 대상 C0/I3/M3·16/18과 인접 R21 문맥 C0/I1/M2를 구분하고, 준비 코드 PASS·전달 감사 errors0을 기록함. 원고 draft·R08 미완료를 유지하며 좁은 수정·같은 reviewer 후속이 남음.

- 2026-11-15 R07 완료 정리: 본문 불변 review 전이와 행렬 done, 공개59개 draft52/review7/ready0을 연결함. [같은 reviewer 완료 검토 PASS C0/I0/M0](docs/project/reviews/public-beta-1/r07-closeout-review.md)와 사후 감사 errors0을 확보하고 최초 NEEDS CHANGES·Fix1 PASS·ISO not-confirmed를 구분해 보존함. R08 이후·M5 전체·ready·공개 승인은 미완료로 유지함.

- 2026-11-15 R07 검토·수정: 테스트 전략의 최초 NEEDS CHANGES C0/I2/M3·15/18을 보존하고 ISO 귀속·실행 상태 증거·커버리지·대역·smoke 표현을 좁게 수정함. 모바일 프롬프트에는 기존 wrap만 적용했으며 [같은 reviewer 후속 PASS C0/I0/M0·18/18](docs/project/reviews/public-beta-1/r07-testing-codex-rereview.md)과 준비 보류 해소·전후 감사 errors0을 연결함. 원고 draft·R07 closeout·M5·ready·공개 승인 미완료를 유지함.

- 2026-11-15 R06 완료 정리: 본문·그림 불변 review 전이와 행렬 done, 현재 인벤토리·콘텐츠 지도 draft53/review6/ready0을 연결함. 최초 BLOCKED와 E01의 후속 Important 성격 확정·해소를 보존하고, 완료 기록의 담당 행 Minor1은 [같은 reviewer 후속 PASS C0/I0/M0](docs/project/reviews/public-beta-1/r06-closeout-rereview.md)으로 해소함. R07 이후·M5 전체·ready·공개 승인은 미완료로 유지함.

- 2026-11-15 R06 수정: TDD의 임시 Green과 전체 완료, Spec Kit의 역사적 교육 흐름과 현재 Converge, 그림과 같은 분기·수렴 및 모바일 목록을 구분함. 현재 대시보드 요구 ID로 두 장의 오래된 참조를 바로잡아 [동일 reviewer 후속 PASS C0/I0/M0·18/18](docs/project/reviews/public-beta-1/r06-prd-sdd-tdd-codex-rereview.md)을 확보함. 최초 BLOCKED와 E01의 후속 Important 성격 확정을 보존하며 원고 draft·R06 closeout 미완료를 유지함.

- 2026-11-15 R06 입력·최초 검토: 공식 근거와 원문28청크·실제 PNG18개를 고정해 fresh 저장 reviewer에게 전달함. [준비 코드 검토](docs/project/reviews/public-beta-1/r06-input-preparation-report.md)는 PASS C0/I0/M0이며 원고는 입력 보완 E01에 따른 BLOCKED·내용상 C0/I1/M3·16/18로 보존함. 원고·그림·상태는 유지하고 같은 reviewer의 필요한 영향 범위 재검토로 이어감.

- 2026-11-15 R05 완료 정리: 본문·그림 불변 review 전이와 행렬 done을 연결하고 현재 인벤토리의 완료된 R01~R05 상태를 맞춤. 최초 완료 검토의 세션 식별자·상태 정합성 Important2는 해소했으며 [같은 reviewer 후속 PASS C0/I0/M1](docs/project/reviews/public-beta-1/r05-closeout-rereview.md)을 확보함. 공유 그림 R05-M01과 본문 상태 표현 R05-CO-M01은 각각 비차단 OPEN으로 R26에 유지하며 M5 전체·ready·공개 승인으로 확대하지 않음.

- 2026-11-15 R05 수정: Network와 DOM의 관찰 범위, 인접 UI 상태의 현재 관계와 특정 요청 결과·재시도 조건을 분리하고 용어·Computed·기록 시작 전제를 보완함. 같은 저장 reviewer의 [후속 PASS C0/I0/M1·18/18](docs/project/reviews/public-beta-1/r05-browser-dom-codex-rereview.md)을 확보했으며 공유 그림의 비차단 Minor1은 OPEN으로 R26에 유지함. 테스트209개·build60·변경 표 렌더와 PNG10개·전후 감사는 통과했으나 두 원고 draft와 R05 미완료 상태는 controller closeout 전까지 유지함.

- 2026-11-15 R05 입력·최초 검토: 공식 근거와 원문23청크·실제 PNG18개를 고정해 fresh 저장 reviewer에게 전달함. [준비 코드 검토](docs/project/reviews/public-beta-1/r05-input-preparation-report.md)는 C0/I0/M0이며 원고 결과는 별도로 NEEDS CHANGES C0/I2/M4·17/18임. 공개 원고·그림·상태는 유지하고 후속 수정은 같은 reviewer의 영향 범위 재검토로 확인함.

- 2026-11-15 R04 완료 정리 후속: 계획 인벤토리의 R04 상태 한 행과 정확한 역사 복원·회귀 검사를 보완하고 같은 저장 reviewer의 PASS C0/I0/M0으로 [R04-CO-M01 해소](docs/project/reviews/public-beta-1/r04-closeout-minor-fix.md)를 확인함. 최초 closeout 결과와 원고 Minor2 이관은 유지하며 원고·그림·공개 상태는 변경하지 않음.

- 2026-11-15 Task22 R04: rollback 범위·정원 변경 동시성·인증 응답·상세 그림 finding을 최소 수정하고 같은 reviewer의 PASS C0/I0/M2·18/18을 확보함. 본문 불변 review 전이와 R04 done의 [완료 정리](docs/project/reviews/public-beta-1/r04-controller-closeout.md)는 독립 PASS C0/I0/M1이며, 인벤토리 상태 표시 Minor1은 사용자 중단 경계에 따라 [비차단 미해결](docs/project/reviews/public-beta-1/r04-closeout-adjudication.md)로 기록함. 원고 Minor2는 R16·R20에 유지하고 R05 이후·M5 전체·ready·공개 승인으로 확대하지 않음.

- R03 완료 검토 후속 결과: 정본 해시 누락 Important1을 보완하고 동일 저장 reviewer의 PASS C0/I0/M0을 받음. static190/190과 응답 후 감사가 통과했으며 최초 NEEDS CHANGES·무응답 실행 중단 이력을 별도로 보존함. 최신 사용자 중단 지시에 따라 이 closeout 체크포인트 뒤 R04를 시작하지 않음.

- 2026-10-25 Task22 R03 controller closeout: 최초 NEEDS CHANGES와 동일 세션 후속 PASS를 구분해 R03만 done으로 연결하고 본문 불변 metadata-only review로 전이함. 공개59개 draft56/review3/ready0이며 R04 이후·M5 전체·공개 승인은 미완료임. 정확한 전후 상태와 역사 입력 보존·rollback 거부를 검사하고 [완료 판단](docs/project/reviews/public-beta-1/r03-controller-closeout.md)을 남김. 자동·독립 완료 검토를 통과한 경우에만 체크포인트로 커밋함.

- 2026-10-25 Task22 R03 finding 수정: HTTP 성공/업무 완료, 오류 뒤 데이터 상태, CORS 세 경로의 Important3과 용어·204·버전 예시·기록 순서 Minor4를 좁게 보완함. 과거 입력은 정확한 역치환으로 보존하고 현재 후보의 rollback/변조를 거부함. 같은 저장 reviewer의 Fix Round1은 원고·코드 각각 PASS C0/I0/M0·원고18/18이며 준비 코드 Minor1도 해소함. 회귀186개·build60·로컬 두 폭 및 화면10개·응답 후 감사가 통과했고 원고는 아직 draft, controller closeout은 별도임.

- 2026-10-25 Task22 R03 입력·최초 검토: 공식 직접 근거와 텍스트8개/PNG18개·문맥17개의 고정 입력 검사기를 추가함. 실제 저장 세션의 독립 검토는 원고 NEEDS CHANGES C0/I3/M4이며 준비 코드만 PASS C0/I0/M1임. 원문22청크와 이미지18개 판독·전후 불변성 감사를 확인했고 원고·그림·R01/R02·공개 상태는 바꾸지 않음. 다음은 같은 R03 reviewer 세션의 영향 범위 후속 검토이며 [준비 기록](docs/project/reviews/public-beta-1/r03-input-preparation-report.md)에 연결함.

- 2026-10-25 Task22 R02 controller closeout: 최초 BLOCKED와 원문51청크·PNG18 검토, B01 해소 및 Minor3 후속 PASS를 연결해 R02만 done으로 닫고 본문 불변 metadata-only review로 전이함. 공개59개 draft57/review2/ready0이며 M5 전체·공개 승인은 유지함. 정확한 과거 입력 재구성과 현재 상태 변조 거부를 검사하고 npm run check 180/180·build 및 배지 두 폭 렌더를 통과함. [독립 완료 검토](docs/project/reviews/public-beta-1/r02-closeout-review.md)는 PASS C0/I0/M1이며 기존 테스트의 no-op 긍정 사례는 별도 전이 방어를 근거로 비차단 현행 유지함. 실제22입력·전후 불변성·프로필 후처리 감사도 통과했고 R03 이후와 외부 쓰기는 시작하지 않음.

- 2026-10-15 Task22 R02 실행 입력 고정: 공식12개 출처를 재확인한 별도 보충 기록과 실행 요청·26개 파일 매니페스트를 추가하고 기존 후보·실패 기록·PNG18개를 보존함. 검사기는 누락·현재성 날짜 변조·해시 재매칭·성급한 검토 승격을 거부하며 기본 tracked 검사와 로컬 증거 검사를 분리함. R02 pending/input-fixed·실제 검토 not-run·finding not-assessed이고 원고·그림·공개 상태는 바꾸지 않음.

- 2026-10-02 Task22 R02 입력 후보 체크포인트: 요청서·입력 매니페스트를 `8d691fc`에 보존하고 직접 입력23개·문맥 발췌19개·과거 실제 렌더18상태의 해시와 미실행 경계를 검사기에 연결함. tracked 기본 검사와 ignored 로컬 증거 검사를 분리하고, 누락·변조·해시 재매칭·성급한 상태 승격을 거부하는 회귀를 추가함. R02는 pending/not-fixed이며 2026-09-30 출처 관찰을 10월2일 현재성 확인으로 갱신하지 않았음. 원고·그림·R01 역사 결과·공개59개 상태는 그대로이고 실제 M5 검토·ready·RC·push·배포·공개 URL은 미실행임.

- 2026-09-12 Task22 R01 controller closeout: input commit `7e6226b`과 result commit `b163d4f`의 고정 입력·canonical `PASS` C0/I0/M2·루브릭17/18·치명 항목0을 근거로 R01-M01·M02를 모두 `수용·현행 유지(비차단 Minor)`로 재판정하고 같은 원고 위치의 open Minor로 유지함. 본문 의미·SVG/MMD·출처·요청서는 바꾸지 않고 frontmatter만 `review`와 request/result/adjudication 경로로 전이했으며 검토 전후 대상·result·adjudication SHA를 행렬에 고정함. R01은 `done`·valid evidence true·release-ready false, R02~R26은 pending/not-fixed, 공개59개는 draft58/review1/ready0이며 M5 전체·소유자·R26·M6/M7·push·배포·공개 URL은 미완료임.
- 2026-09-05 Task22 Codex 검토 계약 상태 closeout: 푸디님의 DEC-PB-009 결정에 따라 선행 커밋 `c9e83a9`에서 앞으로의 M5 계약을 R01~R25 fresh Codex 행별 검토와 분리된 R26 fresh Codex 통합 검토, controller 정본 저장·재판정, 같은 reviewer 재검토로 전환함. Fix Round 2 독립 재검토는 `PASS` C0/I0/M0이며, 과거 Claude·Opus·auth 기록은 호출0·유효 PASS 없음의 역사로만 보존하고 현재 blocker나 재개 조건으로 사용하지 않음. M5-02~04와 R01~R26은 pending·입력 not-fixed·실제 검토/결과/재판정 not-run·finding not-assessed, 공개59개 draft/ready0, 점수81.5, 감사·source gap·M6-03·M7 상태는 변경하지 않음.
- 2026-09-05 Task22 인증 preflight 상태 closeout: 선행 커밋 `2c0215ee01f31f4bbf0dcfb1f2ffe81ab87d7830`의 새 비모델 사전 확인을 최신 상태에 동기화함. Claude Code는 `2.1.252`(실행 파일 mtime `2026-09-02T01:07:02+0900`, SHA-256 `b661c6a094fcc32656bf7c0071c5b45bf900b34d4f0a1ab3d78fd59aeba2c2c7`)이고, 도움말에는 Extra usage 또는 정확한 모델·1M 구독 자격을 비민감하게 입증하는 옵션이 없었음. 필터된 샌드박스·승인 호스트 인증 확인은 모두 `loggedIn=false`·`apiProvider=firstParty`·구독 유형 필드 없음이었고, 호스트 명령은 `pipefail` exit1이었음. 현재 직접 차단은 `auth`이며 로그인 복구 뒤에도 정확한 Opus4.8·1M·`high` 구독 포함 사용과 구독 외 과금 비소비를 따로 입증해야 하므로 `subscription_unverified` 후속 경계는 남음. 모델 호출·R01~R26 실행0건, M5-02~04 pending0, 공개59개 draft/ready0, M5 전체·소유자·M6-03·RC·공개 상태는 변경하지 않음.
- 2026-09-05 Task22 Step1 상태 closeout: 검토 계약·R01~R26 행렬과 차단 경계를 고정한 구현 `54a5e38`, 정적132/132, 독립 `PASS` C0/I0/M0을 근거로 M5-01만 `done`1.0/1.0으로 닫고 인정 점수를80.5→81.5로 갱신함. M5-02~04와 Claude R01~R26은 `pending`·`blocked/subscription_unverified`·입력 `not-fixed`·호출/결과 `not-run`·실제 설정 `not-confirmed`·finding `not-assessed`·모델 호출0으로 유지하며, 공개59개 draft/ready0과 M5 전체·소유자 승인·M6-03·RC·원격·push·배포·공개 URL·태그·릴리스는 미완료임.
- 2026-09-05 Task20 사후 감사 정합성: 선행 커밋 `adbadb2`의 현재 감사 집계와 회귀 증거를 권위 상태 문서에 동기화함. 공개59개는 conform57·needs_edit2이고 현재 finding은 C0/I2/M0이며, 남은 콘텐츠 finding은 PB-053의 PBCA-011과 PB-058의 PBCA-007임. source gap confirmed22/not-confirmed4·미확인 위험 C1/I3/N0, 인정 점수80.5·public draft59/ready0, M5 `blocked/subscription_unverified`·호출0과 소유자·RC·원격·배포·공개 경계는 그대로 유지함.
- 2026-09-05 Task21 dedicated closeout: 공개59경로150페이지 상태·68시각 조합, 검색24상태·소비 문맥 링크6·사이드바17목적지×2폭·404복구2폭, 표12상태, 하위 base path, 데스크톱과 모바일 native theme 누적 증거를 전체 검토함. 모바일 포인터 없는 단일 OS end-to-end 흐름은 `not-confirmed`로 보존하되 Tab 도달과 같은 nonce/탭의 OS 선택을 상관된 두 구간으로 구분함. fresh focused23/23·verifier errors0·정적129/129·공개59·참조183+SVG14·계획100/59/0/0·build60/Pagefind60·공개 안전233/finding0과 독립 `PASS` C0/I0/M0을 근거로 Task21·M4-03~05와 M4 전체를 `done`, 인정 점수를80.5로 갱신함. M5 Claude blocked/subscription_unverified·호출0, draft59/ready0, 소유자 승인·M6-03·RC·원격·push·배포·공개 URL·태그·릴리스는 미완료로 유지함.
- 2026-08-30 Task24 dedicated closeout: exact HEAD `0d281da`에서 패키지 계약8/8, Issue YAML4·폼3·고유ID20·필수안전6·로컬링크34·버전4·라이선스해시2·실패0, 정적122/122·공개59·참조163+SVG14·계획100/59/0/0, 공개 안전227/227 finding0을 확인함. 생산 입력 불변으로 build·브라우저는 반복하지 않았고 독립 전체 패키지 검토가 `PASS` C0/I0/M0·로컬 close 가능으로 판정함. 현행 권리 미판정0을 반영해 Task24를 `done / implementation verified / Claude review pending`, M6-02를 `done`1.5/1.5, 인정 점수를74.5로 갱신하되 실제 GitHub Issue Forms/PVR·원격 CI·M6 전체·M5·ready·최종 owner 승인·RC·push·deploy·publication·public URL은 미완료로 유지함.
- 2026-08-30 Task20 dedicated closeout: PBV-03 분할·Fix Round1과 후속11개 자산을 자산별 구현·검증·Codex PASS·로컬 커밋으로 닫고 실제 Chrome84상태, Node22 테스트115/115·공개59·참조178+SVG14·계획100/59/0/0·빌드/Pagefind60·tracked210 안전 finding0을 확인함. 개별 검토 시점515/515 입력 일치와 closeout 후보 감사 문서의 현재 자기참조 해시 차이11·나머지504/504 일치를 분리 기록한 뒤 같은 합동 리뷰어가 최초 `NEEDS CHANGES` C0/I1/M0의 I01을 `RESOLVED`하고 Fix Round1 `PASS` C0/I0/M0으로 판정함. PBVA-001~005를 해소하고 M4-01·M4-02를 `done`, 인정 점수를66.5→71.0으로 갱신하되 상태는 `implementation verified / Claude review pending`이며 Task21·M4-03~05·M5·ready·owner·RC·release·push·deploy·publication·public URL은 미완료임.
- 2026-08-30 Task24 Fix Round 1 체크포인트: CC BY4.0/MIT 원문·경로 정책·준비 버전0.1.0-beta.1·README/기여/보안/PR/Issue 안내를 Task24 hunk로 분리함. 최초 독립 검토의 I-01은 고지 운반 `f7ec077`과 안전 감사 `a2f1e22`를 별도 C0/I0/M0 체크포인트로 선행해 닫고, I-02는 Task20·21·25·26 변경을 제외한 exact index로 재검토함. 같은 검토자가 Fix Round 1을 `PASS` C0/I0/M0으로 판정해 I-01·I-02를 모두 해소했으며 상태는 `implementation verified / Claude review pending`임. RIGHTS-01~08·실제 GitHub UI/PVR·M5·ready·owner·RC·release·push·deploy·publication·public URL은 미완료임.
- 2026-08-30 Task25 공개 안전 검사기 Fix Round 1 체크포인트: 값 자체를 출력하지 않는 tracked snapshot 검사기와38개 경계 테스트, `validate:release`, 실제 finding이 있던 과거 검토7파일의 session ID9개·정확 비용9개 마스킹만 분리함. 최초 후보의 stage 전 working tree 기준은 focused37/37·tracked/text220·binary0·finding0이었고 최초 독립 검토는 `NEEDS CHANGES` C0/I2/M1로 파일명 일부 민감값 노출·금지 경로 tracked 파일 silent 제외·기준 수치 혼동을 지적함. 회귀 테스트를 먼저 실패35/38로 재현한 뒤 모든 지원 민감 패턴을 파일명에서도 마스킹하고 금지 경로 tracked 파일은 내용을 읽지 않은 채 `forbidden-tracked-path`로 차단함. exact `HEAD + index`에서 focused38/38, 공개 안전 tracked/scanned222·forbidden0·binary0·finding0, 정적110/110·content59·references159+SVG14·plan100/59/0/0을 모두 exit0으로 확인했고 같은 리뷰어가 I01·I02를 `RESOLVED`, Fix Round1을 `PASS` C0/I0으로 판정함. 상태는 `implementation verified / Claude review pending`이며 RIGHTS-01~08·Task25 전체·M6·Claude·ready·owner·RC·release·push·deploy·publication·public URL은 미완료임.
- 2026-08-30 Task25 dedicated closeout: exact HEAD `c6a2ffa`에서 closeout 계약10/10·focused38/38·정적122/122·공개59·참조163+SVG14·계획100/59/0/0·안전227/227 finding0·build HTML60/SVG14/Pagefind60·built-output 리터럴0/고지 byte 일치를 확인함. 첫 계약9/10의 역사 `open` 범위 오인과 첫 build의 symlink 경로 이중 해석은 후보 실패와 분리해 하네스/격리 구성만 고친 뒤 통과함. 전체 패키지 독립 검토 `PASS` C0/I0/M0으로 Task25를 `done / implementation verified / Claude review pending`, M6-01을 `done`2.0/2.0, 인정 점수를73.0으로 갱신함. 현재 권리 미판정0·현행 구성 유지·과거 연구 경계/로컬 이력 보존·M7 직전 기술 재확인 경계를 유지하며 M6 전체·M5·ready·최종 owner 승인·RC·push·deploy·publication·public URL은 미완료임.
- 2026-08-30 Task21 `QA-BASE-001` 체크포인트: `/handbook/` a1에서 base 밖으로 이탈한 원고 내부 링크4개를 상대 링크로 교정하고 page path 기준 built-output 회귀 방어를 추가함. RED9개 중3실패→현행 focused16/16, exact root와 `/handbook/` 전체 check 테스트115/115·공개59·참조160+SVG14·계획100/59/0/0·HTML60·Pagefind60·경로 오류0, 공개 안전 tracked/scanned223·finding0, diff-check를 exit0으로 확인함. 관련 입력 불변으로 a2 브라우저를 반복하지 않았고 같은 리뷰어 검토는 `PASS` C0/I0/M0임. 상태는 `implementation verified / Claude review pending`이며 표·키보드·Task21 전체·M4-03~05·M5·ready·owner·RC·원격·배포·공개는 미완료임.
- 2026-08-30 Task21 `QA-TABLE-001` 체크포인트: 실제 모바일 표의 짧은 레이블 낱글자 줄바꿈 baseline 실패1을 50rem 이하 셀 min-width8rem 한 규칙으로 교정함. 현행 입력과 일치하는 세 경로×2폭×2테마 실제 Chrome12/12, PNG24·raw13 무결성, HTTP/theme/전역 overflow/browser event/failure0, 모바일 내부 이동26/154/507px 끝 도달·데스크톱0을 확인함. exact index fresh 정적115/115·공개59·참조160+SVG14·계획100/59/0/0, 공개 안전223/finding0, diff-check가 exit0이고 같은 리뷰어는 `PASS` C0/I0/M0임. 상태는 `implementation verified / Claude review pending`이며 네이티브 키보드 스크롤·키보드/Task21 전체·M4-03~05·M5·ready·owner·RC·원격·배포·공개는 미완료임.
- 2026-08-30 Task21 Step1 참조 검사 범위 교정 체크포인트: 비공개 `.superpowers` 조사 원문이 공개 fragment 검사에 섞인 과거106/107·exit1·build 미실행을 보존하고 제외 집합 한 항목과 실제 CLI 회귀 한 개로 교정함. exact2 focused2/2·정적116/116·공개59·참조160+SVG14·계획100/59/0/0·공개 안전223/finding0·diff-check가 exit0이고 독립 검토는 `PASS` C0/I0/M0임. runtime·원고·CSS·자산 불변으로 build/Chrome은 반복하지 않았으며 Task21 전체·키보드·M4-03~05·Claude/M5·ready·owner·RC·원격·배포·공개는 미완료임.
- 2026-08-30 Task26 Step1 공개 workflow 게이트 Fix Round1 체크포인트: CI와 deploy의 `npm ci`→`npm run check`→`npm run validate:release`, release 성공 뒤 Pages artifact 업로드, 기존 main push/수동 deploy와 두 base-path fixture를 고정함. 2026-08-30 GitHub 공식 자료를 fresh 확인했고 최초 독립 검토 `NEEDS CHANGES` C0/I1/M0의 build job Pages/OIDC write 권한 상속을 job별 권한 테스트 RED(exit1)→deploy job 전용 권한 GREEN(exit0)으로 고침. exact `HEAD + index`의 focused2+fixture2·정적110/110·content59·references160+SVG14·plan100/59/0/0·공개 안전 tracked/scanned223/finding0·diff-check는 모두 exit0이며 같은 리뷰어 Fix Round1은 I-01 `RESOLVED`, `PASS` C0/I0/M0임. 상태는 `implementation verified / Claude review pending`이고 extraneous 플랫폼 보조 패키지7개·Task26 Step2~5·M6/M7·M5·ready·owner·RC·원격·배포·공개는 남음.
- 2026-08-28 미출시 준비: Claude 검토를 구독 포함 Opus4.8/1M/high·읽기 전용·시험/추가과금 금지로 정렬하고, 공통 계약/권위 대응표·전체59문서/R26 범위·검토 대기와 독립 개발 분리를 기록함. 기존 과거 모델·검토 증거는 보존하고 필수 검토 전 새 커밋·closeout은 하지 않음.
- Task20 후속11개 시각 단위 구현·84개 Chrome 상태와 Task21 수정후150페이지/68시각 조합을 검증함. 모바일 표 최소 폭과 basepath 링크4개를 교정했으며 잘린 API 상세 모바일 crop2개는 원본을 보존하고 실제viewport 기반 증거로 보충함. 키보드 테마2상태와 Claude 독립 검토는 미확인/차단 상태임.
- 공개 베타1 준비 버전0.1.0-beta.1, CC BY4.0/MIT 원문·경로 정책·기여/보안/Issue/PR 안내를 정렬하고 값 없는 공개 안전 검사기를 추가함. 과거 검토 문서7개의 session/정확비용18개만 마스킹하고 검토 사실·입력 해시는 보존함. CI/deploy의 npm ci→check→validate:release 순서를 로컬 검사했으나 원격 실행·RC·출시는 하지 않음.
- Node22.16.0/npm10.9.2에서108테스트·59문서·14SVG·HTML60/Pagefind60·tracked206개 안전 finding0을 확인함. 비공개 조사 원문의 참조 검사 혼입을 재현해 제외했으며 worktree 직접 의존성 미설치·배포물 권리/고지·소유자/공개 게이트는 남음.

- 공개 베타 M3 Task 19 dedicated closeout: 개발 용어집 `fb743b1`, 에이전트 출력 용어집 `9f3fcb3`, 방법론 지도 `3adade8`, 체크리스트 `a949503`, 현재 도구 참고편 `2580e2b`, current-tool Fix Round 1 `864a189`, review-pending context `1455bb2`를 포함한 review package SHA-256 `09cb94e0c9b3dae96671b1824fcd4513b17dd689b346791e20c65fe907f0332a`의 fresh 독립 검토가 `PASS` C0/I0/M0·finding0이어서 `M3-REF`를 `done`2.0/2.0으로 닫고 인정 점수를65.5점에서66.5점으로1.0점 올림. ignored manifest56의 failed12·Pagefind success8·Chrome151 accepted final10·same-record provenance10·OCR exact10·original30·cleanup은 그대로 보존하고 상태 문서 전용 closeout에서 full/static/build/browser/network를 재실행하지 않음. public59·draft59/reviewEvidence0/ready0, Build13 draft, audit43/16/0·finding C0/I7/M0, gap22/4·unresolved PBSG-014·019·020·026 C1/I3/N0와 명시적 `not-confirmed`, visual1/8/1/3은 불변임. 현행 원장의 M3 content-package 9행은 모두 `done`이지만 이는 M3 종료 게이트·M5 `ready`·owner acceptance·release가 아니며 Task20/21·M4/M5·push·deploy·publication·public URL은 미완료이고 dedicated closeout review가 다음 게이트임
- 공개 베타 M3 Task 19 참고편 전체 패키지 검증 체크포인트: 개발 용어집 `fb743b1`, 에이전트 출력 용어집 `9f3fcb3`, 방법론 지도 `3adade8`, 체크리스트 `a949503`, 현재 도구 참고편 `2580e2b`와 current-tool Fix Round 1 `864a189`을 포함한 다섯 unit을 각각 독립 검토 `PASS` C0/I0/M0로 확인함. 다섯 참고편과 공개59개·Build Track13개는 모두 `draft`·reviewEvidence0·`ready`0이고 콘텐츠 감사43/16/0·현재 finding C0/I7/M0, gap confirmed22/not-confirmed4·미확인 C1/I3/N0와 unresolved PBSG-014·019·020·026, 시각 감사1/8/1/3을 확인함. 현재 도구의 게시 claim은 Supabase9·Vercel8·Sites6·Codex3·Claude3이며 각 행은 직접 URL·확인 시각 또는 정직한 최근 성공/새 실패·상태·범위·일반화 금지선을 갖추고, Vercel8의 fresh-check-failed와 최근 성공 2026-08-13, Sites artifact/rollback·Codex plan label·Claude workspace-write/read-only의 `not-confirmed` 경계를 보존함. sync×2 no-op과 fresh full check는 tests65/65·content59·report-inclusive references194+SVG13·plan100/public59/duplicates0/missing0·Astro/Pagefind/build HTML60·literal Markdown0으로 통과함. actual Pagefind는 한국어 `복구`, 영문 `worktree`, 약어 `SDD`, 오류 문장 `무엇이 실패했거나 실행되지 않았고`를 desktop/mobile에서 검색·클릭·뒤로 이동해 final8/8로 통과했고, actual headed Google Chrome151의 다섯 참고 route×1440×1000/390×844×light final10/10·unique10, 정확한 네 theme 필드, H1/`검토용 초안`·scroll reset·headings/anchors·overflow/internal scroll·images/alt·console/pageerror/external request 실패0, same-record full/H1/status provenance10씩, status OCR exact10·H1 OCR nonempty/exact10, 원본 검사30과 cleanup을 보존함. ignored manifest56은 미수용 실패12를 accepted final과 분리함. `M3-REF`는 fresh 독립 패키지 검토 전 `in_progress`1.0/2.0·인정 점수65.5점·`ready`0을 유지하고 Task20/21·M4/M5·owner·push·deploy·publication·public URL은 미완료임
- 공개 베타 M3 Task 18 dedicated closeout: PB-054 구현 `7258026`, PB-053 구현 `a9ec7eb`, context `8d7c6e3`을 포함한 캡스톤 패키지는 최초 독립 검토에서 `NEEDS CHANGES` C0/I1/M0였고, ignored evidence의 diagram ID swap을 원본 30 records·PNG32를 rewrite/delete/rename하지 않는 append-only Fix Round 1으로 교정한 뒤 같은 리뷰어가 `PASS` C0/I0/M0로 재검토함. ignored manifest는 original30+correction1=current31, accepted final8, same-record screenshot/H1/status/diagram provenance8씩, status OCR exact8, H1 exact OCR4를 DOM·Playwright·original pixels8로 한정 보완, original32, PB-053/PBV-02 sticky crop artifact2, PBV-02·PBV-08 모바일 PBVA-004 finding4와 cleanup을 보존함. 상태 문서 전용 closeout에서 full/static/build/browser/network를 재실행하지 않음. 공개59·draft59/reviewEvidence0, Build Track draft13, 콘텐츠 감사40/19/0·finding C0/I8/M1, gap confirmed20/not-confirmed6·미확인 C1/I5/N0와 PBSG-019·020·026 `not-confirmed`·PBCA-011 open, 시각 감사1/8/1/3과 Task20 경계를 유지한 채 `M3-CAP`을 `done`2.0/2.0으로 닫고 인정 점수를64.5점에서65.5점으로1.0점 올림. 전체 M1·다른 M3·M3 전체·Task19 이후·Task20/21·M4·M5·owner·`ready`·push·deploy·publication·public URL은 미완료임
- 공개 베타 M3 Task 18 구현·패키지 검증 체크포인트: PB-054를 `7258026` (`docs: finalize meeting webapp capstone`), PB-053을 `a9ec7eb` (`docs: finalize stock dashboard capstone`)로 완성해 두 원고의 W-01~05·D-01~05를 각각 요구→사용자 행동→상태 전이/데이터 변환→인터페이스→권한/권리→실패 위험→테스트 오라클→Git 작업 단위→배포·운영 증거→복구로 독립 추적함. 정확한 구현 범위는 두 원고·두 case brief·CONTENT_MAP·콘텐츠 감사·source gap register·source map의 8 tracked files·+87/-39이고 모두 `draft`·`reviewEvidence`0임. PBSG-019·020·026은 실제 시장 원천·권리, 실제 제품 조합·운영 보장, 교육용 계약 전체의 미채택·미검증 경계 때문에 `not-confirmed`로 유지하고 PBCA-011도 열어 둠. fresh sync×2 no-op과 full check는 tests65/content59/references188+SVG13/plan100-59-0-0/build60/literal0으로 통과함. ignored browser manifest30은 headed Google Chrome151의 두 routes×1440×1000/390×844×light/dark final8/8·unique8(light4/dark4), exact four theme fields·H1/status/scroll/headings/anchors/overflow/internal scroll/images/alt/console/pageerror/external failures0, same-record screenshot/H1/status/diagram provenance8씩, status OCR exact8과 H1 OCR nonempty8/exact4·DOM/Playwright/original pixel H1 visible8, original32, 실패2와 cleanup을 보존함. PBV-02·PBV-08 모바일 작은 레이블4는 PBVA-004 Task20에, desktop sticky-header diagram crop artifact2는 증거 한계로 남김. 공개59 draft/reviewEvidence0, Build13 draft, 감사40/19/0·C0/I8/M1, gap20/6·미확인 C1/I5/N0, 시각 감사1/8/1/3을 유지하고 fresh 독립 패키지 검토 전 `M3-CAP`은 `in_progress`1.0/2.0·인정 점수64.5점임. owner·`ready`·push·배포·공개 URL은 미완료임
- 공개 베타 M3 Task 17 dedicated closeout: PB-049~052 구현 `0360cd9`·`cf2c3f0`·`c438aff`·`4d709e8`과 context `80315b64`를 포함한 AI 네이티브 패키지의 독립 검토가 `PASS` Critical 0개·Important 0개·Minor 0개여서 `M3-AI`를 `done` 3.0/3.0으로 닫고 현재 인정 점수를 63.0점에서 64.5점으로 1.5점 올림. ignored browser manifest33 records·accepted final8개·same-record PNG/H1/status crop provenance8·OCR8/8·원본 검사24개·cleanup은 그대로 보존하고 상태 문서 전용 closeout에서 full/static/build/browser/network를 재실행하지 않음. 공개59·draft59/seed0/review0/ready0, Build Track draft13, 콘텐츠 감사40/19/0·finding C0/I8/M1, gap confirmed20/not-confirmed6·미확인 C1/I5/N0, 시각 감사1/8/1/3을 유지함. PBSG-018/PBCA-008은 Task19, PBV-04·12와 PBVA finding은 Task20에 남고, 전체 M1·다른 M3 패키지·M3 전체·Task18 이후·Task20/21·M5·소유자 승인·`ready`·push·배포·공개 URL 검증은 미완료이며 dedicated closeout review가 다음 게이트임
- 공개 베타 M3 Task 17 구현·패키지 검증 체크포인트: PB-049~052를 `0360cd9`·`cf2c3f0`·`c438aff`·`4d709e8`의 네 독립 커밋, 정확한 8-file tracked 범위·+609/-216으로 완성하고 모두 `draft`·`reviewEvidence` 0개로 유지함. PBSG-010·017을 2026-08-13 공식·1차 근거의 직접 범위에서 `confirmed`로 전환해 gap confirmed20/not-confirmed6·미확인 C1/I5/N0, 공개 상태 draft59/seed0/review0/ready0, Build Track draft13, 콘텐츠 감사 conform40/needs_edit19/needs_rewrite0·현재 finding C0/I8/M1을 동기화함. fresh sync×2 no-op과 자동 게이트는 tests65/content59/references187+SVG13/plan100-public59-dup0-missing0/build60/literal0으로 통과함. ignored manifest33 records는 headed Google Chrome151의 four routes×1440×1000/390×844 light accepted final8개, exact four theme fields·H1/status visibility/rect/style/intersection·scroll reset·headings/anchors·overflow·internal scroll·images/alt·console/pageerror·external request 실패0개, PB-050·052 lazy diagram4/missing0, 즉시 PNG/H1/status crop provenance와 OCR8/8·원본 검사24개·cleanup을 보존함. preview EPERM·Chrome launch timeout·relative-path original inspection 실패는 final과 분리했고 Chrome/session/PID23825/preview/4337 cleanup을 확인함. PBV-04·12와 PBVA finding은 Task20에 남기고 assets·visual audit·agent-output glossary diff0이며, fresh 독립 패키지 검토 전까지 `M3-AI` `in_progress`1.5/3.0·현재 인정 점수63.0을 유지하고 Task18 이후·Task20/21·M5·owner·`ready`·push·배포·공개 URL 완료를 주장하지 않음
- 공개 베타 M3 Task 16 dedicated closeout: PB-043~048 구현 `404db2a`·`93edd54`·`47cd4cf`·`1894183`·`028d5d4`·`08ff6dd`, context `be31f1e`, Fix Round 1 `76901ff`를 포함한 패키지는 같은 리뷰어의 최초 `NEEDS CHANGES` Critical 0개·Important 2개·Minor 0개, Fix Round 1 뒤 `PASS` Critical 0개·Important 0개·Minor 0개 이력으로 닫힘. Fix Round 1은 RPO·RTO 기준점과 감사 summary를 exact 3파일·+5/-5로 교정함. ignored browser manifest68 records·attempt3 accepted final12개·같은-record PNG/H1/status crop provenance12·OCR12/12·원본 검사36개·cleanup은 그대로 보존하고 closeout에서 full/static/build/browser/network를 재실행하지 않음. 공개59·draft59/seed0/review0/ready0, Build Track draft13, 콘텐츠 감사38/21/0·finding C0/I10/M1, gap confirmed18/not-confirmed8·미확인 C1/I7/N0, 시각 감사1/8/1/3과 existing Git/deploy/operations Task20 PBVA finding을 유지한 채 `M3-GIT-OPS`를 `done` 4.0/4.0으로 닫고 현재 인정 점수를 60.7점에서 63.0점으로 2.3점 올림. 전체 M1·다른 M3 패키지·M3 전체·Task17 이후·Task20/21·M5·소유자 승인·`ready`·push·배포·공개 URL 검증은 미완료이며 dedicated closeout review가 다음 게이트임
- 공개 베타 M3 Task 16 구현·패키지 검증 체크포인트: PB-043~048을 `404db2a`·`93edd54`·`47cd4cf`·`1894183`·`028d5d4`·`08ff6dd`의 여섯 독립 커밋, 정확한 10-file tracked 범위·+706/-136으로 완성하고 모두 `draft`·`reviewEvidence` 0개로 정렬함. PBSG-005·009·011·012를 공식·1차 근거의 직접 범위에서 `confirmed`로 전환해 gap confirmed18/not-confirmed8·미확인 위험 C1/I7/N0, 공개 상태 draft59/seed0/review0/ready0, Build Track draft13, 콘텐츠 감사38/21/0·현재 finding C0/I10/M1을 동기화함. fresh 자동 게이트는 65/65·공개59·보고서 포함 참조185+SVG13·원장100점·중복/누락0·HTML60·리터럴 Markdown0으로 통과함. ignored manifest68 records는 headed Google Chrome151의 여섯 URL×1440×1000/390×844 light accepted attempt3 final12개, 정확한 네 테마 필드·H1/상태 가시성·rect/style/intersection·scroll reset·제목·앵커·overflow·내부 scroll·이미지/alt·console/pageerror·외부 요청 실패0개와 즉시 full PNG·DOM rect crop provenance12/12, OCR12/12·원본 검사36개·cleanup을 보존함. sandbox preview EPERM·Chrome launch timeout·attempt1 11/12·attempt2 0/12·sandbox cleanup `ps` 권한 실패는 final과 분리함. 기존 Git·deploy·operations 그림과 PBVA finding은 Task20에 남기고 asset diff0이며, fresh 독립 패키지 검토 전까지 `M3-GIT-OPS` `in_progress`1.7/4.0·현재 인정 점수60.7을 유지하고 전체 M1·다른 M3·M3 전체·Task17 이후·Task20/21·M5·소유자 승인·`ready`·push·배포·공개 URL 완료를 주장하지 않음
- 공개 베타 M3 Task 15 dedicated closeout: PB-037~042 구현 `f8f42c8`·`4d295f4`·`1410b43`·`2388bb5`·`fd02fa5`·`579176f`와 context `bfceed4`를 포함한 패키지의 독립 검토가 Critical 0개·Important 0개·Minor 0개 `PASS`해 `M3-WORKFLOW-QUALITY`를 `done` 5.0/5.0으로 닫고 현재 인정 점수를 57.2점에서 60.7점으로 3.5점 올림. ignored browser manifest 39 records의 실패·미수용 이력, accepted final 12개, 같은-record PNG·H1/status crop provenance 12개와 summary, OCR 12/12·원본 검사 36개·cleanup은 그대로 보존하고 closeout에서 브라우저를 재실행하지 않음. 공개 59개·58 draft/1 seed/0 review/0 ready, Build Track draft13, 콘텐츠 감사 35/23/1·finding C0/I12/M1, gap confirmed14/not-confirmed12·미확인 C2/I10/N0, 시각 감사1/8/1/3과 PB-039 등 기존 Task 20 finding은 불변임. 전체 M1·다른 M3 패키지·M3 전체·Task 16 이후·Task 20/21·M5·소유자 승인·`ready`·push·배포·공개 URL 검증은 미완료이며 dedicated closeout review가 다음 게이트임
- 공개 베타 M3 Task 15 구현·패키지 검증 체크포인트: PB-037~042를 `f8f42c8`·`4d295f4`·`1410b43`·`2388bb5`·`fd02fa5`·`579176f`의 여섯 독립 커밋으로 완성하고 모두 `draft`·`reviewEvidence` 0개로 정렬함. PBSG-004·008·015·016을 공식·1차 근거의 직접 범위에서 `confirmed`로 전환해 gap confirmed 14/not-confirmed 12·미확인 위험 2/10/0, 공개 상태 58 draft/1 seed/0 review/0 ready, Build Track draft13, 콘텐츠 감사 35/23/1·현재 finding 0/12/1을 동기화함. fresh 자동 게이트는 65/65·공개 59·참조 183+SVG 13·원장 100점·중복/누락 0·HTML 60·리터럴 Markdown 0으로 통과함. ignored manifest 39 records는 headed Google Chrome 151의 여섯 URL×1440×1000/390×844 light accepted final 12개, 정확한 네 테마 필드·H1/상태 Playwright 가시성·rect·style·viewport 교차·scroll reset·제목·앵커·overflow·내부 scroll·이미지/alt·console/pageerror·외부 요청 실패 0개와 즉시 full PNG·DOM rect crop provenance, OCR 12/12, 원본 PNG/crop 36장 검사와 cleanup을 보존함. preview EPERM, wrapper timeout, registry ENOTFOUND, truncated 반환의 미수용 캡처는 final과 분리함. 기존 software lifecycle·testing·operations 그림과 PBVA finding은 Task 20에 남기고 asset diff 0이며, fresh 독립 패키지 검토 전까지 `M3-WORKFLOW-QUALITY` `in_progress` 1.5/5.0·현재 인정 점수 57.2를 유지하고 Task 16 이후·Task 20/21·M5·소유자 승인·`ready`·push·배포·공개 URL 완료를 주장하지 않음
- 공개 베타 M3 Task 14 dedicated closeout: PB-031~036 구현 `56bca2b`·`621edc1`·`9f43c8c`·`66d815c`·`8a878e5`·`373b192`, gap 문구 교정 `1e21a79`, context `e868ad0`, Fix Round 1 `3d60188`, Fix Round 2 `b0872b8`을 포함한 패키지는 같은 리뷰어의 최초 `NEEDS CHANGES` Critical 0개·Important 1개·Minor 0개, Fix Round 1 뒤 `NOT RESOLVED` Critical 0개·Important 1개·Minor 0개, Fix Round 2 뒤 `PASS` Critical 0개·Important 0개·Minor 0개 이력으로 닫힘. ignored manifest 108 records·역사 실패 7건·attempt 1/2/3 final 각 12개를 그대로 보존하고 closeout에서 브라우저를 재실행하지 않음. 축소 whole-image renderer는 작은 배지를 누락할 수 있어 전체 이미지 육안을 배지 가시성 근거로 주장하지 않으며, accepted attempt 3의 같은 browser-state record에 결합된 즉시 PNG SHA256·dimensions·bytes와 DOM rect H1/status crop SHA256·dimensions·pixel stats·배지 OCR normalized exact 12/12를 근거로 사용함. 공개 59개·상태 54 draft/4 seed/1 review/0 ready, Build Track draft12/review1, 콘텐츠 감사 30/25/4·finding 0/13/1, gap confirmed10/not-confirmed16·미확인2/14/0, 시각 감사 1/8/1/3과 PB-032·PB-036 Task 20 finding을 유지한 채 `M3-FRONT-DESIGN`을 `done` 5.0/5.0, 현재 인정 점수를 53.7점에서 57.2점으로 3.5점 올림. 전체 M1·다른 M3 패키지·M3 전체·Task 15 이후·Task 20/21·M5 Opus 5 `xhigh`·Codex·소유자 승인·`ready`·push·배포·공개 URL 검증은 미완료임
- 공개 베타 M3 Task 13 dedicated closeout: PB-025~030 구현 `a62ffa2`·`35d45de`·`1d41df5`·`3749ca4`·`5b3b71a`·`cff8bb2`, context `1947da5`, Fix Round 1 `759d2be`, Fix Round 2 `c286725`를 포함한 패키지는 최초 같은 리뷰어 검토에서 `NEEDS CHANGES` Critical 0개·Important 2개·Minor 1개, Fix Round 1 뒤 `NEEDS CHANGES` Critical 0개·Important 0개·Minor 1개, Fix Round 2 뒤 `PASS` Critical 0개·Important 0개·Minor 0개로 닫힘. ignored browser manifest 20 records·최종 12개·PNG 12장·sandbox preview EPERM 1건·cleanup은 기존 증거로 보존하고 closeout에서 재실행하지 않음. 공개 59개·상태 49 draft/7 seed/3 review/0 ready, 콘텐츠 감사 26/26/7·finding 0/13/1, gap confirmed 6/not-confirmed 20·미확인 2/18/0, 기존 시각 finding의 Task 20 경계를 유지한 채 `M3-FULLSTACK-DATA`를 `done` 5.0/5.0, 현재 인정 점수를 50.2점에서 53.7점으로 3.5점 올림. 전체 M1은 `in_progress`이고 다른 M3 패키지·M3 전체·Task 14 이후·Task 21 전체 회귀·M5·소유자 승인·`ready`·push·배포·공개 URL 검증은 미완료임
- 공개 베타 M3 Task 13 구현·패키지 검증 체크포인트: PB-025~030을 `a62ffa2`·`35d45de`·`1d41df5`·`3749ca4`·`5b3b71a`·`cff8bb2`의 여섯 독립 커밋으로 완성하고 모두 `draft`·`reviewEvidence` 0개로 정렬함. 공식·1차 근거의 직접 범위에서 PBSG-002·022·023을 `confirmed`로 전환해 gap confirmed 6/not-confirmed 20·미확인 위험 2/18/0, 공개 상태 49 draft/7 seed/3 review/0 ready, 콘텐츠 감사 26/26/7·현재 finding 0/13/1을 동기화함. fresh 자동 게이트 65/65·공개 59·참조 178+SVG 13·원장 100점·중복/누락 0·HTML 60·리터럴 Markdown 0을 통과함. ignored manifest 20 records와 PNG 12장은 headed Google Chrome 151의 여섯 URL×1440×1000/390×844 light 최종 12개 고유 상태에서 정확한 네 테마 필드·H1·초안 배지·제목 계층·앵커·전역 overflow·표·코드 내부 스크롤·이미지와 alt·학습 앵커·console/pageerror 실패 0개를 보존하고 sandbox preview EPERM 1건을 분리하며 Chrome PID 9489·Playwright·preview·4333 listener cleanup을 확인함. 기존 PB-025·027 full-stack 그림과 PB-028 API 그림 finding은 Task 20에 남기고 새 시각 자산은 만들지 않음. fresh 독립 패키지 검토 전까지 `M3-FULLSTACK-DATA` `in_progress` 1.5/5.0·현재 인정 점수 50.2를 유지하고 Task 14·Task 21 전체 회귀·M5·소유자 승인·`ready`·push·배포·공개 URL 완료를 주장하지 않음
- 공개 베타 M3 Task 12 closeout: PB-019~024 구현 `71a3b4d`..`45141a8`, browser/context `468be53`, 상태 요약 Fix Round 1 `d408663`을 포함한 패키지의 fresh 검토가 처음 현행 집계 충돌로 Critical 0개·Important 1개·Minor 0개 `NEEDS CHANGES`였고 같은 리뷰어의 Fix Round 1 재검토는 Critical 0개·Important 0개·Minor 0개 `PASS`였음. 공개 59개·상태 46 draft/10 seed/3 review/0 ready, 콘텐츠 감사 23/26/10·finding 0/13/1, gap confirmed 3/not-confirmed 23·미확인 2/21/0, 시각 감사와 PB-021 PBVA-004 Task 20 경계를 유지한 채 `M3-MENTAL-ENV`를 `done` 5.0/5.0, 현재 인정 점수를 50.2점으로 닫음. 전체 M1은 Important 13개 때문에 `in_progress`이고 다른 M3 패키지·M3 전체·Task 13·Task 21 전체 다크/검색/외부 URL 회귀·M5 Opus 5 `xhigh`/Codex/소유자 승인·선택적 사람 검토·`ready`·push·배포·공개 URL 검증은 미완료임
- 공개 베타 M3 Task 12 구현·패키지 검증 체크포인트: PB-019~024를 `71a3b4d`·`5da79a1`·`1e2e46c`·`4e629a6`·`d2a11e7`·`45141a8`의 여섯 독립 커밋으로 완성하고 여섯 원고를 모두 `draft`·`reviewEvidence` 0개로 정렬함. 공식·1차 근거를 2026-08-13에 직접 확인해 PBSG-001·006·021만 `confirmed`로 전환하고 gap confirmed 3/not-confirmed 23·미확인 위험 2/21/0, 공개 상태 46 draft/10 seed/3 review/0 ready, 콘텐츠 감사 23/26/10·현재 finding 0/13/1을 동기화함. fresh 자동 게이트 65/65·공개 59·참조 177+SVG 13·원장 100점·중복/누락 0·HTML 60·리터럴 Markdown 0을 통과함. ignored manifest 27 records와 PNG 16장은 headed Google Chrome 151의 여섯 URL×1440×1000/390×844 light 최종 12개 고유 상태에서 정확한 네 테마 필드·H1·초안 배지·제목 계층·전역 overflow·표·코드 내부 스크롤·이미지와 alt·학습 앵커·console/pageerror 실패 0개를 보존하고 lazy SVG 로드를 기다리지 않은 PB-021 실패 4건과 앞선 preview 실패·차단을 분리하며 Chrome PID 40497·Playwright·preview·4332 listener cleanup을 확인함. 기존 독립 콘텐츠 검토는 Critical 0/Important 0/Minor 0 `CONTENT PASS, PACKAGE BLOCKED`였으므로 차단 해소 뒤 fresh 독립 패키지 재검토 전까지 `M3-MENTAL-ENV` `in_progress` 1.5/5.0·현재 인정 점수 46.7을 유지하고 Task 13·Task 21 전체 회귀·M5·소유자 승인·`ready`·push·배포·공개 URL 완료를 주장하지 않음
- 공개 베타 M3 Task 11 closeout: 구현 `18d1fc2`의 정확한 25파일 범위, 공식 Build Track 13개, 공개 59개·상태 42 draft/13 seed/4 review/0 ready, 콘텐츠 감사 19/27/13·finding Critical 0/Important 13/Minor 1, 139-record browser manifest의 최종 36상태·실패 79건·PNG 36장·cleanup과 175참조+13 SVG 경계를 독립 검토해 Critical 0개·Important 0개·Minor 0개 `PASS`로 판정함. `M3-NAV`를 `done` 4.0/4.0, 현재 인정 점수를 46.7점으로 닫되 전체 M1은 Important 13개 때문에 `in_progress`이고 다른 M3 패키지·Task 21 전체 회귀·M5 Opus 5 `xhigh`/Codex/소유자 승인·선택적 사람 검토·`ready`·push·배포·공개 URL 검증은 남아 있음
- 공개 베타 M3 Task 11 구현 체크포인트: 홈·시작하기 4개, 학습 경로, 1~12부와 참고편 인덱스를 `07b76f6`·`bd2dee3`·`43345db`·`080a64f`·`964dce0`의 다섯 좁은 커밋으로 정렬함. 18개 모두 `draft`·`reviewEvidence` 0개이고 공식 Build Track 13개 제목·순서·경로, Deep Track·두 사례·검색 경로·날짜 있는 현재 도구 참고편, 실제 자식 링크·독자 질문·권장 순서·책임 차이·다음 이동과 승인·실행·검증·배포 경계를 맞춤. 기계 감사에서 로컬 링크 123개·직접 자식 링크 44개, 본문 H1·빈 alt·하드랩·폐기 사례 0개를 확인하고 fresh 자동 게이트 65/65·59문서·175참조+13 SVG·원장 100점·HTML 60·리터럴 Markdown 0을 통과함. ignored manifest 139 records와 PNG 36장은 headed Chrome 18 URL×2 light 최종 상태에서 정확한 네 theme 필드·H1·초안 배지·제목 계층·전역 overflow·실제 링크 이동 36개, console/pageerror·깨진 이미지·내부 스크롤 실패 0개와 cleanup을 보존하고 교정 전 실패 79건을 분리함. 독립 검토 전이므로 M3-NAV `in_progress` 2.0/4.0·현재 인정 점수 44.7·공개 상태 42 draft·13 seed·4 review·0 ready와 감사 19/27/13·finding 0/13/1을 유지하며 Task 11 전체 완료·Task 21 검색/외부 URL 회귀·push·배포·공개 URL 검증을 주장하지 않음
- 공개 베타 M2 Task 10 closeout: 제품 중립 아키텍처·프레임워크 기반 구현 `62b4cb5`를 독립 검토해 Critical 0개·Important 0개·Minor 1개 `PASS`로 판정하고 M2-05를 `done` 3.0점, M2-06을 `done` 1.0점, 현재 인정 점수를 44.7점으로 닫음. 비차단 Minor는 과거 ignored Task 10 JSONL의 짧은 `html_data_theme`·`effective_color_scheme` 키를 변경하지 않고, Task 21의 새 manifest에서 정확한 `requested_theme`·`observed_prefers_color_scheme`·`observed_html_data_theme`·`observed_effective_color_scheme`만 최종 튜플로 인정하도록 경계를 명시함. M2 기반 단계 M2-01~06은 완료됐지만 콘텐츠 19/27/13·finding 0/13/1, 시각 도표 13쌍·occurrence 16개·verdict 1/8/1/3·PBVA Important 5개, 공개 상태 42 draft·13 seed·4 review·0 ready와 Build Track 13은 그대로이며 전체 M1·M3·M4·M5·공개 베타, push·배포·공개 URL 검증 완료를 뜻하지 않음
- 공개 베타 M2 Task 10 구현: 공식·1차 근거와 제품 중립 편집 분류의 경계를 기록한 조사 브리프를 만들고, 아키텍처를 결정·이유·검증 증거·변경 조건의 묶음으로 설명하는 `draft` 원고를 완성함. 결정 수준·구조 질문·품질과 제약·도구 범주·선택 절차·모임과 주가 사례의 단순한 최초 가설과 변경 신호·과설계 신호·읽기 전용 AI 검토 계약을 연결하고 용어집·source map·Deep Track·요구사항 인덱스·두 캡스톤을 동기화하되 Build Track 13장은 유지함. `diagram-design`으로 정확히 7개 노드·6개 화살표인 접근 가능한 560×772 SVG와 대응 Mermaid 원본을 추가하고 단순 선형 흐름이라 Archify는 사용하지 않음. 콘텐츠 감사는 19/27/13·현재 finding 0/13/1, 시각 감사는 학습 도표 13쌍·occurrence 16개·keep/reflow/split/replace 1/8/1/3·finding 0/5로 갱신함. 20-record browser manifest에 데스크톱·모바일 라이트·다크 4상태의 테마 일치·7개 라벨·6개 화살표·마커·대체 텍스트·overflow/console/pageerror 0·역링크 4개·실패 5개·cleanup을 보존함. 독립 검토 전이므로 M2-05·M2-06은 `in_progress` 0점, 현재 인정 점수는 40.7점이고 PBSG-007 정본 register·Task 21 전체 회귀·`ready`·push·배포·공개 URL은 변경하거나 완료로 주장하지 않음
- 공개 베타 M2 Task 9 closeout: 공식 13장 Build Track과 순차·검색 기반 진입점을 정렬한 구현 `0cf4b03`을 독립 검토해 exact 13-file scope·공개 폐기 사례 0건·감사 19/26/14·현재 finding 0/13/1·브라우저 manifest 30 records와 검색 14개·학습 경로 2개·실패 5개·cleanup을 대조하고 Critical 0개·Important 0개·Minor 0개 `PASS`로 판정함. M2-04를 `done` 4.0점·현재 인정 점수 40.7점으로 닫되 전체 M1은 Important 13개 때문에 `in_progress`, M3-NAV는 Task 11 전 `in_progress` 2.0점, 전체 공개 상태는 42 draft·13 seed·4 review·0 ready로 유지함. Opus 5 `xhigh`·Codex·소유자 승인과 선택적 사람 검토 계약을 바꾸지 않았고 Task 21 전체 회귀·push·배포·공개 URL 검증은 수행하지 않음
- 공개 베타 M2 Task 9 구현: 공식 Build Track을 기존 핵심 11장과 `첫 풀스택 프로젝트: 모임 참가 웹앱`, `데이터 분석가의 주가 대시보드 사례`의 정확한 13장으로 고정하고 완전 목록은 학습 경로에만 두었으며, 홈은 같은 경로를 한 문장으로 참조하게 정렬함. 순차 학습과 검색 기반 학습을 동등하게 안내하고 일반 개발·데이터 분석 사례 및 용어집·방법론·체크리스트·날짜 있는 현재 도구 참고편의 역할을 분리함. 공개 Markdown 59개·게시 SVG 12개·Mermaid 원본 12개의 폐기 사례 직접 검색을 0건으로 닫아 감사 판정을 19/26/14·현재 finding 0/13/1로 갱신했으며, 7개 검색어×데스크톱·모바일의 14개 고유 Pagefind 튜플과 두 학습 경로 상태·실패 시도·cleanup을 ignored JSONL과 PNG로 보존함. 전체 공개 상태 4 review·42 draft·13 seed·0 ready와 현재 인정 점수 36.7은 유지하고 M2-04는 독립 검토 전 `in_progress` 0점이며, Task 21 전체 회귀·소유자 승인·push·배포·공개 URL 검증을 완료로 주장하지 않음
- 공개 베타 M2 Task 8 독립 검토 Fix Round 1: 첫 판정 Critical 0개·Important 4개·Minor 1개를 받아 Codex Sites runtime을 Task 7의 `일부 framework·private network` 근거 범위로 축소하고, H1 정비 당시 58개·`draft` 41개의 역사 상태와 현행 59개·`draft` 42개를 분리함. 보존된 브라우저 증거는 PNG 2장의 데스크톱·모바일 픽셀 렌더로 한정하고 DOM exact count·overflow·console·pageerror·링크·Pagefind·cleanup과 초기 실패는 비보존 구현 관찰로 표시해 Task 21 manifest·log 재검증에 배정함. 현행 handoff는 `Claude Code Opus 5, effort xhigh` 읽기 전용 검토·Codex 재판정·소유자 승인으로 정렬하고 사람 기술·편집·비개발자 검토를 선택 증거로 명시함. 같은 리뷰어가 구현 `4a03844`와 fix `e08ba8e`를 Critical 0개·Important 0개·Minor 0개 `PASS`로 재검토해 M2-03을 `done` 1.5점·현재 인정 점수 36.7점으로 닫았고, 전체 M1 `in_progress`·M3-REF `in_progress` 1.0점·`ready` 0개와 push·배포·공개 URL 미검증 경계는 유지함
- 공개 베타 M2 Task 8 구현: Task 7의 게시 후보 `confirmed` 17개·`limited` 4개만 사용해 영속 책임·현재 기능·사용자 결정·직접 증거·확인일·일반화 금지선을 분리한 날짜 있는 현재 도구 참고편을 추가함. Supabase 9행·Vercel 8행·Codex Sites 4행의 세 6열 표를 제공하고 limited 4개는 조건부 기능으로 표시했으며, `SITES-ARTIFACT-01`·`SITES-ROLLBACK-01`은 공개 공식 근거 부족의 미게시 경계로만 설명함. API·배포·모임 캡스톤에는 영속 정의를 바꾸지 않는 짧은 링크를 추가하고 공개 문서 59개·`draft` 42개·`seed` 13개·`review` 4개·`ready` 0개로 동기화함. 제품 선택·모임 앱 동시성·인가·백업·복원·실제 배포 성공은 주장하지 않으며 M2-03은 독립 검토 전 `in_progress` 0.0점·현재 인정 점수 35.2점을 유지함
- 공개 베타 M2 Task 7 독립 검토 Fix Round 1: 첫 판정 Critical 0개·Important 1개·Minor 1개를 반영해 Codex Sites의 공개 문서로 확인되는 version·Git commit 경계를 `SITES-VERSION-01`로 분리하고, 설치된 공식 로컬 제품 자료에만 정확한 구성이 있는 입력 archive 경계를 기존 stable ID `SITES-ARTIFACT-01`로 바로잡음. exact archive 구성을 직접 뒷받침하는 공개 공식 URL이 없어 이를 `not-confirmed`·미게시로 기록하고 source map의 Sites stable ID를 모두 복원해 fact pack을 23개·`confirmed` 17개·`limited` 4개·`not-confirmed` 2개로 동기화함. 같은 리뷰어의 재검토가 Critical 0개·Important 0개·Minor 0개 `PASS`했고 Task 7 커밋 `167b945`·`4b2a23c`를 근거로 M2-02를 `done` 1.5점·현재 인정 점수 35.2점으로 닫음. gap 26개와 위험·상태, 공개 원고·assets·콘텐츠 상태·의존성은 바꾸지 않음
- 공개 베타 M2 Task 7: 2026-08-13 기준 Supabase·Vercel·Codex Sites의 공식 문서와 제품 자료를 읽기 전용으로 대조해 영속 책임과 분리된 날짜 있는 fact pack을 작성하고, 직접 URL·문서 상태·적용 범위·일반화 금지선을 주장별로 기록함. Codex Sites의 이전 배포 롤백처럼 공식 근거가 닫히지 않은 항목은 `not-confirmed`와 미게시 상태로 유지하며, 제품 fact pack이 모임 앱의 동시성·복원 성공이나 제품 선택, PBSG-017·PBSG-018의 다른 현재 도구 용어를 증명하지 않도록 경계를 보존함. 계정 로그인·프로젝트·데이터베이스 생성·설정 변경·플러그인 설치·배포·공개 URL 검증은 수행하지 않음
- 공개 베타 M1 Task 6: 게시 SVG 12개·Mermaid 원본 12개와 공개 소비 occurrence 15개의 fresh build·local preview·headed real Chrome 서로 다른 시각 캡처 60개·소비 문맥별 합본 15개를 감사함. 실행 당시 DOM·console·theme 수치는 관찰했지만 상태별 manifest/log를 보존하지 않아 독립 재현 증거로 쓰지 않고 Task 21에서 모든 시도와 최종 조합을 다시 기록하도록 계약함. keep 0·reflow 8·split 1·replace 3, PBVA Important 5개·미배정 Critical/Important 0, 콘텐츠 판정 17/27/14·finding 0/15/1을 Task 20과 양방향 연결하고 M1-01·M1-02·M1-03 하위 감사 작업 `done`, M1-03 3.0·현재 인정 점수 33.7을 유지함. 배정 완료는 추적 상태일 뿐 현재 Important 15개와 현행 폐기 사례 잔존 1건이 실제 해소되기 전까지 전체 M1 milestone은 `in_progress`이며, 공개 원고·SVG·Mermaid·상태는 바꾸지 않고 12자산 모두 교정 전이라 M4-01 0.5를 유지함. Node.js 22.16.0 호환성 확인 전이라 Archify를 실행·도입하지 않음
- 공개 베타 M1 Task 5 독립 검토 Fix Round 2: PB-053 대시보드 캡스톤이 재사용하는 접근성 PBSG-003과 복구 PBSG-012의 문서·주장·출처·최신성·목표 작업·금지선에 캡스톤과 Task 18을 직접 연결하고, PBCA-011·감사 행을 PBSG-003·012·019·026 및 Tasks 14·16·18·25와 양방향 정렬함. PBCA-003·006의 기존 영향 범위와 gap 26개·2/23/1·not-confirmed 26, 감사 22/22/14·0/10/1, review 1/3, M1-02 2.0·현재 30.7은 유지함
- 공개 베타 M1 Task 5 독립 검토 Fix Round 1: source-map 후속 대기 전수를 register와 대조해 누락된 현행 주장 PBSG-021~PBSG-026과 PBCA-011 Important/SOURCE를 추가함. Task 4의 초기 28/16/14·Critical 0/Important 9/Minor 1을 역사 기준선으로 보존하면서 현재 판정을 conform 22·needs_edit 22·needs_rewrite 14, Critical 0·Important 10·Minor 1로 보정하고 review 4개를 conform 1·needs_edit 3으로 재계산함. Gap 26개는 critical 2·important 23·normal 1이고 모두 `not-confirmed`이며 M1-02 2.0·현재 인정 점수 30.7, 폐기 사례 현재 1건·추가 0건·역사 16파일 73행과 공개 원고·자산·상태는 유지함
- 공개 베타 M1 Task 5: 공개 Markdown 58개·SVG 12개·Mermaid 원본 12개의 폐기 사례 직접·의미 감사를 수행해 현재 `learning-paths.md` 한 건과 추가 의미 잔존 0건을 판정하고, 역사 범위 16개 파일 73개 일치 행을 현재 권고와 분리함. Task 4의 28/16/14 판정과 Critical 0·Important 9·Minor 1 finding은 유지하고 M1-02 `done` 2.0·현재 인정 점수 30.7점으로 갱신했으며 공개 원고·자산·상태는 변경하지 않음
- 공개 베타 M1 Task 4와 독립 최종 리뷰 Fix Round 1: 공개 원고 58개를 파일 단위로 완독해 core 34개·capstone 2개·navigation 18개·reference 4개, conform 28개·needs_edit 16개·needs_rewrite 14개와 Critical 0개·Important 9개·Minor 1개 finding을 고정함. PB-022의 비유·한계 공백을 PBCA-003에 연결하고 `testing-strategy`의 직접 공식·1차 출처 공백 PBCA-010을 추가했으며, M1-01 `done` 5.0·현재 인정 점수 28.7점은 유지함. 공개 원고·상태·URL은 변경하지 않았으며 M1 전체나 공개 베타 완료를 뜻하지 않음
- 공개 베타 M0 Task 3: 주석 경계 안의 100점 진행 원장과 공개 문서 58개 단일 배정표를 검증하는 Node 내장 `validate:plan`을 추가하고, 배정·인정 점수, 허용 상태, 원장 ID·경로 중복, 실제 Markdown 누락·추가와 58개 드리프트를 `check:static`의 마지막 단계에서 검사하도록 연결함. 공개 원고·상태·증거는 변경하지 않음
- 공개 베타 M0 Task 2: `ready`의 필수 `reviewEvidence`를 `independent:`·`adjudication:`·`conformance:`·`sources:`·`automated:`·`browser:`·`owner:`로 정렬하고, 로컬 학습 다이어그램을 참조하는 문서에만 `visual:`을 요구하도록 검증기·생명주기·품질 루브릭·콘텐츠 지도·장 템플릿을 갱신함. `technical:`·`editorial:`·`reader:`는 실제 사람 검토가 수행됐을 때만 쓰는 선택 증거로 보존했으며, 기존 공개 원고 상태와 과거 검토 기록은 바꾸지 않음

### 추가

- 영속 책임을 먼저 고정하고 2026-08-13 공식 자료의 현재 기능·사용자 결정·직접 증거·일반화 금지선을 비교하며 정확한 Sites 입력 아티팩트 구성과 운영 롤백 범위를 미게시한 `src/content/docs/reference/current-tool-mapping.md`
- 자산별 학습 질문·문법·노드·화살표·초점·접근성·크기·모바일·dark·판정·도구·목표 작업, 15개 소비 occurrence의 서로 다른 시각 캡처 60개 픽셀 기준선과 상태별 manifest 부재 경계, source 정합 판정과 PBVA-001~PBVA-005를 고정한 `docs/project/public-beta-visual-audit.md`
- PB-021·025·027·032·036·053의 source-map 현행 대기 주장을 별도 9열 행으로 추적하는 PBSG-021~PBSG-026과 감사 finding PBCA-011. 교육용 데이터 개념 PBSG-026은 실제 시장 데이터·권리 PBSG-019와 분리하고 접근성·복구 공백은 PBSG-003·012를 재사용함
- PBSG-001~PBSG-020의 제품·표준·보안·데이터 권리·현재 도구 주장 묶음을 정확한 9열 스키마와 `critical`·`important`·`normal`, `not-confirmed`, 목표 Task, 일반화 금지선으로 추적하고 PBCA SOURCE finding과 양방향 연결한 `research/public-beta-source-gap-register.md`. Task 5에서는 네트워크를 실행하지 않았고 비공식 자료로 공식·1차 근거를 대체하지 않음
- 17열 58행 감사 표, stable finding register, seed 13개·review 4개 재판정과 Task 5·6·8·9 후속 경계를 기록한 `docs/project/public-beta-content-audit.md`
- 독립 검토 전 Build Track 네 장의 모임 사례 사용자 행동·영속 개념·추가 실패 위험·검증 증거·`draft` 유지 이유·다음 독립 검토, Task 3의 첫 `NEEDS CHANGES` Important 1건과 fix 뒤 `PASS`, final fresh check와 8개 로컬 Chrome 뷰포트·미검증 경계를 기록한 `docs/project/reviews/2026-08-07-draft-case-alignment-audit.md`
- 반복 사례 전환 Task 6 완료 체크포인트: 콘텐츠 지도 변경 없음, Node 테스트 27개·공개 콘텐츠 58개·참조 Markdown/MDX 142개·학습 SVG 12개·Astro HTML 59개·Pagefind 파일 71개, 전체·Build Track 상태와 본문 문자 수 일치, 여섯 페이지 12개 Chrome 뷰포트·두 SVG 라이트/다크 확인, 공개 전체의 후속 학습 경로 잔존 1건과 이번 계획 범위 0건 분리, 물리 기기·다른 브라우저·스크린리더·원격 CI·배포 제외를 기록한 `VERIFICATION_REPORT.md` 절
- `브라우저·DOM·렌더링`과 `PRD·두 종류의 SDD·TDD`의 사례 이름만 교육용 주가 문맥으로 바뀌었는지 변경 전후 문장, 유지된 학습 목표·입력·출력·위험·오라클·출처, 상태 판단, 자동·브라우저 증거와 한계로 대조한 표면 편집 검증 기록
- 모임 참가 API·데이터베이스·인증 장의 `API 계약`, `인증과 세션`, `자신의 참가 관계에 대한 인가`, `주최자 소유권`, `고유성`, `정원과 마감`, `동시 요청`, `트랜잭션`, `commit 뒤 응답 유실`, `비밀 없는 로그` 열 가지 주장과 기존 공식 출처 ID·적용 한계·새 제품 출처 불필요·네트워크 조사 금지를 고정한 내부 연구 브리프
- `docs/project/reviews/2026-08-07-dual-case-transition-impact-audit.md`를 이중 사례 전환의 정본으로 추가하고, 2026-08-05·06 역사적 검토 증거 29개는 소급 수정하거나 새 `reviewEvidence`로 재사용하지 않는 보존 규칙
- 승인된 웹앱·주식 분석 이중 사례 체계를 파일별 영향 감사, 두 캡스톤, 반복 사례 전환, 미검토 장 정렬, 현재 도구 매핑, 학습 경로·검색·재검토와 아키텍처·프레임워크 심화로 나눈 여덟 개의 독립 구현 계획
- 일반 개발의 소규모 모임 일정·참가 신청 웹앱과 데이터 분석의 공개 주가 데이터 대시보드를 반복 사례로 구분하고 두 독립 캡스톤·금융 안전 경계·검토 증거 전환 규칙을 정의한 이중 사례 체계 설계 명세
- Node.js 22.16.0과 npm 10.9.2에서 생성한 재현 가능한 `package-lock.json`
- 데스크톱·모바일 홈, 검색, 사이드바, 장 이동과 다이어그램에 대한 로컬 브라우저 검증
- 공개 페이지의 `seed`, `draft`, `review`, `ready` 상태 배지와 검토 증거 기반 승격 규칙
- 비개발자 관점의 요청·응답, 메서드, 상태 코드, 재시도 판단을 다룬 `HTTP 요청과 응답` 초안
- HTML·CSS·JavaScript·DOM·렌더링의 책임과 브라우저 증거를 연결한 `브라우저·DOM·렌더링` 초안
- 여섯 시스템 렌즈를 공개 데이터 대시보드, 증거 범위, 실패·복구와 AI 작업 계약에 연결한 `소프트웨어는 시스템입니다` 확장 초안
- 클라이언트·서버 역할과 프런트엔드·백엔드 책임, 상태 권위, 층별 증거와 정적/동적 선택을 연결한 `클라이언트·서버·풀스택` 확장 초안
- PRD·Software Design Description·Spec-Driven Development·TDD의 범주와 요구에서 운영 증거까지의 추적성을 연결한 `PRD·두 종류의 SDD·TDD` 확장 초안
- 실패 위험을 단위·통합·계약·종단 간·smoke test와 리뷰·브라우저·배포·운영 증거에 연결한 `테스트 전략` 확장 초안
- Git과 GitHub의 책임, 작업 트리·스테이징·커밋·원격 상태와 외부 승인 단계를 연결한 `Git과 GitHub는 다릅니다` 확장 초안
- 소스·빌드·아티팩트·환경·호스팅·DNS·HTTPS·사용자 흐름과 운영 증거를 연결한 `빌드·배포·도메인·DNS` 확장 초안
- 사용자 영향 신호·알림·인시던트 대응과 백업·복원·RPO·RTO 증거를 연결한 `로그·모니터링·백업` 확장 초안
- 신호 수집에서 감지·안정화·복구·검증·학습으로 이어지는 세로형 운영 순환 SVG와 Mermaid 원본
- 요청 유형·작업 계약·권한·증거·출력 해석·세션·병렬 소유권과 완료 인수를 연결한 `AI 코딩 에이전트와 일하는 법` 확장 초안
- 교육용 기업 A·B 한 지표 비교를 요구·데이터 계약·품질 게이트·전달·UI·테스트·Git·배포·운영·AI 인수까지 연결한 `데이터 분석가의 대시보드 사례` 확장 초안
- 공개 원천에서 사용자·운영 증거까지 이어지는 세로형 대시보드 책임·증거 SVG와 Mermaid 원본
- 파일·폴더·경로와 CWD·프로젝트·저장소·작업 공간 경계, 절대·상대 경로, 원본·생성물·Git 상태·경로 진단·AI 작업 계약을 실제 저장소 사례로 연결한 `파일·폴더·경로` 기준 초안
- `파일·폴더·경로`의 자체 루브릭, 공식 출처 확인 범위와 Opus 5 Max 읽기 전용 검토 계약·결과·승격 경계를 담은 검토 준비 기록
- `파일·폴더·경로`를 Claude Code 2.1.222의 `claude-opus-5` Max가 읽기 전용으로 교차검증한 P0 1건·P1 11건·P2 10건·독립 15/18 결과 전문, 실행 메타데이터와 검토 전후 17개 입력 지문을 담은 독립 검토 기록
- `파일·폴더·경로`의 Opus 지적을 실제 원고·저장소·인접 장·공식 출처에 대조해 P0 수용 1건, P1 수용 9건·부분 수용 1건·기각 1건, P2 수용 8건·부분 수용 1건·보류 1건으로 판정한 Codex 재판정 기록
- `API·데이터베이스·인증` 장의 범위, 검증할 주장, 공식 1차 출처 후보와 수용 기준을 고정한 조사 브리프
- `API·데이터베이스·인증`의 OpenAPI·NIST·IETF·OWASP·PostgreSQL·MDN 공식 출처 12개 ID, 핵심 주장 11개 판정과 출처 유형·적용 한계·일반화 금지선
- 보고서 수정 요청을 API 계약·인증·인가·입력과 업무 규칙·트랜잭션과 `commit`·응답과 증거로 연결한 13,911자 `API·데이터베이스·인증` 확장 초안
- `API·데이터베이스·인증`의 일곱 단계 논리적 책임과 단계별 실패를 보여 주는 접근 가능한 세로형 SVG와 Mermaid 원본
- `API·데이터베이스·인증`의 자체 루브릭 18/18·치명 항목 없음, 17개 입력 지문과 Opus 5 Max 읽기 전용 실행 계약·승격 경계를 담은 검토 준비 기록
- `API·데이터베이스·인증`을 Claude Code 2.1.223의 `claude-opus-5` Max가 읽기 전용으로 교차검증한 P0 0건·P1 5건·P2 13건·독립 15/18 결과 전문, 실행 메타데이터와 검토 전후 17개 입력 지문을 담은 독립 검토 기록
- `API·데이터베이스·인증`의 Opus 지적을 실제 원고·용어집·브리프·출처 지도·다이어그램에 대조해 P1 수용 4건·부분 수용 1건, P2 수용 10건·부분 수용 2건·기각 1건으로 판정한 Codex 재판정 기록
- `브라우저·DOM·렌더링`의 자체 루브릭 점수, 수용한 보완과 Opus 5 Max 읽기 전용 검토 계약을 담은 검토 준비 기록
- `브라우저·DOM·렌더링`을 Claude Code `claude-opus-5` Max가 읽기 전용으로 교차검증한 P0·P1·P2·루브릭·추가 출처 결과 전문, 실행 메타데이터와 검토 전후 입력 지문을 담은 독립 검토 기록
- `브라우저·DOM·렌더링`의 Opus P1 10건·P2 12건을 실제 원고·인접 장·용어집·출처 범위에 대조해 P1 수용 8건·부분 수용 2건과 P2 수용 8건·부분 수용 3건·기각 1건으로 판정하고 7개 최소 수정 묶음으로 정리한 Codex 재판정 기록
- `소프트웨어는 시스템입니다`의 자체 루브릭 점수, 보완 범위와 Opus 5 Max 읽기 전용 검토 계약을 담은 검토 준비 기록
- `소프트웨어는 시스템입니다`를 Claude Code `claude-opus-5` Max가 읽기 전용으로 교차검증한 전체 결과, 두 실행의 표시 한계·메타데이터와 검토 전후 입력 지문을 담은 독립 검토 기록
- `소프트웨어는 시스템입니다`의 Opus P1 12건·P2 12건을 실제 원고·용어집·관련 장·출처 범위에 대조해 P1 수용 8건·부분 수용 4건과 P2 수용 9건·중복 통합 1건·부분 수용 1건·기각 1건으로 판정하고 7개 최소 수정 묶음으로 정리한 Codex 재판정 기록
- `클라이언트·서버·풀스택`의 자체 루브릭 점수, 보완 범위와 Opus 5 Max 읽기 전용 검토 계약을 담은 검토 준비 기록
- `클라이언트·서버·풀스택`의 Opus 5 Max 첫 실행 출력 손실·세션 한도·복구 실행 이력, 정본 P0·P1·P2·루브릭·추가 출처 목록과 검토 전후 입력 지문을 구분한 독립 검토 실행 기록
- `클라이언트·서버·풀스택`의 Opus P1 8건·P2 13건을 실제 원고·인접 장·용어집·출처 범위에 대조해 P1 수용 7건·부분 수용 1건과 P2 수용 10건·부분 수용 3건으로 판정하고 7개 최소 수정 묶음으로 정리한 Codex 재판정 기록
- `PRD·두 종류의 SDD·TDD`의 자체 루브릭 점수, 보완 범위와 Opus 5 Max 읽기 전용 검토 계약을 담은 검토 준비 기록
- `PRD·두 종류의 SDD·TDD`를 Claude Code `claude-opus-5` Max가 읽기 전용으로 교차검증한 P0 0건·P1 11건·P2 13건·독립 15/18 결과 전문, 실행 메타데이터와 검토 전후 17개 입력 지문을 담은 독립 검토 기록
- `PRD·두 종류의 SDD·TDD`의 Opus 지적 24건을 실제 원고·인접 장·용어집·템플릿·출처 지도와 SVG에 대조해 수용 18건·부분 수용 4건·기각 2건으로 판정하고 6개 구현 묶음으로 정리한 Codex 재판정 기록
- `테스트 전략`의 자체 루브릭 점수, 보완 범위와 Opus 5 Max 읽기 전용 검토 계약을 담은 검토 준비 기록
- `테스트 전략`을 Claude Code 2.1.223의 `claude-opus-5` Max가 읽기 전용으로 교차검증한 P0 0건·P1 10건·P2 11건·독립 14/18 결과 전문, 실행 메타데이터와 검토 전후 18개 입력 지문을 담은 독립 검토 기록
- `테스트 전략`의 Opus 지적을 실제 원고·인접 장·개발 및 에이전트 출력 용어집·템플릿·출처 지도에 대조해 P1 수용 8건·부분 수용 2건, P2 수용 9건·부분 수용 1건·보류 1건으로 판정한 Codex 재판정 기록
- `Git과 GitHub는 다릅니다`의 자체 루브릭 점수, 보완 범위와 Opus 5 Max 읽기 전용 검토 계약을 담은 검토 준비 기록
- `빌드·배포·도메인·DNS`의 자체 루브릭 점수, 보완 범위와 Opus 5 Max 읽기 전용 검토 계약을 담은 검토 준비 기록
- `로그·모니터링·백업`의 자체 루브릭 점수, 보완 범위와 Opus 5 Max 읽기 전용 검토 계약을 담은 검토 준비 기록
- `AI 코딩 에이전트와 일하는 법`의 자체 루브릭 점수, 보완 범위와 Opus 5 Max 읽기 전용 검토 계약을 담은 검토 준비 기록
- `데이터 분석가의 대시보드 사례`의 자체 루브릭 점수, 직접 출처 대기 범위와 Opus 5 Max 읽기 전용 검토 계약을 담은 검토 준비 기록
- `데이터 분석가의 대시보드 사례`를 Claude Code `claude-opus-5` Max가 읽기 전용으로 교차검증한 결과, 입력 지문과 Codex 재판정을 담은 독립 검토 기록
- 비개발자의 한 문장·흐름·용어·새 상황·AI 결과 재구성을 유도 없이 관찰하고 학습 목표별 독립 수행·도움 후 수행·미수행·미관찰을 판정하는 독자 테스트 템플릿
- 독립적인 사람이 기술 주장·근거·예외·위험과 편집 용어·구조·비유·교차 링크를 직접 점검하고 P0·P1·P2 및 미확인 범위를 기록하는 사람 기술·편집 검토 템플릿

### 변경

- 공개 베타 M0-03 기준선을 위해 `codex/public-beta-completion` 전용 worktree를 승인 계획 커밋 `ff8fec85`에서 만들고, `main`의 `c362d9c` 프롬프트 하드랩 정규화를 현행 모임 참가·교육용 fixture 원고에 좁게 조정했습니다. 이전 사례·상태·문자 수나 검토 근거는 되돌리지 않았고, `AGENTS.md` 규칙·실제 프롬프트 블록 줄바꿈·생성 `CONTENT_MAP.md`와 판정 기록 `docs/project/public-beta-git-reconciliation.md`만 반영했습니다.
- Task 5 구현·감사 commit `515e205` 뒤 첫 Codex 태스크 검토의 `NEEDS CHANGES` Critical 0건·Important 1건·Minor 0건을 받아, 2026-08-07 일반 헤딩 네 개가 최신 2026-08-10 상태와 독립적으로 읽힐 때 생기는 current-state 드리프트를 `fc78509`에서 `2026-08-07 ... (역사 기록)`으로 표시하고 같은 reviewer 재검토 `PASS` Critical 0건·Important 0건·Minor 0건을 기록하되 Opus·사람·`reviewEvidence`·생명주기 승격 증거와 분리
- `Git과 GitHub는 다릅니다` 14,058자, `빌드·배포·도메인·DNS` 15,074자, `로그·모니터링·백업` 17,521자, `AI 코딩 에이전트와 일하는 법` 18,384자의 현행 모임 사례 정렬 결과와 공통 H2 `개발 사례: 모임 참가 웹앱`을 프로젝트 문맥에 동기화하고, 네 장 모두 `draft`·`reviewEvidence` 없음과 Tasks 1~4 Codex 태스크 검토·Task 5 자동·브라우저 증거의 승격 한계를 유지
- 다음 독립 계획을 완료된 `draft-build-track-case-alignment`에서 `current-tool-mapping`으로 넘기고, 네트워크가 필요한 제품 공식 조사는 별도 승인 게이트로 유지하며 `learning-paths.md`의 후속 범위 반도체 표현 1건은 변경하지 않음
- `브라우저·DOM·렌더링`의 정확히 두 반도체 표현을 `교육용 주가 fixture`로, `PRD·두 종류의 SDD·TDD`의 정확히 한 `공개 반도체 데이터 대시보드` 표현을 `교육용 주가 데이터 대시보드`로 바꾸되 Network `200`의 증거 한계, `FR-014`, 입력·출력·위험·오라클·출처와 기존 `review`·`reviewEvidence`를 유지
- `API·데이터베이스·인증`의 API·endpoint·backend, 인증·인가, 세션·토큰, JWS·JWE, 입력 값·쿼리 구조, 내부 스키마·외부 계약, 트랜잭션·`commit`·`rollback` 정의를 유지하면서 이전 사례를 `eventId`, 인증된 참가자 주체, `registrations`, `event.status`, `capacity`, 활성 참가 수와 취소 이력이 있는 모임 참가·자기 취소 흐름으로 교체하고, 자신의 참가 관계 인가와 주최자 소유권, 업무 규칙과 데이터 일관성 책임을 분리
- 마지막 한 자리에서 사전 조회와 무관하게 두 동시 요청 중 정확히 하나만 확정되는 오라클, 트랜잭션 격리·조건부 갱신·제약·재시도의 제품·요구별 설계 한계, `commit` 뒤 응답 유실의 재조회·처리 기록 확인을 원고와 접근 가능한 세로형 7단계 SVG·Mermaid에 동기화하고, 실질 변경된 장을 `review`에서 `draft`로 재판정해 전체 공개 문서를 `review` 4개·`draft` 41개·`seed` 13개·`ready` 0개, 공식 12장 Build Track을 `review` 3개·`draft` 9개·`seed` 0개·`ready` 0개로 동기화하며 2026-08-06 이전 원고의 검토 기록과 원문 지문은 역사적 증거로 보존
- `HTTP 요청과 응답`의 요청·응답 구성, 메서드 안전성·멱등성, 상태 코드 범주, HTTPS·브라우저 정책 경계 정의를 유지하면서 반도체 조회 사례를 `GET /events/evt-42` 공개 조회, `POST /events/evt-42/registrations` 인증·중복·정원·마감·버전 판단이 있는 참가 쓰기, `DELETE /events/evt-42/registrations/me` 자기 취소 계약으로 교체하고, `2xx`·인증 실패·권한 거절·입력 오류·이미 참가함·정원 마감·버전 충돌·서버 오류·응답 유실과 읽기 전용 AI 검토 증거를 구분
- 참가 `POST` 응답 유실 뒤 즉시 반복하지 않고 현재 상태 재조회·서버 중복 방지 계약·처리 기록을 확인하도록 재시도 판단을 보완하고, 실질 변경된 `HTTP 요청과 응답`을 `review`에서 `draft`로 재판정해 전체 공개 문서를 `review` 5개·`draft` 40개·`seed` 13개·`ready` 0개, 공식 12장 Build Track을 `review` 4개·`draft` 8개·`seed` 0개·`ready` 0개로 동기화하며 2026-08-05 검토 기록과 원문 지문은 역사적 증거로 보존
- `클라이언트·서버·풀스택`의 클라이언트·서버 역할 축과 프런트엔드·백엔드 책임 축 정의를 유지하면서 반도체 비교 흐름을 공개 모임 상세 조회·로그인 상태 확인·참가 요청·서버 계약·인가·정원 판단·`registrations` 확정·응답·화면 상태·사용자 완료로 교체하고, 브라우저 Network·서버 로그·데이터 재조회·UI 상태·사용자 성공의 직접 증거와 정적 행사 안내 사본·동적 권위 상태의 경계를 동기화
- 실질 변경된 `클라이언트·서버·풀스택`을 `review`에서 `draft`로 재판정하고 기존 `reviewEvidence`를 제거해 전체 공개 문서를 `review` 6개·`draft` 39개·`seed` 13개·`ready` 0개, 공식 12장 Build Track을 `review` 5개·`draft` 7개·`seed` 0개·`ready` 0개로 동기화하며 2026-08-05 검토 기록과 원문 지문은 역사적 증거로 보존
- `소프트웨어는 시스템입니다`의 여섯 렌즈 정의를 유지하면서 반도체 단일 사례를 모임 참가 웹앱의 참가 관계·정원·권한·동시성 책임과 `EDU-FIXTURE` 주가 대시보드의 계약·원천/변환 버전·거래일·가격 기준·품질·재현성·갱신 복구 책임 비교로 교체하고, 모임 사례의 읽기 전용 AI 작업 계약과 연습을 동기화
- 실질 변경된 `소프트웨어는 시스템입니다`를 `review`에서 `draft`로 재판정하고 기존 `reviewEvidence`를 제거해 전체 공개 문서를 `review` 7개·`draft` 38개·`seed` 13개·`ready` 0개, 공식 12장 Build Track을 `review` 6개·`draft` 6개·`seed` 0개·`ready` 0개로 동기화하며 2026-08-05 검토 기록과 원문 지문은 역사적 증거로 보존
- `첫 풀스택 프로젝트`의 기존 북마크 사례를 모임 생성·공개 조회·참가·취소·정원·마감·주최자 권한·배포와 운영 인수를 잇는 소규모 모임 일정·참가 신청 웹앱 캡스톤으로 교체하고 `draft` 유지
- `데이터 분석가의 대시보드 사례`의 이전 반도체 정본을 실제 시장 원천을 채택하지 않는 `EDU-FIXTURE`·`IDX-X`·`STK-A`·`STK-B` 기반 주가 캡스톤으로 교체하고, 복합 선택 키·표와 차트의 동일 선택 결과·값 품질과 신선도·버전 전달·정정과 복원 계약을 동기화
- 실질 변경된 주가 캡스톤을 `review`에서 `draft`로 재판정해 전체 공개 문서를 `review` 8개·`draft` 37개·`seed` 13개·`ready` 0개, 공식 12장 Build Track을 `review` 7개·`draft` 5개·`seed` 0개·`ready` 0개로 동기화
- 기존 북마크·반도체 Opus·Codex·브라우저 검토 기록을 역사적 증거로 보존하되 새 두 캡스톤의 `reviewEvidence`로 재사용하지 않고, 로컬 구현·자동 검사·태스크 검토·브라우저 증거와 상태 승격을 분리
- 핸드북의 정본을 특정 도구 사용법이 아닌 아키텍처·프레임워크 역할·개발 절차·사고법·용어와 방법론으로 고정하고, 사례 적용·날짜가 있는 도구 매핑·교체 가능한 실습을 분리하며 순차 학습과 검색·용어집·교차 링크를 이용한 선택 학습을 함께 지원하도록 설계 문맥을 보완
- Build Track의 사례 원칙을 웹앱 기본 사례와 주식 분석 보조 사례로 재정의하되, 공개 문서·상태 집계는 파일별 영향 감사와 후속 구현 전까지 현재 상태를 유지하도록 프로젝트 설계·정보 구조·로드맵 문맥을 동기화
- Starlight 0.41.4가 요구하는 자동 생성 사이드바 그룹 형식으로 설정 수정
- Claude Code와 Playwright 로컬 상태 디렉터리를 Git 추적 대상에서 제외
- Phase 1의 공식 Build Track을 12개 장으로 단일화하고 홈·로드맵·콘텐츠 지도의 중복 목록 제거
- 공개 URL의 디렉터리 깊이를 반영하도록 상대 링크 검증 강화
- `HTTP 요청과 응답`을 `seed`에서 독립 검토 전 `draft`로 승격하고 장별 공식 출처 범위 기록
- 공개 문서 58개에서 Starlight 페이지 제목과 본문 최상위 제목이 중복되지 않도록 통일
- 본문 H1 재발과 콘텐츠 지도의 문서 누락·중복·상태·본문 문자 수 불일치를 자동 검증
- 홈 브라우저 제목이 사이트명과 중복되지 않도록 단일 제목으로 재정의
- `HTTP 요청과 응답`에 공개 환경의 HTTPS 전제, 브라우저 정책 차단 진단, 안전성과 멱등성의 구분과 API 계약 경계를 보완
- 개발 용어집에 HTTPS, safe method, idempotency, origin, CORS와 mixed content의 경계를 추가
- `브라우저·DOM·렌더링`을 기존 MDN·W3C 근거 범위 안에서 `seed`에서 독립 검토 전 `draft`로 확장하고 HTML·CSS·JavaScript 용어와 장별 출처 적용 기록을 동기화
- 브라우저 장의 초기 표시와 이후 사용자 상호작용 흐름을 분리하고 모든 행동이 HTTP 요청을 만들지는 않는다는 점과 브라우저별 개발자 도구 명칭 차이를 보완
- 개발 용어집에 component, responsibility, boundary, interface, quality attribute와 constraint를 추가하고 시스템 장의 SWEBOK 적용 범위를 출처 지도에 기록
- 개발 용어집에 trust boundary와 source of truth를 추가하고 클라이언트·서버 장의 SWEBOK·MDN HTTP 적용 범위를 출처 지도에 기록
- 개발 용어집에 requirement, acceptance criterion과 traceability를 추가하고 PRD·SDD·TDD 장의 SWEBOK·GitHub Spec Kit 적용 범위를 출처 지도에 기록
- 개발 용어집에 contract test, smoke test, verification, validation, test oracle·double·fixture와 flaky test를 추가하고 테스트 전략 장의 SWEBOK 적용 범위를 출처 지도에 기록
- 에이전트 출력 용어집에 repository, tracked·untracked·ignored, commit, HEAD, remote·origin·remote-tracking branch와 fetch·pull·push를 추가하고 Git 장의 Pro Git 적용 범위를 출처 지도에 기록
- 개발 용어집에 artifact, release, deployment environment, DNS record·nameserver·resolver·TTL, base path와 TLS certificate를 추가하고 배포 장의 Astro GitHub Pages·MDN HTTP 적용 범위를 출처 지도에 기록
- 개발 용어집에 event·log·metric·trace·monitoring·alert·incident, SLI·SLO·SLA, backup·restore·recovery·RPO·RTO·runbook을 추가하고 운영 장의 SWEBOK 적용 범위와 직접 출처 대기를 출처 지도에 기록
- 에이전트 출력 용어집에 status update·tool call·plan mode·blocked·exit code·stdout·stderr·passed·failed·skipped를 추가하고 내부 작업 브리프를 현재 근거·목표·비목표·범위·권한·수용 기준·검증·handoff 계약으로 확장
- AI 에이전트 원형 작업 루프 SVG와 Mermaid를 모바일에서도 읽을 수 있는 세로형 상태·목표·계획·변경·검증·독립 리뷰·handoff 순환으로 개선
- `AI 코딩 에이전트와 일하는 법`의 OpenAI Harness Engineering·Anthropic 장시간 에이전트 하네스 적용 범위를 출처 지도에 기록
- 개발 용어집에 data contract·canonical schema·data lineage·data freshness·checksum을 추가하고 대시보드 사례의 SWEBOK·MDN·W3C·Pro Git·Astro 적용 범위와 직접 출처 대기를 출처 지도에 기록
- 개발 용어집에 file·directory·path·absolute path·relative path·CWD·project root·repository root·workspace·generated file을 추가하고 `파일·폴더·경로`를 `seed`에서 `draft`로 올려 전체 공개 문서를 `review` 6개·`draft` 38개·`seed` 14개·`ready` 0개로 동기화
- `파일·폴더·경로`에 tracked·staged·ignored 판정, `git check-ignore -v`, 파일 실재·이름·권한과 심볼릭 링크 최종 대상 진단, POSIX 계열 셸·Finder·Windows·Astro base path 범위, 생성 절차, 상대 경로 계산·AI 작업 계약 연습을 보완하고 인접 에이전트 장의 과거 저장소 상태 문장을 일반 사례로 수정
- POSIX·Microsoft·Git·Starlight·Astro·Apple 공식 자료의 확인일과 적용 범위를 `파일·폴더·경로`와 출처 지도에 동기화하고, Git 대소문자 전용 이름 변경과 제품별 숨김 파일 세부는 후속 조사 대상으로 한정
- 독립 Opus 정상 결과·Codex 재판정·지적 반영·공식 출처·자동 검증·브라우저 증거를 갖춘 `파일·폴더·경로`를 `draft`에서 `review`로 올려 전체 공개 문서를 `review` 7개·`draft` 37개·`seed` 14개·`ready` 0개로 동기화하되 공식 Build Track 집계는 `review` 6개·`draft` 5개·`seed` 1개로 유지
- `PRD·두 종류의 SDD·TDD`의 첫 정의에서 노출된 Markdown 별표를 수정하고 모바일에서 한 글자씩 줄바꿈되던 5열 개념 표와 4열 추적 표를 비교 목록으로 재구성
- `테스트 전략`의 굵은 용어 뒤 한국어 조사 때문에 노출된 Markdown 별표를 콜론형 정의로 수정하고 모바일에서 첫 열이 지나치게 좁아진 3열 위험 표를 관찰 경계별 목록으로 재구성
- `Git과 GitHub는 다릅니다`의 긴 읽기 전용 점검 프롬프트를 항목형 줄로 나눠 모바일 코드 블록의 내부 가로 스크롤을 제거
- `로그·모니터링·백업`의 모바일 복원 표에서 첫 열 한 글자가 떨어지는 문제를 순서형 판단 목록으로 바꾸고 읽기 전용 프롬프트 문장을 나눠 코드 블록 내부 스크롤을 제거
- `AI 코딩 에이전트와 일하는 법`의 작업 계약 공식을 여러 줄로 나눠 모바일 코드 블록의 내부 가로 스크롤을 제거
- 한국어 페이지 제목이 어절 중간에서 한 글자씩 분리되지 않도록 어절 우선 줄바꿈과 긴 문자열 fallback을 추가
- `데이터 분석가의 대시보드 사례`의 두 작업 요청 문장을 나눠 모바일 코드 블록 내부 스크롤을 제거하고, 첫 열이 한 글자씩 줄바꿈되던 9행 연습 표를 순서형 질문 목록으로 재구성
- `API·데이터베이스·인증` 조사 브리프에 권한 판단용 대상 조회, 입력·쿼리 경계, 서명·암호화, `Authorization` 헤더와 인가, 주장별 출처 매핑과 분량·위임 기준을 보완
- `API·데이터베이스·인증` 시드의 학습 목표를 조사 브리프의 여섯 관찰 행동과 동기화하고 공식 1차 출처 확인 전 `seed`를 유지하는 오프라인 준비 감사를 기록
- `API·데이터베이스·인증` 조사 브리프를 공식 출처 확인 완료 상태로 갱신하고, 출처 확인과 공개 원고·상태 승격·독립 검토를 별도 단계로 유지
- `API·데이터베이스·인증`을 `seed`에서 독립 검토 전 `draft`로 올리고 전체 공개 문서를 `review` 7개·`draft` 38개·`seed` 13개·`ready` 0개, 공식 Build Track을 `review` 6개·`draft` 6개·`seed` 0개·`ready` 0개로 동기화
- 개발 용어집의 API·database·transaction·authentication·authorization·session·token을 책임과 한계 중심으로 보완하고 endpoint·database constraint·commit·rollback·digital signature·encryption을 추가
- 대시보드 사례가 앞선 Build Track 11개 장의 판단·증거를 실제 절에서 연결하는지 감사하고 Claude 읽기 전용 검토 목록에서 빠진 `HTTP 요청과 응답`을 보완
- `review`를 출판 준비로 오해하지 않도록 Phase 1을 최소 검토 가능한 교육과정으로 바로잡고 Phase 2 종료 조건에 공식 Build Track 전 장의 `ready`를 명시
- 검증 보고서에 공식 Build Track 12개 장의 생명주기 근거를 다시 감사하고 독립 검토 요청·정상 결과·지적 재판정·자체 점검·자동 검증을 모두 갖춘 `HTTP 요청과 응답`과 `데이터 분석가의 대시보드 사례`만 `review`로 바로잡아 `review` 2개·`draft` 9개·`seed` 1개·`ready` 0개로 기록
- 전체 공개 문서 상태를 `review` 2개·`draft` 41개·`seed` 15개·`ready` 0개로 동기화하고, `review`는 검토 중이며 사람 기술·편집 검토·실제 독자 테스트·직접 출처가 남은 두 장을 출판 준비 완료로 보지 않도록 문맥 문서를 정정
- `소프트웨어는 시스템입니다`의 Opus 5 Max 정상 결과를 프로젝트 문맥·검토 준비 기록·Build Track 상태 감사·매니페스트에 동기화하고, Codex 재판정 전에는 `draft`를 유지하도록 다음 게이트를 고정
- `PRD·두 종류의 SDD·TDD`의 Opus 5 Max 정상 결과와 Codex 재판정을 프로젝트 문맥·검토 준비 기록·Build Track 상태 감사·매니페스트에 동기화하고, 공개 원고·SVG·출처 지도 반영과 검증 전에는 `draft`를 유지하도록 다음 게이트를 고정
- HTTP 장의 Codex 자체 품질 점검 17/18·치명 항목 없음과 Build Track 12개 장의 독립 검토 증거 대조를 검토 기록에 추가
- `reviewEvidence`가 저장소 내부 경로를 사용할 때 실제 파일 존재를 확인하고 외부 URL과 자동화 명령은 제외하도록 콘텐츠 검증 강화
- `npm run sync:content-map`으로 기존 표 구조를 보존하며 공개 문서의 상태·본문 문자 수·요약 집계를 자동 동기화
- 내부 Markdown 링크의 fragment를 실제 한글·영문·중복 제목 앵커와 대조하고 깨진 앵커를 구체적으로 보고하도록 참조 검증 강화
- 실제 독자 관찰과 빈 양식·테스트 요청·AI 역할 연기를 구분하고 익명화·과제별 증거·도움·한계를 갖춘 기록만 `reader:` 증거로 인정하도록 콘텐츠 상태 규칙을 구체화
- 빈 양식·요청·자체 점검·AI 결과와 독립적인 사람의 직접 기술·편집 검토를 구분하고 실제 근거·판정·재검토가 있는 기록만 `technical:`·`editorial:` 증거로 인정하도록 상태 규칙을 구체화
- 클라이언트·서버 장의 다섯 역할 정의, HTTP 장의 안전성·멱등성 정의와 브라우저 장의 UI 상태 정의를 콜론형 문장으로 바꿔 굵은 영문 병기 용어 뒤의 한국어 조사 때문에 별표가 노출되던 렌더링 오류 8곳을 수정
- 영문 병기가 굵은 용어 끝에 있고 한국어 조사가 바로 이어지는 공개 본문을 거부하되 fenced code와 굵은 구절 중간의 영문 병기는 허용하는 콘텐츠 회귀 검사 3개를 추가
- 빌드된 HTML의 `<main>`에서 코드 예시를 제외한 리터럴 `**`와 `main` 검사 누락을 차단하는 산출물 검증기와 테스트 4개를 추가하고 `npm run check`의 빌드 후 게이트로 연결
- 일반 CI와 배포 워크플로, Pull Request 검증 체크리스트가 정적 검사·빌드·생성 HTML 검사를 모두 포함하는 단일 `npm run check` 게이트를 사용하도록 일치
- 대시보드 책임·증거 다이어그램의 Mermaid 원본 레이블을 게시 SVG의 저장소 권위·전달 오류와 호환성·화면 기준 시점·공개 흐름 확인 범위와 동기화
- 대시보드 사례에서 후보 데이터의 통과·경고·차단과 사람 확인 대기를 구분하고, 차단·검토 대기 값을 공개하지 않은 채 마지막 정상 버전과 갱신 상태를 보여 주도록 계약·화면·테스트·운영 경계를 일치
- 대시보드 데이터 계약에 원천 버전·체크섬과 데이터셋 버전을 추가하고, 성공 후보 지표가 방문자 추적을 자동 허가하지 않도록 최소 수집·보존·고지·동의·삭제 경계를 명시
- 방문자 측정의 관할별 개인정보 의무를 확인된 사실로 과장하지 않고 공식 1차 자료 확인 대기 범위로 출처 지도와 사례 말미에 기록
- 검색·목록에 노출되는 대시보드 사례 설명부터 실제 원천·수치가 아닌 교육용 가상 비교임을 명시
- 실제 값 0과 원천 미제공·미수집·비적용을 자유문장이나 게시 품질 판정으로 추측하지 않도록 값 상태와 결측 사유를 데이터 계약에 분리
- 대규모 데이터 처리 절의 `lazy`·`columnar`·`materialize`를 비개발자가 판단에 사용할 수 있도록 쉬운 말로 바로 정의
- 대시보드 사례에서 처음 등장하는 fixture·smoke test·ADR·runbook·freshness를 한국어 역할과 함께 설명
- 대시보드 사례의 빌드 매니페스트를 원천·데이터·변환·사이트·결과 버전을 연결하는 재현 증거로 정의
- 지표 정의·포함 범위·단위 변경을 같은 `metric_id`로 조용히 덮어쓰지 않도록 `metric_version`을 데이터 계약·화면·계약 검사에 연결
- 오류 로그의 모호한 상관 정보를 개인정보와 비밀을 넣지 않은 요청 상관 ID와 역할 설명으로 구체화
- Opus 5 Max가 지적한 대시보드 사례의 다이어그램 대체 텍스트·단계 수·품질 상태·제약 추적·정정과 철회·오라클 권리·정적 재배포·출처 한계를 보완하고, 아직 `seed`인 API 장의 링크 상태를 명시
- 대시보드 데이터 계약에 기간 경계·값 상태와 결측 사유·환율 입력·표시 반올림 규칙을 추가하고, 프런트엔드 검증의 보안 한계·1인 프로젝트의 에스컬레이션·AI 검토 재판정·ADR 연결을 명시
- `소프트웨어는 시스템입니다`의 Opus P1·P2를 Codex가 재판정한 7개 묶음에 따라 구성요소와 책임·사람 승인·제약과 품질 우선순위·정적 사본·트리거별 흐름·로컬과 공개 증거·AI 권한·비유와 출처 한계를 보완하고 개발 용어집의 `flow`와 출처 지도를 동기화
- 독립 Opus 정상 결과·Codex 재판정·지적 반영·자체 점검·자동 검증 증거를 갖춘 `소프트웨어는 시스템입니다`를 `draft`에서 `review`로 올리고 전체 공개 문서를 `review` 3개·`draft` 40개·`seed` 15개·`ready` 0개로 동기화
- `클라이언트·서버·풀스택`의 Opus P1·P2를 Codex가 재판정한 7개 묶음에 따라 역할 축과 책임 축·로컬 서버·동적/정적 증거·브라우저 공개 범위·HTTPS·쓰기 재시도·외부 입력·상태 충돌·늦은 응답·캐시·최신성 신호·비유·연습·출처 한계를 보완하고 개발 용어집의 client·server와 출처 지도를 동기화
- 독립 Opus 정본 결과·Codex 재판정·지적 반영·자체 점검·자동 검증·브라우저 증거를 갖춘 `클라이언트·서버·풀스택`을 `draft`에서 `review`로 올리고 전체 공개 문서를 `review` 4개·`draft` 39개·`seed` 15개·`ready` 0개로 동기화
- `브라우저·DOM·렌더링`의 Opus 재판정 7개 묶음에 따라 자원·모델·과정, 앱 상태 반영·브라우저 화면 계산, 같은 문서 갱신·새 문서 로드, 다섯 증거 계층, 상태·접근성 최소 행동, 개발자 도구 한계, 안전한 연습과 이전 자산 위임을 보완하고 직접 출처 대기 범위를 출처 지도에 기록
- 독립 Opus 정상 결과·Codex 재판정·지적 반영·자체 점검·자동 검증·브라우저 증거를 갖춘 `브라우저·DOM·렌더링`을 `draft`에서 `review`로 올리고 전체 공개 문서를 `review` 5개·`draft` 38개·`seed` 15개·`ready` 0개로 동기화
- `PRD·두 종류의 SDD·TDD`의 Opus 재판정 6개 묶음에 따라 Spec-Driven Development의 대표 사례 범위·Plan과 설계 문서의 관계·TDD 책임 경계와 과정 증거·교육용 사례·상태별 권위 있는 원본·검증과 운영의 피드백 경로를 원고와 게시 SVG·Mermaid 원본에 반영하고 직접 출처 대기 범위를 출처 지도에 기록
- 독립 Opus 정상 결과·Codex 재판정·지적 반영·자체 점검·자동 검증·브라우저 증거를 갖춘 `PRD·두 종류의 SDD·TDD`를 `draft`에서 `review`로 올리고 전체 공개 문서를 `review` 6개·`draft` 37개·`seed` 15개·`ready` 0개로 동기화
- `API·데이터베이스·인증`의 Opus P1·P2를 Codex가 재판정한 결과에 따라 API 호환성·backend와 endpoint 정의·인증 실패 응답·쿠키 전달·인가 부정 테스트 권한·MAC·준비된 명령문·내부 스키마와 외부 계약·트랜잭션 주체·응답 유실·증거 관찰 주체·AI 안전 경계를 원고, 용어집과 SVG·Mermaid 원본에 반영
- RFC 7519를 새로 확인하지 않은 상태에서 JWT 관계를 추가하지 않고 확인된 JWS 범위의 `서명된 토큰`으로 표현을 좁히며 PostgreSQL 출처 URL을 확인한 버전 18 경로로 고정
- 독립 Opus 정상 결과·Codex 재판정·지적 반영·자체 루브릭 18/18·자동 검증·브라우저 증거를 갖춘 16,212자 `API·데이터베이스·인증`을 `draft`에서 `review`로 올리고 전체 공개 문서를 `review` 8개·`draft` 37개·`seed` 13개·`ready` 0개, 공식 Build Track을 `review` 7개·`draft` 5개·`seed` 0개·`ready` 0개로 동기화
- `테스트 전략`의 Opus 재판정에 따라 verification·validation 반례, 실행 범위와 목적·초점, 회귀 테스트·종료 코드·테스트와 설정 diff·0개 실행, 오라클·대역·fixture·불안정 테스트, 권한 거절 테스트·전용 테스트 대상·운영 smoke 승인·책임 문구 예외, 성능 증거와 대시보드 값 상태 추적을 보완하고 직접 출처 대기 범위를 기록
- 독립 Opus 정상 결과·Codex 재판정·수용 지적 반영·자체 루브릭 17/18·자동 검증·브라우저 증거를 갖춘 14,908자 `테스트 전략`을 `draft`에서 `review`로 올리고 전체 공개 문서를 `review` 9개·`draft` 36개·`seed` 13개·`ready` 0개, 공식 Build Track을 `review` 8개·`draft` 4개·`seed` 0개·`ready` 0개로 동기화하되 static testing은 직접 출처 확인 전 보류

### 검증

- 두 캡스톤 구현과 프로젝트 상태 동기화 뒤 `ASTRO_TELEMETRY_DISABLED=1 npm run check`에서 Node 테스트 27개·공개 콘텐츠 58개·참조 대상 147개·학습 SVG 12개·생성·검증 HTML 59개를 통과하고, 매니페스트 JSON·정확한 전체 및 공식 Build Track 상태 집계·옛 공개 표현 0건·보호된 검증 보고서와 역사적 검토 기록 무변경·허용된 네 프로젝트 문서만 변경을 확인
- 주가 대시보드 캡스톤의 로컬 빌드를 1440×1000과 390×844에서 확인해 H1 1개·`검토용 초안` 배지·`EDU-FIXTURE`와 `IDX-X`·`STK-A`·`STK-B` 가상 데이터 고지·복합 선택 키·표와 차트의 동일 선택 결과 계약·구체적인 SVG 대체 텍스트·전역 가로 오버플로 0개·콘솔 오류와 경고 0개를 검증하고, 실제 Starlight 테마 UI로 밝은·어두운 테마의 다이어그램 레이블과 화살표 가독성을 확인하되 배포나 공개 URL 성공으로 확대하지 않음
- Claude Code 2.1.223의 `claude-opus-5` Max를 계획 모드·안전 모드·`Read` 전용으로 실행해 `테스트 전략`의 종료 코드 0·P0 0건·P1 10건·P2 11건·독립 루브릭 14/18 결과를 수집하고, 검토 전후 18개 입력 결합 SHA-256과 대상 원고 SHA-256 일치·웹 검색·웹 가져오기·권한 거부 0건을 확인
- `테스트 전략` 독립 검토·Codex 재판정과 프로젝트 문맥을 동기화한 뒤 전체 `npm run check`에서 테스트 26개·공개 콘텐츠 58개·참조 128개·학습 SVG 12개·정적 페이지와 생성 HTML 59개를 통과하고 일반 본문 리터럴 Markdown 0개를 확인
- `테스트 전략` 지적 반영과 `review` 상태 동기화 뒤 `ASTRO_TELEMETRY_DISABLED=1 npm run check`에서 테스트 26개·공개 콘텐츠 58개·참조 128개·학습 SVG 12개·생성 HTML 59개를 통과하고 일반 본문 리터럴 Markdown 0개를 확인
- 최종 `테스트 전략`을 1440×1000과 390×844에서 확인해 H1 1개·H2 20개·H3 23개·표 2개·코드 블록 2개·체크 항목 16개·`검토 중` 배지와 핵심 보완 문구를 검증하고 페이지·본문·표·코드 블록 가로 오버플로와 콘솔 오류·경고 0개를 확인
- `API·데이터베이스·인증`의 Opus 지적 반영과 `review` 상태 동기화 뒤 전체 `npm run check`에서 테스트 26개·공개 콘텐츠 58개·참조 126개·학습 SVG 12개·정적 페이지와 생성 HTML 59개를 통과하고 일반 본문 리터럴 Markdown 0개를 확인
- 최종 `review`를 1440×1000과 390×844에서 확인해 H1 1개·H2 15개·H3 20개·표 1개·코드 블록 2개·체크 항목 17개·`검토 중` 배지·응답 전달 실패가 포함된 7단계 SVG와 대체 텍스트를 검증하고, 모바일 AI 작업 계약의 내부 가로 스크롤을 제거한 뒤 페이지·본문·표·코드 블록 가로 오버플로와 콘솔 오류·경고 0개를 확인
- `API·데이터베이스·인증` 확장본과 상태 동기화 뒤 전체 `npm run check`에서 테스트 26개·공개 콘텐츠 58개·참조 124개·학습 SVG 12개·정적 페이지와 생성 HTML 59개를 통과하고 일반 본문 리터럴 Markdown 0개를 확인
- `API·데이터베이스·인증` 최신 `draft`를 1440×1000과 390×844에서 확인해 H1 1개·H2 16개·H3 18개·표 1개·코드 블록 2개·체크 항목 15개·`검토용 초안` 배지·7단계 SVG와 대체 텍스트를 검증하고 페이지·본문·표·코드 블록 가로 오버플로와 콘솔 오류·경고 0개를 확인
- 2026-08-06 기준 OpenAPI 3.2.0, NIST SP 800-63 Revision 4, IETF RFC 7515·7516·9110, OWASP Cheat Sheet와 API Security Top 10 2023, PostgreSQL 18, MDN HTTP 공식 문서 본문을 직접 확인해 `API·데이터베이스·인증`의 12개 출처 ID와 핵심 주장 11개 적용 범위를 감사
- Claude Code 2.1.223의 `claude-opus-5` Max를 계획 모드·안전 모드·`Read` 전용으로 실행해 `API·데이터베이스·인증`의 종료 코드 0·P0 0건·P1 5건·P2 13건·독립 루브릭 15/18 결과를 수집하고, 검토 전후 17개 입력 결합 SHA-256과 대상 원고 SHA-256 일치·웹 검색·웹 가져오기·권한 거부 0건을 확인
- `API·데이터베이스·인증` 독립 검토·Codex 재판정과 프로젝트 문맥을 동기화한 뒤 전체 `npm run check`에서 테스트 26개·공개 콘텐츠 58개·참조 126개·학습 SVG 12개·정적 페이지와 생성 HTML 59개를 통과하고 일반 본문 리터럴 Markdown 0개를 확인
- `API·데이터베이스·인증` 공식 출처 기록과 프로젝트 문맥 동기화 뒤 전체 `npm run check`에서 테스트 26개·공개 콘텐츠 58개·참조 122개·학습 SVG 11개·정적 페이지와 생성 HTML 59개를 통과하고 콘텐츠 지도 변경 없음을 확인
- Claude Code 2.1.222의 `claude-opus-5` Max를 계획 모드·`Read` 전용으로 실행해 `파일·폴더·경로`의 종료 코드 0·P0 1건·P1 11건·P2 10건·독립 루브릭 15/18 결과를 수집하고, 검토 전후 17개 입력 결합 SHA-256과 대상 원고 SHA-256 일치·웹 검색·웹 가져오기·권한 거부 0건을 확인
- `파일·폴더·경로`의 공식 출처·Opus 지적 반영본을 전체 `npm run check`로 검사해 테스트 26개·공개 콘텐츠 58개·참조 122개·학습 SVG 11개·정적 페이지와 생성 HTML 59개를 통과
- `파일·폴더·경로` 최종 `review` 빌드를 1440×1000과 390×844에서 확인해 H1 1개·H2 18개·H3 17개·표 9개·체크 항목 12개·코드 블록 7개·`검토 중` 배지를 검증하고 페이지·본문 가로 넘침과 콘솔 오류·경고 0건을 확인
- 오프라인 `npm ci`, Node 테스트 26개, 정적 검사, Astro 빌드·빌드 산출물 검사와 GitHub Pages 하위 경로 빌드 통과
- `브라우저·DOM·렌더링` 초안과 자체 보완본을 1440px와 390px 로컬 브라우저에서 각각 확인하고 H1·상태 배지·핵심 내용·표 레이아웃·가로 넘침·Console 오류를 검증
- Claude Code Opus 5 Max 읽기 전용 검토의 첫 시도는 모델 실행 전 세션 한도 API `429`와 사용량 0으로 종료됐지만 한도 재설정 뒤 재실행은 종료 코드 0·P0 0건·P1 10건·P2 12건·16/18·치명 항목 없음으로 완료됐고 11개 입력과 대상 원고의 검토 전후 SHA-256 일치·웹 요청 0건·권한 거부 0건을 확인
- 브라우저·DOM 장의 Opus 검토 정본과 문맥 기록을 동기화한 뒤 전체 `npm run check`에서 테스트 26개·공개 콘텐츠 58개·참조 116개·학습 SVG 11개·정적 페이지와 생성 HTML 59개를 통과
- 프로젝트 기반 161개 파일을 최초 기준선 커밋 `4123fe8`로 고정하고 원격 저장소나 푸시 없이 로컬 기준선을 확인
- 브라우저·DOM 장의 Codex 재판정 기록과 문맥 동기화 뒤 전체 `npm run check`에서 테스트 26개·공개 콘텐츠 58개·참조 117개·학습 SVG 11개·정적 페이지와 생성 HTML 59개를 통과
- 브라우저·DOM 장의 재판정 기록과 문맥 변경 7개 파일을 별도 커밋 `57d2806`으로 고정하고 공개 원고 구현 기준선을 분리
- 브라우저·DOM 장의 7개 묶음 반영과 상태·문맥 동기화 뒤 전체 `npm run check`에서 테스트 26개·공개 콘텐츠 58개·참조 117개·학습 SVG 11개·정적 페이지와 생성 HTML 59개를 통과
- 브라우저·DOM 장의 최신 반영본을 1440×1000과 390×844에서 확인해 H1 1개·표 5개·체크 항목 12개·`검토 중` 배지·핵심 보완 문구를 검증하고 페이지·본문·표 가로 넘침과 Console 오류·경고 0건을 확인
- `소프트웨어는 시스템입니다` 확장본을 1440px와 390px 로컬 브라우저에서 확인하고 H1·상태 배지·여섯 렌즈·다이어그램 대체 텍스트·표 레이아웃·가로 넘침·Console 오류를 검증
- `클라이언트·서버·풀스택` 확장본을 1440px와 390px 로컬 브라우저에서 확인하고 H1·상태 배지·역할·책임·증거·정적/동적 선택·다이어그램 대체 텍스트·표 5개·가로 넘침·Console 오류를 검증
- `PRD·두 종류의 SDD·TDD` 확장본을 1440px와 390px 로컬 브라우저에서 확인하고 H1·상태 배지·개념 범주·추적 흐름·TDD 과정 증거·위험별 절차·다이어그램 대체 텍스트·표 4개·가로 넘침·Console 오류를 검증
- `PRD·두 종류의 SDD·TDD` 최종 반영본을 1440×1000과 390×844에서 다시 확인해 H1 1개·H2 17개·H3 20개·`검토 중` 배지·표 4개·체크 항목 12개·SVG 피드백 경로와 대체 텍스트를 검증하고 페이지·표 가로 넘침과 콘솔 오류·경고 0건을 확인
- `테스트 전략` 확장본을 1440px와 390px 로컬 브라우저에서 확인하고 H1·상태 배지·테스트 수준·오라클·대역·대시보드 증거·체크리스트 12개·표 2개·가로 넘침·Console 오류를 검증
- `Git과 GitHub는 다릅니다` 확장본을 1440px와 390px 로컬 브라우저에서 확인하고 H1·상태 배지·로컬/원격 상태·diff 빈틈·첫 커밋 전 예시·안전 루프·체크리스트 12개·SVG 대체 텍스트·코드 블록·가로 넘침·Console 오류를 검증
- `빌드·배포·도메인·DNS` 확장본을 새 빌드 산출물로 1440px와 390px 로컬 브라우저에서 확인하고 H1·상태 배지·완료 단계와 연습 표·체크리스트 19개·SVG 대체 텍스트·코드 블록 내부 스크롤·페이지 가로 넘침·Console 오류를 검증
- 재로그인한 Claude Code의 `claude.ai` 로그인·Pro 구독을 확인하고 `빌드·배포·도메인·DNS`를 Opus 5 Max 읽기 전용으로 요청했으나 원고 읽기 전 오전 7시 KST 재설정 세션 한도로 종료되어 결과 미수집 사실을 기록
- `로그·모니터링·백업` 확장본을 1440px와 390px 로컬 브라우저에서 확인하고 H1·상태 배지·운영 순환·복원 6단계·연습 표·체크리스트 27개·세로형 SVG 대체 텍스트·코드 블록·가로 넘침·Console 오류를 검증
- `AI 코딩 에이전트와 일하는 법` 확장본을 1440px와 390px 로컬 브라우저에서 확인하고 H1·H2 26개·상태 배지·연습 표 9행·체크 항목 22개·코드 블록 3개·세로형 SVG 대체 텍스트·가로 넘침·Console 오류를 검증
- `데이터 분석가의 대시보드 사례` 최신 빌드를 1440px와 390px 로컬 브라우저에서 확인하고 H1 1개·H2 27개·H3 43개·상태 배지·표 2개(데이터 행 9개·15개)·연습 목록 9개·체크 항목 28개·코드 블록 3개·확장된 세로형 SVG 대체 텍스트·Opus 반영 문구·가로 넘침·Console 오류를 검증
- `HTTP 요청과 응답`과 `데이터 분석가의 대시보드 사례`의 상태 변경 뒤 실제 `검토 중` 배지를 1440px와 390px에서 확인하고, 두 페이지의 H1 1개·페이지 전역 가로 넘침 0개·Console 오류·경고 0개와 대시보드 사례의 표·코드 블록 내부 넘침 0개를 재검증
- 빌드된 공개 HTML 59개의 `<main>` 영역을 전수 검사해 콜론형 정의 수정 뒤 리터럴 Markdown `**`가 0개임을 확인
- Claude Code `claude-opus-5` Max로 구조와 콘텐츠를 두 차례 읽기 전용 교차검증하고 웹 요청·권한 거부 없이 결과 수집
- Claude Code 2.1.221의 `claude-opus-5` Max를 계획 모드·`Read` 전용으로 실행해 대시보드 사례의 P0 0건·P1 9건·P2 18건·독립 루브릭 16/18 결과를 수집하고, 검토 전후 29개 입력 파일의 결합 SHA-256 일치와 웹 검색·웹 가져오기 0건을 확인
- Claude Code 2.1.221의 `claude-opus-5` Max를 계획 모드·`Read` 전용으로 실행해 시스템 장의 P0 0건·P1 12건·P2 12건·독립 루브릭 16/18 결과를 수집하고, 검토 전후 11개 입력 파일과 대상 원고 SHA-256 일치·웹 검색·웹 가져오기·권한 거부 0건을 확인
- `소프트웨어는 시스템입니다`의 최종 반영본을 1440×1000과 390×844에서 다시 확인해 H1 1개·H2·H3 23개·`검토 중` 배지·표 4개·체크 항목 14개·SVG 대체 텍스트를 검증하고 페이지·표·코드 블록 가로 넘침과 콘솔 오류·경고 0건을 확인
- Claude Code 2.1.221의 `claude-opus-5` Max로 `클라이언트·서버·풀스택`을 계획 모드·`Read` 전용 재검토해 종료 코드 0·P0 0건·P1 8건·P2 13건·독립 루브릭 16/18·치명 항목 없음의 정본을 회수하고, 검토 전후 현재 13개 입력 결합 SHA-256과 대상 원고 SHA-256 일치·웹 검색·웹 가져오기·권한 거부 0건을 확인
- 클라이언트·서버 장의 정본 검토·Codex 재판정·반영·상태 증거를 동기화한 뒤 전체 `npm run check`에서 테스트 26개·공개 콘텐츠 58개·참조 115개·학습 SVG 11개·정적 페이지와 생성 HTML 59개를 통과
- `클라이언트·서버·풀스택` 최종 반영본을 1440×1200과 390×844에서 확인해 H1 1개·H2 16개·H3 8개·`검토 중` 배지·표 5개·체크 항목 14개·SVG와 대체 텍스트를 검증하고 페이지·본문·표 가로 넘침과 콘솔 오류·경고 0건, 인접 장과 용어집 앵커 실제 이동을 확인

## 0.1.0 — 2026-08-04

### 추가

- 프로젝트 목적, 독자, 성공 기준과 비목표
- 13개 학습 영역과 참고편 정보 구조
- Astro 7.1.6·Starlight 0.41.4 문서 사이트 기본 설정
- GitHub Pages CI·배포 워크플로
- 콘텐츠 메타데이터·미완성 표식·이미지 대체 텍스트 검증기 및 테스트
- 내부 링크·로컬 이미지·SVG 접근성 검증기 및 테스트
- 대표 장 초안, 용어집, 사례, 시각 자료
- Codex/Claude Code 작업 지침, 설계 명세, 후속 구현 계획

# R02 이미지 전달 개정 — 2026-10-23

R02에 한해 고정 원본 PNG18개를 실제 이미지 입력으로 전달·시각 검토하는 조건으로 개정했습니다. `view_image` 호출은 필수가 아니며 기존 원고·그림·입력 해시와 실패 이력은 유지합니다. 별도 PNG1개 localImage 동작 확인은 성공했지만 실제 R02 전체 검토 완료를 뜻하지 않습니다. 상세 계약은 `docs/project/reviews/public-beta-1/r02-image-delivery-amendment.md`입니다.

## R02-B01 증거 연결 — 2026-10-25

최초 R02 원고 검토의 BLOCKED·내용 C0/I0/M3·17/18을 정본으로 보존하고, 고정 입력·실제 수신 payload·전송 전후 불변성·실행 프로필 증거를 별도 후속 독립 검토에 연결했습니다. B01은 RESOLVED·증거 연결 PASS C0/I0/M0이며 원고·PNG는 불변입니다. Minor3 재판정·필요한 같은 reviewer 재검토·R02 closeout·상태 승격은 미완료입니다. 상세는 `docs/project/reviews/public-beta-1/r02-b01-followup-review.md`에 기록했습니다.

## R02 후속 reviewer 승계 — 2026-10-25

소유자 승인으로 최초 임시 reviewer가 종료된 R02에 한해 fresh 읽기 전용 gpt-6-astra/high 후속 reviewer의 승계를 허용했습니다. 최초 결과·B01 증거·재판정·diff/해시·필요 문맥·직접 근거를 필수 입력으로 유지하고, 계승한 검토와 새 영향 범위 검토를 구분합니다. 공통 계약과 다른 행은 변경하지 않았으며 이 개정만으로 원고 검토나 R02 closeout을 완료 처리하지 않습니다. 상세는 `docs/project/reviews/public-beta-1/r02-successor-amendment.md`입니다.

## R02 Minor3 영향 범위 후속 검토 — 2026-10-25

동시성 보장 설명·첫 등장 용어·PostgreSQL 18 링크를 최소 수정하고, 전후 SHA와 정확한 역변환 검사로 기존 고정 검토 입력을 보존했습니다. fresh 승계 reviewer의 후속 판정은 PASS C0/I0/M0이며 M01/M02/M03은 모두 RESOLVED입니다. 전송18입력·실제 payload·응답 후 불변성 감사, 회귀44/44·정적 검사·빌드와 해당 페이지1440/390 light 로컬 렌더 확인을 통과했습니다. 최초 BLOCKED·17/18·PNG18 판독은 역사 증거로 유지하고 원고는 draft입니다. 이번 최대2단위 경계에서 중단하며 R02 controller closeout·행렬/상태 정합성은 다음 재개점입니다. 정본은 `docs/project/reviews/public-beta-1/r02-client-server-codex-rereview.md`입니다.
