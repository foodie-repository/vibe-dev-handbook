// These three files were also fixed R01–R26 review inputs. Only the exact
// approved Task 23 summary can be projected to the last manuscript-batch bytes.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const pins = {
  "PROJECT_CONTEXT.md": {
    current: 'b1575a054c92b855e7cbd582425214bee930377308190b3b70b19e817fe03d13', previous: '6608a5a28f6e9069216cd4e1ce58e82c65d11062c94055cbe76b1a22496e9366',
    ranges: [
      {"at":2,"remove":2,"insert":[]},
    ],
  },
  "ROADMAP.md": {
    current: '79a961e4aa2b44ce8c071278169a668610d8c6e9efe68e96f6af0c26a58eec4a', previous: '85a6ffa6aafc9ba9b502b9168c9df01848062d070dbbe35338e8d4b95156bcb2',
    ranges: [
      {"at":2,"remove":2,"insert":[]},
    ],
  },
  "docs/superpowers/plans/2026-08-12-public-beta-master-plan.md": {
    current: 'dc25d3173d24ed9a3629563fe0e60fb579a9de0a88ceed61ab5408cfb50b664e', previous: 'f714cf55cc7ddcc09dbf9449f4be33456d714034044d77d8feef0d69f1986574',
    ranges: [
      {"at":143,"remove":2,"insert":["| M5-03 | 전 문서 conformance·source·automated·browser·visual 증거 | 3.0 | pending | 0.0 | Tasks 22~23 |","| M5-04 | 소유자 승인과 공개 문서 100% `ready` | 2.0 | pending | 0.0 | Task 23 |"]},
      {"at":154,"remove":2,"insert":[]},
      {"at":1714,"remove":4,"insert":["- [ ] clean worktree의 content release candidate SHA를 기록합니다.","- [ ] 공개 원고 59개와 SHA-256, R01~R26 결과·재판정·재검토, 콘텐츠·출처·시각 감사, 자동·브라우저 검증, 남은 Minor·known limitation을 요약합니다.","- [ ] 본문 변경 없이 `reviewEvidence`와 `contentStatus`만 기계적으로 승격할 예상 diff 계약을 포함합니다.","- [ ] 승인 뒤 본문·출처·다이어그램 의미가 바뀌면 승인이 무효이고 새 묶음 승인이 필요함을 명시합니다."]},
      {"at":1740,"remove":3,"insert":["- [ ] 승인 날짜·기준 SHA·59개 경로·예상 기계 diff·승인 범위를 기록합니다.","- [ ] 사용자의 비공개 대화 전문이나 불필요한 개인정보는 복제하지 않고 승인 취지를 짧게 기록합니다.","- [ ] 승인 전에는 `owner-approval.md`를 만들어 통과한 것처럼 쓰지 않습니다."]},
      {"at":1773,"remove":3,"insert":["- [ ] 각 배치는 본문 문자 수가 변하지 않고 frontmatter·`CONTENT_MAP.md`·문맥만 바뀌는지 확인합니다.","- [ ] 각 배치마다 `npm run sync:content-map`, `npm run check:static`, cached diff 검토, 독립 로컬 커밋을 수행합니다.","- [ ] `ready` 증거 경로가 존재하고 R01~R25 중 선택한 ID가 실제 대상 문서의 리뷰 행과 일치합니다."]},
      {"at":1789,"remove":3,"insert":["- [ ] 59개 페이지 × 1440×1000·390×844에서 `출판 준비` 배지, H1 1개, 깨진 이미지, 전역 overflow, console error/warning을 다시 확인합니다.","- [ ] 결과를 site QA의 새 `ready promotion` 절에 추가합니다.","- [ ] 소유자 승인 기준 SHA와 본문 SHA가 일치하고 승격으로 바뀐 것은 frontmatter·생성 지도·문맥뿐임을 증명합니다."]},
      {"at":1805,"remove":6,"insert":["- [ ] R01~R25 fresh Codex reviewer와 분리된 R26 reviewer의 유효한 정상 검토와 입력 불변이 확인됐습니다. 실제 모델/effort가 기록됐고 자동 fallback은 없습니다.","- [ ] 모든 finding이 controller 재판정됐고 해결되지 않은 Critical·Important가 0개입니다.","- [ ] 필요한 재검토가 같은 모델·effort·Read-only 계약으로 통과했습니다.","- [ ] 푸디님의 실제 묶음 승인이 기준 SHA와 59개 범위를 가리킵니다.","- [ ] 공개 문서 59개가 모두 `ready`이고 필수 증거·시각 조건을 통과합니다.","- [ ] 이 완료는 여전히 로컬 상태이며 공개 저장소·Pages 배포 성공을 뜻하지 않습니다."]},
    ],
  },
};
// The archive reader accepts authentic predecessors; the current gate must not.
const task26Pins = {
  'PROJECT_CONTEXT.md': 'e85db4300bbe83284e8b22cc26fe73f800b1451d63952ac779146f675c00a1bc',
  'ROADMAP.md': 'e52531ab349af0c45d30247ee484e59aa97cf939e4975dcc0961e1406d2bdad2',
  'docs/superpowers/plans/2026-08-12-public-beta-master-plan.md': '2e6d406615fd4abfc1fa7b181d70979fcbf5472d002f186c8802715ffc295175',
};
// Only the approved M7 target paragraph may be removed from a frozen M6 input.
const targetParagraph='2026-11-23 M7 배포 대상은 `foodie-repository/vibe-dev-handbook`입니다. 소유자는 개발 이력이 없는 스냅샷의 `main` push, GitHub Actions를 통한 Pages 배포와 실제 URL 검증을 승인했습니다. 이 기록은 실행 전 승인 범위이며 배포 성공을 뜻하지 않습니다. 태그와 GitHub Release는 포함하지 않습니다.';
// The owner-approved switch of GitHub Pages to a WikiDocs gateway added a paragraph to these files; the archive keeps their prior bytes.
const gatewayArchive = new URL('../docs/project/gateway-history/', import.meta.url);
const gatewayPins = {
  'README.md': ['9edec4be73a543f37aefd372736bcc9357f7ab8adb2978c0d4bc63b0a3f841bc','eb16112eb64e15e99a7b522c9dba74c8f3c845085d4b0871e8d76a68547acbf9','README.before-wikidocs-gateway.txt'],
  'PROJECT_CONTEXT.md': ['0d968ecca931b1dc7b15b06be607853b8a146d1c6d501a9d49c0477ab760b78f','9d829b73865de77d12c437c2f7ac3257c5d8ac0272a7bbce829df280186527c1','PROJECT_CONTEXT.before-wikidocs-gateway.txt'],
  '.github/workflows/deploy.yml': ['9a23ba1e02596a5740b9909bd12d67ac99890b452bf6be3844c8a6840b5c8de4','d3fb4d208b0796e7f76c228930245265b72747b0e8f77b9bb8904c886b623335','deploy.yml.before-wikidocs-gateway.txt'],
  'docs/adr/0001-use-starlight-and-github-pages.md': ['8f87d703ac711d81e0744929f035248b2e93b942fbb3db11657d1996a336fae7','54ea2939da4df684dedd228ca27203d2778fd992368e05b205a0110ba53fd3e9','adr-0001.before-wikidocs-gateway.txt'],
};
export function beforeGatewaySwitch(path,bytes) {
  if (!Object.hasOwn(gatewayPins,path) || hash(bytes)!==gatewayPins[path][0]) return bytes;
  const prior=readFileSync(new URL(gatewayPins[path][2],gatewayArchive));
  if (hash(prior)!==gatewayPins[path][1]) throw Error('Gateway switch predecessor mismatch: '+path);
  return prior;
}
// The owner-approved switch to CC BY-NC 4.0 rewrote these files; the archive keeps their prior bytes for earlier checks.
const licenseChangeArchive = new URL('../docs/project/license-history/', import.meta.url);
const licenseChangePins = {
  'README.md': ['eb16112eb64e15e99a7b522c9dba74c8f3c845085d4b0871e8d76a68547acbf9','5ae35b5e6609dcf35a2ec68f37889d989efd840ce6a7b45ce0aaf9611bbad1c3','README.before-cc-by-nc.txt'],
  'LICENSE_POLICY.md': ['648c2766c4b2145cb480148f59275742112a61eb0e519e0dd389615db53401a1','0a71bb1d45a0863946b8f096ac14329955a8d56b71dbb95eec7343c8c4a4574c','LICENSE_POLICY.before-cc-by-nc.txt'],
  'public/third-party-notices.txt': ['e1d299da28c27d2f05101ffe405bd77dbb2f291b4d526ab38be648abcfcfd2c5','5c7eede3b57f75cedc1315eccb3a1606a05cec374a56cc944ec926110653f110','third-party-notices.before-cc-by-nc.txt'],
};
export function beforeLicenseChange(path,bytes) {
  bytes=beforeGatewaySwitch(path,bytes);
  if (!Object.hasOwn(licenseChangePins,path) || hash(bytes)!==licenseChangePins[path][0]) return bytes;
  const prior=readFileSync(new URL(licenseChangePins[path][2],licenseChangeArchive));
  if (hash(prior)!==licenseChangePins[path][1]) throw Error('License change predecessor mismatch: '+path);
  return prior;
}
// The owner-approved home link to the WikiDocs edition adds one paragraph and its updated character count.
const wikidocsLinkEdits = {
  'src/content/docs/index.md': ['a988df4ca7c8fa7c43e1d1b7471bd67b001ff61dff1fe442eabb9dc0891be3f3','23d3dc2c502e69310987d969d0739efb625bac886377d992cf6a570e371c4639','\n같은 내용을 위키독스의 [바이브 코딩 개발 핸드북](https://wikidocs.net/book/22310)에서도 읽을 수 있습니다.\n',''],
  'CONTENT_MAP.md': ['416efed18f66da73b72261546cbfdc51ac30f1fc13c74958d226018823e76042','44684f9de924784e26b4530d94c910256e4a55e4a0f90319796934ec652d43b8','`ready` | 2,135 | `/` |','`ready` | 2,058 | `/` |'],
};
export function beforeWikidocsLink(path,bytes) {
  bytes=beforeLicenseChange(path,bytes);
  if (!Object.hasOwn(wikidocsLinkEdits,path) || hash(bytes)!==wikidocsLinkEdits[path][0]) return bytes;
  const [, before, added, original]=wikidocsLinkEdits[path];
  const prior=Buffer.from(bytes.toString('utf8').replace(added,original));
  if (hash(prior)!==before) throw Error('WikiDocs link predecessor mismatch: '+path);
  return prior;
}
// The owner-approved title rename may change only the public book title in these files.
const renamedTitle='바이브 코딩 개발 핸드북';
const previousTitle='바이브 개발 핸드북';
const titleRenamePins = {
  'astro.config.mjs': ['a9ba0ac8fe164e50f50f9ef42c595e7166264c0251fc0a16bd7e715564f61a43','f6b1e6d6285d985bf444c36ed3eaba3e9b6590a8dfbc48af8fafed030d1de52b'],
  'src/content/docs/index.md': ['23d3dc2c502e69310987d969d0739efb625bac886377d992cf6a570e371c4639','86c42e9e781a4042aba40f258bf4424852f87fe5f38fb723b3f7ab014951313c'],
  'README.md': ['5ae35b5e6609dcf35a2ec68f37889d989efd840ce6a7b45ce0aaf9611bbad1c3','e0444b347773169b046456bf851081142d1f92767e77520db899c6f6545935c6'],
  'PROJECT_MANIFEST.json': ['3f77588be6b70221306f4c3a99c1e7fa94e0af6726e618ece20b455e13bc31e9','5c622ba205c06791a607a83392e933d38e83189a2c23afec04026763da029573'],
  'PROJECT_CONTEXT.md': ['9d829b73865de77d12c437c2f7ac3257c5d8ac0272a7bbce829df280186527c1','4401753d53078e4be1bc54dbc3470422bbb19e040b9bb67721425c054ef3d4f9'],
  'public/favicon.svg': ['b68108a66b23e4d42321530ff5e74ea57df56b9f7165b98f84d8a6b0fcc6bf96','e70b55ed597e5a91758344864013c4ad8e985ee2ec5e6328f009f19224efe084'],
  'public/third-party-notices.txt': ['5c7eede3b57f75cedc1315eccb3a1606a05cec374a56cc944ec926110653f110','ccd611bad94a102a98d2119d04f3ff759a735effd357a7cc40aa7cc66197c54a'],
  'src/assets/diagrams/learning-map.svg': ['360ff870734bf48f0ea09625365758f300966dbf44ef364b9795204602f27aa3','ecc38d522838bb3fdcea921d723f61a7919681133745a5fdecf29250953fa515'],
  'src/assets/diagrams/source/learning-map.mmd': ['cf20e030077450e9c8d382ba40dfbc6c46bda0236ac170ae1d9ed6d840b94885','d7cf3ddd7b4a1cb671aa4395732d70d6bb2fefac142e682a2f69aa42439670d4'],
  'LICENSE_POLICY.md': ['0a71bb1d45a0863946b8f096ac14329955a8d56b71dbb95eec7343c8c4a4574c','58ee90af761a09977ebd248b12f6449f5ce130e8cdc425bad3fb47a72ffd87d4'],
  'CONTENT_MAP.md': ['44684f9de924784e26b4530d94c910256e4a55e4a0f90319796934ec652d43b8','86021723ccbd3d0e35b443ae52f1f637e6465e6f77c0a33e85dd95ca160c036f'],
  'public/diagrams/learning-map-wide.svg': ['213d01566e90936e3377ff1e5961d944e92b57859b42e8e82bacfd0419de2533','d8701228de7a9e69751388b4b68d188c3ef4d3dad6a0f9c3a84bda648c6782df'],
};
export const titleRenamePaths = Object.keys(titleRenamePins);
export function beforeTitleRename(path,bytes) {
  bytes=beforeWikidocsLink(path,bytes);
  if (!Object.hasOwn(titleRenamePins,path) || hash(bytes)!==titleRenamePins[path][0]) return bytes;
  const prior=Buffer.from(bytes.toString('utf8').replaceAll(renamedTitle,previousTitle));
  if (hash(prior)!==titleRenamePins[path][1]) throw Error('Title rename predecessor mismatch: '+path);
  return prior;
}
export function beforeTask27Target(path,bytes) {
  bytes=beforeTitleRename(path,bytes);
  if (!Object.hasOwn(task26Pins,path)) return bytes;
  const text=bytes.toString('utf8');
  const heading=path==='PROJECT_CONTEXT.md' ? '# 프로젝트 컨텍스트' : path==='ROADMAP.md' ? '# 로드맵' : '### Task 27: 별도 승인을 받아 공개 GitHub 저장소·root snapshot·Pages 배포를 만듭니다';
  const marker=heading+'\n\n'+targetParagraph+'\n';
  if (!text.includes(marker)) return bytes;
  const predecessor=Buffer.from(text.replace(marker,heading+'\n'));
  return hash(predecessor)===task26Pins[path] ? predecessor : bytes;
}
export function beforeTask26Summary(path,bytes) {
  bytes=beforeTask27Target(path,bytes);
  if (!Object.hasOwn(task26Pins,path) || hash(bytes)!==task26Pins[path]) return bytes;
  const lines=bytes.toString('utf8').split('\n');
  if (path==='PROJECT_CONTEXT.md' || path==='ROADMAP.md') lines.splice(1,2);
  else {
    // One-based ranges in the pinned closeout plan; only Task 26 checks changed.
    for (const [start,count] of [[2021,4],[2047,3],[2060,4],[2077,6]]) {
      for(let i=start-1;i<start-1+count;i++) lines[i]=lines[i].replace(/^- \[x\]/,'- [ ]');
    }
    lines[2081]='- [ ] 최종 canonical RC tree가 clean 상태에서 전체 자동·base path·브라우저 게이트를 통과했습니다.';
    lines.splice(154,2);
    lines[147]='| M6-03 | 로컬 릴리스 후보 전체 게이트 | 1.5 | pending | 0.0 | Task 26 |';
  }
  const predecessor=Buffer.from(lines.join('\n'));
  if (hash(predecessor)!==pins[path].current) throw Error('Task 26 predecessor mismatch: '+path);
  return predecessor;
}
export function matchesCurrentTask23Summary(path,bytes) {
  return (path==='PROJECT_CONTEXT.md' || path==='ROADMAP.md') && hash(bytes)===pins[path].current;
}
export function beforeTask23Summary(path,bytes) {
  bytes=beforeTask26Summary(path,bytes);
  const entry=pins[path];
  if (!entry || hash(bytes)!==entry.current) return bytes;
  const lines=bytes.toString('utf8').split('\n');
  for (const {at,remove,insert} of entry.ranges.toReversed()) lines.splice(at,remove,...insert);
  const original=Buffer.from(lines.join('\n'));
  if (hash(original)!==entry.previous) throw Error('Task 23 summary predecessor mismatch: '+path);
  return original;
}
