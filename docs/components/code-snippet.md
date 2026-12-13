# CodeSnippet

[2026-12-14 웹 기준 점검](../audit-web-content.md)에 현재 판정과 변경 근거를 정리했다. 아래 고정 구현 비교는 이전 이식 기록이다.

`CodeSnippet.svelte`와 `CodeSnippetSkeleton.svelte`는 `carbon-components-svelte` 0.113.1의 공개 계약을 이식한다. 복사·피드백은 [CopyButton](copy-button.md), 일반 토큰·모션은 [기초 규격](../foundations.md)을 따른다.

## 확인한 원본

2026-10-28에 [공식 접근성](https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet/accessibility), [공식 규격](https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet/specifications), [Svelte CodeSnippet](https://svelte.carbondesignsystem.com/components/CodeSnippet)과 페이지 Markdown을 확인했다. 고정 Svelte 소스·타입·스크롤 helper와 `@carbon/styles` 1.118.0의 code-snippet 원본을 함께 대조했다. 공식 페이지의 React 검증 결과를 이 저장소의 검증 결과로 취급하지 않는다.

## 구현 계약

- `type="single" | "multi" | "inline"`을 지원하며 기본은 single이다. `code`는 원문과 기본 표시 내용이다. `children`을 전달하면 표시 내용을 대체하지만 명시한 `code`의 복사 값은 유지한다. `code`가 없으면 렌더한 코드의 `textContent`를 복사하고 inline은 앞뒤 공백을 제거한다.
- 복사 성공의 기본 문구는 `Copied to clipboard`다. `copy`, `feedback`, `errorFeedback`, `feedbackTimeout`, `feedbackIcon`, `portalTooltip`, `tooltipPosition`, `tooltipAlignment`를 지원한다. single/multi의 `copyButtonDescription`, inline의 `copyLabel`, 읽기 영역의 `codeLabel`과 `aria-label` 재정의를 보존한다.
- `expanded`는 바인딩 가능하며 `showMoreLess`, `showMoreText`, `showLessText`, 접힘·펼침 각각의 최소·최대 행 수를 지원한다. 고정 원본의 행 수 계산은 16px 단위다. 펼침 최대값이 0이면 높이 제한을 없앤다. 콘텐츠 측정과 ResizeObserver로 더 보기 필요성을 갱신하고, 내용이 짧아지면 자동으로 접는다.
- `wrapText`, `hideCopyButton`, `disabled`, `light`, `skeleton`, 코드 `id`, `ref`와 `copyRef`를 지원한다. 숨긴 inline은 버튼 대신 텍스트 span을 사용한다. disabled는 복사·펼침 버튼과 코드 영역의 키보드 진입을 막는다. single/multi의 코드 영역은 읽기 전용이며 multi는 여러 줄임을 알린다.
- 가로 스크롤 가림과 multi의 위·아래 스크롤 가림을 유지하고 코드 영역에 포커스가 있으면 가림을 없앤다. RTL에서는 가로 가림 방향을 뒤집는다. 공개 `onexpand`·`oncollapse`, 복사 성공·오류, 복사 버튼 mouseenter·mouseleave를 콜백으로 전달한다. 원본처럼 single/multi의 `onclick`은 복사 버튼에서 발생한다.
- `CodeSnippetSkeleton`은 single과 multi, 네이티브 속성을 지원한다. 고정 원본의 runtime에서 inline은 빈 Skeleton 분기다. 후속 버전의 inline 전용 그림자와 행 수·문자 수 API를 임의로 섞지 않는다.

외형은 공식 웹 규격을 따른다. 이전 Svelte CSS의 inline border와 light 배경을 그대로 복제하지 않고 현재 원본의 border·모서리와 문맥 layer를 사용한다. `light` prop은 공개 계약에 남기되 v11의 문맥 layer를 별도 색으로 덮지 않는다. 별도 최대 너비·Skeleton 높이는 원본 추출값에 연결한다.

## 검증

`CodeSnippetPreview.svelte`와 `npm run test:browser -- code-snippet`으로 실제 Chromium의 390·768·1280px × white·g100에서 single·multi·inline, 행 수 제한과 제한 해제, 키보드 펼침, 바인딩·콜백, 짧은 내용으로 변경할 때의 자동 접힘, 스크롤 가림, 포커스, 자동 줄바꿈, 원문과 children의 별도 역할, 네이티브 텍스트 복사, 숨김·비활성·Skeleton과 참조를 확인했다. RTL·강제 색상·동작 줄이기와 문서 가로 넘침도 확인했다. 각 크기의 실제 렌더링 이미지를 검토했다.

`copy.test.mjs`는 행 수와 스크롤의 경계를, `copy-ssr.test.mjs`는 서버의 코드·읽기 전용 ARIA·초기 접힘·펼침 높이를 검증한다. 복사 lifecycle과 포털 관련 원본 문제의 재현·보정은 [CopyButton](copy-button.md#재현-후-보정한-원본-동작)에 기록한다. 화면 낭독기와 물리 기기 검증은 수행하지 않았다.

최신 Svelte의 `fullWidth`와 Skeleton `inline`·`chars`·`rows`는 별도 후속 범위다. 고정판 이식에 포함됐다고 기록하지 않는다.
