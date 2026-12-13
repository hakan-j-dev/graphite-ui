# 다중 목록 선택(MultiSelect)

2026-12-14 [공식 웹 재검토](../audit-web-inputs.md)에 따라 포털 사용과 관계없이 일반 선택지는 필드 높이, 유동형은 64px, 유동형의 `condensed`는 40px을 쓴다.

여러 값을 고르는 목록에 사용한다. 같은 자리의 검색은 선택지를 좁히며, 선택한 값과 검색어는 별도로 유지한다. 하나만 고르면 [Dropdown](dropdown.md), 직접 입력과 단일 선택을 함께 받으면 [ComboBox](combo-box.md), 펼쳐 둔 작은 선택지 묶음은 [Checkbox](checkbox.md)를 사용한다. 공통 규격과 확인 절차는 [디자인 시스템](../README.md), 입력 흐름 판단은 [패턴](../patterns.md)을 따른다.

## 원본과 이식 범위

2026-10-29에 Carbon 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/accessibility)과 [Svelte MultiSelect 문서](https://svelte.carbondesignsystem.com/components/MultiSelect.md)를 직접 확인했다. 공식 디자인 자료의 갱신일은 2026-09-30이다.

동작과 공개 계약은 설치한 `carbon-components-svelte` 0.113.1의 `MultiSelect.svelte`, 타입, 두 Skeleton과 내부 그룹·가상 창·검색·범위 선택 계산을 기준으로 한다. 외형은 고정 `@carbon/styles` 1.118.0의 MultiSelect·FluidMultiSelect·ListBox·Checkbox 규격과 실제 고정 `@carbon/react` 1.118.0의 일반·필터형·Fluid AI 조합을 대조한다. 공용 `MultiSelect`, `MultiSelectSkeleton`, `FluidMultiSelectSkeleton`은 Svelte 5와 Tailwind로 구현하며 원본 저작권과 Apache-2.0 출처를 표시한다.

일반·검색·기본·inline·Fluid·condensed·모든 크기와 상태, 그룹, 선택 정렬, 범위 선택, 선택 상한, 네이티브 폼, 가상 목록과 줄바꿈까지 전체 고정 계약을 포함한다. 공개 ListBox의 여섯 부품과 필드·메뉴·선택 해제·가상 창·강조 본체를 직접 공유한다. 같은 네이티브 필드나 메뉴를 MultiSelect 안에 다시 만들지 않는다. 두 Skeleton도 같은 형태의 공용 Skeleton 본체를 사용한다.

현재 온라인 Svelte 문서에는 개별 선택 Tag, 필수값·빈 목록·로딩 표시, 추가 크기·폼 상속과 빠른 스크롤 보정이 더 있다. 이번 고정 버전에 없는 속성을 자동으로 포함하지 않는다. 고정 Skeleton은 추가 크기나 레이블 속성이 없는 단순 형태다.

## 공개 계약

고정 원본의 공개 속성 51개와 `clear(options)`를 유지한다. 슬롯은 같은 이름의 snippet으로, 이벤트는 네이티브 콜백과 `CustomEvent`로 연결한다.

| 범위             | 속성과 콘텐츠                                                                                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 값과 항목        | `items`, `itemToString`, `itemToInput`, `bind:selectedIds`, `bind:value`, `locale`, `sortItem`, `selectionFeedback`, `maxSelectedItems`, `filterable`, `filterItem`           |
| 표시와 상태      | `size="xs"\|"sm"\|"lg"\|"xl"`, `type="default"\|"inline"`, `direction`, `light`, `fluid`, `condensed`, `disabled`, `readonly`, `wrapOptions`, `virtualize`                    |
| 레이블과 안내    | `labelText`, `label`, `placeholder`, `hideLabel`, `helperText`, `invalid`, `invalidText`, `warn`, `warnText`, `useTitleInItem`, `translateWithId`, `translateWithIdSelection` |
| 접근성·검색 안내 | `readonlyText`, `maxSelectedText`, `clearSelectionText`, `selectionClearedText`, `filterResultsText`, `selectTextOnFocus`                                                     |
| 열림과 폼        | `bind:open`, `portalMenu`, `openOnClear`, `name`, `id`와 네이티브 필드 속성                                                                                                   |
| 바인딩과 메서드  | `bind:inputRef`, `bind:multiSelectRef`, `bind:fieldRef`, `bind:selectionRef`, `bind:listRef`, `bind:highlightedId`, `bind:sortedItems`, `clear({focus?,open?})`               |
| 콘텐츠           | `children({item,index,selected,highlighted})`, `group({group,items})`, `labelChildren`, 공식 AI의 `decorator`·이전 `slug`                                                     |
| 이벤트           | `onselect`, `onclear`, `onclose`, `onblur`, 필터 input의 `onfocus`·`oninput`·`onkeydown`·`onkeyup`·`onpaste`, 메뉴의 `onscroll`·`onscrollend`                                 |

`fieldRef`는 일반형의 button 또는 필터형의 div를 반환한다. `inputRef`는 필터 input이며 `multiSelectRef`는 루트, `listRef`는 실제 목록, `selectionRef`는 원본처럼 선택 해제 조작을 가리킨다. 네이티브 속성과 나머지 이벤트는 원본처럼 일반형 button 또는 필터 input에 전달한다. filterable만 전달하는 이름 있는 input 이벤트와 일반형의 사용자 `CustomEvent` blur를 같은 것으로 확대하지 않는다.

## 선택값과 목록

- `selectedIds`와 검색어 `value`를 별도로 바인딩한다. 검색어를 지우거나 검색 결과가 사라져도 선택한 값은 유지한다. 선택한 항목의 체크 수가 실제로 변한 사용자 조작에서 `onselect`로 `selectedIds`, `selected`, `unselected`를 보낸다. 초기 렌더와 외부 값·항목 교체는 같은 선택 이벤트를 만들지 않는다.
- 기본 정렬은 원본의 숫자 비교를 켠 `Intl.Collator`를 사용한다. `sortItem={false}`는 받은 순서를 유지한다. 같은 그룹의 항목은 함께 두고 그룹의 첫 등장 순서를 보존한다. `top`은 선택을 즉시 같은 그룹 위로, 기본 `top-after-reopen`은 닫았다 다시 열 때 위로 올린다. `fixed`는 기존 정렬을 유지한다.
- `isSelectAll` 항목은 현재 검색 범위의 활성 항목만 선택·해제한다. 일부만 선택하면 혼합 상태를 표시한다. 선택 상한이 양수이면 전체 선택 조작을 끄며, 상한에 도달하면 선택하지 않은 항목을 비활성으로 표시하고 이유를 연결한다. 비활성 항목은 값 변경에서 제외한다.
- `readonly`에서도 목록을 열어 값과 선택 상태를 확인할 수 있다. 항목 선택·전체 선택·키보드 해제와 메서드 해제는 값을 바꾸지 않는다. `disabled`는 입력 조작과 폼 제출을 함께 막는다.
- `clear()`는 기본적으로 일반 button 또는 필터 input에 포커스를 돌린다. `focus:false`는 현재 포커스를 유지하고 `open:true`는 해제 뒤 목록을 연다. `openOnClear`는 사용자의 해제 조작에 같은 열기 정책을 적용한다.

## 키보드와 접근성

필드는 `combobox`, 목록은 `listbox`이며 `aria-multiselectable`을 제공한다. 항목은 `option`이고 선택·체크·혼합·비활성 상태를 노출한다. `aria-activedescendant`는 실제 강조 항목을 연결하며 그룹 이름은 가상 창 밖에서도 숨긴 레이블로 남긴다. 검색 결과와 전체 해제는 원본의 상태 live region으로 안내한다.

- 화살표는 목록을 열고 강조 항목을 순환한다. 고정 원본처럼 비활성 항목도 목록 탐색 위치에는 남고 선택은 막는다. 일반형의 Home·End는 첫·마지막 항목, 입력의 Home·End는 텍스트 캐럿을 따른다.
- 일반형은 Enter·Space로 열 때 선택한 첫 항목을 강조한다. 선택이 없으면 아래 화살표로 첫 항목을 강조한다. 문자 입력으로 항목을 찾고 Enter·Space로 토글한다. 필터형에서 Enter는 폼 제출을 막고 열린 목록의 키보드 강조 항목을 선택한다. 한글 등 입력기 조합 중인 Enter는 조합을 확정한다. Shift 클릭·Enter는 앞서 선택한 항목과 현재 항목 사이에서 선택 가능한 항목을 함께 바꾼다. 일반형의 Control·Meta+A는 현재 범위 전체 선택을 토글하며, 필터 input의 같은 키는 검색어를 선택한다.
- `onfocus`·`onkeydown`·`onkeyup`은 일반형 버튼과 필터형 입력에서 발생한다. 표시할 오류가 있으면 각 컨트롤에 `aria-invalid`를 지정하고, 오류 문구는 `aria-describedby`로 연결한다. 고정 원본 대조에서 컨트롤에 추가한 `aria-invalid`를 별도로 확인한다.
- 일반형의 Delete·Backspace는 전체 선택을 지운다. 필터형의 빈 검색어 Backspace와 닫힌 목록의 Delete도 원본처럼 전체 선택을 지운다. Alt+아래 화살표는 강조 이동 없이 열고 Alt+위 화살표·Escape·Tab은 원본의 닫기 원인을 전달한다.
- 열린 목록은 필드 포커스를 유지하고 포인터로 강조한 항목과 키보드 강조를 구분한다. 컴포넌트는 외부 클릭·포커스 때 목록을 닫으며, 포털 목록 안의 선택과 스크롤은 안쪽 조작으로 판단한다.

열린 상태에서 `disabled`로 바뀌면 일반·포털 목록을 닫고 항목 변경을 막는다. 처음부터 `open`과 `disabled`가 모두 참이면 고정 Svelte와 달리 서버 HTML에서도 각 옵션에 `aria-disabled`, 체크박스에 `disabled`를 지정한다. 읽기 전용에서는 내용을 살펴볼 수 있도록 열기와 탐색을 유지한다. 외부 상태 변경 자체로 선택이나 닫기 이벤트를 보내지 않는다.

## 가상 목록과 폼

원본 `virtualize`의 자동 임계값과 명시적 끄기·켜기, `itemHeight`, `containerHeight`, `overscan`, `threshold`, `maxItems`를 유지한다. 그룹 제목을 옵션 수에 섞지 않고 혼합 행의 실제 위치와 이름을 계산한다. `wrapOptions`에서는 실제 옵션 높이를 측정하고 선택·강조·스크롤 위치가 렌더 창과 맞도록 공용 ListBox의 가상 창을 사용한다. `onscrollend`는 실제 목록의 스크롤 치수를 제공한다.

선택한 값은 원래 `items` 순서로 만든 hidden input으로 제출한다. `name`과 `itemToInput`의 이름·값을 따르며, 전체 선택 항목과 비활성 항목은 폼값에서 제외한다. 메뉴 안의 체크박스는 장식이므로 중복 제출하지 않는다. 필터 input은 검색어이므로 폼 이름을 받지 않는다. 필터·닫힘·포털·가상 창에 따라 실제 옵션이 없어져도 제출할 선택값은 유지한다. 고정 원본처럼 hidden input은 컴포넌트를 감싼 form에 속하며, 필드의 임의 `form` 속성을 hidden input으로 확대하지 않는다.

## AI와 원본 차이

`decorator`와 이전 `slug`는 같은 InputDecorator·AILabel 문맥을 사용하며 `slug`가 우선한다. 직접 AILabel은 원본의 작은 표시로 연결하고 선택 필드의 gradient·장식 위치·구분선·오류·Fluid·검색어 해제 공간을 원본 클래스의 관계에 맞춰 적용한다. 일반 콘텐츠와 빈 snippet은 원본의 장식 wrapper 존재 여부까지 구분한다. inline에서도 원본처럼 AI 표시와 설명·되돌리기 조작을 유지한다.

AI 설명, 추가 행동과 되돌리기 버튼은 목록 선택과 별도 조작이다. 선택값과 검색어의 소유자는 호출자이며, `onrevertclick`에서 원하는 `selectedIds`를 복구한다. 입력 비활성과 AI 되돌리기 버튼의 비활성은 독립적이다. 설명형 `disabled`는 원본처럼 바깥 span에 전달되며 정보 버튼을 비활성으로 만들지 않는다. Svelte snippet 문맥은 중립 span으로 감싼 AILabel도 작은 크기로 만들지만, React는 직접 자식만 복제하므로 같은 경우 전달한 크기를 유지한다. 이 공유 문맥 차이를 직접 비교하고 숨기지 않는다.

메뉴의 React Checkbox는 내부 `Text`가 기본 `dir="auto"`를 사용하고, 고정 Svelte와 공용 Checkbox는 호출자의 텍스트 방향을 상속한다. 실제 UI는 고정 Svelte의 방향 계약을 유지한다. 외형 대조에서는 글자 잉크만 같은 상속 방향에서 읽고 원본 속성을 즉시 복원하며, 나머지 박스·글자 규격·색상·구분선은 실제 원본 그대로 비교한다. 선택한 항목을 열 때의 최초 강조도 프레임워크별로 달라 시각 대조는 Home으로 같은 상태를 만든다. 선택·열림 동작은 고정 Svelte의 실제 조작 추적으로 별도 검증한다.

고정 Svelte의 두 차이를 보정한다.

1. inline 속성을 내부 ListBox에 전달하지 않던 원본과 달리 실제 inline 외형을 연결한다. 공식 1.118 외형을 따르면서 값·정렬·이벤트 계약은 유지한다.
2. 원본 필터형의 div는 `fieldRef`를 선언하지 않는다. `portalMenu`에서 anchor가 null이 되어 위치 계산이 멈추고 초기 좌표·너비로 남는다. 공용 FieldContainer의 실제 div ref를 연결해 일반형 button과 필터형 div를 반환하고, 포털을 실제 필드와 같은 너비·위치에 놓는다. 별도 보정 플래그는 추가하지 않는다. 원본 재현과 보정 후 검증은 아래에서 구분한다.

## 검증 상태

공용 파일을 적용한 뒤 고정 Svelte의 161 SSR 상태와 두 Skeleton의 네이티브 형태 네 가지, 그룹·혼합 가상 창 계산 96개, 공개 속성 51개와 `clear()` 선언을 실제 원본에 대조했다. 고유 치수 추출 두 검사와 실제 고정 React AI 78 상태, 감싼 AI의 공유 문맥 차이 두 사례도 통과했다. 공용 파일의 Svelte 타입 검사와 ESLint는 오류·경고가 없으며 기초 규격·Tailwind·간격 검사도 통과했다.

`MultiSelectPreview`·`OriginalMultiSelectPreview`의 같은 조작 하네스에서 Chromium의 390·768·1280px와 white·g100 여섯 조합을 확인했다. 원본과 12개 상태의 선택·정렬·이벤트 추적이 같고 브라우저 오류·경고도 없다. 원본 필터 ref의 null·0px 포털과 native dialog 밖 렌더를 재현하고, 보정 후 실제 div anchor·너비·위치, 기본 Modal 포털, 필터 전환·폼·읽기 전용·상한·그룹 가상 목록·열린 채 제거를 확인했다. RTL, 줄바꿈, ref 포커스, 강제 색상과 줄인 모션도 포함한다.

실제 고정 React의 닫힌 AI 외형 312개와 열린 메뉴 외형 128개를 대조했다. 메뉴는 일반·필터형과 inline·Fluid·condensed·크기·선택 상태, 기존 `light`와 `data-layer` 2·3 조합을 포함하며, 위에서 밝힌 같은 강조 상태와 상속 방향의 글자 배치를 비교한다. 고정 Svelte의 `light`는 공식 SCSS에 남은 원본 클래스로, 기존 층 문맥은 대응하는 Carbon 층 클래스로 대조했다. 공용 Checkbox와 ListBox 본체를 유지하면서 MultiSelect의 장식·메뉴·체크박스 배치를 연결한다.

`MultiSelectAIPreview`는 일반·필터형과 여섯 화면 조합을 곱한 12개에서 실제 설명·행동·호출자 복원, 네이티브 필드 유지, 폼값, 독립 비활성·읽기 전용, slug 우선과 빈·일반 장식, inline·Fluid·오류·경고, 닫힌 검색어 보존, RTL과 열린 popup 제거를 확인했다. 실제 캡처도 직접 확인했다.

같은 최종 코드에서 공용 Dropdown·ComboBox·ListBox의 여섯 화면 조합씩 총 18개와 Dropdown AI의 실제 React 외형 300개도 다시 확인했다. 공유 장식 위치·필드·메뉴·가상 창과 포털 경로의 회귀 검증이다.

전체 저장소 검사와 서비스 인증·저장 API, 물리 기기와 화면 낭독기는 이 독립 검사에 포함하지 않는다. 전체 저장소 검사는 통합 작업에서 별도로 실행한다.
