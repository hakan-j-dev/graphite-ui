# 왼쪽 패널

## 기준과 범위

2026-10-29에 Carbon 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/guidelines), [사양](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/accessibility)을 직접 확인했다. 온라인 갱신일은 2026-10-02다. `ui/`의 공개 계약은 고정 `carbon-components-svelte` 0.113.1의 SideNav·목록·구분자·탐색 소스와 타입, nav-store·body-scroll-lock·trap-focus·dismiss를 기준으로 한다. 외형은 `@carbon/styles` 1.118.0의 side-nav SCSS를 따르고, 너비 조절·배지·중첩처럼 그 SCSS에 없는 Svelte 확장은 같은 고정판의 CSS를 대조한다.

고정 Svelte `SideNav`와 [고정 React 원본](../../references/carbon-reference/ui-shell-sources.json)의 패널을 바탕으로 한 `SideNavLayout`은 같은 탐색 영역과 덮개 본체를 사용한다. 글자·색상·간격·크기·모션과 공통 검증은 [디자인 시스템](../README.md)과 [기초 규격](../foundations.md)을 따른다. 공개 API의 전체 이식 상태는 [전체 컴포넌트 이식](../component-parity.md)에서 관리한다.

## 공용 SideNav API

| 부품                | 공개 계약                                                                                                                                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ui/SideNav`        | `bind:isOpen=false`, `fixed=false`, `rail=false`, `ariaLabel`, `expansionBreakpoint`, `theme="classic"`, `border=false`, `activeItemScrollBlock="nearest"`, `resizable=false`, `bind:width`, `minWidth`·`maxWidth`, `resizeHandleLabel`, `children`과 네이티브 nav 속성·이벤트 |
| 이벤트              | `onopen`·`onclose`의 `CustomEvent<null>`, `onclickoverlay`의 `click:overlay` 이벤트, `onresize`의 `CustomEvent<{width:number}>`                                                                                                                                                |
| `ui/SideNavItems`   | `children`을 원본 ul 목록으로 구성한다.                                                                                                                                                                                                                                        |
| `ui/SideNavDivider` | 목록 안의 `li role=separator`와 네이티브 li 속성을 제공한다.                                                                                                                                                                                                                   |

처음 마운트할 때 open·close 이벤트를 발행하지 않고 이후 `isOpen` 변경을 알린다. 덮개 클릭은 `click:overlay`를 먼저 알린 뒤 `isOpen=false`로 닫는다. 이름·ID·class와 네이티브 이벤트를 전달한다. 호출자 style을 유지하되 원본 style directive가 소유한 `visibility`와 `--ccs-side-nav-width`는 컴포넌트가 마지막으로 결정한다.

기본 전환점은 Carbon lg다. 창 너비가 알려진 뒤 collapsed·mobile을 갱신하고 rail·조절 너비도 일곱 nav store로 발행한다. `expansionBreakpoint`는 원본의 JavaScript 모바일 판단을 바꾸며, 창 크기가 바뀐다는 이유만으로 SideNav 자체가 `isOpen`을 고치지는 않는다. 각 store는 원본처럼 해당 입력이 바뀔 때만 발행한다. 외부에서 바꾼 mobile store는 잠금·키보드·덮개에 반영하며, open 변경을 이유로 rail·너비·mobile store를 다시 덮지 않는다. 기본 lg 덮개 CSS와 JavaScript 모바일 판단은 서로 독립이다. 마운트할 때 현재 링크를 `activeItemScrollBlock` 위치로 드러낸다. 해제할 때 모바일·햄버거 표시·조절 너비와 잠금·타이머를 정리한다.

### 모바일·고정·레일

- 열린 모바일 패널은 Tab·Shift+Tab을 보이는 활성 조작 사이에 순환시킨다. Escape는 닫고 nav store의 햄버거 버튼에 포커스를 돌려준다. 링크 클릭 자체로 닫지는 않는다.
- 열린 모바일 패널의 문서 스크롤을 잠근다. Modal과 같은 참조 개수 잠금을 사용하므로 한쪽을 닫아도 다른 쪽의 잠금을 해제하지 않는다. 탐색 패널을 모달의 포커스 stack에 등록하지 않는다.
- `fixed`는 덮개·모바일 포커스 순환·Escape 닫기·스크롤 잠금을 사용하지 않는다. 표시와 접근성은 여전히 전달받은 `isOpen`을 따른다.
- `rail`은 넓은 화면에서 열린 상태일 때 좁은 레일을 두고 호버나 포커스가 들어오면 전체 너비로 펼친다. 진입을 벗어나면 다시 좁아진다. 레일은 조절 손잡이와 문서 잠금을 사용하지 않는다.
- `isOpen=false`인 패널은 `aria-hidden`과 `inert`로 접근성 트리와 Tab 순서에서 제외한다. 화면 밖으로 접히는 패널은 현재 방향의 인라인 시작 쪽으로 이동한다.

고정 Svelte all.css의 classic은 흰 패널을 선택한다. 현재 구현은 같은 선택을 v11 white 색상 역할에 연결하며, 구 v10 값에 연결된 원본 all.css의 직접 색상값과는 호버 등의 계산 색상이 다르다.

Svelte 기본 모드는 원본의 헤더 아래 위치와 v11의 논리 방향을 사용한다. `border`는 끝 경계선, `classic`은 흰 패널 테마를 적용한다. 레일을 접은 동안 스크롤바를 숨기며 동작 줄이기에서는 전환을 생략한다.

### 너비 조절

기본 `width`는 256, 최소 200, 최대 480px이며 조절을 켰을 때만 사용한다. 표시 너비는 범위 안으로 제한하고 반올림한다. 드래그 중 바인딩은 매 이동마다 갱신하며 완료한 제스처에서 너비가 달라졌을 때 resize 이벤트를 한 번 알린다. 인라인 끝 쪽으로 손잡이를 움직이면 패널이 넓어진다. LTR에서는 오른쪽, RTL에서는 왼쪽이다. 화살표는 16px, Shift는 64px 단위로 바꾸고 Home·End는 최소·최대로 이동한다. 더블 클릭은 최초 마운트의 너비를 복원한다.

손잡이는 현재·최소·최대값과 이름이 있는 세로 separator다. 기본 이름은 `Resize side navigation`이다. 포인터 캡처로 손잡이 밖의 이동을 유지하고 보조 버튼의 누름은 무시한다. 드래그 중 텍스트 선택과 자식 포인터 동작을 막으며, 포인터 취소·캡처 해제·조절 비활성화·컴포넌트 제거에서 상태를 정리한다. 손잡이의 고유 바깥 위치와 호버 지연은 원본 CSS에서 추출한 component token을 사용한다.

separator의 키보드·포인터 이벤트와 Tab 진입은 action의 마운트 수명에 연결한다. 따라서 서버 HTML에는 tabindex가 없고 마운트 후 0이 된다. 고정 원본은 서버에도 0을 출력하므로 이 한 속성의 마운트 전 차이를 원본과 동일한 SSR 결과로 기록하지 않는다. 역할·이름·범위와 콘텐츠는 서버에도 출력한다.

## SideNav와 서비스 검증

`side-nav-ssr.test.mjs`는 공용 SideNav·목록·구분자의 기본·열림·고정·레일·조절·범위·이름·네이티브 속성·사용자 style 등 17개 상태를 고정 원본과 대조한다. separator tabindex의 마운트 전 차이를 별도로 검사한다.

`SideNavPreview`와 `npm run test:browser -- side-nav`로 Chromium 390·768·1280px, white·g100에서 공용 패널 여섯 조건과 실제 Shell 여섯 조건을 확인했다. 선택·열림 이벤트, 속성·class·style, 전역 store와 외부 쓰기, 모바일 Tab 순환·Escape·덮개, 레일 호버·포커스, 고정 변형, 조절 키보드·드래그·완료 이벤트·복원, 모달과의 잠금 공유·해제, 사용자 전환점과 lg 경계, RTL·고대비·동작 줄이기, 제거 수명을 검증했다. 서비스의 초기 열림·큰 링크·배송 제목·준비 중 항목·링크 선택·Escape·덮개와 포커스 복귀도 유지했다. 캡처는 전환이 끝난 상태로 확인한다. `OriginalSideNavPreview`의 고정 all.css와 g100의 기본·classic 표면·글자·포커스도 대조했고, 각 구현의 호버가 해당 원본 색상 역할을 따름을 확인했다. 오류·경고와 문서 가로 넘침이 없었다.

첫 HTML 검증 범위는 별도로 유지한다. 서버 렌더링·하이드레이션하는 독립 Chromium에서 앱 스크립트 응답을 보류해 밝은·어두운 390·768·1280px와 671/672·1055/1056px의 메뉴·본문·제목 위치가 연결 전후 동일함을 확인했다. 초기 링크 접근, 이후 메뉴·덮개·포커스, 메뉴 없는 역할과 준비 중 항목, 동작 줄이기도 확인했다. 실제 인증 앱의 새로고침·링크 이동을 확인한 범위와 이번 독립 source·서비스 예시는 구분하며, 이번 추출 후 실제 인증·API 경로를 다시 검증한 것으로 확대하지 않는다. 물리 기기·화면 낭독기와 VSCode 확장 진단은 직접 확인하지 않았다.

## 호출자가 상태를 제어하는 왼쪽 패널

`SideNavLayout`은 `expanded`와 `persistent`로 너비를 정한다. 펼친 패널은 좁은 화면에서 덮개를 표시하고, `persistent`는 넓은 화면에서 초기 HTML부터 패널 자리를 확보한다. `onOverlayClick`, 네이티브 nav 속성·ref·콘텐츠를 받는다. 열기·닫기, 포커스 복귀와 스크롤 잠금 정책은 조합하는 쪽이 맡는다. 고정 Svelte의 전역 탐색 store와 `data-carbon-side-nav`는 `SideNav`가 관리한다.

## 고정 Svelte 탐색 계약

2026-10-29에 위 공식 사용·접근성 지침, 고정 `carbon-components-svelte` 0.113.1의 `SideNavMenu`, `SideNavLink`, `SideNavMenuItem`, 타입과 nav store, `@carbon/styles` 1.118.0의 side-nav SCSS와 Svelte CSS의 추가 중첩·배지 규칙을 직접 대조했다. 아래 공개 링크는 같은 `NavLink` 본체에서 선택 표시와 행 높이를 적용한다.

`SideNavMenu`는 `expanded`, `large`, `text`, `icon`, `ref`, `children`, `iconChildren`, `badge`와 네이티브 버튼 속성을 받는다. `expanded`·`ref`를 바인딩하며 원본 icon 슬롯은 `iconChildren` snippet으로 제공한다. 클릭 이벤트를 먼저 호출한 뒤 내부 열림을 토글하고 Space·Enter는 네이티브 버튼 동작을 따른다. 접힌 목록은 원본처럼 숨기고 `inert`로 제외한다. 처음 마운트할 때 현재 하위 링크가 있으면 펼친다. 접힌 레일 store가 바뀌면 메뉴도 접으며 레일을 다시 펴는 이유만으로 이전 메뉴 상태를 복원하지 않는다.

중첩 깊이와 아이콘 깊이는 원본 `carbon:SideNavMenu` 문맥과 CSS 변수로 연결한다. 원본 `large` 메뉴는 후손 메뉴 버튼과 링크에도 큰 행을 적용한다. 배지는 흐름 안에 배치하고 원본 BadgeIndicator의 절대 위치·바깥 여백을 메뉴 안에서 해제한다. 온라인 사용 지침의 탐색 계층 권장과 원본의 중첩 문맥 API는 구분하며, 업무 메뉴의 계층이나 배송 묶음 제목을 바꾸지 않는다.

`ui/SideNavLink`는 `isSelected`, `large`, 선택적인 `href`, `text`, `icon`, `ref`, `children`, `iconChildren`, `badge`와 네이티브 링크 속성·클릭을 제공한다. `isSelected`를 공용 본체의 현재 표시와 `aria-current=page`로 연결한다. 새 창의 `rel`은 호출자가 생략했을 때 원본 기본값을 제공하고 명시한 값은 보존한다. `ui/SideNavMenuItem`은 `isSelected`, 선택적인 `href`, `text`, `ref`, `children`과 네이티브 링크 속성·클릭을 받는다. 원본 하위 링크의 기본 높이를 유지하고, 펼쳐 둔 묶음에서 큰 행을 쓸 수 있도록 `large`를 선택 속성으로 제공한다.

원본 부품의 전역 상태는 `ui-shell-nav.ts`의 원본 writable 일곱 개를 사용한다. 헤더의 반응형 탐색과 닫기 이벤트는 [헤더 탐색 계약](ui-shell-header.md#고정-svelte-헤더-탐색-계약)에 있다.

### 탐색과 서비스 회귀 검증

`ui-shell-nav-ssr.test.mjs`와 `npm run test:browser -- ui-shell-nav`의 범위는 헤더 문서에 기록한다. `npm run test:browser -- service-navigation`은 실제 `Shell`과 새 공용 본체를 사용하는 기존 서비스 링크를 Chromium 390·768·1280px, white·g100에서 확인했다. 직접 작성한 메뉴 예시만 전달해 API 호출 없이 기존 구간별 최초 열림, 최상위·하위 48px 행, 배송의 정적 h2·32px 높이, 기존 들여쓰기·굵기·현재 페이지 표시, 준비 중 항목의 탭 제외, 네이티브 주소 이동, 좁은 화면의 링크·덮개 닫기, Escape와 트리거 포커스 복귀를 검증했다. 가로 넘침과 브라우저 오류·경고가 없었다. 이 회귀는 실제 인증·주문 데이터 조회나 서버 렌더링의 초기 화면 검증을 다시 수행한 것으로 기록하지 않는다.
