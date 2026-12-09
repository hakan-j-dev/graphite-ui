# 오른쪽 패널과 헤더 행동

## 기준과 범위

Carbon 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/guidelines), [사양](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/accessibility)을 2026-10-29에 확인했다. 온라인 지침의 갱신일은 2026-10-02다. 공용 공개 계약은 고정 `carbon-components-svelte` 0.113.1의 UIShell 본체·타입과 dismiss·바깥 클릭 helper를, 외형은 `@carbon/styles` 1.118.0의 header·header-panel·switcher SCSS와 고정 Svelte의 추가 CSS를 대조한다.

명시적으로 조합하는 `HeaderPanel`과 `HeaderGlobalAction`은 [고정 React 원본 출처](../../references/carbon-reference/ui-shell-sources.json)의 HeaderGlobalAction·HeaderPanel과 예시 조합에 대응한다. 같은 이름을 쓴 pinned Svelte의 `HeaderAction`은 패널을 직접 생성하므로 두 계약을 구분한다. 공통 글자·크기·색상·간격·모션은 [기초 규격](../foundations.md), 전체 진행은 [컴포넌트 이식](../component-parity.md)을 따른다.

## 공용 공개 API

루트 `ui/`의 다음 부품은 Svelte 5와 Tailwind 구현이다. 원본 슬롯은 snippet, 이벤트는 같은 이름의 콜백과 CustomEvent로 연결한다.

| 부품                 | 계약                                                                                                                                                                                                                                                                         |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `HeaderGlobalAction` | `isActive`, `icon`, `bind:ref`, `badge`와 전체 Button props. 공용 Button을 소비하며 패널 상태를 직접 바꾸지 않는다. 배지가 있으면 원본처럼 별도 wrapper와 큰 버튼 크기를 사용한다.                                                                                           |
| `HeaderActionLink`   | `linkIsActive`, `href`, `icon`·`iconChildren`, `bind:ref`와 네이티브 링크 속성·이벤트. 클릭을 전달하며 패널을 만들지 않는다.                                                                                                                                                 |
| `HeaderAction`       | `bind:isOpen`, `icon`·`closeIcon`·`text`·`iconDescription`, `tooltipAlignment`, `bind:ref`, `transition`, `preventCloseOnClickOutside`, `id`, 네이티브 버튼 속성·이벤트와 `children`·`iconChildren`·`closeIconChildren`·`textChildren`. 아래 원본 자동 패널 계약을 제공한다. |
| `HeaderPanelLinks`   | `children`을 목록에 배치한다. 원본처럼 추가 HTML 속성을 전달하는 API는 없다.                                                                                                                                                                                                 |
| `HeaderPanelLink`    | `href`, `isSelected`, `children`·`bind:ref`, 네이티브 링크 속성과 이벤트. 선택되면 기본 `aria-current=page`를 연결하며 명시적인 네이티브 값이 우선한다.                                                                                                                      |
| `HeaderPanelDivider` | 선택 `children`으로 묶음 제목을 표시하고 구분선은 항상 렌더링한다. 추가 HTML 속성 전달 API는 없다.                                                                                                                                                                           |

`HeaderActionLink`와 `HeaderPanelLink`는 `_blank`에 기본 `noopener noreferrer`를 주며 명시적인 rel이 우선한다. 사용자 class·style과 네이티브 이벤트를 유지한다. 링크가 없는 상태도 고정 원본처럼 허용한다.

온라인 지침은 오른쪽 패널 항목에 선택 상태를 두지 않지만 고정 Svelte의 HeaderPanelLink는 `isSelected`를 제공한다. 공개 API를 축소하지 않고 이 차이를 구분한다. 패널 목록의 고정 높이와 구분선 너비도 고정 원본을 따른다. 일반 본문 목록처럼 자동 높이로 바꾸지 않는다.

### 원본 자동 패널

루트 `HeaderAction`의 기본 `isOpen`·바깥 클릭 차단·전환은 false다. 닫힌 아이콘은 Switcher, 열린 아이콘은 Close이며 이름 있는 snippet이 각 아이콘보다 우선한다. `textChildren`은 문자열 text를 대체한다. 두 방식 모두 문구가 있으면 가변 너비와 아래쪽 여백을 사용한다. iconDescription은 text·textChildren이 없을 때 보조 설명과 툴팁으로 사용한다.

클릭 콜백은 상태를 바꾸기 전에 받고 이후 전파를 멈추고 상태를 전환한다. `onopen({trigger:toggle})` 또는 `onclose({trigger:toggle})`은 상태 갱신 뒤 호출한다. 바깥 클릭은 기본 닫으며 `outside-click`, 전역 Escape는 `escape-key`를 알린다. Escape는 트리거로 포커스를 돌린다. 네이티브 속성이 기본 type·접근성 속성보다 우선하는 전달 순서를 유지한다.

버튼과 패널 내부의 클릭은 바깥 클릭이 아니다. Shadow DOM의 composedPath도 포함한다. 여는 클릭 자체가 다시 닫지 않게 전역 리스너는 다음 task에 연결하고 비활성·해제 시 정리한다. 외부에서 `isOpen`을 바꾸는 것은 open·close 이벤트를 합성하지 않는다. 항목 클릭 뒤의 자동 닫기도 고정 Svelte 본체에 없으므로 호출자가 정한다.

열린 동안에만 `role=region`과 트리거 ID로 이름을 붙인 패널을 마운트한다. 기본 전환은 없고 `transition`에 Svelte slide 매개변수를 받으면 원본처럼 적용한다. 문서 잠금이나 자동 첫 항목 포커스는 추가하지 않는다. 패널의 렌더링 본체는 공개 `HeaderPanel`과 공유한다.

### 호출자가 상태를 제어하는 패널

`HeaderPanel`은 `expanded`, 기본값이 true인 `mounted`, 선택적인 slide `transition`, 네이티브 div 속성·ref·콘텐츠를 받는다. `animateWidth`를 켜면 원본 너비 전환을 적용하고 내부 콘텐츠에는 최종 너비를 주어 전환 중에도 줄바꿈을 유지한다. 조합하는 쪽에서 `--header-panel-width`와 `--header-panel-duration`을 지정하고 패널 상태와 접근성 속성을 연결한다.

## 패널 조작과 본문 잠금

전역 패널은 한 번에 하나씩 연다. 닫힌 패널은 즉시 inert와 aria-hidden으로 제외하며 다른 도구를 열면 이전 패널의 퇴장 시간을 제거해 겹침을 막는다. 일정의 월 이동과 알림 설정을 계속 조작할 수 있으며 바깥 클릭과 Escape로 닫는다. Escape는 해당 트리거로 포커스를 돌리고 왼쪽 메뉴까지 닫지 않게 처리한다.

사용자가 요청한 본문 잠금은 이 서비스 조합이 맡는다. 열린 일정·알림 패널 밖의 휠과 한 손가락 터치 이동은 막고, 패널과 일정 셀의 끝에서도 본문으로 스크롤이 이어지지 않게 한다. 패널을 바꾸는 동안 잠금을 유지하고 닫거나 해제할 때 본문의 기존 위치와 입력을 복원한다. 브라우저 확대는 막지 않으며 공용 HeaderPanel이나 원본 HeaderAction의 기본 정책으로 추가하지 않는다.

## 검증

`header-actions-ssr.test.mjs`는 행동·링크·패널 부품의 서버 의미 구조와 네이티브 속성을 31가지 상태에서 고정 Svelte 원본과 대조한다. `HeaderActionsPreview`와 `npm run test:browser -- header-actions`는 Chromium의 390·768·1280px와 white·g100에서 버튼과 링크의 키보드·ref·배지·비활성·로딩·style, 패널 항목의 상태·규격·포커스와 RTL·고대비·동작 줄이기를 확인했다. 여섯 조합에서 가로 넘침과 브라우저 오류·경고가 없었다.

`HeaderActionPreview`와 `npm run test:browser -- header-action`도 같은 여섯 조건에서 Enter·Space, 이벤트 순서와 열림 바인딩, 패널의 이름·배치·조건부 마운트, 아이콘·문구 snippet, 바깥 클릭 차단과 Escape 포커스 복귀, 외부 값 변경과 slide·해제 시 리스너 정리를 확인했다. 다음 task에 붙는 원본 리스너는 등록이 끝난 뒤 조작해 대조한다. 오류·경고와 가로 넘침은 없었다.

`ServiceHeaderControlsPreview`와 `npm run test:browser -- service-header-controls`는 실제 Shell·HeaderControls·일정·알림·더보기를 같은 세 너비와 두 테마에서 조작했다. 공유 표면 전환 뒤 열림 바인딩·월 이동·정렬·알림 내부 행동·한 패널만 열림·Escape 복귀, keep-mounted·inert, 패널 밖 휠 잠금과 닫은 뒤 본문 스크롤 복원을 확인했다. 일정 응답은 직접 작성한 예시이며 읽음·로그아웃은 로컬 콜백 횟수만 확인한다. 브라우저 오류·경고나 허용하지 않은 API 요청은 없었다.

기존 서비스 일정·알림 패널은 같은 세 너비와 두 테마에서 월 이동·오늘 복귀·날짜 상세·닫기·다시 열기·Escape 포커스 복귀, 낮은 높이의 내부 스크롤과 고정 요일 줄·열 정렬을 확인했다. 본문과 셀 끝에 3px 연속 휠을 보내도 본문 위치와 배치가 유지됐고 닫은 뒤 다시 스크롤됐다. 패널 교체와 더보기 전환 때 잠금·입력 차단이 중복되지 않는 것도 확인했다.

CLI 검사와 VSCode 확장 진단은 별개다. 실제 주문 저장·알림 권한 변경·물리적 터치·화면 낭독기 검증은 포함하지 않는다.
