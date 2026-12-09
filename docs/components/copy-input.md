# CopyInput

`CopyInput.svelte`, `CopyInputSkeleton.svelte`, `FluidCopyInputSkeleton.svelte`는 `carbon-components-svelte` 0.113.1의 공개 계약을 이식한다. 값을 읽고 복사하는 공용 부품이다. 입력 외형은 [TextInput](text-input.md), 복사는 [CopyButton](copy-button.md), 공통 기준은 [기초 규격](../foundations.md)을 따른다.

## 확인한 원본

2026-10-28에 [Svelte CopyInput](https://svelte.carbondesignsystem.com/components/CopyInput)과 페이지 Markdown, [공식 Text input 접근성](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/accessibility), [공식 Code snippet 접근성](https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet/accessibility)을 확인했다. 실제 계약은 고정 CopyInput·두 Skeleton의 소스와 타입, CopyButton, field-status, Form 문맥을 대조했다. 외형은 고정 `@carbon/styles` 1.118.0의 text-input·fluid-text-input·copy-button 원본에 연결한다.

## 구현 계약

- 읽기 전용 입력의 `value`와 `ref`는 바인딩 가능하며 `id`, `name`과 네이티브 속성을 전달한다. 원본처럼 DOM 입력값은 외부 `value`로 갱신하고 폼 데이터에는 입력의 `name`으로 포함한다. disabled는 입력과 복사 버튼을 함께 비활성화한다.
- `type="text" | "password"`, `revealMode="focus" | "hover-focus"`, `selectOnFocus`를 지원한다. 기본 type은 text이며 revealMode가 없으면 password는 포커스에도 가려진다. 선택 옵션은 포커스에서 전체 값을 선택한다.
- `size="sm" | "xl"`과 기본 크기, `light`, `inline`, `fluid`, `labelText`, `hideLabel`, `helperText`, `labelChildren` snippet을 지원한다. inline이 Fluid보다 우선하며 FluidForm 문맥도 읽는다. Fluid에서는 원본처럼 일반 helper를 표시하거나 설명 ID로 연결하지 않는다.
- 복사 부품의 모든 피드백·오류·시간·아이콘·복사 함수·포털·위치·정렬 옵션을 전달한다. 기본 tooltip 정렬은 end다. wrapper의 클릭·마우스 이벤트, 입력의 focus·blur, 복사 성공·오류, 복사 버튼의 mouseenter·mouseleave를 전달한다.
- 일반 Skeleton의 `hideLabel`과 네이티브 속성, Fluid Skeleton의 네이티브 속성을 지원한다. 실제 TextInput Skeleton 구현을 공유하며 복사 아이콘을 따로 추가하지 않는 원본 구성을 유지한다.

## 원본의 보정과 남긴 한계

고정 원본의 inline helper는 입력의 `aria-describedby`에서 참조하는 ID가 DOM에 없었다. 원본을 실제 서버 렌더링해 누락을 확인했고, 이식 부품에는 일반 배치와 같은 helper ID를 연결했다. 이 차이는 `copy-ssr.test.mjs`에서 원본 누락과 이식 결과를 함께 검증한다.

고정판의 `hover-focus`는 disabled 입력의 hover도 노출 상태로 처리하고, 입력에서 복사 버튼으로 포인터를 옮기면 노출을 유지하지 않는다. 이 동작을 최신 문서의 규칙으로 덮지 않았다. 네이티브 form reset과 별도로 외부 value 바인딩을 초기화하는 기능도 고정판에는 없다. 이러한 한계와 후속 계약을 구분한다.

최신 Svelte의 `maskedValue`, `selectTextOnFocus` 이름, 추가 xs/md 크기, disabled 노출 방지와 복사 버튼 위의 노출 유지, 후속 Skeleton API는 별도 후속 범위다. 이 문서의 완료 범위에 포함하지 않는다.

## 검증

`CopyInputPreview.svelte`와 `npm run test:browser -- copy-input`으로 실제 Chromium의 390·768·1280px × white·g100에서 읽기 전용·기본 가림·focus/hover 노출·전체 선택, 복사 값·외부 값 변경, 입력·복사 버튼 크기, 네이티브 폼 제출과 disabled 제외, inline·Fluid 우선순위·FluidForm 문맥, 일반·inline helper 연결, 레이블 snippet·숨김, Skeleton·참조 해제를 확인했다. RTL·강제 색상·동작 줄이기와 문서 가로 넘침도 확인했다.

`copy-ssr.test.mjs`는 서버 HTML의 가림·읽기 전용·값·설명과 두 Skeleton을 확인한다. 복사 기능의 성공·실패·선택 복구·포털·수명은 [CopyButton 검증](copy-button.md#검증)을 공유한다. 화면 낭독기와 물리 기기의 직접 검증은 수행하지 않았다.
