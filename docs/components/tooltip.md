# Tooltip과 TooltipFooter

2026-10-28에 [공식 Tooltip 지침](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/guidelines)과 [Svelte Tooltip 문서](https://svelte.carbondesignsystem.com/components/Tooltip.md)를 확인했다. 공개 계약은 고정 `carbon-components-svelte` **0.113.1**의 Tooltip·TooltipFooter 실제 소스와 타입을 따른다. 현재 공식 Core의 Tooltip은 짧고 비상호작용적인 설명이다. 고정 Svelte의 `Tooltip`은 링크와 하단 행동을 담는 이전 상호작용 API이므로 이 차이를 구분한다. 새 상호작용 설명의 용도는 [Toggletip](toggletip.md)에서 확인한다.

`TooltipDefinition`의 고정 Svelte 공개 계약과 TagSet의 초과 설명은 [Tag·TooltipDefinition](tag.md#tooltipdefinition-공개-계약)에서 관리한다. React 기반 `DefinitionTooltip`은 별도 API이며 두 이름의 속성을 섞지 않는다.

## 공개 계약

| 영역        | 구현과 기본값                                                                                                                    |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 위치        | `direction="bottom"`, `align="center"`, 네 방향과 세 정렬                                                                        |
| 상태·수명   | 바인딩 가능한 `open=false`, `enterDelayMs=100`, `leaveDelayMs=300`, 변경 시 `onopen`·`onclose`의 `CustomEvent<null>`             |
| 트리거      | `triggerText=""`, `hideIcon=false`, Information 기본 `icon`, `iconName=""`, `iconDescription="Show information"`, `tabindex="0"` |
| 식별자·참조 | 자동 생성하는 `tooltipId`·`triggerId`, `ref`·`refIcon`·`refTooltip` 바인딩                                                       |
| 내용        | 기본 `children`, `iconChildren`, `triggerTextChildren` snippet. 나머지 네이티브 속성·이벤트는 외부 div에 전달                    |
| 포털        | `portalTooltip`을 지정하면 해당 값을 사용한다. 생략하면 `carbon:Modal` 문맥에서 포털을 사용                                      |
| Footer      | `selectorPrimaryFocus="a[href], button:not([disabled])"`와 children. 원본처럼 임의 네이티브 속성 전달은 제공하지 않음            |

마우스 진입·이탈에는 지연을 적용하고, 키보드 포커스는 즉시 연다. 내용과 트리거 사이의 포커스 이동은 유지하며 밖으로 나가면 닫힌다. 내용 클릭·mousedown은 외부로 전파하지 않는다. Footer는 hover 열기에서 포커스를 빼앗지 않는다. 기본 아이콘과 텍스트 전용 트리거의 ARIA 이름·설명 연결, 내용의 dialog 역할을 유지한다.

## 스타일과 원본 차이

내부 `IconButtonTooltip`의 꼬리는 `@carbon/styles` 1.118.0의 `popover/_popover.scss`와 `tooltip/_tooltip.scss`처럼 방향별 삼각형으로 잘라 표시한다. 아이콘용 꼬리는 8×4px이고 왼쪽·오른쪽일 때 두 축을 서로 바꾼다.

v11에는 이 상호작용 Tooltip의 이전 구조가 없으므로 고정 Svelte CSS의 너비·caret·정렬·트리거 글자 규격을 원본에서 추출한다. `tooltip-content-rules.mjs`가 생성하며 고정 수치를 임의로 새로 정하지 않는다. 색상은 현재 Carbon의 역상 표면·글자·링크 역할에 연결하고 Footer는 원본의 배치를 따른다. 일반 PortalTooltip 및 아이콘 설명의 외형과 섞지 않는다.

다음 차이는 원본의 목적을 Svelte 5와 네이티브 dialog에서 보존하기 위한 보정이다.

- `hideIcon`에서도 Escape 후 텍스트 트리거에 포커스를 돌린다. Escape는 대기 중인 열기 타이머를 취소한다.
- 포털 내용에도 인라인 내용과 같은 `aria-labelledby`를 연결한다.
- 상위 대화상자가 닫히면 열린 포털을 정리한다. 열린 설명의 Escape는 기본 취소 동작도 막아 대화상자가 함께 닫히지 않게 한다.
- Footer의 자동 포커스는 Svelte의 DOM 바인딩 완료 뒤 실행한다. 내용 참조 연결 전에 발생한 focusout을 외부 이동으로 오인하는 문제를 막고, 닫힘·unmount 때 예약을 취소한다.

고정판은 일반 overflow 조상을 자동으로 감지해 포털을 선택하지 않는다. 해당 컨테이너에서는 `portalTooltip`을 명시한다. 화면 가장자리의 포털을 안쪽으로 밀어 넣는 보정은 고정 위치 계산에 없으며 이식본도 추가하지 않는다. 현재 온라인 문서에 있는 자동 overflow 포털은 후속 별도 범위다.

## 검증

실제 소스를 쓰는 `TooltipPreview.svelte`와 `scripts/component-tests/tooltip.mjs`에서 트리거·Footer·지연·방향·정렬·포털·Modal, 기존 Button·PasswordInput을 함께 확인한다. `scripts/tests/tooltip-ssr.test.mjs`는 열림·포털 조합의 서버 HTML과 Footer의 문맥 없는 렌더링을 검사한다. 2026-10-28 Chromium의 390·768·1280px × white·g100에서 모든 방향·정렬, 아이콘 숨김·사용자 snippet, 지연 열기·닫힘, Footer의 기본·사용자 주 포커스, Tab 이탈과 Escape 복귀, 포털·외부 바인딩·unmount 참조 정리를 확인했다. Modal의 자동 포털과 닫힘, 기존 아이콘 Button 및 PasswordInput의 이름·조작도 통과했다. RTL, forced-colors, 동작 줄이기, 대비 more·less·custom을 확인했고 콘솔 오류·경고는 없었다. 전체 format·verify와 서버 상태 검사가 통과했다. 물리 기기의 터치, 화면 낭독기와 VSCode 확장 진단은 이 검사에 포함하지 않는다.
