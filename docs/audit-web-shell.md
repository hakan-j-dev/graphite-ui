# 셸·탐색·기초 공식 웹 검토

2026-12-14 · 아래 항목은 IBM Carbon 공식 웹의 해당 변형을 기준으로 판단했다. 비교 환경의 구현·픽셀이나 앱의 기존 표현은 기준으로 삼지 않았다. 지침의 동작과 규격 표가 충돌하면 그 변형을 직접 지정한 동작을 적용했다.

## 수정

- [Header 규격의 Menu trigger](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/specifications)에는 누름 배경이 있고 열림 후 선택 상태가 없다. Header action의 선택 색을 적용하던 `HeaderMenuButton.highlightActive`를 제거했다. 단독과 Header 내부에서 같은 버튼을 쓰며 이름·아이콘·펼침 상태가 함께 변한다. [헤더 접근성](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/accessibility)에 따라 포커스·호버에서 이름을 표시한다.
- [메뉴 접근성](https://www.carbondesignsystem.com/building-blocks/core/components/menu/accessibility)과 [메뉴 버튼 접근성](https://www.carbondesignsystem.com/building-blocks/core/components/menu-buttons/accessibility)에 따라 키보드로 하위 메뉴를 열면 첫 항목에 진입한다. Enter로 열면 트리거에 남던 동작을 수정했다. 재정렬 후 현재 순서로 탐색하고 제거한 항목은 현재 하위 메뉴 표시와 포커스 이탈 판단에서 제외한다.
- [오른쪽 패널의 Selected state](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/guidelines)는 현재 페이지도 선택하지 않는다고 명시한다. [규격의 Selected 행](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/specifications)과 충돌한다. `HeaderPanelLink.isSelected`와 선택 외형을 제거했다. 명시한 `aria-current`는 전달한다. 패널을 여는 전역 버튼의 활성 상태는 별개다.
- [Breadcrumb의 Overflow content](https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb/guidelines)에 따라 본체와 Skeleton의 `orientation` 및 세로·줄바꿈 배치를 제거했다. 현재 페이지는 텍스트로 표시한다. [축약 예시](../preview/BreadcrumbOverflowPreview.svelte)에서는 첫 링크와 마지막 두 항목을 표시하고 작은 화면에서는 메뉴 뒤 한 항목만 표시한다. 경로를 구성하는 쪽이 중간 링크를 OverflowMenu로 묶는다. 임의 콘텐츠를 자동으로 숨기지 않으며, 메뉴 없이 넘치는 경로의 자체 스크롤은 패키지 보완이다.
- [Link 상태 색](https://www.carbondesignsystem.com/building-blocks/core/components/link/specifications)에 맞춰 기본·호버 모두 부모 색을 따르던 `muted`를 제거했다. [방문 색은 기본 비활성](https://www.carbondesignsystem.com/building-blocks/core/components/link/guidelines)이다. [클릭 가능한 타일](https://www.carbondesignsystem.com/building-blocks/core/components/tile/specifications)은 타일 자체의 텍스트 색을 공급한다.
- [Pagination navigation 크기](https://www.carbondesignsystem.com/building-blocks/core/components/pagination/guidelines)에서 기본은 중간이다. `PaginationNav`의 기본값을 48px에서 40px로 변경했다. 32·40·48px를 명시할 수 있다.
- [Tabs의 선택과 포커스](https://www.carbondesignsystem.com/building-blocks/core/components/tabs/accessibility)를 구분한다. 이전 목록으로 선택을 먼저 보정해 같은 갱신에서 복원한 탭을 선택하지 못하던 현상을 수정했다. 등록 시점 자체는 구현 선택이다.
- [Accordion 패널 여백](https://www.carbondesignsystem.com/building-blocks/core/components/accordion/specifications)은 아코디언 너비를 기준으로 한다. 생성한 화면 전환점을 이름 있는 컨테이너의 420·640px 경계로 교체했다. 규격 본문의 640px 이상 설명에 따라 640px부터 25%다.

## 유지한 항목과 확인 한계

- [Button 배치](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)의 콘텐츠 폭과 전체 폭, [Content switcher](https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher/guidelines)의 같은 폭과 정사각형 아이콘을 구분한다. 버튼의 아이콘 슬롯과 아이콘 자식 표현은 같은 UI를 구성하는 두 입력 방식이다. API의 이름은 웹에서 강제하지 않는다.
- [Tooltip 접근성](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/accessibility)과 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/guidelines)에 따라 아이콘·복사 버튼은 포커스와 호버로 설명을 표시하고 Esc로 닫는다. 클릭으로 상호작용을 제공하는 용도는 Toggletip으로 구분한다. [Popover](https://www.carbondesignsystem.com/building-blocks/core/components/popover/guidelines)의 기본 화살표는 꺼져 있다. Portal 구현과 정렬 별칭, 복사 피드백 시간은 웹 필수 조건으로 확인하지 못했다.
- [왼쪽 패널](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/guidelines)과 [헤더](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/guidelines)의 좁은 폭에서 탐색 이동과 햄버거 버튼을 구분한다. PageHeader 조합·패널 폭 조절·ContextMenu 좌표 계산의 세부 API는 미확인이다.
- [아이콘 크기](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines), [모션](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview), [간격](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview), [그리드](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/guidelines)를 확인했다. 아이콘 크기별 도형 자체·모든 테마의 전체 색상·모든 서체와 배율은 이번 판정 범위에 포함하지 않았다.

## 검증 경로

[두 메뉴 버튼 조합](../scripts/component-tests/header-menu.mjs), [헤더 하위 메뉴](../scripts/component-tests/ui-shell-nav.mjs), [오른쪽 패널](../scripts/component-tests/header-actions.mjs), [경로](../scripts/component-tests/breadcrumb.mjs), [메뉴 축약](../scripts/component-tests/breadcrumb-overflow.mjs), [링크](../scripts/component-tests/link.mjs), [페이지 이동](../scripts/tests/pagination-ssr.test.mjs), [탭](../scripts/component-tests/tabs.mjs)에서 상태를 확인한다. [패키지 API 이름](../scripts/fixtures/public-contracts.json)은 선언의 변경을 찾는 용도다. 브라우저를 실행한 범위와 실제 기기·화면 낭독기는 구분한다.
