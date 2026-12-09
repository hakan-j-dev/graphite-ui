# 상태 표시(StatusIndicator)

2026-10-26에 Carbon v11의 [Status indicators](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators)를 직접 확인했다. 온라인 패턴의 갱신일은 2026-08-12다. 고정한 `@carbon/styles` 1.118.0의 ShapeIndicator·Tooltip·Popover SCSS와 같은 커밋의 [React ShapeIndicator](https://github.com/carbon-design-system/carbon/blob/571cd549545dd156e11f06fd046eb14efa6a61c3/packages/react/src/components/ShapeIndicator/index.tsx), [DefinitionTooltip](https://github.com/carbon-design-system/carbon/blob/571cd549545dd156e11f06fd046eb14efa6a61c3/packages/react/src/components/Tooltip/DefinitionTooltip.tsx), [Popover](https://github.com/carbon-design-system/carbon/blob/571cd549545dd156e11f06fd046eb14efa6a61c3/packages/react/src/components/Popover/index.tsx)를 기준으로 이식했다. 원본 API 이름은 `preview__ShapeIndicator`이며 React 런타임은 앱에 추가하지 않는다.

## API와 원본 종류

| 속성               | 기본값  | 역할                                                    |
| ------------------ | ------- | ------------------------------------------------------- |
| `kind`             | 필수    | 아래 원본 종류 또는 가벼운 주의에 쓰는 `caution-minor`  |
| `label`            | 필수    | 일반 표시의 이름과 compact 툴팁 내용                    |
| `compact`          | `false` | 아이콘과 설명 버튼만 표시                               |
| `hideTooltip`      | `false` | `compact`에서 읽기 전용 아이콘 표시                     |
| `textSize`         | `12`    | 원본의 `12` 또는 `14` 선택                              |
| `align`            | `right` | compact 툴팁의 12가지 방향·시작·끝 정렬                 |
| `autoAlign`        | `false` | 화면 경계에 따라 compact 툴팁의 정렬 자동 변경          |
| `shapeDescription` | `label` | compact 표시를 보조기술에 전달하는 이름                 |
| `class`, `ref`     | 없음    | 원본 클래스·참조를 Svelte의 `class`와 `bind:ref`로 연결 |
| 나머지 HTML 속성   | 없음    | `id` 등 컨테이너의 네이티브 속성으로 전달               |

| `kind`        | 모양                    | 원본 색상 토큰                           |
| ------------- | ----------------------- | ---------------------------------------- |
| `failed`      | `Critical`              | `status-red`                             |
| `critical`    | `CriticalSeverity`      | `status-red`                             |
| `high`        | `Caution`               | `status-red`                             |
| `medium`      | `DiamondFill`           | `status-orange`, `status-orange-outline` |
| `low`         | `LowSeverity`           | `status-yellow`, `status-yellow-outline` |
| `cautious`    | `Caution`               | `status-yellow`, `status-yellow-outline` |
| `undefined`   | `DiamondFill`           | `status-purple`                          |
| `stable`      | `CircleFill`            | `status-green`                           |
| `informative` | `LowSeverity`           | `status-blue`                            |
| `incomplete`  | 원본의 반만 채운 원 SVG | `status-blue`                            |
| `draft`       | `CircleStroke`          | `status-gray`                            |

원본의 `draft`를 별도 이름으로 바꾸지 않는다. 업무가 사용하는 종류와 컴포넌트가 제공하는 전체 종류를 구분한다. 글자·모양·간격·색상 규격은 [기초 규격](../foundations.md#상태-표시의-글자와-색상)에 둔다. 아이콘 패키지의 이 자산들은 16 단위 도형이므로 원본에 맞는 `viewBox="0 0 16 16"`을 전달한다. 패키지 원본은 수정하지 않는다.

`caution-minor`는 가벼운 주의 상태를 표현하며 원본 `cautious`의 노란색 주의 아이콘을 사용한다.

## 구조와 접근성

- 일반 표시는 원본의 flex 컨테이너 안에 장식 SVG와 보이는 레이블을 차례로 둔다. 자체 탭 정지나 live region을 만들지 않는다.
- compact의 기본 동작은 원본의 `DefinitionTooltip`이다. 아이콘은 `aria-hidden="true"`, 버튼 이름은 시각적으로 숨긴 `shapeDescription`이며 생략하면 `label`을 쓴다. 설명 내용은 `label`이다.
- 상호작용이 필요 없는 상태에는 `compact hideTooltip`을 쓴다. 아이콘과 함께 시각적으로 숨긴 `shapeDescription` 또는 `label`을 보조기술에 전달하며 탭 순서에서 제외된다. 고정 Carbon 원본의 compact 표시에 추가한 선택지다.
- compact 버튼은 `aria-controls`, `aria-describedby`, `aria-expanded`를 제공한다. 포커스·호버에서 열리고, Enter·Space와 왼쪽 마우스 누르기로 전환한다. Escape, 포커스 이탈과 영역 이탈에서 닫힌다. 표시와 닫기에 별도 모션을 추가하지 않는다.
- 상태 변경은 호출 화면의 별도 행동이 맡는다.

## 내부 DefinitionTooltip

`src/lib/tooltip/DefinitionTooltip.svelte`는 원본의 `align`, `autoAlign`, `defaultOpen`, `definition`, `id`, `openOnHover`, `tooltipText`, `triggerClassName`과 버튼 속성을 받는다. 기본 정렬은 `bottom`, `defaultOpen`과 `openOnHover`는 거짓이다. `definition`과 children은 Svelte snippet도 받을 수 있다. 원본의 이전 정렬 이름과 `tooltipText`도 처리하며 새 호출은 현재 이름과 `definition`을 쓴다.

원본이 이 조합에서 지정하는 caret·high contrast·그림자 없음, 고정 정렬과 RTL 규칙을 보존한다. `autoAlign`은 원본과 같은 Floating UI의 offset·flip·arrow·hide와 위치 갱신을 사용한다. 화면 경계에서 위치를 바꾸고 기준 버튼이 가려지면 설명도 숨긴다. 기존 IconButton용 `Tooltip`은 별도 부품이며, 이 구현을 범용 Popover 전체 API로 설명하지 않는다.

CSS `zoom`을 적용한 영역에서 뷰포트에 고정된 툴팁은 기준 요소와 잘림 경계를 자체 배율의 CSS 픽셀로 변환한다. `shift`는 자동 정렬된 설명을 화면 안으로 이동한다. 2026-12-10에 고정 Carbon 원본과 Floating UI 1.8.0을 대조했다. [확대 좌표 차이](https://github.com/floating-ui/floating-ui/pull/3492)

## 검증

`npm run test:browser -- status-indicator`는 읽기 전용 표시의 접근성 이름과 탭 이동, 1배와 1.25배 자동 정렬, 확대된 화면 가장자리, 스크롤과 Escape 닫힘을 확인한다.

2026-10-26에 내부 브라우저에서 같은 고정 버전의 원본 React ShapeIndicator와 이식한 Svelte를 독립 비교 화면에 나란히 확인했다. 11종류의 12·14px와 compact, 긴 레이블을 포함한 36개 사례를 white·g10·g90·g100에서 대조해 계산된 글자 규격, 크기, SVG 경로와 채움 색상이 일치했다. 툴팁의 12개 고정 정렬과 12개 자동 정렬에서 위치·크기·화살표·패딩·접근성 속성을 비교했고 RTL도 같은 범위로 확인했다.

compact의 포커스 진입, Enter·Space 전환, Escape·포커스 이탈·호버 이탈 닫기를 조작했다. 390·768·1280px에서 가장자리 툴팁이 화면 안에 놓이는 것, 열린 상태에서 너비를 바꿔도 위치가 갱신되는 것, 스크롤로 기준 버튼이 화면 밖에 가려지면 툴팁도 숨겨지는 것을 확인했다.

물리 기기의 터치, 화면 낭독기와 VSCode 확장 진단은 이 검증에 포함하지 않는다.
