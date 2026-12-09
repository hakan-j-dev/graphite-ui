# 문맥 메뉴(ContextMenu)

2026-10-29에 공식 [메뉴 안내](https://www.carbondesignsystem.com/building-blocks/core/components/menu/guidelines)와 [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/menu/accessibility)을 직접 확인했다. 기준 구현은 고정 Carbon Svelte 0.113.1의 `ContextMenu`·`ContextMenuOption`·`ContextMenuGroup`·`ContextMenuRadioGroup`·`ContextMenuDivider` 소스와 타입이다. 외형은 고정 `@carbon/styles` 1.118.0의 메뉴 규격과 [기초 규격](../foundations.md)을 따른다.

## 계약과 조합

네이티브 `dialog`나 `[popover]` 안에서 열면 루트 메뉴를 해당 레이어에 배치한다. 클릭 좌표와 하위 메뉴의 위치 판단은 뷰포트를 기준으로 하며, 실제 배치 좌표는 배치 기준을 만드는 조상의 원점에 맞춘다.

- `ContextMenu`는 단일 요소, 읽기 전용 대상 배열 또는 `target=null`인 윈도 전체를 받는다. 대상이 바뀌면 이전 contextmenu 리스너를 제거하고 새 대상에 연결한다. `open=false`, `x=0`, `y=0`, `ref=null`을 바인딩하며 `labelText`와 명시 `aria-label`의 우선순위, 네이티브 ul 속성과 이벤트를 유지한다. 좌표는 실제 메뉴·화면 치수를 비교해 화면 가장자리에서 반대쪽으로 옮긴다. 화면의 배치 전환점을 추가하지 않는다.
- 원본처럼 메뉴를 여는 순간에는 루트 ul이 포커스를 받고 위·아래·Home·End와 문자 탐색으로 활성 항목을 고른다. 루트에서는 비활성 항목을 건너뛰고 위·아래 이동은 끝에서 멈추며 처음 ArrowUp은 마지막 활성 항목으로 간다. PageUp·PageDown은 기본 스크롤만 막는다. 하위 메뉴는 고정 원본처럼 비활성 항목도 포커스 순서에 포함하고 끝에서 순환하지만 실행은 막는다. Tab·Escape·바깥 클릭·항목 선택의 닫힘 trigger를 구분해 `onclose`에 전달한다. `onopen`은 원본 대상 요소를 전달한다. 열린 메뉴 안에 포커스가 있을 때 닫으면 열기 전 포커스를 복원한다.
- `ContextMenuOption`은 일반·위험·비활성·들여쓰기·아이콘·선택 상태와 `id`, `ref`를 제공한다. `labelChildren`, 기본 하위 메뉴, `shortcutText`의 문자열 또는 snippet, 아이콘 컴포넌트와 `iconContent` snippet을 지원한다. `id`는 선택 키와 `data-id`에 사용하며 네이티브 DOM ID를 추가하지 않는다. 원본의 이름 있는 icon 슬롯은 Svelte 5에서 `iconContent`로 연결한다. 기본 children은 일반 텍스트가 아닌 하위 항목이다.
- 다중 선택 그룹은 `selectedIds`, 라디오 그룹은 `selectedId`와 등록한 ID 목록을 문맥으로 공유한다. 항목 선택은 먼저 값을 바꾸고 취소 가능한 `CustomEvent<MouseEvent | KeyboardEvent>`를 `onclick`에 전달한다. `preventDefault()`는 선택을 보존하면서 메뉴 닫기만 취소한다.
- 하위 메뉴는 오른쪽·Enter·Space로 열고 왼쪽 키로 닫아 부모 항목으로 돌아온다. 호버의 열기·닫기 지연과 좁은 화면에서의 좌우 위치 전환을 원본에 맞춘다. 루트가 닫히면 하위 메뉴도 정리한다. 원본의 문맥 key와 `focusedIndex`·`position`·선택 store를 유지하고 DOM 정리 때 리스너와 타이머를 취소한다.

서비스의 더보기·테마 메뉴에는 [Menu와 OverflowMenu](menu.md)를 사용한다. ContextMenu는 해당 원본 범주에서 오른쪽 클릭 조합을 완성하는 공개 부품이며 현재 업무 화면에 새로운 오른쪽 클릭 행동을 추가하지 않는다.

## 검증

`context-menu-ssr.test.mjs`는 열림 2상태와 일반·선택·비활성·다중 그룹·라디오 그룹·하위 메뉴의 6조합에서 서버 HTML의 메뉴·그룹·선택·접근성 의미 구조를 설치 원본과 대조했다.

`npm run test:browser -- context-menu`에서 Chromium 390·768·1280px × white·g100의 대상 2개, 오른쪽 클릭·외부 좌표 열기, 선택 바인딩·닫기 취소, 비활성 건너뛰기·문자 탐색·하위 메뉴·포커스 복귀를 확인한다. 윈도 대상, 대상 변경 리스너 해제, RTL과 화면 끝 배치를 추가 확인한다. 실제 업무 API와 물리 기기·화면 낭독기 검증은 포함하지 않는다.
