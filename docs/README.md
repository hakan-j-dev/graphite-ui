# Graphite UI 개발 기준

IBM Carbon Design System 기반의 Svelte 5 파생 패키지로, 원본 확인, 구현 계약과 검증 기준을 관리한다. [기초 규격](foundations.md), [컴포넌트 기준](components/README.md), [공통 상호작용](patterns.md), [전체 이식 범위](component-parity.md)를 함께 확인한다. 소비자의 업무 데이터·라우팅·역할별 기본값은 패키지에 넣지 않는다.

## Carbon 확인과 적용

[IBM Carbon 공식 웹](https://www.carbondesignsystem.com/)에서 부품별 지침·규격·접근성을 확인한다. 사용 지침의 동작과 규격의 상태별 표현을 함께 읽고, 충돌과 확인 한계를 기록한다. React·Svelte·소비 앱·픽셀 차이는 구현을 조사할 때의 참고 자료다. 웹에 없는 기능을 Carbon 요구로 단정하지 않는다.

공식 URL과 확인일, 판단한 변형과 실제 검사 범위를 남긴다. [셸·탐색·기초](audit-web-shell.md), [입력](audit-web-inputs.md), [콘텐츠](audit-web-content.md), [이전 검토](carbon-audit.md)를 참고한다. 고정 패키지의 버전과 출처는 생성·라이선스 이력으로 관리한다.

## 구현

컴포넌트군의 본체·하위 부품·Skeleton·타입·상태는 `src/lib/<컴포넌트군>/`에 모은다. 여러 군의 공통 보조 기능은 `internal/`이 맡고 루트 index는 각 군의 공개 export를 연결한다. 소비자는 package.json의 공개 경로만 사용한다.

고정 외형과 상태는 생성한 Carbon 토큰에 연결한 Tailwind 클래스로 표현한다. 원본 계산식·관계 선택자·가상 요소는 필요한 임의 속성과 변형으로 유지한다. 실행 시 측정한 좌표, 모션 함수의 반환값과 호출자가 전달한 CSS 변수는 인라인 값으로 전달할 수 있다. 정식 Tailwind 표기를 사용하며 규칙을 끄거나 진단을 숨겨 맞추지 않는다.

## 원본 갱신

이 패키지 디렉터리에서 실행한다.

```sh
npm run setup
npm run export:tokens
npm run check:design-system
npm test
```

`references/carbon-reference/`의 고정 패키지·lockfile·라이선스와 `references/docs/`의 원문은 참고 환경이다. 런타임에서 원본 패키지나 비교 JSON을 직접 불러오지 않는다. CSS·모션 계약·픽토그램은 생성기로만 갱신한다. 원본 파일과 라이선스는 수정하지 않는다.

## 검증

포맷과 ESLint 자동 수정은 변경한 파일에 한정한다. 문서·주석·단순 표시 문구만 바꾸고 동작·마크업 구조·스타일이 그대로라면 해당 파일의 포맷과 변경 차이를 확인한다. 동작·구조·스타일을 바꾸면 관련 lint·타입 검사·컴포넌트 테스트를 선택해 실행한다. 실행한 검사는 오류와 경고가 모두 0개여야 하며 규칙을 끄거나 진단을 숨기지 않는다.

공개 API·토큰·의존성·빌드 및 검사 설정을 바꾸거나 여러 컴포넌트에 걸쳐 영향 범위를 한정하기 어려우면 `npm run verify`를 실행한다. `check:contracts`는 패키지 공개 선언의 속성·메서드를 [이름 목록](../scripts/fixtures/public-contracts.json)과 비교한다. 의도한 API 변경은 빌드 후 `node scripts/check-public-contracts.mjs --write`로 반영하고 변경된 이름을 검토한다. 네이티브 상속 속성, 값의 의미와 기본값은 타입·조작 검사에서 확인한다.

독립 패키지 배포 전에는 5178 포트를 비우고 `npm run verify:release`로 전체 검사, 소비자 설치와 브라우저 조작을 확인한다. 브라우저 묶음만 실행할 때는 `npm run test:web`을 쓴다. `npm run compare:contracts`와 `npm run test:carbon`은 고정 구현과의 차이를 찾는 별도 진단이다. 차이가 있어도 웹 기준으로 판단한다.

같은 코드로 통과한 검사는 관련 변경이나 새 실패 근거가 없으면 반복하지 않는다. 패키지 전체 포맷과 자동 수정이 필요할 때만 `npm run format`과 `npm run lint:fix`를 사용하며 수정 뒤 해당 범위를 다시 검사한다. 완료 보고에는 실제 검사 범위를 밝힌다.

표시나 조작 변경은 실제 브라우저에서 모바일 390px, 태블릿 768px, 데스크톱 1280px로 확인한다. 기본 검증은 현재 선택된 테마 하나에서 수행한다. 테마별 표현이나 테마 전환을 바꾼 경우에만 관련 테마를 추가로 확인한다. 기본 글자 배율을 유지하고 키보드·포커스·긴 문구·오류·비활성·스크롤과 열기·닫기를 해당 기능에 맞춰 조작한다. 반응형 배치를 바꾸면 원본 전환점 직전과 경계도 확인한다. 스크린샷만으로 조작 검증을 대신하지 않는다.

`npm run build` 후 `npm run preview`로 독립 화면을 열고 `npm run test:browser -- <이름>`으로 개별 조작을 실행한다. 미리보기는 dist를 읽으므로 다시 빌드하면 서버도 재시작한다. 비교 예시는 `scripts/component-reference/`, 패키지 예시는 `preview/`에 둔다.

일반 자동 검사는 토큰·참고 경계·원본 재생성·이식 목록·타입·SSR·상태 회귀를 확인한다. `graphite-ui check`와 `graphite-ui/eslint`의 공개 ESLint 규칙은 소비자의 소스에도 같은 UI 계약을 적용한다. CLI, 편집기 진단, 실제 브라우저, 물리 기기·화면 낭독기 검증은 구분해 설명한다.
