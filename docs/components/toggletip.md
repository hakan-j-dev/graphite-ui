# Toggletip과 ToggletipFooter

2026-10-28에 [공식 Toggletip 지침](https://www.carbondesignsystem.com/building-blocks/core/components/toggletip/guidelines)과 [Svelte Toggletip 문서](https://svelte.carbondesignsystem.com/components/Toggletip.md)를 확인했다. 클릭으로 여는 보충 설명에 링크와 행동을 담는다. 동작과 공개 계약은 고정 `carbon-components-svelte` **0.113.1**, 글자·색상·간격·고대비 상태는 `@carbon/styles` **1.118.0**을 따른다.

## 공개 계약

| 영역   | 구현과 기본값                                                                                                           |
| ------ | ----------------------------------------------------------------------------------------------------------------------- |
| 위치   | `direction="bottom"`, `align="center"`, 네 방향과 세 정렬                                                               |
| 상태   | 바인딩 가능한 `open=false`, 변경 시 `onopen`·`onclose`의 `CustomEvent<null>`. 최초 상태에서는 이벤트를 보내지 않음      |
| 트리거 | Information 기본 `icon`, `iconName=""`, `iconDescription="Show information"`, `labelText=""`, button `ref` 바인딩       |
| 내용   | `children`, `iconChildren`, `labelTextChildren` snippet. 나머지 네이티브 속성·이벤트는 트리거와 내용의 내부 span에 전달 |
| 포털   | `portalTooltip` 명시 값을 우선하며 생략하면 `carbon:Modal` 문맥에서 포털을 사용                                         |
| Footer | children과 div의 네이티브 속성·이벤트 전달                                                                              |

hover와 포커스만으로 열리지 않는다. 네이티브 button의 클릭·Enter·Space로 열고 닫으며 트리거 포커스를 유지한다. 내용으로 Tab 이동할 수 있고 Escape는 닫은 뒤 트리거로 돌아간다. 외부 클릭과 포커스 이동은 닫되 관련 대상이 없는 focusout에서는 내용을 클릭한 것으로 간주해 유지한다. 트리거·포털을 모두 내부 영역으로 취급하고, 여는 클릭의 전파가 끝난 뒤 외부 클릭 리스너를 연결한다. 닫힘·unmount 때 리스너와 포털을 정리한다.

## 외형과 원본 차이

설명 본문과 문단은 v11 `body-01`, 레이블은 `label-01`과 논리 끝 간격을 사용한다. 역상 내용은 Link의 기본·hover·visited·focus 변수와 Button의 포커스 변수를 전달한다. 열린 아이콘과 hover 아이콘은 기본 테마의 primary 역할, 강제 색상에서는 `Highlight`를 사용한다. Footer는 원본의 양끝 행동 배치와 열 간격을 따른다.

[Popover](popover.md)의 caret과 FloatingPortal의 거리·start/end 보정은 고정 Svelte의 같은 계산 체계를 유지한다. v11 caret 치수만 교체해 앵커와 화살표 위치를 어긋나게 하지 않는다. 화면 경계 자동 shift와 일반 overflow 조상에 따른 자동 포털 선택은 고정판 계약에 없으므로 제공한다고 기록하지 않는다.

고정 원본의 포털 내용에는 focusout 처리가 빠져 있어 내용에서 바깥 조작으로 이동한 뒤에도 열린 상태가 남았다. 별도 원본 Chromium 화면에서 인라인은 닫히고 포털은 유지되는 것을 재현했다. 이식본은 포털에도 같은 내부 영역 판정을 연결한다. 네이티브 Modal에서는 열린 설명의 Escape가 기본 dialog 취소까지 수행하지 않게 처리하고, Modal 닫힘 시 열린 포털을 정리한다.

## 검증

독립 화면은 `ToggletipPreview.svelte`, 반복 브라우저 조작은 `scripts/component-tests/toggletip.mjs`다. 원본 API·상태·컨텍스트에 대한 독립 검토를 마쳤고 발견한 v11 글자·RTL·역상 토큰 차이를 보완했다. `scripts/tests/tooltip-ssr.test.mjs`의 서버 상태·포털·Footer 검사는 통과했다. 2026-10-29 Chromium의 390·768·1280px × white·g100에서 클릭·Enter·Space, Tab과 Escape, 외부 열기·외부 클릭, 인라인·포털 각각의 네 방향과 세 정렬, 사용자 snippet·Footer 속성·역상 링크 hover와 active·버튼의 역상 테두리와 안쪽 포커스 선, unmount와 공용 모달의 네이티브 서비스 표면 수명을 확인했다. RTL의 논리 간격, forced-colors의 Highlight 아이콘과 포커스, 대비 more·less·custom, 동작 줄이기를 확인했고 콘솔 오류·경고는 없었다. 전체 format·verify도 통과했다. 물리 기기의 터치·화면 낭독기·VSCode 확장 진단은 별도 확인 대상이다.
