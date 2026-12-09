# CopyButton

`CopyButton.svelte`는 `carbon-components-svelte` 0.113.1의 복사 버튼 전체 공개 계약을 Svelte 5 콜백과 바인딩으로 이식한다. 공통 토큰·모션·표기 기준은 [기초 규격](../foundations.md), 전체 진행은 [이식 목록](../component-parity.md)을 따른다.

## 확인한 원본

2026-10-28에 [공식 Code snippet 접근성](https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet/accessibility), [공식 규격](https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet/specifications), [Svelte CopyButton](https://svelte.carbondesignsystem.com/components/CopyButton)과 해당 페이지의 Markdown을 확인했다. 실제 계약은 고정 패키지의 `CopyButton.svelte`, 타입 선언, `copy-text.js`, `copy-feedback.js`, `tooltip-handoff.js`, 포털 의존성을 대조했다. 외형은 고정 `@carbon/styles` 1.118.0의 copy-button·code-snippet·tooltip 원본을 따르며, 필요한 별도 값은 `references/carbon-reference/copy-rules.mjs`에서 추출한다.

## 구현 계약

- `text`와 `copy`를 전달하며 동기·비동기 복사를 모두 기다린다. 기본 `copy`는 Clipboard API를 먼저 사용하고 API 부재·거절 시 `execCommand("copy")`를 시도한다. 둘 다 실패하면 오류를 전달한다. 기본 복사에서 `text`가 없으면 복사를 실행하지 않고 피드백만 표시한다.
- `feedback`, `errorFeedback`, `feedbackTimeout`, `feedbackIcon`, `iconDescription`, `kind="primary" | "ghost"`, `size="sm" | "md" | "lg" | "xl"`, `ref`와 네이티브 버튼 속성을 지원한다. 기본값은 고정 원본과 같으며 대기 중에는 `aria-busy`, 알림에는 `aria-live`를 유지한다.
- `portalTooltip` 기본값은 `true`다. 명시적으로 `false`이며 bottom/center인 경우에만 인라인 피드백을 사용한다. 다른 위치·정렬은 포털 피드백을 사용하며 hover/focus 설명과 같은 표면에서 문구를 바꾼다. 인접 아이콘 버튼과 설명을 공유하는 지연·포커스 전환을 유지한다.
- 복사가 진행되거나 피드백이 표시되는 동안 중복 실행을 막는다. 포털은 지정 시간이 지나면 닫고, 인라인은 fade-out 종료 후 상태를 초기화한다. `oncopy`는 `CustomEvent<null>`, `oncopyerror`는 원래 오류를 담은 `CustomEvent<{ error }>`다. 네이티브 클릭·포커스·마우스 이벤트도 전달한다.
- 인라인 모션은 Carbon 모션 API와 Web Animations API로 실행한다. 본문과 caret의 `animationstart`, `animationend`, `animationcancel`을 네이티브 `AnimationEvent`로 전달하며 caret은 `pseudoElement="::before"`를 유지한다. 동작 줄이기에서는 실제 보간 없이 시작·종료를 알리고 닫기 상태를 정상 완료한다.

## 재현 후 보정한 원본 동작

고정 원본 helper에서 비동기 복사를 시작한 뒤 `dismiss()` 또는 `cleanup()`을 호출하고 Promise를 완료하면 피드백이 다시 열리는 것을 재현했다. 이식 helper는 실행 세대와 파괴 상태를 확인해 닫힌 대화상자·파괴된 부품에 늦은 결과가 피드백을 다시 열지 않도록 했다. 새 복사 결과를 이전 요청이 덮는 경우도 막는다.

실제 Chromium에서 원본의 `execCommand` 폴백은 성공·실패 모두 기존 입력 대신 `body`에 포커스를 남겼다. 이식 helper는 기존 포커스와 입력 선택 방향·문서 선택을 복구한다. 문서 Range를 복구하면서 입력 선택이 접히는 브라우저 동작도 재현해 입력 선택을 마지막에 복구한다. 임시 textarea는 성공·실패 모두 제거한다.

원본 CopyButton 두 개를 세로로 배치하면 열린 설명의 안쪽은 `pointer-events:none`이지만 바깥 포털은 `auto`여서 다음 버튼 클릭을 가로챘다. 원본의 다음 버튼 중심에서 `elementFromPoint()`가 바깥 포털을 반환하는 것으로 확인했다. 공용 `PortalTooltip` 외곽도 포인터를 통과시키도록 보정했다. Definition 내용의 `pointer-events:auto`와 실제 내부 조작은 유지한다.

## 검증

`CopyButtonPreview.svelte`와 `npm run test:browser -- copy-button`으로 실제 Chromium의 390·768·1280px × white·g100에서 크기·종류, 키보드 실행, 지연 복사·중복 방지, 성공·실패와 원래 오류, 피드백 아이콘, 인라인·포털 전환, 위치 재정의, 비활성, 참조 해제, Modal 닫힘과 파괴 후 결과를 확인했다. Clipboard API 성공과 거절 뒤 폴백 성공·실패는 브라우저 API를 통제해 각 경로를 실행했다. 운영체제 클립보드 권한 화면의 수동 확인을 대신하지 않는다.

인라인 시작·종료·caret 이벤트, 실행 중 파괴에 따른 취소와 파괴 뒤 이벤트 부재, 폴백의 입력 선택·방향·문서 선택 복구, 포털 아래 버튼 클릭과 Definition 내부 조작을 확인했다. RTL, 강제 색상, 동작 줄이기도 확인했다. `copy.test.mjs`는 비동기 세대·오류·중복·종료 경계를, `copy-ssr.test.mjs`는 서버 HTML을 검증한다. 물리 기기와 화면 낭독기 확인은 수행하지 않았다.

최신 Svelte 문서의 Escape로 설명 닫기와 TooltipGroup 통합은 고정판 이후 범위다. 이 문서의 완료 범위에 포함하지 않으며 [전체 이식](../component-parity.md)에서 후속 범위로 관리한다.
