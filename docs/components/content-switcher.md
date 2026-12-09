# 콘텐츠 전환(ContentSwitcher)

같거나 관련된 내용의 보기와 정렬을 바꿀 때 쓴다. 서로 다른 내용 영역의 이동은 Tabs, 켬과 끔 같은 이분 입력은 Toggle을 사용한다. 보기 전환에는 두 개 이상의 선택지를 두고 한 항목을 선택 상태로 유지한다. 공통 규격과 검증은 [디자인 시스템](../README.md), 입력 흐름은 [패턴](../patterns.md)을 따른다.

## 원본과 이식 범위

2026-10-29에 Carbon 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher/accessibility)을 직접 확인했다. 온라인 자료의 갱신일은 2026-09-11이며, 동작과 공개 계약은 설치된 `carbon-components-svelte` 0.113.1의 `ContentSwitcher.svelte`, `Switch.svelte`, `SwitchPanel.svelte`와 타입을 대조했다. 외형은 고정 `@carbon/styles` 1.118.0의 `_content-switcher.scss`와 생성한 component token을 따르며, 텍스트 선택지는 사용자 요청에 따라 원본의 시작 정렬에서 가운데 정렬로 변경했다.

공용 `ContentSwitcher`, `Switch`, `SwitchPanel`은 Svelte 5와 Tailwind로 구현했다. 텍스트·아이콘, 고대비·낮은 대비, 모든 크기와 선택·비활성 상태, 패널 연결과 지연 생성까지 포함한다. 원본의 이름 있는 `content` 슬롯과 기본 슬롯은 같은 이름의 snippet으로, 이벤트는 네이티브 콜백과 `CustomEvent`로 제공한다. 원본 저작권과 Apache-2.0 라이선스를 코드에 표시한다.

공식 자료는 크기를 `sm`·`md`·`lg`로 부르고 고정 Svelte API는 `sm`·기본값·`xl`로 부른다. 공용 API는 Svelte 이름을 유지하면서 원본 스타일의 작은·중간·큰 크기로 연결한다. 큰 아이콘은 원본 스타일과 공식 규격의 `icon-size-02`를 사용한다.

## 공용 API

| 부품              | 공개 속성과 콘텐츠                                                                                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ContentSwitcher` | `bind:selectedIndex`(기본 0), `bind:selectedId`, `size`, `selectionMode`(기본 `automatic`), `lowContrast`, `bind:ref`, `children`, `content`, `onchange(CustomEvent<number>)`와 네이티브 div 속성·이벤트 |
| `Switch`          | `text`, `icon`, `bind:selected`, `disabled`, `tooltipAlignment`, `id`, `bind:ref`, `children({ selected })`와 네이티브 button 속성·이벤트                                                                |
| `SwitchPanel`     | `id`, `lazy`, `unmountOnHide`, `bind:ref`, `children`과 네이티브 div 속성·이벤트                                                                                                                         |

`ContentSwitcher`의 `layout`은 패키지의 [배치 문맥](../foundations.md#조작의-너비와-배치-문맥)을 선택하는 추가 속성이다. 텍스트 항목은 같은 너비이며 `block`은 배정 영역을 나누고 `inline`은 가장 긴 항목을 기준으로 한다. 아이콘만 있는 묶음은 모든 크기에서 정사각형 항목을 나열한다. 원본 component token으로 낮은 대비의 배경·선택·호버를 구분하며 선택 글자는 원본 `heading-compact-01`을 사용한다. 원본에 없는 전환 모션은 추가하지 않는다.

`selectedId`를 지정하면 인덱스보다 우선한다. 항목을 추가하거나 순서를 바꿔도 같은 ID의 선택을 유지하며, 선택한 ID를 제거하면 현재 인덱스와 가장 가까운 항목으로 복구한다. 인덱스만 사용하는 경우도 DOM 순서 변경 때 현재 선택 항목을 보존한다. 범위 밖 인덱스는 목록 안으로 보정한다. 하위 `Switch`의 `selected`로도 선택할 수 있으며 마지막 선택을 단독으로 해제할 수는 없다. 초기 등록은 `change`를 발생시키지 않고 이후 인덱스 변경을 알린다.

## 키보드와 접근성

- 묶음은 `tablist`, 항목은 네이티브 button의 `tab`이다. 현재 선택 항목에 한 개의 탭 정지를 둔다. 선택 항목이 비활성이면 선택 외형은 유지하고 첫 활성 항목에 진입점을 둔다.
- 왼쪽·오른쪽 화살표는 화면 방향을 따르며 비활성 항목을 건너뛰고 양 끝을 순환한다. RTL에서는 왼쪽 화살표로 목록의 다음 항목으로 이동한다. Home·End는 첫·마지막 활성 항목으로 이동한다. 자동 방식은 포커스와 선택을 함께 바꾸고 수동 방식은 Enter·Space로 확정한다.
- 아이콘의 `text`는 접근성 이름과 포털 툴팁에 사용한다. 포커스와 호버의 지연·인계를 같은 묶음 안에서 공유해 인접 항목의 툴팁이 겹치지 않게 한다. 툴팁은 overflow 컨테이너 밖으로 렌더링한다.
- `SwitchPanel`은 항목과 위치별로 연결하며 `aria-controls`와 `aria-labelledby`를 서로 지정한다. 선택하지 않은 패널은 `hidden`으로 제외한다. `lazy`는 최초 선택까지 내용을 만들지 않고, `unmountOnHide`는 숨길 때 내용을 제거한다. 패널 자체의 ref와 포커스 가능 상태는 유지한다.
- 긴 텍스트는 줄을 바꾸지 않고 말줄임하며 전체 이름은 네이티브 title로 남긴다. 탭의 포커스·호버·구분선 관계와 선택·비활성 외형은 원본 SCSS를 따른다.

## 검증

`ContentSwitcherPreview`와 `npm run test:browser -- content-switcher`로 Chromium의 390·768·1280px와 white·g100 조합에서 다음을 확인했다.

- 초기 선택과 이벤트 억제, 클릭·키보드 이벤트, 네이티브 속성·클래스와 각 ref, 선택 바인딩, 범위 밖 인덱스·없는 ID 복구
- 자동·수동 선택, 화살표 순환, 비활성 건너뛰기, Home·End·Enter·Space, 비활성 선택의 키보드 진입과 RTL
- 항목 추가·재정렬·제거 후 선택 유지, 패널의 양방향 접근성 연결, lazy 내용 보존과 unmount 재생성
- 모든 크기의 높이와 같은 너비, 아이콘 정사각형과 큰 아이콘 규격, 낮은 대비 선택 글자·색상과 미선택 포커스
- 아이콘 툴팁 포털과 ref 포커스, 서비스 값·콜백과 결과 영역 연결, 문서 가로 넘침과 브라우저 오류·경고 없음

실제 캡처도 확인했다. 서비스의 실제 계정·주문 조회 API와 저장, 물리 기기·화면 낭독기 검증은 이 독립 검증에 포함하지 않는다. 공용 부품과 서비스 조합의 검증을 실제 인증 경로의 서버 재조회 검증으로 확대해 기록하지 않는다. 전체 저장소 검사는 통합 작업에서 별도로 실행한다.
