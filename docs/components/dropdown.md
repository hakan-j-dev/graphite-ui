# Dropdown

2026-12-14 [공식 웹 재검토](../audit-web-inputs.md)에 따라 포털 사용과 관계없이 일반 선택지는 필드 높이, 유동형은 64px, 유동형의 `condensed`는 40px을 쓴다.

2026-10-28에 [공식 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/accessibility)과 [Svelte 문서](https://svelte.carbondesignsystem.com/components/Dropdown.md)를 확인했다. 온라인 문서와 고정 원본은 구분한다. 동작과 공개 계약은 `carbon-components-svelte` **0.113.1**의 `Dropdown`, `DropdownSkeleton`, `FluidDropdownSkeleton`, ListBox와 관련 유틸리티, 외형은 `@carbon/styles` **1.118.0**의 Dropdown·ListBox·Fluid Dropdown·Fluid ListBox SCSS를 기준으로 한다. 온라인 문서에 추가된 PageUp/PageDown 등 설치 버전에 없는 API를 기존 계약에 섞지 않는다.

공통 규격은 [기초](../foundations.md), 입력의 목적과 순서는 [입력 흐름](../patterns.md)을 따른다. Dropdown은 정해진 항목 하나를 고르는 부품이다. ComboBox와 MultiSelect는 각각 별도 컴포넌트이며 이 문서의 Dropdown 완료 범위로 세지 않는다.

## 구현과 전체 공개 계약

`ui/Dropdown.svelte`, `DropdownSkeleton.svelte`, `FluidDropdownSkeleton.svelte`, `dropdown-virtual.ts`는 실제 Svelte 5 구현이다. 기존 Carbon Svelte 컴포넌트와 CSS를 실행 의존성으로 사용하지 않는다. 화면의 사용 여부와 관계없이 아래 공개 계약을 제공한다.

| 영역        | 제공하는 계약                                                                                                                                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 항목과 값   | `items`, `itemToString`, 바인딩 가능한 `selectedId`. ID는 원래 타입으로 비교하며 문자열로 강제 변환하지 않는다. 항목의 `disabled`, `icon`을 유지한다.                                                                                      |
| 외형        | `type="default\|inline"`, `direction="bottom\|top"`, `align="start\|end"`, `size`, `light`, `fluid`, `condensed`, `wrapOptions`, `hideLabel`. `carbon:Form`의 `isFluid` 문맥을 읽고 inline에서는 Fluid를 끈다.                             |
| 상태와 설명 | `disabled`, `readonly`, `readonlyText`, `labelText`, `label`, `helperText`, `invalid`·`invalidText`, `warn`·`warnText`. 오류가 경고보다 우선하고 비활성·읽기 전용에서는 둘을 숨긴다. Inline·Fluid에서는 일반 도움말을 표시하지 않는다.     |
| 해제        | `clearable`, `clearSelectionText`, `selectionClearedText`, `openOnClear`, `translateWithIdSelection`. 선택이 있는 경우에만 해제 컨트롤과 단축키 설명을 제공한다.                                                                           |
| 열림과 위치 | 바인딩 가능한 `open`, `portalMenu`, `translateWithId`. 모달에서는 명시적으로 끄지 않은 포털을 자동으로 켠다.                                                                                                                               |
| 폼과 요소   | `id`, `name`, 바인딩 가능한 버튼 `ref`와 목록 `listRef`. 추가 네이티브 속성·이벤트는 바깥 래퍼에 전달하고 `aria-label`은 실제 combobox에도 전달한다.                                                                                       |
| 가상 목록   | `virtualize`의 자동·참·거짓과 `{ itemHeight, containerHeight, overscan, threshold, maxItems }`. 고정 높이와 `wrapOptions`의 실제 높이 측정 경로를 제공한다.                                                                                |
| 스니펫      | 원본 슬롯을 `children`, `icon`, `iconRight`, `labelChildren`으로 제공한다. 앞의 세 스니펫에는 `{ item, index, selected, highlighted }`를 전달한다. 오른쪽 스니펫은 기본 선택 체크 표시를 대체한다.                                         |
| 이벤트      | `onselect(CustomEvent<{ selectedId, selectedItem }>)`, `onclose(CustomEvent<{ trigger }>)`, `onclear(CustomEvent<MouseEvent\|KeyboardEvent>)`, 네이티브 `onscroll`, `onscrollend(CustomEvent<{ scrollTop, scrollHeight, clientHeight }>)`. |
| 메서드      | 컴포넌트 참조의 `clear({ focus?, open? })`. 기본은 해제하고 필드로 포커스를 보내며, `focus:false`로 현재 포커스를 보존하고 `open:true`로 다시 열 수 있다.                                                                                  |

`DropdownSkeleton`은 `inline`과 바깥 요소의 네이티브 속성·마우스 이벤트를 제공한다. `FluidDropdownSkeleton`은 Fluid 높이 안의 레이블·값 막대 두 개와 바깥 요소의 속성·이벤트를 제공한다. 원본 전용 키프레임을 공통 `animateSkeleton`으로 재생하며 동작 줄이기와 강제 색상을 따른다. 로딩 모양에 입력용 탭 정지를 만들지 않는다.

## 원본 동작

- 필드에 포커스를 유지하고 `aria-activedescendant`로 강조 항목을 알린다. Enter와 Space로 열거나 선택한다. 방향키는 양 끝에서 순환하며 **비활성 항목에도 도달**해 존재를 알 수 있다. 비활성 항목을 Enter로 선택하면 값이 바뀌지 않고 메뉴가 유지된다. 이는 이전 축소 구현의 비활성 항목 건너뛰기를 원본 계약으로 복구한 것이다.
- Home·End는 닫혀 있을 때도 메뉴를 열고 처음·마지막 항목으로 이동한다. Alt+아래는 강조를 추가 이동하지 않고 열고, Alt+위는 선택하지 않고 닫는다. 문자 입력은 표시 문자열에서 현재 항목 다음의 활성 일치 항목을 찾으며 연속 입력을 접두어로 누적한다.
- Escape·Tab과 Alt+위는 `close`의 `escape-key`, 바깥 클릭은 `outside-click`, 새 값 선택은 `select`를 알린다. 열린 목록에서 Escape를 누르면 목록만 닫힌다. 같은 항목 재선택이나 트리거 재클릭은 조용히 닫힌다. 포인터 강조 뒤 Enter로 임의 항목을 확정하지 않는 원본 구분을 유지한다.
- `select`는 실제 새 항목 선택 때 한 번 발생한다. 외부 값 변경, 같은 값 재선택과 해제에서는 발생하지 않는다. 고정 원본의 `clear` 이벤트는 해제 컨트롤의 클릭·키 입력에서 발생하며 필드의 Delete/Backspace와 프로그램의 `clear()`는 선택·닫기·clear 이벤트를 만들지 않는다. 해제 라이브 영역은 모든 해제 경로에서 갱신된다.
- 숨긴 폼 값은 선택 ID이며 미선택·선택된 비활성 항목은 빈 값이다. 전체 비활성에서는 폼 제출에서 빠진다. 화면에 숨긴 레이블도 필드 이름으로 연결되고 설명 ID는 실제 표시한 메시지를 참조한다.
- 목록 100개 초과는 기본 가상화 후보이며 설정한 임계값에서 실제 렌더링 범위를 결정한다. 가상 목록은 현재 렌더링한 강조 항목만 `aria-activedescendant`로 참조한다. 줄바꿈 목록은 ResizeObserver로 높이를 측정하고 누적 높이와 현재 읽던 위치를 보정한다. 키보드 이동과 처음 열 때의 선택값은 목록 내부만 스크롤한다. 목록이 짧아지면 이전 범위를 그대로 남기지 않는다.
- `scrollend`는 브라우저의 스크롤 정지 이벤트가 아니다. 넘치는 목록의 끝에 가까워졌을 때 한 번 알리는 추가 읽기 신호이며 끝에서 벗어나거나 항목이 추가되면 다시 알릴 수 있다.
- Fluid의 긴 레이블은 가로 스크롤로 전체 내용을 읽을 수 있다. 줄임 표시된 일반 메뉴 문구는 전체 `title`을 제공한다. 메뉴 아이콘의 열기·닫기 번역은 SVG의 접근성 이름에도 반영하고, 호출자가 제공한 아이콘 스니펫의 의미를 일괄 숨기지 않는다.

## Svelte 연결과 호환 API

원본 슬롯·이벤트는 Svelte 5 snippet과 콜백으로 옮겼다. 호환 콜백 `onchange(value)`는 새 항목 선택 때 함께 호출한다. 기존 폼 크기 문맥의 `md`·`lg`, 명시적 `md`, `xl`의 `lg` 대응을 유지한다. 크기를 지정하지 않으면 독립 입력은 웹 중간 크기 40px을 쓴다. 자리표시자는 호출자가 준 `label`만 표시한다. 이름이 없는 필드의 접근 가능한 이름은 목록과 같은 `Choose an item`이다. `selectedId` 기본값은 원본의 `undefined`로 복구했으며 문자열 ID를 명시한 기존 사용처의 바인딩은 유지한다.

포털의 실제 DOM 이동은 네이티브 manual popover로 대응한다. 조상에 잘리지 않는 최상위 표시, 모달 안의 포함 관계, 필드 폭, 방향·정렬, 화면 경계 반전과 스크롤·크기 변경 추적은 Floating UI로 처리한다. 닫을 때 관찰자를 정리한다. 해제 컨트롤은 combobox 버튼 안에 또 다른 상호작용 요소를 중첩하지 않도록 형제 네이티브 버튼으로 둔다. 탭 순서와 원본 이벤트·포커스 계약은 동일하다. 읽기 전용·비활성으로 바뀌면 열린 메뉴를 닫아 이전 조작이 남지 않게 한다.

CSS `zoom`이 적용된 경우에는 기준 필드와 화면 경계의 좌표를 메뉴의 배율에 맞춰 계산한다. 배율을 바꿔도 메뉴가 필드와 같은 폭으로 열리고 화면 경계에 따라 방향을 전환한다.

외형과 상태는 Tailwind 클래스에 둔다. ListBox 항목의 글자는 원본의 `body-compact-01` 뒤에 적용되는 1rem 행간을 별도 생성 역할 `type-list-box-option`으로 연결한다. 공통 글자 역할을 재정의하지 않는다. 메시지의 실제 높이 전환과 긴 문구의 전체 표시, 보이는 스크롤바는 패키지의 공통 규칙을 유지한다.

## 검증

검증 화면은 `preview/DropdownPreview.svelte`, 반복 가능한 조작은 `scripts/component-tests/dropdown.mjs`다. 실행 중인 공통 미리보기에서 `npm run test:browser -- dropdown`으로 반복한다. 이동 변환이 적용된 모달에서 1배와 1.25배의 Dropdown·ComboBox 메뉴가 기준 필드에 맞고 화면 안에 놓이는지도 확인한다.

2026-10-28 실제 Chromium에서 390·768·1280px 각각의 white·g100 테마를 조작했다. 비활성 항목 발견·선택 차단, 같은 값 재선택, Enter·Space·Home·End·Alt 방향키·Tab·Escape·문자 검색, 외부 값·열림 바인딩, 해제 컨트롤·메서드와 포커스, 폼 값, 모든 크기, 읽기 전용·비활성·오류·경고, Fluid·condensed와 모달 자동 포털을 확인했다. 천 개 항목의 실제 DOM 가상화, 먼 선택값 표시, 마지막 항목 선택, 목록 축소, 근접 끝 신호, 줄바꿈 실측과 가상화 끄기도 통과했다. RTL·강제 색상·동작 줄이기에서 선택과 skeleton 정지를 확인했으며 검사 중 페이지 오류는 없었다.

같은 날 공개 타입과 ListBox 내부 구현을 독립 대조해 다음 누락을 보완했다. 보완 사례를 포함한 여섯 너비·테마 조합과 RTL·강제 색상·동작 줄이기 회귀 검증을 다시 통과했으며 페이지 오류는 없었다.

- 선택 없이 연 목록에서 ArrowUp을 누르면 마지막 항목으로 이동한다. 일치하는 문자 검색 결과가 없어도 기존 포인터 강조를 키보드 강조로 전환하는 원본의 분기를 유지한다.
- 부모가 같은 Svelte 5 배열을 `push`·`splice`해도 끝 신호를 다시 활성화하고 범위를 벗어난 강조를 비운다. 항목 키·순서 변경 때 실측 캐시를 비우고 현재 행을 다시 측정한다. 닫을 때 취소한 측정 프레임을 다음 열기에 남기지 않는다.
- 선택된 행과 현재 키보드 행의 원본 강조, 잘린 문구의 실제 텍스트 폭에 따른 `title`, 아이콘 스니펫의 접근성 이름, 메뉴 아이콘 번역을 복구했다. 비활성 항목과 메뉴 아이콘 클릭의 전파 중단도 원본대로 유지한다.
- Fluid 레이블의 실제 가로 스크롤, Fluid Skeleton 두 막대의 위치·높이·이벤트·동작 줄이기를 확인했다. 일반 Fluid 행의 바깥 높이와 안쪽 내용 높이는 고정 v11 SCSS가 서로 다르므로 별도 임의 규격으로 합치지 않는다.

부분 ESLint와 Svelte 진단에서 이 파일들의 오류·경고는 없었다. 저장소 전체 format·verify는 통합 결과에서 별도로 기록한다. 이 결과는 실제 업무 저장 API, 물리 기기 터치와 화면 낭독기 검증을 포함하지 않는다.

## 공용 ListBox 본체와 AI 장식

2026-10-29에 같은 공식 지침을 다시 확인하고 [ListBox 여섯 부품](list-box.md), [ComboBox](combo-box.md)를 고정 원본 전체 계약으로 이식했다. 기존 Dropdown의 버튼·메뉴·항목·아이콘·선택 해제는 이 부품의 private Surface와 실제 네이티브 본체를 공유한다. 낮은 수준의 공용 Field와 기존 Dropdown의 이벤트 수정자·native disabled·ARIA 차이는 private 옵션으로 구분하고, 기존 해제 버튼의 형제 구조와 manual popover, 가상 목록·바인딩·폼·업무 동작을 유지한다.

`decorator`와 `slug` snippet을 제공하며 `slug`가 우선한다. 고정 `@carbon/react` **1.118.0**의 Dropdown·ComboBox와 ListBox SCSS를 직접 대조했다. AI는 mini 크기로 정규화하고 호출자의 종류·비활성·되돌리기·설명과 이벤트를 유지한다. AI 표면의 그라데이션, 상태 아이콘과 구분선, inline·Fluid 위치를 원본 토큰으로 연결한다. 일반 요소·문자열·빈 snippet은 AI 상태로 세지 않는다.

Svelte snippet의 크기 문맥은 감싼 AI 하위에도 적용되므로 React가 직접 자식으로 판별하지 않아 원래 `lg`를 유지하는 사례와 크기가 다르다. 이 프레임워크 차이는 별도 검증한다. AI 기준 선택과 현재 선택의 비교, `onrevertclick`에서 기준 ID를 복원하는 로직은 호출자가 소유한다. 공용 Dropdown이 새 기준값·수정 이력이나 자동 되돌리기를 만들지 않는다. 고정 Svelte의 `clearable`과 AI를 함께 쓸 때는 긴 선택 표시가 두 행동을 가리지 않도록 필요한 여백을 확보한다.

`scripts/tests/dropdown-ai-ssr.test.mjs`는 두 목록의 75개 최초 장식 상태를 실제 고정 React 결과와 대조한다. `DropdownAIReferencePreview`와 `dropdown-ai-static-reference.mjs --check`는 두 테마·두 방향의 300개 실제 표면에서 그라데이션·합성 배경·보이는 경계, 필드 여백·높이, AI·일반 장식·상태 아이콘·구분선의 위치가 일치하는 것을 확인했다.

`DropdownAIPreview`와 `dropdown-ai`는 390·768·1280px 각각의 white·g100에서 실제 선택·검색, 호출자 소유 설명·추가 행동·되돌리기, 장식 변경 전후의 실제 입력과 폼 값 유지, 키보드·읽기 전용·비활성·오류·Fluid·RTL·제거 수명을 통과했다. 긴 선택 표시에서 AI·선택 해제와 텍스트 공간이 겹치지 않는 것도 확인했다. 같은 여섯 조합에서 기존 `dropdown` 전체 조작·가상화·포털 회귀를 다시 통과했으며 RTL·강제 색상·동작 줄이기를 확인했다. 페이지 오류와 console 경고·오류는 없었다.

`DropdownServicePreview`와 `dropdown-service`는 같은 여섯 조합에서 실제 `DeliveryFields`와 `DeliveryAreas`를 예시 데이터로 조작했다. OrderForm의 큰 입력 문맥, 기존 사용 불가 담당자 보존·선택 차단, 동명이인과 긴 표시명, 미지정·활성 기사 없음·자체 배송 전환, 오류·비활성을 확인했다. 실제 담당지역의 선택·편집 모달·최상위 목록·담당자 변경·미지정·취소와 포커스 복귀, 취소 뒤 기존 값과 선택 유지, RTL·가로 넘침도 통과했다. 페이지 오류와 console 경고·오류, API 요청은 없었으며 저장은 실행하지 않았다.
