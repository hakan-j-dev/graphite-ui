# 메뉴(Menu, OverflowMenu, MenuButton, ComboButton)

메뉴는 자주 쓰지 않는 행동이나 현재 대상에 관한 작업을 모아 둔다. 폼 값을 고르는 입력은 Dropdown, 복잡한 입력 묶음은 Popover를 사용한다. 오른쪽 클릭 메뉴는 [ContextMenu](context-menu.md)에 별도로 정리한다. 공통 규격과 검증은 [디자인 시스템](../README.md), 패널과 포커스 판단은 [패턴](../patterns.md)을 따른다.

`Menu`와 `OverflowMenu`는 포털에서 위아래로 열릴 때 화면 양쪽 경계 안으로 메뉴 위치를 조정한다. 좁은 표의 오른쪽 끝에서도 별도 좌표 계산 없이 사용할 수 있다.

비활성 `OverflowMenuItem` 링크는 `href`를 제거해 보조 클릭으로도 이동하지 않는다.

## 원본과 이식 범위

2026-10-29에 Carbon 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/menu/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/menu/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/menu/accessibility)을 직접 확인했다. 동작과 공개 계약은 설치된 `carbon-components-svelte` 0.113.1의 Menu·MenuItem·MenuItemGroup·MenuItemRadioGroup·MenuDivider·OverflowMenu·OverflowMenuItem·MenuButton·ComboButton 소스와 타입을 대조했다. 외형은 고정한 `@carbon/styles` 1.118.0의 menu·overflow-menu·menu-button·combo-button SCSS를 따른다.

메뉴 버튼의 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/menu-buttons/guidelines)와 [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/menu-buttons/accessibility)도 같은 날 직접 확인했다. 온라인의 새 OverflowMenu feature flag와 고정 Svelte API는 버전을 구분한다.

위 9개 부품은 Svelte 5와 Tailwind로 구현했다. 기본 슬롯과 이름 있는 슬롯은 snippet으로, 이벤트는 네이티브 콜백이나 원본 의미의 `CustomEvent`로 제공한다. 원본 저작권과 Apache-2.0 라이선스를 코드에 표시했다.

고정 Svelte가 사용하는 이전 CSS와 현재 고정 스타일의 구조·수치는 같지 않다. 메뉴의 역할·선택·닫기 계약은 Svelte 원본을 유지하고, 너비·행 높이·색상과 모션은 현재 고정 스타일에 연결한다. 메뉴의 최소·최대 너비, 아이콘 메뉴와 메뉴 버튼의 최소 너비, 그림자, 콤보 사이 간격과 더보기 연결부 치수는 원본에서 추출한 component property를 사용한다. 화면에서 기초 토큰을 재정의하지 않는다.

## 메뉴 본체와 항목

| 부품                 | 공개 계약                                                                                                                                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Menu`               | `anchor`, `direction`, `bind:open`, `bind:ref`, `labelText`, `size`, `maxHeight`, `target`, `intrinsicWidth`, `intrinsicAlign`, `zIndex`, 상하·좌우 간격과 정렬 보정, 네이티브 ul 속성·이벤트, `onopen`, `onclose` |
| `MenuItem`           | `kind`, `disabled`, `icon`, `labelText`, `shortcutText`, `bind:selected`, `selectable`, `id`, `bind:ref`, 라벨·내용·단축키 snippet과 네이티브 li 속성·이벤트                                                       |
| `MenuItemGroup`      | `bind:selectedIds`, `labelText`, `children`                                                                                                                                                                        |
| `MenuItemRadioGroup` | `bind:selectedId`, `labelText`, `children`                                                                                                                                                                         |
| `MenuDivider`        | 원본의 `separator` 역할과 구분선                                                                                                                                                                                   |

Menu의 기본 크기는 `sm`이며 `xs`·`sm`·`md`·`lg`를 제공한다. 각 항목의 행 높이는 가장 가까운 메뉴가 정한다. 아이콘이나 체크 표시가 있는 형제 항목을 등록해 같은 메뉴의 모든 라벨 정렬을 맞춘다. 단축키 문구는 표시만 하며 실제 단축키를 새로 등록하지 않는다. `shortcutText`는 문자열 또는 같은 이름의 snippet을 받고, `shortcutChildren` 별칭도 제공한다.

`MenuItem`에 `labelText`와 `children`을 함께 주면 하위 메뉴가 된다. 라벨은 `labelChildren`으로 바꿀 수 있고 기본 내용 snippet은 하위 항목을 담는다. 하위 메뉴는 지연된 호버 의도와 클릭·키보드 열기를 제공하며 포털 위에서 부모 메뉴와 연계한다.

선택 가능한 항목은 `menuitemcheckbox`, 라디오 그룹은 `menuitemradio`와 `aria-checked`를 제공한다. `selected`로 한 번 선택된 독립 항목은 해제해도 checkbox 역할을 유지한다. 그룹의 값은 열기·닫기와 재생성 뒤에도 호출자가 바인딩한 값으로 복구하며 초기 `selected`가 이후 선택을 덮어쓰지 않는다.

항목의 `onclick`은 원본처럼 취소 가능한 `CustomEvent<MouseEvent | KeyboardEvent>`다. 선택을 먼저 갱신하고 콜백을 호출한다. 바깥 CustomEvent에 `preventDefault()`를 호출하면 메뉴 닫기만 취소하며 선택은 유지한다. Menu의 `onclose`는 `escape-key`, `outside-click`, `select`를 구분한다.

## 더보기 메뉴

`OverflowMenu`는 `bind:open`, `size`(`xs`·`sm`·기본·`xl`), `direction`, `light`, `disabled`, `flipped`, `maxHeight`, `menuOptionsClass`, `icon`, `iconClass`, `iconDescription`, `id`, `bind:buttonRef`, `bind:menuRef`, `portalMenu`와 사용자 트리거 `menu` snippet을 제공한다. 크기 이름은 고정 Svelte를 유지하면서 현재 스타일의 네 행 높이에 연결한다.

`OverflowMenuItem`은 문자열이나 내용 snippet, 앞·뒤 아이콘, `href`·`target`·`rel`, `primaryFocus`, `disabled`, `hasDivider`, `danger`, `requireTitle`, `id`, `bind:ref`와 이벤트를 제공한다. `iconChildren`·`iconRightChildren`은 원본 아이콘 슬롯에 대응한다. 외부 새 창 링크는 `rel`을 명시하지 않았을 때 원본의 `noopener noreferrer`를 사용한다. 일반 항목은 네이티브 button이고 이동은 네이티브 a를 유지한다.

더보기의 `onclose`는 취소 가능한 CustomEvent이며 `toggle`, `escape-key`, `outside-click`, `item-select`를 구분한다. 항목 선택에는 인덱스와 텍스트도 담는다. `OverflowMenuItem.onclick`도 취소 가능한 CustomEvent다. `event.detail`은 원래 클릭이며 링크의 기본 이동을 조절할 때 사용한다. 일반 메뉴 항목의 취소 계약과 혼동하지 않는다.

포털을 명시하지 않으면 원본처럼 Modal 안에서 자동으로 포털을 사용한다. 일반 영역은 트리거와 같은 배치 문맥에 실제 위치를 측정해 표시한다. Breadcrumb 문맥의 가로 아이콘과 좌표 보정도 유지한다. 선택·비활성·위험·구분선과 밝은 변형, 트리거와 메뉴 사이 연결부는 고정 스타일을 따른다.

## 메뉴 버튼과 콤보 버튼

`MenuButton`은 `labelText`, `iconOnly`, `icon`, `iconDescription`, `kind`(`primary`·`tertiary`·`ghost`), `size`, `disabled`, `direction`, `intrinsicAlign`, `maxHeight`, `bind:open`, `bind:ref`, `labelChildren`, 내용 snippet과 트리거의 네이티브 속성·이벤트를 제공한다. 일반 버튼은 공용 Button과 Menu를 조합하고 아이콘형은 원본의 ghost 트리거를 사용한다.

`ComboButton`은 주 행동과 메뉴 트리거를 나눈다. `labelText`, `disabled`, `loading`, `loadingDescription`, `size`, `direction`, `intrinsicAlign`, `bind:open`, `iconDescription`, `tooltipPosition`, `tooltipAlignment`, `bind:ref`, 주 행동 라벨과 메뉴 내용 snippet을 제공한다. 주 행동이 처리 중이어도 메뉴 트리거는 계속 사용할 수 있다. 전체 비활성은 두 버튼을 함께 막는다.

두 버튼 컴포넌트의 메뉴 트리거는 메뉴가 열려 있는 동안에만 `aria-controls`로 메뉴의 고유 ID를 참조한다. ComboButton에서 호출자가 지정한 `aria-label`은 주 행동 버튼의 접근성 이름이 된다.

주 행동의 이벤트와 트리거 이벤트를 구분한다. 원본 `click:trigger` 등은 `onclicktrigger`, `onmousedowntrigger`, `onfocustrigger`, `onblurtrigger`, `onmouseovertrigger`, `onmouseentertrigger`, `onmouseleavetrigger`로 받으며 이벤트 이름과 detail을 유지한 CustomEvent를 전달한다. 버튼의 caret 회전은 고정 Carbon 모션을 사용하고 동작 줄이기에서는 즉시 반영한다. 마우스로 열린 메뉴를 다시 눌러 닫으면 원본처럼 트리거 포커스를 해제한다.

고정 Svelte는 `xs` 버튼 조합도 제공하므로 그 API를 유지한다. 공식 가이드의 일반 메뉴 버튼은 `sm` 이상을 권장하며 이 권장과 고정판 API의 지원 범위를 구분한다.

## 키보드와 포커스

- Menu가 열리면 첫 활성 항목에 포커스를 보낸다. 항목이 없으면 메뉴 자체에 둔다. 위·아래 화살표와 Home·End, 첫 글자 검색을 제공하며 비활성 항목은 건너뛴다. 일반 Menu의 양 끝에서는 멈추고 OverflowMenu는 원본처럼 순환한다.
- Menu에서 Escape를 누르면 메뉴를 닫고 anchor에 포커스를 돌린다. Tab·Shift+Tab은 현재 항목에서 브라우저의 순차 포커스 이동을 허용한 뒤 메뉴를 닫는다. 두 키는 기존 닫기 이벤트의 `escape-key` 값을 유지한다. 하위 메뉴는 Enter·Space·오른쪽 화살표로 열며 왼쪽 화살표는 현재 단계만 닫고 부모 항목에 포커스를 돌린다. 하위 항목 실행은 부모까지 닫는다.
- MenuButton·ComboButton·OverflowMenu는 열린 상태에서 호출자가 트리거를 비활성으로 바꾸면 메뉴도 닫는다. 비활성 상태에서는 이전 메뉴의 작업을 실행할 수 없다.
- OverflowMenu는 활성 상태인 `primaryFocus` 항목을 먼저 선택하고, 없으면 첫 활성 항목에 포커스를 둔다. Escape·Tab으로 닫으면 트리거로 돌아간다. 키보드로 항목을 선택한 뒤에도 IBM React 1.118.0의 OverflowMenu처럼 트리거로 돌아간다. 고정 Svelte와 달리 표 필터를 적용한 뒤 다음 열로 계속 이동할 수 있다. 선택이나 닫기가 취소되거나 콜백이 다른 곳으로 포커스를 옮기면 그대로 둔다. `maxHeight`는 항목 목록의 스크롤 높이를 제한하며 트리거 연결부는 목록 바깥에 표시한다.
- 포털 하위 메뉴를 바깥 클릭으로 오인하지 않는다. 바깥 클릭은 새로 선택한 대상의 포커스를 유지한다. 스크롤 메뉴의 항목 이동은 메뉴 내부만 스크롤해 문서가 뛰지 않게 한다.
- 항목 텍스트는 말줄임과 title을 제공하며 disabled·danger·선택 상태는 역할과 토큰으로 알린다. 방향키의 RTL 동작도 고정 Svelte의 순서 계약을 유지한다.

## 고정 원본의 좁은 화면 한계

`OriginalMenuPreview`는 설치된 Svelte 원본과 원본 CSS를 직접 불러와 위치를 대조한다. 390px 화면에서 긴 항목 때문에 부모 메뉴가 288px로 넓어지면 양쪽 모두 하위 메뉴를 수용할 공간이 부족할 수 있다. 원본은 더 넓은 쪽으로 방향을 선택하지만 이 경우의 위치를 화면 가장자리로 제한하지 않는다. 실제 원본에서 부모의 오른쪽이 304px, 하위 메뉴의 오른쪽이 512px가 되는 것을 확인했다. 수정 전 Graphite에서도 같은 조건에서 하위 메뉴의 오른쪽이 464px에 닿아 74px이 잘렸다. 두 구현의 하위 메뉴 최소 너비 차이도 이 결과에 반영돼 있다.

Graphite는 React 1.118.0의 MenuItem처럼 LTR에서 오른쪽, RTL에서 왼쪽을 우선한다. 긴 메뉴는 더 넓은 쪽으로 뒤집는다. 양쪽이 모두 좁으면 화면 경계 안에서 부모와 일부 겹치도록 표시한다. [FloatingPortal](portal.md)이 포털과 앵커의 실제 크기로 위치를 계산하고, 하위 메뉴는 화면 높이를 넘으면 내부에서 스크롤한다. 창 크기를 바꾸면 방향을 다시 판단한다.

## 검증

`MenuPreview`와 `npm run test:browser -- menu`로 Chromium의 390·768·1280px와 white·g100에서 실제 조작을 확인했다. 일반 메뉴·아이콘 메뉴·더보기·콤보와 서비스 조합, 첫 포커스·순차 이동·문자 검색·Escape·Tab·하위 메뉴, 다중·단일 선택과 재열기, 항목·닫기 이벤트 취소와 ref를 확인했다. 최대 높이 메뉴의 내부 스크롤, 포털과 뒤집기, 트리거·항목 크기, 콤보 처리 중 메뉴 조작, 테마 선택과 재열기의 현재 값, 서비스 수정·삭제 콜백과 포커스 복귀, 내부 링크의 기본 이동 취소와 검증용 SvelteKit 이동 목적지도 검사했다. RTL에서의 조작과 현재 서비스 조합의 문서 가로 넘침을 확인했으며, 좁은 화면 하위 메뉴가 열려 있는 동안의 위치는 위에서 별도로 설명한다.

`menu-ssr.test.mjs`는 MenuItem 7개와 OverflowMenuItem 8개의 상태에서 네이티브·접근성·링크 속성과 문구를 설치된 원본의 서버 HTML과 대조한다. 스타일 클래스와 Svelte hydration 표식은 비교 대상에서 제외한다. 밝은 화면과 어두운 화면의 실제 메뉴 캡처도 확인했다. 독립 화면의 이동은 검증용 navigation fixture에 기록하며 실제 서버 이동·로그아웃·삭제 요청은 실행하지 않는다. 물리 기기와 화면 낭독기 검증은 포함하지 않는다. 전체 저장소 검사는 통합 작업에서 별도로 실행한다.
