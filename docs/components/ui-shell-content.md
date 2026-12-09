# 앱 쉘과 본문

## 기준과 요청한 변경

Carbon `HeaderContainer`와 `Content`의 [고정 React 코드의 출처](../../references/carbon-reference/ui-shell-sources.json), `@carbon/styles` 1.118.0의 `ui-shell/content/_content.scss`를 기준으로 한다. 공식 사용·사양의 확인일은 2026-10-24이며 전체 대조 근거는 [원본 점검](ui-shell-audit.md)에 있다.

## 고정 Svelte Content

2026-10-29에 헤더의 공식 사용·사양·접근성 안내, 고정 `carbon-components-svelte` 0.113.1의 `UIShell/Content.svelte`, 타입과 nav store를 대조했다. 새 `ui/Content`는 기본 `id="main-content"`인 main, `children`과 네이티브 main 속성·이벤트를 제공한다. 직접 조합한 본문도 같은 렌더링 본체와 v11 외형을 사용한다.

공용 Content는 `isSideNavCollapsed`, `isSideNavMobile`, `isSideNavRail`, `sideNavWidth` 전역 store를 읽는다. 접힌 일반 탐색이나 모바일에서는 원본처럼 inline `margin-left:0`으로 공간을 비운다. 이 상태에서는 v11의 형제 탐색 시작 여백도 적용하지 않아 RTL의 반대쪽에 공간이 남지 않게 한다. 넓은 화면의 레일과 펼친 형제 SideNav에는 해당 너비의 시작 여백을 적용하며 조절 너비는 원본 `--ccs-side-nav-width`에도 연결한다. 헤더가 형제이거나 앞 div 안에 있는 v11 조합은 헤더 아래 위치를 사용한다.

호출자의 style과 네이티브 속성을 보존하되 `margin-left`와 `--ccs-side-nav-width`는 원본 style directive처럼 컴포넌트가 결정한다. 본문에 원본 밖의 포커스·스크롤·열기 정책을 추가하지 않는다. 이 전역 store 방식이 기본값이다.

왼쪽 패널을 직접 제어하는 조합은 `sideNav={{ expanded, persistent }}`를 전달할 수 있다. CSS가 넓은 화면에서만 여백을 적용하므로 서버 HTML에도 상시 표시 상태를 담을 수 있다. 펼침 상태와 패널 너비는 `SideNavLayout`과 함께 연결하고 `--side-nav-duration`으로 초기 전환 시간을 조정할 수 있다. 이미 main 랜드마크가 있는 조합은 `tagName="div"`로 본문 컨테이너의 요소를 지정한다.

서버 상태 13개와 네이티브 style 처리 네 가지, 실제 Chromium의 원본·이식본 대조와 서비스 회귀 범위는 [헤더·본문 검증](ui-shell-header.md#headercontent와-서비스-검증)에 기록한다.
