# 오른쪽 패널과 헤더 행동

## 기준과 범위

Carbon 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/guidelines), [사양](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/accessibility)을 2026-10-29에 확인했다. 온라인 지침의 갱신일은 2026-10-02다. 공용 공개 계약은 고정 `carbon-components-svelte` 0.113.1의 UIShell 본체·타입과 dismiss·바깥 클릭 helper를, 외형은 `@carbon/styles` 1.118.0의 header·header-panel·switcher SCSS와 고정 Svelte의 추가 CSS를 대조한다.

명시적으로 조합하는 `HeaderPanel`과 `HeaderGlobalAction`은 [고정 React 원본 출처](../../references/carbon-reference/ui-shell-sources.json)의 HeaderGlobalAction·HeaderPanel과 예시 조합에 대응한다. 같은 이름을 쓴 pinned Svelte의 `HeaderAction`은 패널을 직접 생성하므로 두 계약을 구분한다. 공통 글자·크기·색상·간격·모션은 [기초 규격](../foundations.md), 전체 진행은 [컴포넌트 이식](../component-parity.md)을 따른다.

## 버튼 선택

2026-12-13에 [IBM의 헤더 사양](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/specifications)과 `@carbon/react`·`@carbon/styles` 1.118.0, `carbon-components-svelte` 0.113.1을 대조했다.

- `HeaderGlobalAction`은 상위에서 열림 상태를 제어하는 전역 아이콘 도구다. 기본값은 48px Ghost 버튼과 20px 아이콘이다. `aria-label` 또는 `iconDescription`으로 도구 이름을 지정한다. 기본 설명은 키보드 포커스와 마우스에 반응하는 아이콘 툴팁이다. `isActive`는 시각적 상태만 표시한다. 제어할 패널의 `aria-controls`와 `aria-expanded`를 함께 연결한다.
- `HeaderAction`은 자체 패널을 여는 Svelte 조합이다. 텍스트와 아이콘을 함께 표시할 수 있다. 밝은 본문에 어두운 헤더를 놓으면 고정 Svelte의 텍스트가 본문의 어두운 색을 상속해 보이지 않는다. 이식본은 헤더의 `text-primary`를 사용한다.
- `HeaderActionLink`는 링크 이동을 담당한다. 일반 작업이나 항목 목록이 필요하면 각각 `Button`과 `MenuButton`을 선택한다.

고정 Svelte의 `HeaderAction`과 `HeaderActionLink`는 아래쪽에 2px 여백을 두고 포커스 때 테두리를 1px에서 2px로 늘린다. 이 때문에 너비가 자동인 텍스트 버튼은 포커스 때 2px 넓어진다. `HeaderGlobalAction`은 48px 너비를 유지하고 안쪽 선으로 포커스를 표시한다.

## 공용 공개 API

루트 `ui/`의 다음 부품은 Svelte 5와 Tailwind 구현이다. 원본 슬롯은 snippet, 이벤트는 같은 이름의 콜백과 CustomEvent로 연결한다.

| 부품                 | 계약                                                                                                                                                                                                                                                                         |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `HeaderGlobalAction` | `isActive`, `icon`, `bind:ref`, `badge`와 전체 Button props. 공용 Button을 소비하며 패널 상태를 직접 바꾸지 않는다. 배지가 있으면 원본처럼 별도 wrapper와 큰 버튼 크기를 사용한다.                                                                                           |
| `HeaderActionLink`   | `linkIsActive`, `href`, `icon`·`iconChildren`, `bind:ref`와 네이티브 링크 속성·이벤트. 클릭을 전달하며 패널을 만들지 않는다.                                                                                                                                                 |
| `HeaderAction`       | `bind:isOpen`, `icon`·`closeIcon`·`text`·`iconDescription`, `tooltipAlignment`, `bind:ref`, `transition`, `preventCloseOnClickOutside`, `id`, 네이티브 버튼 속성·이벤트와 `children`·`iconChildren`·`closeIconChildren`·`textChildren`. 아래 원본 자동 패널 계약을 제공한다. |
| `HeaderPanelLinks`   | `children`을 목록에 배치한다. 원본처럼 추가 HTML 속성을 전달하는 API는 없다.                                                                                                                                                                                                 |
| `HeaderPanelLink`    | `href`, `children`·`bind:ref`, 네이티브 링크 속성과 이벤트. 명시적인 `aria-current`는 접근성 정보로 전달한다.                                                                                                                                                                |
| `HeaderPanelDivider` | 선택 `children`으로 묶음 제목을 표시하고 구분선은 항상 렌더링한다. 추가 HTML 속성 전달 API는 없다.                                                                                                                                                                           |

`HeaderActionLink`와 `HeaderPanelLink`는 `_blank`에 기본 `noopener noreferrer`를 주며 명시적인 rel이 우선한다. 사용자 class·style과 네이티브 이벤트를 유지한다. 링크가 없는 상태도 고정 원본처럼 허용한다.

[오른쪽 패널 지침](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/guidelines)은 현재 위치에도 선택 표시를 금지한다. 색상 규격의 Selected 행을 항목 상태로 적용하지 않는다.

### 원본 자동 패널

루트 `HeaderAction`의 기본 `isOpen`·바깥 클릭 차단·전환은 false다. 닫힌 아이콘은 Switcher, 열린 아이콘은 Close이며 이름 있는 snippet이 각 아이콘보다 우선한다. `textChildren`은 문자열 text를 대체한다. 두 방식 모두 문구가 있으면 가변 너비와 아래쪽 여백을 사용한다. iconDescription은 text·textChildren이 없을 때 보조 설명과 툴팁으로 사용한다.

클릭 콜백은 상태를 바꾸기 전에 받고 이후 전파를 멈추고 상태를 전환한다. `onopen({trigger:toggle})` 또는 `onclose({trigger:toggle})`은 상태 갱신 뒤 호출한다. 바깥 클릭은 기본 닫으며 `outside-click`, 전역 Escape는 `escape-key`를 알린다. Escape는 트리거로 포커스를 돌린다. 입력 조합 중인 키와 하위 조작에서 기본 동작을 취소한 Escape는 무시한다. 네이티브 속성이 기본 type·접근성 속성보다 우선하는 전달 순서를 유지한다.

버튼과 패널 내부의 클릭은 바깥 클릭이 아니다. Shadow DOM의 composedPath도 포함한다. 여는 클릭 자체가 다시 닫지 않게 전역 리스너는 다음 task에 연결하고 비활성·해제 시 정리한다. 외부에서 `isOpen`을 바꾸는 것은 open·close 이벤트를 합성하지 않는다. 항목 클릭 뒤의 자동 닫기도 고정 Svelte 본체에 없으므로 호출자가 정한다.

열린 동안에만 `role=region`과 트리거 ID로 이름을 붙인 패널을 마운트한다. 자동 패널은 기본 전환이 없고 `transition`에 Svelte slide 매개변수를 받으면 원본처럼 적용한다. 동작 줄이기를 켜면 slide의 재생 시간을 0으로 설정한다. 문서 잠금이나 자동 첫 항목 포커스는 추가하지 않는다. 패널의 렌더링 본체는 공개 `HeaderPanel`과 공유한다. 본문은 v11의 기본 행간 1을 사용하고 글자 크기를 상속한다. 고정 Svelte의 본문 크기 14px와 차이가 날 수 있다. 열린 도구는 v11의 `layer` 배경으로 표시한다. 고정 Svelte는 `HeaderUtilities` 내부의 투명 배경 규칙이 이 색을 가린다.

### 호출자가 상태를 제어하는 패널

`HeaderPanel`은 `expanded`, 기본값이 true인 `mounted`, 선택적인 slide `transition`, 네이티브 div 속성·ref·콘텐츠를 받는다. 닫힌 패널은 `inert`로 설정해 내부 링크로 탭이 이동하지 않게 한다.

- 너비 전환은 기본으로 동작한다. `animateWidth={false}`로 끈다. `animateWidth={true}`를 명시하면 내부 콘텐츠는 최종 너비를 유지한다. slide만 지정한 경우 너비 전환은 적용하지 않는다.
- 열린 동안의 Escape, 포커스 이탈, 외부 클릭 처리는 호출자가 결정한다. 패널의 네이티브 `onkeydown`과 `onfocusout`을 사용한다. Escape로 닫을 때는 연결된 전역 도구로 포커스를 돌린다.
- 여러 패널을 조합할 때는 현재 열린 패널 하나만 조작할 수 있게 한다. 본문 스크롤 잠금과 화면 전환 규칙은 호출자가 정한다.

## 검증

`header-actions-ssr.test.mjs`는 행동·링크·패널 부품의 서버 의미 구조와 네이티브 속성을 31가지 상태에서 고정 Svelte 원본과 대조한다. `HeaderActionsPreview`와 `npm run test:browser -- header-actions`는 Chromium의 390·768·1280px와 white·g100에서 버튼과 링크의 키보드·ref·배지·비활성·로딩·style, 패널 항목의 상태·규격·포커스와 RTL·고대비·동작 줄이기를 확인했다. 여섯 조합에서 가로 넘침과 브라우저 오류·경고가 없었다.

`HeaderActionPreview`와 `npm run test:browser -- header-action`도 같은 여섯 조건에서 Enter·Space, 이벤트 순서와 열림 바인딩, 패널의 이름·배치·조건부 마운트, 아이콘·문구 snippet, 바깥 클릭 차단과 Escape 포커스 복귀, 외부 값 변경과 slide·해제 시 리스너 정리를 확인했다. 다음 task에 붙는 원본 리스너는 등록이 끝난 뒤 조작해 대조한다. 오류·경고와 가로 넘침은 없었다.

`ServiceHeaderControlsPreview`와 `npm run test:browser -- service-header-controls`는 실제 Shell·HeaderControls·일정·알림·더보기를 같은 세 너비와 두 테마에서 조작했다. 공유 표면 전환 뒤 열림 바인딩·월 이동·정렬·알림 내부 행동·한 패널만 열림·Escape 복귀, keep-mounted·inert, 패널 밖 휠 잠금과 닫은 뒤 본문 스크롤 복원을 확인했다. 일정 응답은 직접 작성한 예시이며 읽음·로그아웃은 로컬 콜백 횟수만 확인한다. 브라우저 오류·경고나 허용하지 않은 API 요청은 없었다.

기존 서비스 일정·알림 패널은 같은 세 너비와 두 테마에서 월 이동·오늘 복귀·날짜 상세·닫기·다시 열기·Escape 포커스 복귀, 낮은 높이의 내부 스크롤과 고정 요일 줄·열 정렬을 확인했다. 본문과 셀 끝에 3px 연속 휠을 보내도 본문 위치와 배치가 유지됐고 닫은 뒤 다시 스크롤됐다. 패널 교체와 더보기 전환 때 잠금·입력 차단이 중복되지 않는 것도 확인했다.

CLI 검사와 VSCode 확장 진단은 별개다. 실제 주문 저장·알림 권한 변경·물리적 터치·화면 낭독기 검증은 포함하지 않는다.
