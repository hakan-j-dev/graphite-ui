# 상단 헤더

`HeaderSearch`의 열기 버튼과 사용자 정의 결과 목록은 입력과 같은 `labelText`를 접근 가능한 이름으로 쓴다. 긴 제품명은 한 줄에서 줄임 표시한다. 672px 미만에서 헤더 검색을 열면 제품명과 메뉴를 숨기고 오른쪽 도구는 원래 위치에 둔다. 검색과 옆 아이콘이 있는 모바일 조합은 검색 아이콘·입력·지우기·옆 아이콘에 각각 한 칸을 남기고 긴 계정 이름은 줄임 표시한다. 이 폭 배분은 좁은 화면에서 조작이 겹치지 않도록 정한 조합 기준이다. 문구가 있는 계정 버튼은 포커스 테두리가 두꺼워지는 만큼 안쪽 여백을 줄여 이웃한 도구가 움직이지 않게 한다.

메뉴와 검색 아이콘 버튼은 마우스를 올리거나 키보드로 포커스할 때 이름을 툴팁으로 표시한다. Escape와 포커스 이탈로 닫는다.

열린 하위 메뉴의 상위 항목은 웹 규격의 선택 상태를 사용한다. 배경은 `$layer`, 글자는 `$text-primary`, 화살표는 `$icon-primary`다.

## 기준과 범위

Carbon v11의 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/guidelines), [사양](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/accessibility)을 2026-10-24에 확인했다. 동작은 [고정한 React 원본 출처](../../references/carbon-reference/ui-shell-sources.json), 스타일은 `@carbon/styles` 1.118.0의 `ui-shell/header/_header.scss`를 기준으로 이식했다. 소비자의 기존 구현이나 Carbon Svelte v10 구현을 기본값의 근거로 쓰지 않는다.

전체 대조 결과와 요청한 변경, 추가 제안은 [앱 쉘 원본 점검](ui-shell-audit.md)에 있다. 이 문서는 아래에 구현한 부품의 기본 동작을 설명하며 모든 Carbon 헤더 변형의 이식 완료를 뜻하지 않는다.

## 헤더를 대조할 때

2026-12-13에 [공식 사양](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/specifications)과 `@carbon/react`·`@carbon/styles` 1.118.0, `carbon-components-svelte` 0.113.1을 다시 확인했다.

- 고정 원본의 본문 렌더링 속성은 생성한 `type.css`의 `@layer base` 아래 `:where(body)`에 둔다. 앱에서 글꼴과 렌더링 방식을 바꿀 수 있다. 완성 CSS와 Tailwind용 테마가 같은 규칙을 공유한다.
- 현재 페이지의 비교 기준은 양쪽 모두 `aria-current="page"`다. React의 `isCurrentPage`는 `aria-current="true"`를 출력한다. 이 경우 하단 표시선은 같아도 글자색이 달라질 수 있다.
- 아이콘은 실제로 그리는 SVG 경로의 색을 비교한다. Ghost 메뉴 버튼의 화살표는 SVG 루트와 내부 경로의 색이 다를 수 있다. 기본 햄버거 메뉴는 `@carbon/icons-react` 11.91.0의 20px 전용 도형을 쓴다.
- 제품 이름의 끝 여백은 v11 헤더 사양에 따라 672px 미만에서 32px에서 16px로 줄어든다. 같은 폭의 고정 Svelte 예시보다 검색 결과 영역이 16px 넓어질 수 있다.
- [전역 아이콘 도구와 패널 버튼](ui-shell-right-panel.md)은 기능과 원본이 다르다. 텍스트를 넣은 Ghost 버튼이나 메뉴 버튼과 구분한다.

## 고정 Svelte Header와 기본 부품

2026-10-29에 위 공식 사용·사양·접근성 안내를 다시 확인하고 고정 `carbon-components-svelte` 0.113.1의 `Header`·내부 `HamburgerMenu`·`HeaderUtilities`·`SkipToContent`, 공개 타입과 nav store를 대조했다. 외형은 위 v11 SCSS와 이 저장소의 기초를 따른다. 고정 Svelte `Header`와 명시적으로 조합한 헤더는 같은 바·이름 링크·메뉴 버튼 본체를 공유한다.

`ui/Header`는 `expandedByDefault=true`, `bind:isSideNavOpen=false`, `uiShellAriaLabel`, 선택적인 일반 문자열 `href`, `companyName`, `platformName=""`, `persistentHamburgerMenu=false`, `expansionBreakpoint`, 이름 링크의 `bind:ref`, `iconMenu`, `iconClose`, `ariaLabelMenu`, `theme="classic"` 선택과 `company`·`platform`·`skipToContent`·`children` snippet을 제공한다. 기본 전환점은 Carbon lg다. 메뉴·닫기 아이콘은 원본 기본값을 사용하고 사용자 아이콘도 같은 자리에서 바꾼다.

- 회사·제품 이름이나 해당 snippet이 있을 때 이름 링크를 만든다. `company`·`platform`은 기본 문자열을 대체하며 회사의 기본 문자열 뒤에는 원본 공백을 남긴다. `ref`, `id`, `class`, style, 링크 HTML 속성과 `onclick`은 이 anchor에 전달한다. 이름이 없으면 anchor와 그 속성도 출력하지 않는다. 링크에는 호출자가 정한 주소를 전달한다.
- 헤더 이름은 `companyName`이 우선하고, 없으면 `uiShellAriaLabel`·링크의 `aria-label`·`platformName` 순서다. snippet의 내용으로 접근성 이름을 추측하지 않는다. 메뉴 이름은 기본 `Open menu`·`Close menu`이며 `ariaLabelMenu`로 지정할 수 있다.
- 원본처럼 서버에서는 창 너비가 없는 상태를 접힘으로 계산한다. 전달한 초기 열림 값도 이 계산을 거친다. 마운트 뒤 넓은 화면은 기본 펼침을 적용하고 좁은 화면은 접는다. 이 공용 부품의 초기 계약을 서비스 Shell의 첫 HTML 데스크탑 열림 정책으로 바꾸지 않는다.
- 같은 구간의 작은 창 너비 변화는 수동 열림을 보존한다. 전환점을 넘으면 반응형 기본값을 다시 적용한다. 상시 메뉴에서는 버튼이 모든 구간에 남고, 명시적 클릭 직후의 첫 전환점 교차만 현재 선택을 유지한다. 다음 교차부터는 상시 모드의 접힌 기본값을 적용한다. 사용자 `expansionBreakpoint`로 렌더한 버튼을 별도 lg CSS로 숨기지 않는다.
- 헤더 표시와 햄버거 ref는 일곱 전역 nav store에 연결하고 제거할 때 정리한다. SideNav가 요청한 좁은 화면 메뉴와 상시 메뉴를 구분한다. `classic`은 v11 g100 헤더 테마를 선택한다.

`ui/HeaderUtilities`는 `children`만 받는 원본 오른쪽 도구 영역이며 기존 서비스의 동일한 flex 본체를 사용한다. `ui/SkipToContent`는 기본 `href="#main-content"`, `tabindex="0"`, 영어 기본 문구 `Skip to main content`, 선택 `children`과 일반 네이티브 링크 속성·이벤트를 제공한다. 원본 숫자·문자열 tabindex를 받는다. 호출자가 표시 문구를 바꿔도 네이티브 fragment 이동과 포커스를 유지한다. 공용 Header는 건너뛰기 링크를 자동으로 추가하지 않고 `skipToContent` snippet에서 조합한다.

### 호출자가 상태를 제어하는 헤더

`HeaderBar`는 네이티브 header 속성·ref·콘텐츠를, `HeaderName`은 네이티브 링크 속성·ref·콘텐츠를 받는다. `HeaderMenuButton`은 `label`, `isActive`, 아이콘 교체, 네이티브 버튼 속성과 ref를 제공한다. `isActive`에서 아이콘과 기본 `aria-expanded`가 결정된다. `highlightActive`로 열린 버튼의 배경과 테두리 강조를 선택하며 고정 Svelte `Header`는 원본 외형에 맞춰 이 강조를 끈다. 표시 구간과 메뉴 상태는 조합하는 쪽에서 결정한다.

### Header·Content와 서비스 검증

`header-content-ssr.test.mjs`는 헤더의 이름·기본값·열림·네이티브 속성·snippet 18개와 [공용 Content](ui-shell-content.md#고정-svelte-content)의 전역 상태·style 13개를 고정 원본과 대조한다. Content의 원본 소유 style을 제거할 때 문자열·함수·주석 안의 구분자와 custom property의 대소문자를 보존하는 네 가지도 확인한다. HeaderUtilities와 SkipToContent의 추가 서버 대조는 `header-actions-ssr.test.mjs`에 있다.

`npm run test:browser -- header-content`는 Chromium 390·768·1280px와 white·g100에서 고정 원본 여섯 조건과 이식본 여섯 조건을 같은 상태 전이로 비교한다. 이름·본문의 속성과 snippet·ref·클릭·Enter, 건너뛰기 기본 문구·포커스 표시·Enter와 본문 포커스, Utilities flex 배치, Space·Enter 메뉴 선택, 같은 구간 resize, 상시 메뉴의 첫 교차 보존, 사용자 전환점과 lg 경계, 기본 펼침 해제, 조절 너비·레일의 본문 여백, RTL 모바일 열림·닫힘과 데스크탑 접힘, 사용자 아이콘, classic과 제거 수명을 확인했다. 오류·경고와 문서 가로 넘침이 없었다.

공용 Surface 추출 뒤 `service-header-controls`와 `service-navigation`의 실제 Shell 예시도 같은 여섯 조건에서 다시 확인했다. 서비스명·패널·본문 스크롤·기존 메뉴의 초기 열림·링크·Escape·덮개와 포커스 복귀를 검증했다. 직접 작성한 데이터의 서비스 예시이며 실제 인증·서버 API, 첫 HTML의 재검증, 물리 기기·화면 낭독기와 VSCode 확장 진단은 포함하지 않는다.

## HeaderSearch와 검색 메뉴

2026-10-29에 위 공식 헤더 지침을 다시 확인하고, 고정 `carbon-components-svelte` 0.113.1의 `UIShell/HeaderSearch.svelte`, `SearchMenu/SearchMenuGroup.svelte`, `SearchMenu/SearchMenuItem.svelte`, 공개 타입과 fuzzy match·탐색·바깥 클릭 유틸을 대조했다. 이 세 부품은 Svelte 5의 snippet과 이벤트 콜백으로 제공한다.

`HeaderSearch`의 공개 속성은 `value`, `active`, `ref`, `results`, `selectedResultIndex`, `icon`, `placeholder`, `labelText`, `closeButtonLabelText`, `shouldFilter`, `match`, `loading`, `skeletonCount`, `size`, `selectTextOnFocus`, `debounce`다. `value`, `active`, `selectedResultIndex`와 입력 `ref`를 바인딩할 수 있다. 나머지 네이티브 입력 속성과 `class`, 입력·포커스·키보드 이벤트를 전달한다. 기본 크기는 `sm`이며 `lg`·`xl`은 rich menu의 행 높이를 선택한다. 검색 입력과 헤더 높이는 항상 원본 헤더 규격을 유지한다.

- 기본 `results`는 `href`, `text`, 선택 `id`·`description`을 받는다. `children({ result, index, selected })` snippet으로 결과 내용을 바꿀 수 있다. 원본처럼 첫 선택 인덱스는 0이며, 첫 ArrowDown은 1로 이동한다. Enter와 결과 클릭은 `select`를 보낸 뒤 값과 선택을 초기화하고 접는다.
- `menu` snippet은 `SearchMenuGroup`과 `SearchMenuItem`을 조합하는 rich menu를 선택한다. `noResults`와 `loadingChildren` snippet도 제공한다. 로딩 중에는 `aria-busy`와 지정한 수의 Skeleton을 표시하며 입력을 계속 허용한다. `ArrowDown`·`ArrowUp`·`Home`·`End`로 탐색하고 Enter로 선택하거나 `submit({ value })`를 보낸다.
- `onactive`, `oninactive`, `onclear`, `onclose`, `onsearch`, `onselect`, `onsubmit`는 원본 이벤트를 `CustomEvent.detail`에 담아 전달한다. `close`는 `escape-key`·`outside-click`·`select`를 구분하고, 일반 결과 선택은 값·인덱스·결과를, rich 선택은 값·항목·원래 이벤트를 보낸다. 양수 `debounce`는 마지막 입력을 지연 검색하며 선택·초기화·제거와 지연값 변경에서 예약을 정리한다.
- `HeaderUtilities` 안에서는 원본의 검색 버튼과 지우기 버튼에 48px 최소 높이를 적용한다. 두 버튼의 아이콘은 현재 헤더의 `icon-primary`를 사용한다.
- 입력 조합 중에는 네이티브 키 이벤트만 전달한다. 고정 Svelte의 처리에 조합 키 보호를 추가해 Enter로 결과를 선택하거나 Escape로 입력을 삭제하지 않게 했다.
- 일반 검색의 Escape는 먼저 값을 비우고, 빈 값에서 접는다. rich menu에서는 먼저 메뉴를 숨기고 다음 Escape에서 값을 비운 뒤 빈 값에서 접는다. 지우기 버튼은 값과 선택을 초기화하고 접으며 이때만 `clear`를 보낸다. 검색을 Escape나 지우기 버튼으로 접으면 열기 버튼으로 포커스를 돌린다. 검색 결과 탐색에서 숨긴 항목과 비활성 항목을 제외한다. 바깥 mouseup은 포커스를 가로채지 않고 접는다. 그룹의 일반 행동 버튼은 메뉴를 유지하며 네이티브 버튼 포커스를 받는다.

`SearchMenuGroup`은 `label`, `filter`, `divider`, `children`과 `action` snippet을 받는다. 등록한 항목이 없으면 그룹을 숨기고, 일반 항목이 있을 때 divider 그룹의 경계를 표시한다. `SearchMenuItem`은 `text`, `value`, `href`, `icon`, `iconRight`, `disabled`, `persistent`, `filter`와 네이티브 속성·이벤트를 받는다. 기본값은 fuzzy match 결과를 강조하며 `children({ query, matched, indices, segments })`로 바꿀 수 있다. 기본 문구는 HTML 문자열 삽입 없이 텍스트 노드와 `strong`으로 렌더링해 문자와 공백을 보존한다. 개별 `filter`가 그룹보다, 그룹이 전체 `shouldFilter`보다 우선하며 `persistent`는 필터에서 제외한다. 비활성 항목은 선택하지 않는다.

고정 Svelte 원본은 필터로 숨긴 항목도 키보드 탐색에 포함했지만, 현재 목록은 화면에 보이는 활성 항목만 탐색한다. `divider`의 항목 분류 문맥은 초기 값을 사용한다. 메뉴는 입력 영역의 인라인 자식이며 별도 포털로 옮기지 않는다. `SearchMenuGroup`과 `SearchMenuItem`을 문맥 없이 쓰면 오류를 낸다. 독립 `SearchMenu`와 `SearchMenuSkeleton`은 이 범위에 포함하지 않는다.

HeaderSearch 전용 외형은 고정 Svelte 배포 CSS의 보조 검색 규칙에서 가져오고, 색과 글자는 이 저장소의 Carbon v11 토큰으로 연결한다. v11 헤더 SCSS에 없는 펼침 너비·검색 결과 글자 역할·검색 메뉴 그림자는 원본 추출 토큰을 사용한다. 검색 도구 호버는 `background-hover`, 선택하거나 호버한 결과는 `layer-hover`다. 고정 Svelte의 g100은 두 경우 모두 `#353535`를 사용하지만 v11은 각각 반투명 배경과 `#333333`을 사용한다. 배경이 다른 경우 같은 토큰 역할을 먼저 대조한다.

### 검증

`header-search-ssr.test.mjs`는 일반 결과·rich menu·그룹·로딩·snippet과 네이티브 속성의 26개 상태를 실제 고정 원본과 대조하고, 두 문맥 오류와 fuzzy match·강조 구간 105개 벡터를 확인한다. `npm run test:browser -- header-search`는 실제 Chromium의 390·768·1280px, white·g100에서 `HeaderSearchPreview`의 입력, 바인딩, FormData·폼 초기화, 방향키·Enter·Escape·지우기, 검색 예약 실행·취소, 필터 우선순위, 동적 등록·해제·재정렬, 세 행 크기, 로딩·사용자 snippet, 네이티브 대화상자·상위 포털 안의 수명, RTL과 가로 넘침을 확인했다. 실제 고정 원본을 별도 화면에서 실행해 그룹 행동의 포커스와 검색 높이·펼침 너비·글자·전환 시간도 대조했다. 서비스 검색 API나 인증과 화면 낭독기·물리 기기 검증은 포함하지 않는다.

## 고정 Svelte 헤더 탐색 계약

2026-10-29에 위 공식 사용·접근성 지침과 고정 `carbon-components-svelte` 0.113.1의 `HeaderNav`, `HeaderNavItem`, `HeaderNavMenu`, `HeaderSideNavItems`, 공개 타입과 등록·링크·키보드 유틸을 직접 대조했다. 이 부품은 `ui/`에서 제공하며 `ui/ui-shell/`의 승인된 헤더 기본값을 바꾸지 않는다. 글자·선택선·메뉴 너비와 그림자는 `@carbon/styles` 1.118.0의 header SCSS를 추출하고, 고정 Svelte CSS에만 있는 아이콘·현재 하위 묶음 표시도 보존한다.

- `HeaderNav`는 네이티브 `nav` 속성과 `children`을 받고 내부를 `ul[role=menubar]`로 구성한다. 넓은 화면에서 표시하며 좁은 화면에서는 `HeaderSideNavItems` 조합을 사용한다. 이 부품은 네이티브 `ul` 속성, `hasDivider`와 `children`을 받아 왼쪽 패널의 헤더 탐색과 선택적인 구분선을 표시한다.
- `HeaderNavItem`은 선택적인 `href`, `text`, `icon`, `isSelected`, `ref`, `children`, `iconChildren`과 네이티브 링크 속성·이벤트를 받는다. 원본 icon 슬롯은 `iconChildren` snippet으로 구분하며 지정하면 icon 부품보다 우선한다. 선택한 항목은 원본의 현재 표시와 `aria-current=page`를 제공한다. 새 창의 기본 `rel`은 명시된 값이 없을 때만 연결한다.
- `HeaderNavMenu`는 `expanded`, 기본 `href="/"`, `text`, `ref`, `children`과 네이티브 링크 속성·이벤트를 받는다. `expanded`와 `ref`를 바인딩할 수 있다. 트리거 클릭·Space·Enter로 열고 닫으며 방향키로 첫 항목이나 마지막 항목에 진입한다. 하위 링크의 Enter는 링크를 한 번 실행하고 메뉴를 닫는다. 항목 안에서는 방향키 순환, Home·End와 Escape를 제공한다. 선택한 하위가 있으면 묶음의 원본 표시선도 보인다.
- `onclose`는 원본처럼 `CustomEvent.detail.trigger`에 `escape-key`·`outside-click`·`blur`를 전달한다. Escape와 마지막 등록 항목의 포커스 이탈은 접은 뒤 트리거로 포커스를 돌리며, 바깥 클릭은 포커스를 강제로 돌리지 않는다. 항목 클릭은 부모 `li`에서 메뉴를 닫고 별도의 선택 close 이벤트를 만들지 않는다. 링크의 네이티브 이동을 막을지는 호출자가 정한다.

실제 고정 원본의 제약을 유지한다. Enter로 펼칠 때 원본 anchor의 네이티브 keydown과 부모 `li`의 tick 순서 때문에 포커스가 트리거에 남는다. 이식도 같은 이벤트 순서를 사용하며 Space·방향키 진입과 구분한다. 항목 탐색은 등록 순서를 사용해 DOM 재정렬만으로 순서를 바꾸지 않는다. 선택 registry는 제거한 키를 유지하므로, 선택한 항목을 제거할 때의 현재 표시와 마지막 항목 blur 판정도 원본의 영향을 받는다. 별도 포털·자동 화면 맞춤·새 typeahead를 추가하지 않는다.

### 헤더 탐색 검증

`ui-shell-nav-ssr.test.mjs`는 이 네 부품과 [왼쪽 탐색](ui-shell-left-panel.md#고정-svelte-탐색-계약)의 세 부품을 포함한 최초 30개 native·ARIA·태그·문구 상태를 실제 고정 원본과 대조한다. `npm run test:browser -- ui-shell-nav`는 Chromium의 390·768·1280px와 white·g100에서 바인딩·ref·네이티브 이벤트, 키보드·선택·닫기 원인·포커스, 등록·해제·재정렬, 아이콘·snippet·배지, 현재 표시선, 중첩과 큰 행, 레일 store·inert·제거 수명, RTL·가로 넘침을 확인한다. 헤더와 왼쪽 헤더 탐색의 1055/1056px 경계도 확인한다. `OriginalUiShellNavPreview`는 실제 고정 패키지를 실행해 Enter 포커스와 중첩 깊이·글자·행 크기를 대조한다. 서비스 탐색의 회귀는 왼쪽 패널 문서에 기록한다. 실제 경로의 인증·API·화면 낭독기·물리 기기는 이 검증에 포함하지 않는다.
