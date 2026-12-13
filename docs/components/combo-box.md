# ComboBox

2026-12-14 [공식 웹 재검토](../audit-web-inputs.md)에 따라 포털 사용과 관계없이 일반 선택지는 필드 높이, 유동형은 64px, 유동형의 `condensed`는 40px을 쓴다.

2026-10-29에 [공식 Dropdown 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/accessibility)을 확인했다. 공개 속성과 동작은 고정 `carbon-components-svelte` **0.113.1**의 ComboBox·Skeleton 두 개와 타입·폼·가상 목록·탐색 유틸, 외형은 `@carbon/styles` **1.118.0**의 ComboBox·ListBox·Fluid 규격을 따른다. AI 장식은 고정 `@carbon/react` **1.118.0** 원본과 대조한다.

ComboBox는 목록을 검색하며 하나를 고르는 입력이다. 정해진 목록만 고르는 [Dropdown](dropdown.md), 여러 값을 고르는 MultiSelect와 값의 의미를 합치지 않는다. 공통 규격은 [기초](../foundations.md), 입력 순서는 [입력 흐름](../patterns.md)을 따른다.

## 전체 공개 계약

`ui/ComboBox.svelte`는 Svelte 5 구현이다. [ListBox의 실제 공용 본체](list-box.md)를 소비하고 Carbon Svelte 실행 의존성을 사용하지 않는다. 기본 선택 ID는 `undefined`, 검색어는 빈 문자열, 메뉴는 닫힘이다.

| 영역        | 제공하는 계약                                                                                                                                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 항목과 값   | `items`, `itemToString`, 바인딩 가능한 `selectedId`, `value`, `open`. ID는 원래 타입으로 비교한다. 검색어와 선택 ID는 별도 값이며 입력의 폼 값은 검색어다.                                                                                       |
| 외형        | `size`(`xs`, `sm`, `lg`, `xl`), `light`, `direction`, `fluid`, `condensed`, `wrapOptions`, `hideLabel`. 크기를 생략한 높이는 원본 중간 크기다. `carbon:Form`의 Fluid 문맥을 읽는다.                                                              |
| 설명과 상태 | `labelText`, `placeholder`, `helperText`, `invalid`·`invalidText`, `warn`·`warnText`, `disabled`, `readonly`. 오류가 경고보다 우선하며 비활성과 읽기 전용에서는 검증 표시를 숨긴다.                                                              |
| 검색        | `shouldFilterItem`, `filterMode="remove\|hide"`, `typeahead`, `autoHighlight="none\|first-match"`, `allowCustomValue`, `clearFilterOnOpen`, `selectTextOnFocus`. 기본 필터는 모든 항목을 보이며 typeahead만 켠 경우 기본 접두어 필터를 사용한다. |
| 해제와 안내 | `openOnClear`, `translateWithId`, `translateWithIdSelection`, `selectionClearedText`, `filterResultsText`. 마지막 두 속성은 해제와 검색 결과 수의 라이브 안내를 정한다.                                                                          |
| 요소와 폼   | `id`, `name`, 입력 `ref`, 목록 `listRef`, `portalMenu`와 추가 네이티브 입력 속성·이벤트. `ref`와 `listRef`는 바인딩할 수 있다. `class`는 입력에 전달한다.                                                                                        |
| 가상 목록   | `virtualize`의 자동·참·거짓과 `{ itemHeight, containerHeight, overscan, threshold, maxItems }`. 고정 높이와 `wrapOptions`의 실제 측정 경로를 제공한다.                                                                                           |
| 스니펫      | `children`, `icon`, `iconRight`는 `{ item, index, selected, highlighted }`를 받는다. `labelChildren`은 레이블, `decorator`·`slug`는 장식을 제공한다.                                                                                             |
| 이벤트      | `onselect(CustomEvent<{ selectedId, selectedItem }>)`, `onclose(CustomEvent<{ trigger }>)`, `onclear(CustomEvent<MouseEvent\|KeyboardEvent>)`, 네이티브 `onscroll`, `onscrollend(CustomEvent<{ scrollTop, scrollHeight, clientHeight }>)`.       |
| 메서드      | `clear({ focus?, open? })`. 기본은 선택과 검색어를 비우고 입력에 포커스를 보낸다. `focus:false`와 `open:true`를 지정할 수 있다.                                                                                                                  |

원본 슬롯과 이벤트를 Svelte 5 snippet과 콜백으로 옮겼다. 입력·포커스·키보드·붙여넣기 이벤트는 네이티브 이벤트다. 입력의 양방향 바인딩은 입력 콜백보다 먼저 갱신한다. 공용 ListBox의 네이티브 수정자와 자식의 이벤트 순서는 `svelte/events`의 공개 `on` API로 보존한다.

`ComboBoxSkeleton`은 중간 크기의 입력 모양과 네이티브 바깥 요소 속성을, `FluidComboBoxSkeleton`은 Fluid 레이블·값 막대 두 개와 네이티브 속성을 제공한다. 두 Fluid 목록 Skeleton은 원본 구조가 같아 실제 본체를 공유한다. 동작 줄이기와 강제 색상은 공통 Skeleton 규칙을 따른다.

## 원본 동작과 값의 소유

- 표시할 오류가 있으면 실제 입력에 `aria-invalid`를 지정하고, 오류 문구는 `aria-errormessage`로 연결한다. 고정 원본 대조에서 입력에 추가한 `aria-invalid`를 별도로 확인한다.
- 방향키는 강조 항목을 순환하고 Home·End는 처음과 마지막으로 이동한다. 비활성 항목도 탐색할 수 있지만 선택하지 않는다. Enter는 강조 항목을 선택하며 `allowCustomValue`는 목록 항목이 없는 입력을 유지하는 방식을 정한다.
- Escape·Tab·바깥 클릭·선택의 닫기 원인을 구분한다. `clearFilterOnOpen`은 열기 전 검색어를 보관하고 취소 경로에서 복원한다. `typeahead`는 기본 접두어 필터와 `aria-autocomplete=both`를 선택한다. 원본에는 DOM 접미 제안과 오른쪽 방향키·End 수용 분기가 있으나, 고정 원본을 현재 Svelte 5에서 실제 키 입력·입력 이벤트·동적 전환으로 실행하면 투영된 접미어가 유지되지 않는다. 이 실행 결과를 보존하며 정확히 일치하는 표시값의 Tab 선택과 구분해 검증한다.
- `filterMode="hide"`는 비가상 목록의 항목 DOM을 유지하며 필터에서 제외한 항목을 숨긴다. 가상 목록은 렌더링 범위를 사용한다. `autoHighlight="first-match"`는 일치 결과가 바뀔 때 첫 일치를 강조하며 매 키 입력에 현재 키보드 선택을 강제로 되돌리지 않는다.
- 고정 원본은 외부에서 바꾼 선택 ID도 선택 동기화 경로에서 `select`를 보낼 수 있다. Dropdown의 사용자 선택만 알리는 계약과 구분한다. `value`와 `selectedId`의 관계, AI 기준값과 수정 판정은 호출자가 소유한다.
- 검색 결과 수는 원본의 지연 안내를 사용하며 입력·닫기·제거 때 예약을 정리한다. 네이티브 소유 폼의 초기화는 실제 입력 기본값을 읽어 바인딩을 동기화한다. 고정 원본을 현재 Svelte 5로 실행하면 클라이언트 입력의 기본값은 빈 문자열이며, SSR의 초기 value 속성도 하이드레이션 때 바인딩이 제거한다. 최초 현재 값은 유지하고 이후 reset은 빈 기본값을 사용한다. 이 동작을 실제 원본과 strict hydration으로 대조하며 별도 초기값 정책으로 바꾸지 않는다.
- 가상 목록의 끝 신호는 브라우저의 스크롤 종료 이벤트가 아니라 추가 읽기를 위한 근접 끝 안내다. 실제 높이·항목 순서와 목록 축소를 반영하며, 키보드 이동은 목록 안만 스크롤한다.

메뉴는 공용 ListBox 메뉴와 FloatingPortal을 사용한다. 모달 문맥에서는 명시적으로 끄지 않은 포털을 자동으로 켠다. 기존 Dropdown의 네이티브 manual popover와 동일한 구현으로 교체하지 않으며, 두 계약은 같은 실제 목록·항목·아이콘 본체를 사용한다.

열린 상태에서 `disabled` 또는 `readonly`로 바뀌면 목록을 닫고 항목 선택을 차단한다. 이전 항목의 클릭으로 선택값이 바뀌지 않는다. 외부 상태 변경을 사용자 선택이나 취소 이벤트로 알리지 않는다.

## AI 장식

`slug`가 `decorator`보다 우선한다. 직접 AI 장식은 mini 크기를 사용하고 호출자의 `kind`, `disabled`, `revertActive`, 설명과 이벤트를 보존한다. 일반 요소·문자열·빈 snippet에는 AI 상태를 만들지 않는다. ComboBox 원본의 일반 장식 중립 span도 유지한다.

React의 직접 자식 부품 판별은 Svelte snippet에서 같은 방식으로 할 수 없다. 크기 문맥은 snippet 아래에서 렌더한 AI에도 mini를 적용한다. 따라서 일반 span으로 감싼 AI는 React 원본의 `lg`와 구분해 문서화한 프레임워크 차이다. AI가 자기 설명 안에서 렌더한 중첩 AI에는 이 크기 문맥을 이어 주지 않는다.

AI 그라데이션·아래 경계·상태 아이콘·구분선·선택 해제와 Fluid 위치는 고정 ListBox SCSS를 따른다. 원본 Fluid 선택자의 표기 차이 때문에 일반 decorator와 slug의 위치가 다른 사례도 실제 원본 결과를 기준으로 대조한다. 자동 AI 기준값 저장이나 되돌리기 값을 추가하지 않는다. `onrevertclick`에서 ID와 검색어를 복원하는 것은 호출자의 역할이다.

## 검증

`scripts/tests/list-box-ssr.test.mjs`는 실제 고정 Svelte를 실행해 ListBox 여섯 부품 51개와 ComboBox·snippet·Skeleton 40개 상태를 대조한다. 가상 범위 256개, 측정 메뉴의 크기·줄바꿈·재정렬·초기화와 강조 커서·끝 신호도 원본과 비교한다. `scripts/tests/dropdown-ai-ssr.test.mjs`는 두 목록의 AI 75개 상태를 실제 고정 React 결과와 비교하고 감싼 AI의 크기 차이를 별도로 판별한다.

`ComboBoxPreview`와 `npm run test:browser -- combo-box`로 실제 Chromium의 390·768·1280px 각각에서 white·g100을 조작했다. 방향키·Enter·Tab·Escape, 선택·검색어·열림과 외부 값, 네이티브 이벤트 순서·정규화·FormData, 소유 폼 변경과 초기화·취소, 필터·숨김 DOM 유지·복원, 모든 snippet·크기·상태·Fluid를 확인했다. 천 개 항목의 고정 높이·실측 가상 목록, 먼 선택·목록 축소·같은 배열 변경·끝 안내·가상화 끄기, 모달의 자동 포털과 제거 정리, RTL·가로 넘침·강제 색상·동작 줄이기도 통과했다. 페이지 오류와 console 경고·오류는 없었다.

`ComboBoxSourceReferencePreview`와 `combo-box-source-reference`는 같은 25개 조작을 고정 원본과 이식판에 각각 실행한다. 여섯 너비·테마 조합의 150개 쌍에서 선택·검색어·DOM 값·기본값·선택 범위·ARIA·포커스·네이티브 이벤트와 원본 이벤트 순서가 같았다. 별도 원본·이식판 SSR 화면은 같은 production 컴파일러로 생성한 후 `recover:false`로 하이드레이션해 두 경우 모두 초기 값과 후속 reset 동작을 대조했다.

`DropdownAIPreview`와 `dropdown-ai`는 같은 여섯 조합에서 실제 선택·검색과 호출자 소유 복원, 장식 변경 전후의 입력 DOM·FormData 유지, 설명·추가 행동·되돌리기와 키보드·비활성·읽기 전용·오류·Fluid·RTL·제거 수명을 통과했다. 고정 React의 75개 상태를 두 테마·두 방향으로 실행한 300개 정적 표면은 `dropdown-ai-static-reference.mjs --check`로 대조했다. 그라데이션·합성 배경·보이는 경계, 필드 여백·높이, AI·일반 장식·상태 아이콘·구분선의 실제 위치가 일치했다. 감싼 AI의 문서화한 크기 차이는 별도로 처리한다.

실제 인증·저장 API, 물리 기기와 화면 낭독기 검증은 포함하지 않는다. 저장소 전체 format·verify는 통합 결과에서 별도로 기록한다.
