# Link

목적지로 이동하는 공용 링크다. 상태 변경과 저장 행동은 Button을 사용한다. 공통 규격은 [기초 규격](../foundations.md)을 따른다.

## 원본과 구현

2026-10-28에 [공식 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/link/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/link/accessibility), [Svelte 문서](https://svelte.carbondesignsystem.com/components/Link.md)를 확인했다. 동작은 고정 `carbon-components-svelte` 0.113.1의 `Link.svelte`, 타입과 `utils/link-rel.js`, 외형은 `@carbon/styles` 1.118.0의 Link와 focus-outline 원본을 대조했다. [링크 색상 규격](https://www.carbondesignsystem.com/building-blocks/core/components/link/specifications)에 따라 부모 색상 상속 분기를 제거했다.

구현은 `src/lib/link/Link.svelte`이며 패키지 실행 컴포넌트나 원본 CSS를 불러오지 않는다. `size`의 sm·md·lg, `inline`, `disabled`, `visited`, `icon`, 요소 `ref` 바인딩과 모든 네이티브 앵커 속성을 제공한다. 기본 콘텐츠는 `children`, 이름 있는 아이콘 슬롯은 `iconContent` snippet으로 이식했다. `iconContent`가 `icon`보다 우선하며 인라인에서는 둘 다 표시하지 않는다.

- 비활성 링크는 href를 제거하고 link 역할과 `aria-disabled`를 표시한다. 클릭 기본 동작·전파·사용자 콜백을 막으며 나머지 포인터·포커스·키보드 콜백은 네이티브로 전달한다. 고정 Svelte는 비활성일 때 크기 클래스를 생략한다. Graphite는 `@carbon/react` 1.118.0의 Link와 같은 버전의 `link/_link.scss`를 따라 비활성일 때도 지정한 크기를 유지한다. 따라서 `sm`은 12px, `md`는 14px, `lg`는 16px이며 큰 아이콘은 20px이다.
- 활성 링크의 `target="_blank"`는 기본 `rel="noopener noreferrer"`를 사용한다. 호출자가 전달한 `rel`이 우선하며, 명시적 `null`·`undefined`는 속성을 제거하고 빈 문자열도 그대로 유지한다. URL은 네이티브 속성으로 전달하므로 경로 구성과 SvelteKit `resolve()` 적용은 호출부의 책임이다.
- 인라인은 문장 흐름과 밑줄, 독립 링크는 아이콘 정렬과 크기 분기를 유지한다. 방문 색상은 기본으로 끄고, 방문 여부를 구분할 때만 `visited`를 쓴다.
- 원본 호버는 `(any-hover: hover)`를 사용하므로 주 포인터가 터치여도 보조 포인터의 호버를 포함한다. 포커스 점선은 `screen and (prefers-contrast)`의 more·less·custom을 모두 유지한다.
- 공식 `--cds-link-text-color`, `--cds-link-hover-text-color`, `--cds-link-visited-text-color`, `--cds-link-focus-text-color` 입력은 테마 fallback을 유지하며 호출자가 Carbon 색상 토큰을 전달할 수 있다. 이 선택적 입력과 고정 기초 토큰은 검사에서 구분한다.

## 검증

실제 소스를 사용하는 `LinkPreview.svelte`와 `npm run test:browser -- link`로 Chromium의 390·768·1280px, white·g100을 확인했다. 세 크기와 큰 아이콘, Enter 탐색, ref 포커스, 네이티브 이벤트, 비활성 href·클릭 차단, 인라인 전환, 아이콘 snippet 우선순위, 사용자 색상과 `rel`, 긴 문구 줄바꿈을 검사했다. RTL·고대비·모션 줄이기에서도 표시와 포커스를 확인했고 브라우저 실행 오류는 없었다.

독립 재검토에서 명시적 rel 값 변경과 대비 설정 more·less·custom의 실제 포커스를 추가 확인했다. 호버 색·밑줄과 생성 CSS의 any-hover 조건을 검사했으며, 실제 터치·마우스 혼합 장치에서의 입력 전환은 포함하지 않는다.

방문 상태의 색상 규칙은 원본과 대조했다. 브라우저가 개인정보 보호를 위해 숨기는 `:visited` 실제 이력별 색상은 DOM의 계산된 색상 조회로 검증했다고 주장하지 않는다. 물리 기기·화면 낭독기·VSCode 확장 진단은 실행하지 않았다. 전체 저장소 검사는 [전체 이식 진행](../component-parity.md)에 기록한다.
