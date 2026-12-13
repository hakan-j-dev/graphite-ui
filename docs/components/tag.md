# Tag, SelectableTag와 TagSet

[2026-12-14 웹 기준 점검](../audit-web-content.md)에 현재 판정과 변경 근거를 정리했다. 아래 고정 구현 비교는 이전 이식 기록이다.

## 원본과 적용 범위

확인일: 2026-10-29. 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/tag/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/tag/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/tag/accessibility)과 Svelte의 [Tag](https://svelte.carbondesignsystem.com/components/Tag), [TagSet](https://svelte.carbondesignsystem.com/components/TagSet), [TooltipDefinition](https://svelte.carbondesignsystem.com/components/TooltipDefinition)을 확인했다. 공개 계약은 고정 `carbon-components-svelte` **0.113.1**의 실제 소스와 타입을 따른다. 외형은 고정 `@carbon/styles` **1.118.0**의 Tag SCSS와 현재 테마를 사용하며, 고유 치수는 참고 환경에서 추출한 토큰으로 연결한다. 공통 규격은 [기초 규격](../foundations.md)을 따른다.

공용 구현은 Svelte 5의 바인딩·snippet·콜백을 사용한다. 공식 AI 변형은 아래의 `decorator`·`slug` snippet으로 연결한다. React의 `as`·`text` 같은 별도 기본 계약은 추가하지 않는다.

## Tag 공개 계약

- `type`의 12색, `size`의 `sm`·`default`·`lg`, `filter`, `disabled`, `interactive`, `href`, `skeleton`, `inline`, `title`, `maxWidth`, `icon`, `id`와 바인딩 가능한 `ref`를 제공한다. 크기는 개별 지정 → TagSet 지정 → `default` 순이다.
- 분기는 Skeleton → 필터 → 링크 → 버튼 → 일반 Tag 순이다. `children` snippet은 필터 슬롯의 `{ props: { class: "bx--tag__label" } }`도 받으며 기본 내용이 없으면 필터는 `type`을 표시한다. `iconChildren` snippet은 원본의 이름 있는 아이콘 슬롯이며 `icon` 컴포넌트보다 우선한다. 원본처럼 필터 분기에는 장식 아이콘을 추가하지 않는다.
- 네이티브 속성은 실제 요소에 전달한다. 일반 Tag는 원본처럼 click을 전달하지 않는다. 필터의 본문 click과 `onclose`는 구분한다. ×는 전파를 막고 `CustomEvent<null>`을 전달하며 실제 제거는 호출자가 결정한다. 링크·버튼과 Skeleton은 원본에 있는 마우스 이벤트를 전달한다.
- 비활성 링크는 `href`를 제거하고 `role="link"`, `aria-disabled`를 유지한다. 고정 Svelte는 클릭 콜백을 그대로 전달한다. Graphite는 [Link](link.md)처럼 비활성 링크를 클릭해도 해당 태그와 상위 행의 동작이 실행되지 않도록 기본 동작·콜백·전파를 차단한다. 새 창 링크에는 기본 `rel`을 제공하며 명시한 `rel`이 우선한다. URL은 호출자가 완성해 전달한다. 인터랙티브형은 네이티브 버튼이다.
- `maxWidth`에서는 실제 라벨을 측정한다. v11의 기본 최대 너비도 같은 측정을 수행해 잘린 문구를 확인할 수 있게 한다. 잘린 일반·필터 라벨은 포털 `TooltipDefinition`을 사용하고, 링크·버튼은 중첩 버튼을 피하도록 네이티브 `title`을 사용한다. 기본 최대 너비 측정은 Svelte API와 v11 스타일을 연결하는 보정이다.
- `TagSkeleton`은 세 크기와 네이티브 속성·마우스 이벤트를 제공한다. 공용 Skeleton 키프레임, 동작 줄이기와 Safari 보정을 유지한다. 필터 ×의 내부 포커스, 고대비 역상 포커스와 outline 색상의 경계 안쪽 hover도 원본을 따른다.

[웹 권고](https://www.carbondesignsystem.com/building-blocks/core/components/tag/guidelines)에 따라 작은 태그에서는 장식 아이콘을 생략한다. 닫기 버튼은 표시한다.

## AI 표시와 설명

공식 React **1.118.0**의 [Tag 원본](../../references/carbon-reference/upstream/tag-react-1.118.0.tsx)과 같은 버전의 Tag SCSS를 대조했다. `decorator`는 단일 `AILabel`을 직접 렌더링하는 snippet이다. 이전 이름인 `slug`도 받으며 둘 다 있으면 `slug`가 우선한다. 기본 Tag는 decorator wrapper를 사용하고 slug와 필터는 내부 문맥 provider를 `display: contents`로 연결해 라벨·AI·닫기 순서의 배치를 유지한다.

설명 표시는 부모 Tag의 크기에 관계없이 `size="sm"`, `kind="inline"`으로 정규화한다. 표시 글자·앞의 점과 hover 경계는 Tag 색상을 상속하며, 필터의 최소 조작 너비는 `tag-ai-rules.mjs`가 원본에서 추출한다. `interactive`·링크·Skeleton과 선택형·조작형 클래스에서는 설명을 추가하지 않는다. 일반 장식·텍스트나 AILabel을 감싼 요소도 표시하지 않는다. `SelectableTag`에는 AI 표시를 넣지 않는다.

React의 요소 타입 검사·복제는 Svelte의 snippet 문맥과 직접 자식의 표시 경계로 연결한다. 문맥은 해당 AILabel에서만 소비하며 설명 본문의 중첩 AILabel은 자신의 크기와 종류를 유지한다. snippet의 생성·mount는 Svelte가 수행하며 표시 경계는 시각·접근성 정규화다. 임의 React 요소를 해석하는 API와 같은 것으로 설명하지 않는다. AILabel 자체의 설명·작업·포커스 계약은 [AI label](ai-label.md)을 따른다.

필터의 설명 열기·설명 안의 작업과 ×로 필터를 해제하는 동작은 별개다. 원본처럼 `disabled` Tag는 닫기 버튼을 비활성화하며 장식 AILabel에 disabled를 자동 전달하지 않는다. 새 서비스 사용처에서 AI를 붙일지는 해당 업무 목적을 먼저 판단한다.

## SelectableTag 공개 계약

`selected`는 양방향 바인딩이며 `aria-pressed`에 반영한다. click 뒤 상태를 토글하고 `onchange`에 `CustomEvent<{ selected: boolean }>`을 보낸다. 원본 순서대로 네이티브 `onclick`을 먼저 호출한다. Enter·Space는 네이티브 버튼으로 동작하며 `disabled`에서는 상태를 바꾸지 않고 탭 순서에서도 제외한다.

`type`, `size`(`sm`·`default`·`lg`), `disabled`, `icon`, `id`, `children`·`iconChildren` snippet과 네이티브 버튼 속성·이벤트를 제공한다. 기본 선택형은 v11의 표면·역상 선택·경계 토큰을 사용한다. 고정 Svelte의 `type`도 보존하며, 명시하면 v11의 해당 색상 규칙이 적용된다. 현재 공식 사용 지침의 선택형은 기본 핵심 색상을 권장하므로 새 사용처에서 색상형 분류와 선택 상태를 혼용하지 않는다. 이 부품은 원본처럼 TagSet에 항목을 등록하지 않는다.

## TagSet 공개 계약

| 영역      | 속성과 동작                                                                                                                                    |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 배치      | `align="start"`, `multiline=false`, `gap=3`. gap은 원본 Stack의 0–13 척도나 CSS 길이 문자열                                                    |
| 측정      | `maxVisible`, `measurementOffset=0`, `containingElement`. 비어 있으면 자체 wrapper 너비를 사용                                                 |
| 공통 크기 | `size`를 문맥으로 제공하며 개별 Tag의 명시적 크기가 우선                                                                                       |
| 초과 설명 | `overflowAlign="center"`, `overflowDirection="bottom"`. 기본은 숨긴 라벨을 쉼표로 연결하고 `overflowTooltip({ tags, count })` snippet으로 교체 |
| 콜백      | `onclickOverflow`, `oncloseTag`, `onoverflowChange`                                                                                            |

콜백의 `CustomEvent.type`은 원본의 `click:overflow`, `close:tag`, `overflow:change`를 유지한다. detail은 각각 `{ count }`, `{ tag, index }`, `{ count }`다. `oncloseTag`는 호출 시점의 등록 항목과 인덱스를 알리며 직접 제거하지 않는다.

`carbon:TagSet` 문맥은 `items`, `overflowIds`, `size`, 등록·해제·갱신·닫기 알림을 제공한다. 등록과 갱신을 같은 microtask 큐에 모으고 새 등록 때 실제 DOM 순서로 정렬한다. Tag는 mount 때 라벨과 요소를 등록하고 크기·비활성·필터·색상 변경을 반영하며 unmount 때 해제한다. 초과 표시 자신은 문맥을 가려 항목으로 재등록되지 않는다.

단일 줄은 태그·초과 표시·가용 너비를 측정하고, 여러 줄은 `maxVisible`까지만 남기며 생략하면 전부 표시한다. 숨긴 Tag는 측정 가능한 DOM을 유지하면서 `visibility`, `pointer-events`, 위치를 바꾼다. ResizeObserver와 등록 항목·표시 개수·여러 줄 변경이 재측정을 요청한다. 측정과 새 등록 때의 DOM 정렬, 기존 keyed 항목의 순서만 바꿨을 때 다시 정렬하지 않는 동작, 간격을 가용 너비 계산에 더하지 않는 동작은 고정 원본을 보존한다.

## TooltipDefinition 공개 계약

`tooltipText`, 바인딩 가능한 `open=false`, `align="center"`, `direction="bottom"`, `id`, `clickToOpen=false`, `enterDelayMs=100`, `leaveDelayMs=300`, 바인딩 가능한 버튼 `ref`와 `portalTooltip`을 제공한다. `children`은 트리거, `tooltip` snippet은 설명 내용이다. `onclick`·`onfocus`·마우스 콜백은 네이티브 이벤트이며 `onopen`·`onclose`는 `CustomEvent<null>`이다. 나머지 네이티브 속성은 외부 span에 전달한다.

포커스는 즉시 열고 blur는 닫는다. hover 진입·이탈에는 지정한 지연을 적용한다. 클릭 모드는 click으로 토글하고 hover 진입·포커스 열기를 생략한다. Escape는 닫고 예약된 열기를 취소한다. 제거될 때 예약 작업도 정리한다.

비포털 설명은 닫혀도 설명 DOM과 `aria-describedby` 연결을 유지하고, 지정한 위·아래와 세 정렬로 표시한다. 포털 선택을 생략하면 `carbon:Modal` 문맥을 따른다. 명시하면 그 값이 우선한다. 포털은 공용 [FloatingPortal](portal.md)을 사용해 고정 Svelte 원본의 간격 보정, 정렬·너비·방향 반전과 스크롤·크기·앵커 변경을 따른다. 가까운 dialog/popover 안에 붙이고 해당 대화상자가 닫히면 정리한다. 화면 가장자리의 수평 밀어 넣기나 일반 overflow 조상의 자동 탐지는 고정 계약에 없으므로 추가하지 않는다.

상태 표시의 `DefinitionTooltip`은 React 기반의 별도 기존 서비스 API이며, `definition`, `align`, `autoAlign`, `defaultOpen`, `openOnHover` 등을 받는다. 이름이 비슷한 두 부품의 속성을 서로 치환하지 않는다. 일반 Tooltip과 TooltipFooter의 계약은 [Tooltip](tooltip.md)에 있다.

## 검증

`TagPreview.svelte`와 `scripts/component-tests/tag.mjs`는 실제 공용 소스를 사용한다. Chromium의 390·768·1280px × white·g100에서 색상·크기·아이콘·Skeleton, 링크·버튼·일반 분기, 필터의 라벨·닫기 분리와 Enter·Space, 선택 바인딩·콜백 순서·비활성, 잘린 문구 설명, TagSet 등록·해제·크기·속성 갱신과 초과 표시·키보드·사용자 설명을 확인한다. TooltipDefinition의 방향·정렬·포털·지연·외부 열림·Escape와 네이티브 대화상자의 자동 포털도 포함한다.

`tag-ssr.test.mjs`는 37개 상태의 루트 태그와 최초 네이티브·ARIA 속성, 필터 닫기 연결과 설명 DOM을 설치된 고정 원본과 직접 대조한다. 실제 인증·배정 저장, 화면 낭독기와 물리 기기의 터치는 검증에 포함하지 않는다.

`TagAIPreview.svelte`와 `tag-ai.mjs`는 같은 여섯 화면 조건에서 12색의 실제 글자·점·hover 경계, 세 부모 크기의 작은 inline 정규화, 설명 열기·작업·Escape와 포커스, 필터 닫기·비활성, slug 우선·제거·일반 장식 제외, 중첩 AILabel의 독립 문맥, 열린 설명의 제거와 RTL을 확인한다. `tag-ai-ssr.test.mjs`는 같은 React 런타임에서 생성한 12개 의미 구조와 대조하며 Svelte의 조건부·배열·객체 class도 확인한다.
