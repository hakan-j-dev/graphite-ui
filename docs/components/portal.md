# Portal과 FloatingPortal

`Portal`은 콘텐츠의 Svelte 문맥을 유지하며 DOM을 지정한 컨테이너로 옮긴다. `FloatingPortal`은 앵커에 맞춘 부유 콘텐츠의 위치와 크기 관찰을 더한다. 스스로 툴팁·메뉴·대화상자의 의미나 포커스 정책을 부여하지 않으며, 이를 사용하는 컴포넌트가 접근성 관계와 열기·닫기를 맡는다. 공통 기초는 [기초 규격](../foundations.md), 전체 이식 범위는 [전체 컴포넌트 이식](../component-parity.md)을 따른다.

`FloatingPortal`에서 내용의 고유 너비를 사용하면서 화면 경계를 넘지 않게 하려면 `constrainToViewport`를 켠다. 기본값은 `false`다. 위아래 배치에서는 좌우 경계를, 좌우 배치에서는 방향 판정 후 좌우와 위아래 경계를 제한한다. 직접 좌표를 지정하는 호출에는 기본값을 유지한다.

## 원본과 구현 기준

2026-10-28에 공식 Svelte [Portal](https://svelte.carbondesignsystem.com/components/Portal.md), [FloatingPortal](https://svelte.carbondesignsystem.com/components/FloatingPortal.md) API와 고정 `carbon-components-svelte` 0.113.1의 컴포넌트·타입·`floating-position`·스크롤·지연·공용 리스너 보조 함수를 확인했다. 원본의 좌표 계산과 방향 전환은 `ui/floating-position.ts`, 열린 기간의 리스너·관찰자와 바깥 클릭 판정은 `ui/portal.ts`에 이식했다. 기존 컴포넌트나 가공 CSS를 실행 의존성으로 가져오지 않는다.

`Portal.svelte`와 `FloatingPortal.svelte`는 Svelte 5 바인딩·snippet과 DOM API로 구현한다. 측정 좌표·너비·호출자가 지정한 `zIndex`는 실행 값이므로 인라인 style로 전달한다. 고정된 콘텐츠의 외형은 호출자가 정의한다.

## 공개 계약

| 부품           | 지원 범위                                                                                                               |
| -------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Portal         | `tag`, `target`, `bind:ref`, `children()`, 네이티브 속성·이벤트·class·style                                             |
| FloatingPortal | `anchor`, `open`, `direction="top\|bottom\|left\|right"`, `target`, `bind:ref`, 네이티브 속성·이벤트·class              |
| 간격           | `gapTop`, `gapBottom`, `horizontalGapLeft`, `horizontalGapRight`, `verticalAlignOffsetLeft`, `verticalAlignOffsetRight` |
| 크기·정렬      | `intrinsicWidth`, `intrinsicAlign="start\|center\|end"`, `zIndex`                                                       |
| 방향 유지      | `lockDirection="none\|after-flip\|always"`                                                                              |
| 콘텐츠         | `children({ direction, rtl })`에 최종 배치 방향과 RTL 여부 전달                                                         |

`Portal`의 기본 대상은 `document.body`다. 대상이 바뀌면 같은 콘텐츠를 이동하고 내부 포커스를 복원한다. 마운트가 해제되면 옮긴 DOM도 정리한다. 서버에서는 자식을 원래 위치에 그린 뒤 브라우저가 마운트할 때 옮긴다.

`FloatingPortal`은 `open`일 때만 그린다. 기본 너비는 앵커를 따르고, `intrinsicWidth`에서는 콘텐츠의 실제 크기를 사용한다. 기본 방향의 공간이 부족하면 원본 계산에 따라 반대로 전환한다. `none`은 계속 재판정하며, `after-flip`은 처음 뒤집힌 방향을, `always`는 최초 측정을 마친 방향을 열린 기간 동안 유지한다. 닫았다 다시 열면 방향 잠금을 새로 계산한다.

`direction`의 `left`와 `right`는 물리 방향이다. 상하 배치의 `intrinsicAlign`에 쓰는 `start`와 `end`는 포털의 글 방향을 따른다. 포털은 기본적으로 앵커의 글 방향을 상속하며 호출자가 `dir`로 지정할 수 있다.

고정 원본은 화면 경계 안으로 좌우 좌표를 밀어 넣지 않는다. 가장자리 앵커에서 긴 콘텐츠를 `center`로 정렬하면 화면 밖으로 나갈 수 있으므로 호출자는 `start`·`end`와 방향을 배치에 맞게 선택한다. 이식 과정에서 원본에 없는 보정 정책을 추가하지 않았다.

명시한 `target`이 없으면 앵커가 속한 네이티브 `dialog` 또는 `[popover]` 안을 사용하고, 그 밖에서는 body로 옮긴다. body에서는 문서 좌표, 별도 대상에서는 고정 좌표를 사용한다. 고정 요소의 배치 기준을 만드는 조상이 있으면 테두리와 스크롤을 포함한 해당 영역의 원점으로 좌표를 변환한다. 스크롤 가능한 조상·창 스크롤·창 크기, 앵커의 class·style 변경과 콘텐츠 크기 변경을 관찰하고 닫을 때 관찰을 해제한다.

CSS `zoom`이 적용되면 앵커, 포털 및 화면의 좌표를 포털의 배율에 맞춰 계산한다. 모달의 변환처럼 고정 요소의 좌표 기준이 바뀌는 경우에도 같은 배율로 원점을 보정한다.

## 검증

2026-10-28 실제 Chromium의 390·768·1280px와 `white`·`g100`에서 [포털 브라우저 검사](../../scripts/component-tests/portal.mjs)를 실행했다. `npm run preview` 실행 후 `node scripts/check-component-browser.mjs portal`로 반복한다.

- Portal의 A·B·body 대상 이동, 동적 태그·네이티브 속성, 입력값·포커스 보존과 마운트 해제를 조작했다.
- FloatingPortal의 앵커 변경, 콘텐츠 크기·간격·너비·z-index, 커스텀 대상, 스크롤·창 크기 갱신과 닫기 후 DOM 제거를 확인했다.
- 방향 잠금 세 가지에서 공간 부족 시 뒤집힘, 앵커 style 변경 뒤 방향 유지와 닫았다 다시 열 때 잠금 초기화를 확인했다.
- 네이티브 Modal과 `[popover]` 안에서 콘텐츠가 같은 최상위 레이어에 머무르는지 확인했다.
- [원본 대조 검사](../../scripts/tests/portal.test.mjs)에서 방향·정렬·좌표·간격·잠금의 2,880개 조합이 고정 Svelte 원본과 일치했다. [서버 검사](../../scripts/tests/portal-ssr.test.mjs)는 포털 계열의 열린·닫힌 최초 HTML을 브라우저 전역 없이 확인한다.

저장소 전체 검사 결과는 전체 이식 기록에서 관리한다. 물리 기기, 화면 낭독기와 다른 브라우저는 검증하지 않았다.
