# ListBox

2026-12-14 [공식 웹 재검토](../audit-web-inputs.md)에 따라 포털 사용과 관계없이 일반 선택지는 필드 높이, 유동형은 64px, 유동형의 `condensed`는 40px을 쓴다.

2026-10-29에 [공식 Dropdown 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines)과 규격·접근성을 확인했다. 공개 계약은 고정 `carbon-components-svelte` **0.113.1**의 `ListBox`, `ListBoxField`, `ListBoxMenu`, `ListBoxMenuItem`, `ListBoxMenuIcon`, `ListBoxSelection`과 타입·내부 유틸, 외형은 `@carbon/styles` **1.118.0**의 ListBox·Fluid ListBox를 따른다.

ListBox는 [Dropdown](dropdown.md), [ComboBox](combo-box.md), MultiSelect가 조합하는 필드·메뉴·항목 부품이다. 이 여섯 부품 자체가 선택값과 열림을 자동으로 소유하지 않는다. 호출자는 상태, 필드와 메뉴의 연결, 실제 선택 가능 여부를 상위 입력의 계약에 맞게 연결한다.

## 전체 공개 계약

| 부품               | 공개 계약                                                                                                                                                                                                                              |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ListBox`          | `size`, `type="default\|inline"`, `open`, `light`, `disabled`, `invalid`·`invalidText`·`invalidId`, `warn`·`warnText`·`warnId`, `children`과 div 속성·이벤트. 기본 tabindex는 -1이다. 오류가 경고보다 우선한다.                        |
| `ListBoxField`     | `disabled`, `readonly`, 기본 `role="combobox"`, 기본 `tabindex="-1"`, `id`, 바인딩 가능한 버튼 `ref`, `children`과 버튼 속성·이벤트. `carbon:MultiSelect`의 `declareRef`에 실제 필드 ref를 등록한다.                                   |
| `ListBoxMenu`      | `id`, 바인딩 가능한 div `ref`, `portal`, `open`, `anchor`, `direction`, `align`, `portalHostClass`, `wrapOptions`, `highlightedId`, `highlightScroll`, `children`과 div 속성·이벤트. 메뉴 ID에는 `menu-`를 붙인다.                     |
| `ListBoxMenuItem`  | `active`, `highlighted`, `disabled`, `hasLeftIcon`, `hidden`, `id`, `children`과 div 속성·이벤트. 실제 텍스트가 잘리면 전체 title을 제공한다.                                                                                          |
| `ListBoxMenuIcon`  | `open`, `translateWithId("open"\|"close")`와 div 속성·이벤트. 모듈과 인스턴스의 `translationIds`를 제공한다.                                                                                                                           |
| `ListBoxSelection` | `selectionCount`, `disabled`, `readonly`, `translateWithId("clearAll"\|"clearSelection")`, 바인딩 가능한 div `ref`, `onclear`와 div 속성·이벤트. 모듈과 인스턴스의 `translationIds`를 제공하고 MultiSelect의 selection ref를 등록한다. |

고정 Svelte 원본의 여섯 독립 export를 같은 이름의 파일로 제공한다. React의 `ListBox.MenuIcon`과 `ListBox.Selection` 중첩 이름을 Svelte 공개 API로 추가하지 않는다.

## 원본의 요소와 이벤트

- 공용 Field의 `disabled`는 ARIA와 탭 순서에 적용하며 네이티브 버튼의 `disabled`로 바꾸지 않는다. 공용 MenuItem의 비활성도 ARIA와 외형이며 이벤트 콜백을 자동 차단하지 않는다. 선택 차단은 Dropdown·ComboBox·MultiSelect의 상위 로직이 맡는다.
- Root 클릭은 `preventDefault` 후 콜백을 호출한다. Root의 Escape는 콜백 후 전파를 멈추고, Field의 keydown은 전파를 먼저 멈춘다. 아이콘 클릭은 기본 동작을 취소한다. Selection의 클릭은 기본 동작과 전파를 막고 키보드는 전파를 막는다. 자식의 Svelte 이벤트가 부모의 네이티브 수정자에 가려지지 않도록 공개 `svelte/events.on`을 사용한다.
- `selectionCount`를 생략한 해제는 단일 선택 컨트롤이다. 0을 포함해 값을 지정하면 숫자 Tag와 해제 컨트롤 조합을 만든다. count 분기에는 원본처럼 나머지 바깥 속성을 전달하지 않는다. `clear`의 `CustomEvent.detail`은 원래 클릭 또는 키보드 이벤트다.
- 포털을 끈 메뉴는 `open=false`여도 원본처럼 DOM을 유지한다. 보이기와 열림은 조상 ListBox 조합이 결정한다. 포털 메뉴는 `open` 수명과 anchor·방향을 사용하며 필드에서 정한 크기와 상태를 유지한다.
- 줄바꿈으로 행을 다시 측정한 경우 새 높이를 반영한 다음 키보드로 강조한 행을 표시한다. 측정이 끝나기 전에 사용자가 스크롤하거나 목록을 닫으면 이전 이동 요청을 취소한다. 명시한 항목 높이가 0이면 이전 측정값을 재사용하지 않고 전체 목록을 표시한다.
- 강조 커서는 이전·현재 항목 두 노드만 갱신한다. 항목의 등록·해제·재등록, 선택과 현재 강조를 구분하고 목록 안에서만 스크롤한다. 클래스 조작으로 Svelte의 class 갱신을 덮어쓰지 않도록 공용 본체의 data 상태로 연결한다.

## 실제 본체 공유

공개 여섯 부품과 기존 Dropdown은 `ListBoxSurface`, `ListBoxFieldSurface`, `ListBoxMenuSurface`, `ListBoxMenuItemSurface`, `ListBoxMenuIconSurface`, `ListBoxSelectionControl`의 실제 네이티브 요소를 소비한다. 검색·다중 입력의 div 필드는 `ListBoxFieldContainer`를 공유한다. 래퍼 이름만 공유하고 별도 버튼·목록 DOM을 복제하지 않는다.

공용 원본과 호환 Dropdown의 네이티브 이벤트·ARIA·포털 계약 차이는 private Surface 옵션으로 구분한다. 서비스의 실제 선택·지우기·폼·키보드 동작을 공용 Field의 낮은 수준 계약으로 덮어쓰지 않는다. 드라이버별 계약은 [Dropdown](dropdown.md)에서 확인한다.

## 검증

`scripts/tests/list-box-ssr.test.mjs`는 실제 고정 Svelte와 여섯 부품 51개 상태, ComboBox·Skeleton 40개 상태를 비교한다. 네이티브 속성 덮어쓰기, ARIA 전용 비활성, count의 0·1·복수, 메뉴 DOM과 폼·snippet을 포함한다. 가상화 256개 벡터, 메뉴 측정·초기화, 끝 신호와 강조 커서도 원본과 대조한다.

`ListBoxPreview`와 `npm run test:browser -- list-box`로 390·768·1280px 각각의 white·g100에서 실제 Chromium 조작을 통과했다. 실제 DOM ref, 수정자 순서와 상위 전파, 0·1·복수 선택 해제와 ARIA 비활성 하위 이벤트, 강조·선택 커서의 등록·해제·재등록, 포털·줄바꿈·잘림 title, 제거 수명과 RTL·가로 넘침을 확인했다. 비활성 항목의 안쪽 글자색도 실제 원본 토큰과 대조했다. 페이지 오류와 console 경고·오류는 없었다.

이 결과는 낮은 수준 부품의 계약 검증이다. 실제 선택 차단과 입력·폼 동작은 [ComboBox](combo-box.md#검증)와 [Dropdown](dropdown.md#공용-listbox-본체와-ai-장식)의 조합 검증을 따른다.
