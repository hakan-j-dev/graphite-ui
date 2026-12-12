# ProgressIndicator, ProgressStep, ProgressIndicatorSkeleton

선형 작업의 완료·현재·남은 단계를 보여준다. 사용자가 직접 입력하는 작업의 위치를 표현하며, 시스템 처리량을 나타내는 ProgressBar와 역할이 다르다. 단계의 업무 의미와 완료 조건은 사용처가 정한다. 공통 기초와 검증은 [디자인 시스템](../README.md), 전체 이식 범위는 [전체 컴포넌트 이식](../component-parity.md), 실제 입력 단계를 나누는 판단은 [입력 흐름](../patterns.md)을 따른다.

## 원본과 구현 기준

2026-10-28에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator/accessibility), [Svelte API](https://svelte.carbondesignsystem.com/components/ProgressIndicator.md)를 확인했다. 공개 계약과 동작은 고정 `carbon-components-svelte` 0.113.1의 세 Svelte 파일과 타입, 등록 배치·ID 선택·포커스 이동 보조 함수를 기준으로 한다. 외형은 고정 `@carbon/styles` 1.118.0의 `scss/components/progress-indicator/_progress-indicator.scss`와 reset을 따른다.

고정 Svelte CSS도 대조했다. 현재 Styles의 라벨 `focus-visible` 테두리·호버색·전환과 고정 Svelte CSS에 남은 이전 버튼 포커스·색상·전환을 혼합하지 않는다. 고유 너비·높이·아이콘 및 보조 라벨 위치와 라벨 행간은 원본에서 추출한다. 반복 Skeleton은 기존 원본 모션 함수를 재사용한다.

온라인 Svelte 문서에 추가된 `statusText`는 고정판에 없다. 같은 문서가 설명하는 좁은 영역의 `spaceEqually` 축소도 고정판과 다르다. 2026-12-13에 [웹 규격](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator/specifications)을 확인했다. 가로 단계는 일반형과 균등 배분형 모두 최소 8rem(128px)을 확보한다. 고정 Styles 일반형의 최솟값은 7rem이다. 원본에는 화면 전환점이나 자동 세로 전환이 없으므로 좁은 영역의 방향과 스크롤은 사용처가 결정한다.

`ui/ProgressIndicator.svelte`, `ProgressStep.svelte`, `ProgressIndicatorSkeleton.svelte`는 Svelte 5 props·바인딩·snippet과 네이티브 요소, Tailwind 유틸리티로 구현한다. 기존 Carbon 컴포넌트나 가공 CSS를 실행 의존성으로 가져오지 않는다. 타입·문맥·키보드와 공통 외형은 `progress-indicator-context.ts`에 둔다.

## 공개 계약

| 부품                      | 지원 범위                                                                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| ProgressIndicator         | `currentIndex=0`, `selectedId`, `vertical=false`, `spaceEqually=false`, `preventChangeOnClick=false`, `allowIncompleteClick=false`, `children()` |
| ProgressStep              | `complete=false`, `current=false`, `disabled=false`, `invalid=false`, `description=""`, `label=""`, `secondaryLabel=""`, `id`                    |
| ProgressIndicatorSkeleton | `vertical=false`, `spaceEqually=false`, `count=4`                                                                                                |
| 상태 바인딩               | 루트의 `currentIndex`·`selectedId`, 단계의 `current`                                                                                             |
| 단계 콘텐츠               | `children({ props })`의 `props.class`를 라벨 요소에 전달. `icon({ complete, current, invalid, description })`으로 아이콘 교체                    |
| 선택 알림                 | `onchange`에 `CustomEvent<number>` 전달. 이벤트 이름은 `change`, 내용은 선택한 등록 인덱스                                                       |
| 네이티브 전달             | 루트와 Skeleton의 속성·클래스·스타일·DOM 콜백은 `ul`, 단계의 나머지 속성은 `li`에 전달                                                           |
| 단계 이벤트               | `onclick`, `onmouseover`, `onmouseenter`, `onmouseleave`, `onkeydown`, `onfocus`, `onblur`는 내부 버튼에서 전달                                  |

`allowIncompleteClick`의 기본값은 `false`이며, 고정 원본 `carbon-components-svelte` 0.113.1과 동일하게 완료 단계만 선택할 수 있다. 앞 단계가 끝나기 전에 다른 단계에서 먼저 처리할 수 있는 작업을 조회해야 하는 화면은 `allowIncompleteClick=true`로 활성화한다. 이때 활성 상태인 미완료 단계도 클릭, Enter 또는 Space로 선택할 수 있다.

원본 `on:change`는 Svelte 5의 `onchange` 콜백으로 옮겼다. 외부 인덱스·ID 변경과 단계 추가·삭제에 따른 선택 보정은 선택 이벤트를 만들지 않는다. 현재 단계가 선택 조건을 충족하면 다시 실행할 때 같은 인덱스의 선택 이벤트가 발생한다. `preventChangeOnClick`은 선택과 선택 알림을 차단하며 버튼의 네이티브 콜백은 전달한다.

`current`는 부모 문맥 안에서 루트 선택을 반영한다. 부모 없이 단독으로 사용하면 전달한 값을 유지하고 클릭은 선택 상태를 바꾸지 않는다. `complete`를 인덱스에서 자동으로 계산하거나 미완료 단계를 임의로 완료 처리하지 않는다.

## 인덱스·ID와 동적 단계

`selectedId`가 `undefined`이면 `currentIndex`를 사용한다. 범위 밖 인덱스는 원본처럼 현재 단계가 없는 상태로 남는다. `selectedId`가 있으면 인덱스보다 우선하고, 안정적인 단계 `id`를 함께 사용한다. 해당 ID가 없으면 현재 인덱스를 남은 단계 범위로 보정해 그 ID를 선택한다. 보정은 비활성 여부를 건너뛰지 않는다. 빈 목록에서는 기존 ID·인덱스를 유지하고 이후 등록된 목록에 맞춰 다시 보정한다.

고정판의 인덱스는 **자식 등록 순서**다. 같은 렌더에서 등록하는 단계를 한 번에 반영하고 같은 ID의 상태 변경은 기존 항목을 갱신한다. 제거한 항목 뒤의 등록 인덱스는 다시 매긴다. 이미 표시된 keyed 단계를 재정렬해도 등록 순서를 바꾸지 않으며, 나중에 DOM 앞에 삽입한 단계도 등록 목록 끝에 추가된다. 따라서 동적 재정렬에서는 DOM 위치와 `currentIndex`가 다를 수 있다. ID 선택은 같은 논리적 단계를 유지하며 키보드 탐색은 실제 DOM 순서를 따른다. 이 차이를 원본의 동작으로 기록하며, 공용 부품에서 업무 단계 순서를 다시 정하지 않는다.

원본의 `CarbonProgressIndicatorContext` 타입을 루트 모듈에서 제공한다. 단계 등록과 선택에 쓰는 새 문맥과 전환 중인 `carbon:ProgressIndicator` 문맥도 함께 제공한다.

## 표시·키보드와 접근성

루트는 목록, 각 단계는 목록 항목과 네이티브 버튼을 유지한다. 완료·현재·미완료의 아이콘과 진행선을 표시하며, 오류 아이콘은 현재·완료 아이콘보다 우선한다. 오류와 완료의 숨김 상태 문구도 원본대로 유지한다. `description`은 기본 아이콘의 제목에 전달한다. 현재 버튼은 `aria-current="step"`, 비활성 버튼은 `disabled`·`aria-disabled`와 탭 제외를 사용한다.

미완료 단계를 포함한 모든 활성 단계에 Tab으로 접근할 수 있다. 가로에서는 화면 방향에 맞춰 좌우, 세로에서는 위아래 방향키가 활성 단계 사이를 순환한다. RTL 가로 배치에서는 왼쪽 화살표로 목록의 다음 단계로 이동한다. Home·End는 첫·마지막 활성 단계로 이동한다. Enter·Space는 클릭과 같은 선택 조건을 따른다. 방향키는 포커스만 옮기며, 모두 비활성인 경우에는 기존 포커스를 유지한다.

기본 가로 단계는 웹 규격의 최소 너비를 갖고 긴 라벨을 말줄임한다. `spaceEqually`는 남은 너비를 나누며 같은 최소 너비를 유지한다. 세로에서는 이를 적용하지 않고 라벨·보조 문구를 문서 흐름에 배치한다. 라벨이 길어졌다는 이유로 툴팁을 자동 생성하지는 않는다. 필요한 설명과 라벨 콘텐츠는 사용처가 제공한다.

Styles 원본의 호버는 `any-hover`, 키보드 표시는 버튼의 `focus-visible`에서 라벨에 적용한다. 이 라벨 테두리는 원본이 직접 지정한 실선이며 별도의 `focus-outline` mixin을 적용하지 않는다. 동작 줄이기에서는 라벨 전환과 Skeleton 반복을 중단한다. Skeleton은 원본처럼 비상호작용 요소를 가진 `ul`이며 루트의 네이티브 속성은 호출자가 전달할 수 있다.

## 검증

[검증 화면](../../preview/ProgressIndicatorPreview.svelte)은 `npm run preview` 후 `?component=progress-indicator`에서 연다. [반복 가능한 브라우저 검사](../../scripts/component-tests/progress-indicator.mjs)는 `npm run test:browser -- progress-indicator`로 실행한다. 화면은 고정판의 가로 최소 너비를 바꾸지 않고 외부 스크롤 영역을 사용한다.

2026-10-28 실제 Chromium의 390·768·1280px와 `white`·`g100` 조합에서 다음을 확인했다.

- 가로·세로·동일 간격의 표시와 고정판 최소 너비, 라벨·아이콘·선의 고유 규격, 긴 라벨의 말줄임과 보조 문구 줄바꿈을 확인했다. 원본에 미디어 전환점이 없어 별도 반응형 경계를 만들지 않았다.
- Tab·Shift+Tab, 방향키 순환·Home·End, Enter·Space와 포인터 선택, 미완료·비활성·모두 비활성, 현재 완료 단계의 재실행과 클릭 선택 방지를 확인했다.
- 외부 인덱스·ID와 `current` 바인딩, 상태 변경, 등록 순서와 keyed DOM 재정렬, 앞쪽 삽입·삭제, 선택 ID 제거·없는 ID·빈 목록의 보정과 마운트 전환을 확인했다.
- 두 snippet의 상태와 클래스, 아이콘 제목·현재 단계 ARIA·상태 접미사, 루트·단계·Skeleton의 속성·스타일·클릭과 단계의 포커스·키보드·마우스 전달을 확인했다.
- 독립 단계, 두 Skeleton 배치와 기본·동적·빈 개수, 반복 시간, RTL의 읽기·키보드 순서, 동작 줄이기 변경과 고대비 포커스를 확인했다. 데스크탑 기본 화면과 어두운 모바일 세로 화면의 실제 스크린샷으로 아이콘·진행선·긴 문구 배치를 검토했다.

관련 파일의 ESLint와 Svelte 진단은 오류·경고가 없었고 기초·정식 Tailwind 표기 검사도 통과했다. 저장소 전체 검사 결과는 전체 이식 기록에서 관리한다. 화면 낭독기, 물리 기기와 다른 브라우저의 검증은 포함하지 않는다.
