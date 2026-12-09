# Checkbox, CheckboxGroup과 CheckboxSkeleton

공통 기초는 [기초 규격](../foundations.md), 선택 방식은 [입력 흐름](../patterns.md)을 따른다. 여러 항목을 독립적으로 선택할 때 사용하며 단일 선택이나 즉시 실행하는 설정 전환과 구분한다.

## 확인한 원본

2026-10-29에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/guidelines)과 [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/accessibility)을 직접 확인했다. [Svelte Checkbox와 CheckboxGroup API](https://svelte.carbondesignsystem.com/components/Checkbox.md)는 2026-10-28에 확인했다. 온라인 문서의 갱신일은 2026-09-30이다. 온라인 문서와 설치된 패키지 버전은 구분한다.

- 외형은 고정한 `@carbon/styles` 1.118.0의 `scss/components/checkbox/_checkbox.scss`, `utilities/_skeleton.scss`, `utilities/_keyframes.scss`를 읽었다.
- 동작은 설치한 `carbon-components-svelte` 0.113.1의 `src/Checkbox/Checkbox.svelte`, `CheckboxGroup.svelte`, `CheckboxSkeleton.svelte`와 `utils/field-status.js`, `form-reset.js`, `overflow-title.js`를 읽었다.
- 설치본에 없는 `form`, `noMargin`, 그룹 `orientation`, `decorator`는 확인일의 온라인 Svelte API와 고정 SCSS에 있는 기능이다. 이식본에도 제공한다. Svelte의 이전 명명 슬롯은 같은 이름의 Svelte 5 snippet으로, `on:check`와 `on:change`는 `oncheck`와 `onchange` 콜백으로 옮긴다.
- 공식 AI 변형은 고정 `@carbon/react` 1.118.0의 `Checkbox.tsx`·`CheckboxGroup.tsx`와 같은 버전 SCSS를 함께 대조한다. 원본과 생성 근거는 [보관 목록](../../references/carbon-reference/upstream/README.md#선택-컨트롤의-ai-변형)에 둔다.

`ui/Checkbox.svelte`, `ui/CheckboxGroup.svelte`, `ui/CheckboxSkeleton.svelte`는 Svelte 5와 네이티브 입력으로 구현한다. 기존 Carbon Svelte나 가공한 컴포넌트 CSS를 가져오지 않는다. `InlineCheckbox`는 별도 컴포넌트이므로 이 세 컴포넌트의 API로 합치지 않는다.

## 원본 동작과 이식 대응

| 원본 기능           | 이식 동작                                                                                                                                                                                                                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 선택·해제·부분 선택 | `bind:checked`, `bind:indeterminate`와 네이티브 `checked`·`indeterminate`를 연결한다. 부분 선택은 실제 체크박스 상태로 보조 기술에 전달된다.                                                                                                                                                                                                            |
| 배열 선택           | 독립 체크박스의 `bind:group`과 그룹의 `bind:selected`를 제공하며 읽기 전용 배열 타입도 받는다. 값은 문자열로 바꾸기 전의 `value`로 비교하며 중복 추가를 막는다. 그룹 문맥이 독립 `group`보다 우선한다.                                                                                                                                                  |
| 네이티브 폼         | `name`, `value`, `form`, `required`, `disabled`, `tabindex`와 바인딩 가능한 입력 `ref`를 제공한다. 비어 있거나 없는 `value`의 제출값은 원본처럼 `on`이다. 폼 reset 후 실제 입력 상태를 다시 반영하고 취소된 reset은 무시한다.                                                                                                                           |
| 읽기 전용           | 선택값을 유지하고 클릭·Space에 의한 변경을 막는다. 포커스와 텍스트 선택은 허용하며 `aria-readonly`와 숨긴 `readonlyText`를 연결한다. 기본 안내는 고정 원본의 `Read-only`다. 폼 reset으로도 값이 바뀌지 않는다.                                                                                                                                          |
| 비활성              | 실제 `disabled`와 그룹 `fieldset disabled`를 사용한다. 라벨과 체크 표시에 비활성 색을 적용하고 오류·경고를 숨긴다.                                                                                                                                                                                                                                      |
| 라벨                | `labelText`, `hideLabel`, `labelChildren`과 `id`를 제공한다. 숨긴 라벨도 입력과 연결된다. 긴 라벨은 줄바꿈하며 명시한 `title` 또는 넘친 라벨의 제목을 유지한다.                                                                                                                                                                                         |
| 상태 메시지         | `helperText`, `invalid`·`invalidText`, `warn`·`warnText`를 제공한다. 오류, 경고, 도움말 순으로 하나를 표시하고 표시한 메시지 ID를 입력에 연결한다. 오류에는 `aria-invalid`와 `data-invalid`를 연결한다.                                                                                                                                                 |
| 그룹 메시지         | 고정 Svelte처럼 자식 메시지 DOM과 설명 ID를 생성하지만, v11 SCSS처럼 그룹 안에서는 시각적으로 숨긴다. 자식 입력의 설명에는 원본의 자식 메시지와 실제 그룹 메시지 ID를 함께 연결한다. 그룹 오류가 없으면 자식 오류만으로 테두리를 오류색으로 바꾸지 않는 v11 규칙도 유지한다.                                                                            |
| 그룹 라벨           | `legendText`, `hideLegend`, `legendChildren`과 네이티브 `fieldset`·`legend`를 제공한다. 그룹 이름·필수 여부·읽기 전용·검증 상태를 자식에 전달한다.                                                                                                                                                                                                      |
| 배치와 장식         | 기본 세로 배치와 `orientation="horizontal"`, 독립 `noMargin`, `decorator`·이전 이름 `slug` snippet을 제공한다. 장식은 라벨·범례 밖에 두며 접근 가능한 선택 이름에 합치지 않는다. AI 설명의 상태와 상호작용은 전달한 AILabel이 맡는다.                                                                                                                   |
| 로딩                | `skeleton`은 입력 대신 원본 체크박스와 텍스트 모양을 표시한다. 독립 `CheckboxSkeleton`도 같은 모양과 바깥 `div` 네이티브 속성·클래스·이벤트를 제공한다. 원본 skeleton keyframe과 3000ms 전용 반복 모션을 Web Animations API로 옮기고 동작 줄이기를 따른다. 원본 CSS처럼 각 keyframe 구간에 `ease-in-out`을 적용하고 전체 재생 시간은 선형으로 진행한다. |
| 장식용 입력         | `decorative`는 네이티브 입력을 숨기고 읽기 전용 설명을 생략한다. 이를 쓰는 상위 선택 컨트롤이 접근성 의미를 맡아야 한다.                                                                                                                                                                                                                                |
| 이벤트와 추가 속성  | `oncheck`는 `CustomEvent<boolean>`, 그룹 `onchange`는 `CustomEvent<선택값[]>`이다. 체크박스 `onchange`·`onfocus`·`onblur`는 실제 입력 이벤트이고 클릭·포인터 등 나머지 속성과 이벤트는 원본처럼 바깥 `div`에 전달한다. 추가 `inputProps`로 입력 자체의 네이티브 속성과 이벤트를 전달할 수 있다.                                                         |
| 외부 변경           | 외부 `checked`·`group`·`selected` 변경도 원본의 선택 알림에 반영한다. 그룹은 원본처럼 읽기 전용 동안 외부 `selected` 변경을 내부 선택에 반영하지 않고 읽기 전용이 풀리면 반영한다. 독립 체크박스의 폼 reset은 `check`를 발생시키지 않는다.                                                                                                              |
| 포커스·대비         | 네이티브 Tab과 Space 조작, 입력 포커스 테두리, 인쇄 색 보존을 유지한다. 고대비 모드의 `ButtonBorder`, `SelectedItem`, `SelectedItemText`, skeleton의 `Canvas`·`CanvasText`를 유지한다.                                                                                                                                                                  |

문서 방향이 RTL이면 원본 `_checkbox.scss`의 RTL 보정도 적용한다. 체크 표시의 상단 여백을 해제하고 시작 쪽 여백과 변환 원점을 옮기며, 선택된 표시는 원본의 `scale(1.2) rotate3d(0.5, 1, 0, 158deg)`를 사용한다. LTR과 RTL 모두 하나의 `transform`으로 연결해 독립 `rotate`·`scale` 속성이 중첩되지 않도록 한다.

그룹의 `required`는 설치 원본대로 모든 자식의 네이티브 `required`에 전달한다. 따라서 “하나 이상 선택”이라는 업무 검증으로 사용하지 않는다. 최소 선택 개수는 호출부가 검증한 뒤 그룹 `invalid`와 `invalidText`로 전달한다. 체크박스별 `required`가 있으면 해당 항목 자체가 필수라는 뜻이다.

## 사용

```svelte
<CheckboxGroup
  bind:selected
  legendText="행정동"
  helperText="배송 가능한 행정동을 선택해 주세요."
  name="deliveryArea"
>
  {#each areas as area (area.code)}
    <Checkbox value={area.code} labelText={area.name} />
  {/each}
</CheckboxGroup>
```

그룹에서는 `bind:selected`가 선택값의 소유자다. 자식마다 `bind:checked`를 함께 연결할 필요가 없다. 독립 사용은 `<Checkbox bind:checked labelText="선택 항목" />`으로 연결한다. 레이블 안에 추가 정보를 넣을 때는 `labelChildren`을 쓰고, 클릭 가능한 장식은 레이블 밖의 `decorator`로 전달한다.

## AI 설명

`decorator`로 AILabel을 전달하면 개별 Checkbox는 기본 표시를 `mini`, `kind="inline"`을 `md`로 맞춘다. 그룹은 `mini`·기본 표시로 맞춘다. 일반 장식과 빈 snippet도 유지하며 `slug`와 `decorator`가 함께 있으면 원본처럼 `slug`를 우선한다. `slug`는 추가 장식 래퍼 없이 렌더링한다. 그룹 장식은 `legend` 다음에 놓아 설명 버튼을 조작해도 선택값이나 그룹 이름이 바뀌지 않는다. 숨긴 범례와 장식은 독립적으로 표시한다.

React의 직접 요소 복제는 Svelte의 비공개 장식 문맥으로 연결한다. 이 문맥은 감싼 snippet 속 AILabel에도 적용되는 차이가 있으며, AI 설명 안의 중첩 AILabel에는 전달하지 않는다. 그룹의 선택값·필수·검증과 AI 설명은 별개다. AI 선택값이나 생성 이유를 자동으로 만들지 않으며 서비스에 AI 장식을 자동 추가하지 않는다. 원본의 inline 줄 높이·위치 보정은 `choice-ai-rules.mjs`에서 읽고 생성한 글자 역할과 토큰으로 적용한다.

오류·도움말 높이는 [상태 표시와 위치 유지](../patterns.md#상태-표시와-위치-유지)에 따라 실제 메시지 높이로 바뀐다. 긴 메시지를 자르거나 빈 오류 공간을 예약하지 않는다.

## 검증 범위

2026-10-29 실제 Chromium의 390·768·1280px와 `white`·`g100`에서 세 부품을 조작했다. [반복 가능한 브라우저 검사](../../scripts/component-tests/checkbox.mjs)는 `npm run preview` 후 `node scripts/check-component-browser.mjs checkbox`로 실행한다.

- Tab·Space, 부분 선택 해제, 독립 배열과 그룹 선택, 숫자·문자 값 구분, 중복 값과 값 타입 변경, 외부 바인딩, 초기 자식 `check` 1회와 초기 그룹 `change` 생략을 확인했다.
- 읽기 전용의 포인터·키보드·reset, 비활성·필수 입력, 폼 제출과 외부 `form`, 취소된 reset, reset 뒤 다음 클릭, 읽기 전용 그룹의 외부 변경 보류를 확인했다.
- 자식의 도움말·경고·오류 DOM과 설명 ID는 유지되며 v11대로 시각적으로 숨겨진다. 그룹 상태 ID 변경, 자식 오류만으로는 그룹 테두리가 바뀌지 않는 규칙, 실제 메시지의 설명 연결을 확인했다.
- 숨긴 라벨·범례, 사용자 라벨·범례·장식 snippet, 가로·세로 그룹, 긴 라벨, `title`, `noMargin`, 장식 입력, 마운트 해제와 skeleton의 네이티브 이벤트를 확인했다.
- RTL 체크 표시 변환, 고대비 포커스와 skeleton 층 구분, 모션 줄이기에서 skeleton 정지를 확인했다. `CheckboxSkeleton`과 `skeleton` prop은 같은 공용 모션을 사용한다.

초기 `checked`, 그룹 초기 선택 알림과 폼 reset은 설치된 고정 Svelte 원본을 실제 브라우저에 띄워 비교했다. 클라이언트에서 초기 `checked=true`는 `defaultChecked`를 바꾸지 않으며 reset은 네이티브 기본 상태로 돌아간다. 독립 체크박스 reset은 `check`·`change`를 발생시키지 않고, 읽기 전용 값은 유지된다. 바인딩 배열이 Svelte proxy로 바뀌어도 상태 저장소를 같은 참조로 맞춰 중복 알림과 proxy 비교 경고를 막는다.

[서버 HTML 검사](../../scripts/tests/choice-ssr.test.mjs)는 초기 선택·숫자와 문자열 구분·읽기 전용·상태 설명·skeleton을 확인한다. 전체 저장소 검사 결과는 [전체 이식 검증](../component-parity.md#통합-검증)에서 관리한다. 실제 서버 저장, 물리 터치 기기, 화면 낭독기와 다른 브라우저는 이 검증에 포함하지 않는다.

AI 변형은 2026-10-29에 RadioButton 계열과 함께 실제 React SSR 64조합과 CSS 24배치를 대조했다. [AI 브라우저 검사](../../scripts/component-tests/choice-ai.mjs)는 390·768·1280px의 `white`·`g100`에서 표시·일반 장식·slug 우선, Space 선택, 설명 열기·Escape·외부 포커스 닫기, 읽기 전용·비활성·숨긴 이름·중첩·unmount를 확인했다. 개별 비활성 입력 옆 설명 버튼은 독립적으로 조작할 수 있고 그룹의 `fieldset disabled`는 설명 버튼도 비활성화한다. 기존 선택 컨트롤의 검증은 별도 검사로 유지한다.
