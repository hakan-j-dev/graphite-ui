# TooltipIcon

아이콘 조작에 짧은 설명을 붙인다. 조작의 접근성 이름은 호출자가 `aria-label` 등으로 제공하고, 설명은 `aria-describedby`로 연결한다. 링크나 입력 등 조작 가능한 내용을 넣는 용도로 쓰지 않는다. 공통 기초는 [기초 규격](../foundations.md), 부유 콘텐츠의 좌표·레이어는 [Portal](portal.md)을 따른다.

## 원본과 구현 기준

2026-10-28에 공식 [Tooltip 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/accessibility), [Svelte TooltipIcon API](https://svelte.carbondesignsystem.com/components/TooltipIcon.md)를 확인했다. 공개 계약·열림 상태·지연과 인접 아이콘 인계는 고정 `carbon-components-svelte` 0.113.1을 기준으로 한다.

`ui/TooltipIcon.svelte`는 네이티브 버튼과 Tailwind로 구현하고 포털 모드는 내부 `PortalTooltip`·`FloatingPortal`을 사용한다. 위치 계산에 연결된 설명·caret 치수는 고정 Svelte CSS에서 추출하고, 표면·글자·아이콘·포커스는 현재 Carbon 기초 역할을 사용한다. 기존 Carbon 컴포넌트·가공 CSS를 실행 의존성으로 가져오지 않는다.

## 공개 계약

| 영역   | 지원 범위                                                                                                        |
| ------ | ---------------------------------------------------------------------------------------------------------------- |
| 콘텐츠 | `tooltipText`, `icon`, `size`, 아이콘 자리 `children()`, 원본 이름 있는 설명 슬롯을 옮긴 `tooltipTextChildren()` |
| 상태   | `bind:open`, `disabled`, `bind:ref`, 설명의 `id`                                                                 |
| 위치   | `direction="top\|bottom\|left\|right"`, `align="start\|center\|end"`, `portalTooltip`                            |
| 지연   | `enterDelayMs`, `leaveDelayMs`                                                                                   |
| 알림   | `onopen`, `onclose`에 원본 이름의 `CustomEvent`와 `detail:null`, 네이티브 버튼 이벤트 전달                       |
| 확장   | 네이티브 버튼 속성·class·style·접근성 이름                                                                       |

일반 모드는 포커스·호버·클릭과 외부 `open`으로 열고, 클릭한 설명은 다시 클릭하거나 포커스를 잃을 때 닫는다. 인접 아이콘이 이미 열려 있으면 진입 지연을 생략하고 이전 설명을 숨긴다. 최초 `open`을 변경 이벤트로 중복 통지하지 않으며, 닫힌 일반 설명은 시각적으로만 숨겨 접근성 설명 관계를 유지한다. 비활성 버튼은 설명을 표시하지 않는다.

포털 모드의 호버·포커스는 원본처럼 내부 표시 상태만 바꾸며 `open` 바인딩과 `onopen`·`onclose`를 바꾸지 않는다. 클릭과 외부 `open`은 공개 상태를 바꾼다. `portalTooltip`을 생략하고 Modal 문맥 안에 있으면 포털을 사용한다. 네이티브 Modal·popover가 닫히면 부유 설명도 닫고, 언마운트 때 지연·관찰자·공유 상태를 정리한다.

트리거에서 포털 설명 위로 포인터를 옮겨도 계속 표시한다. Escape로 열린 설명을 닫을 때는 네이티브 dialog의 기본 취소 동작도 막아 바깥 Modal을 유지한다. 이는 원본의 일반 DOM Modal에서 성립하던 순서를 네이티브 Modal에 연결하기 위한 처리다. 가장자리의 긴 설명에는 [FloatingPortal의 화면 경계 한계](portal.md#공개-계약)를 고려해 정렬을 선택한다.

## 승인된 원본 차이

고정 Svelte 원본은 포털 설명이 호버·포커스로만 열린 경우 `open=false`여서 Escape 리스너를 등록하지 않는다. 2026-10-28 원본 전용 Chromium 화면에서 두 경우 모두 Escape 후 설명이 계속 보이며 `open=false`, 변경 알림 없음인 것을 재현했다. 사용자가 원본의 결함을 함께 수정하도록 승인한 범위에 따라 현재 구현은 내부 포털 표시 중에도 Escape를 받아 설명을 닫는다. 공개 `open`·이벤트의 의미는 원본대로 유지한다.

## 검증

2026-10-28 실제 Chromium의 390·768·1280px와 `white`·`g100`에서 [포털 브라우저 검사](../../scripts/component-tests/portal.mjs)를 실행했다. 일반·포털 포커스·호버, 인접 아이콘 인계·클릭 토글, 외부 상태·변경 이벤트, Escape, 비활성, 사용자 아이콘·설명 snippet, 아이콘 크기와 네이티브 이벤트를 확인했다. Modal·네이티브 popover의 레이어·닫기, 강제 색상 포커스, 동작 줄이기, [서버 HTML](../../scripts/tests/portal-ssr.test.mjs)도 확인했다. 데스크탑의 기본 Popover와 긴 설명, 어두운 모바일의 포털 설명을 스크린샷으로 검토했다.

명령은 `npm run preview` 실행 후 `node scripts/check-component-browser.mjs portal`이다. 저장소 전체 검사 결과는 [전체 이식 기록](../component-parity.md)에서 관리한다. 화면 낭독기, 물리 기기와 다른 브라우저는 검증하지 않았다.
