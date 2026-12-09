# RadioButton, RadioButtonGroup과 RadioButtonSkeleton

서로 배타적인 선택지 중 하나를 선택한다. 값이 바뀌는 범위는 `RadioButtonGroup` 또는 같은 이름을 공유하는 독립 라디오다. 여러 선택에는 [Checkbox](checkbox.md), 즉시 실행하는 설정에는 [Toggle](toggle.md)을 사용하며, 입력 흐름은 [패턴](../patterns.md)을 따른다.

## 원본과 구현

2026-10-29 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/guidelines)과 [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/accessibility)을 확인했다. [Svelte 공개 API](https://svelte.carbondesignsystem.com/components/RadioButton.md)는 2026-10-28에 확인했다. 동작은 고정 `carbon-components-svelte` 0.113.1의 `RadioButton`, `RadioButtonGroup`, `RadioButtonSkeleton`, `radio-button-registry.js`와 폼·상태 보조 함수를 따른다. 외형은 고정 `@carbon/styles` 1.118.0의 `radio-button/_radio-button.scss`를 따른다.

`ui/`의 세 컴포넌트는 Svelte 5와 네이티브 `input[type=radio]`로 구현한다. 원본의 명명 슬롯은 같은 이름의 snippet, `on:change` 등은 `onchange` 콜백으로 옮겼다. 기존 Carbon Svelte 컴포넌트나 가공 CSS를 실행 의존성으로 가져오지 않는다. 고유 치수는 `references/carbon-reference/choice-rules.mjs`에서 원본을 추출하고 공통 기초는 [기초 규격](../foundations.md)을 따른다.

그룹 오류·경고 메시지는 v11의 컨테이너 배치에 맞춰 `fieldset` 다음에 표시한다. Svelte 공개 `readonly`는 읽기 전용 안내를 연결한다. 공식 AI 변형의 `decorator`·이전 이름 `slug`는 고정 `@carbon/react` 1.118.0의 `RadioButton.tsx`·`RadioButtonGroup.tsx`로 대조해 추가한다. 다른 React 전용 입력·선택 API로 기존 Svelte 계약을 바꾸지 않는다.

## 공개 계약

| 부품                | 기능                                                                                                                                                                                                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RadioButton         | 문자열·숫자 `value`, `bind:checked`, `disabled`, `readonly`, `readonlyText`, `required`, `labelPosition="left\|right"`, `labelText`, `hideLabel`, `id`, `name`, `bind:ref`, `labelChildren`, `decorator`·`slug`                                                                                   |
| RadioButtonGroup    | `bind:selected`, `disabled`, `required`, `name`, `legendText`, `hideLegend`, `helperText`, `invalid`·`invalidText`, `warn`·`warnText`, `readonly`, `readonlyText`, `allowDeselect`, `labelPosition`, `orientation="horizontal\|vertical"`, `id`, `legendChildren`, `children`, `decorator`·`slug` |
| RadioButtonSkeleton | 원본 라벨 모양의 독립 skeleton, 바깥 `div`의 네이티브 속성·클래스·이벤트, 그룹 배치와 모션 줄이기 대응                                                                                                                                                                                            |

기본값은 선택 없음, `orientation="horizontal"`, `labelPosition="right"`, `readonlyText="Read-only"`다. `allowDeselect`는 기본적으로 꺼져 있다. 그룹 `selected`가 값의 소유자이며, 자식 `checked=true` 초기값은 그룹 초기 선택에 반영된다. 그룹은 숫자를 문자열로 바꾸지 않고 엄격하게 비교하므로 `0`과 `"0"`은 다르다. 그룹 안 자식의 `bind:checked`는 선택 여부를 읽는 데 사용할 수 있다.

개별·그룹의 `decorator`와 `slug`는 snippet이다. AILabel은 개별 기본형 `mini`·inline `md`, 그룹 `mini`·기본형으로 맞추며 `slug`를 우선한다. 일반 장식은 그대로 유지한다. 라벨·범례가 없으면 원본처럼 AI 장식도 렌더링하지 않으며 Svelte의 `labelChildren`·`legendChildren`은 해당 이름을 제공하는 콘텐츠로 취급한다. 장식은 `label`·`legend` 밖에 두고 입력 바로 다음의 라벨 연결을 유지한다. 숨긴 이름은 AI 설명 버튼을 숨기지 않는다.

크기 정규화는 React의 직접 요소 복제를 비공개 snippet 문맥으로 옮긴 것이다. 감싼 AILabel에도 적용되는 차이가 있으며 설명 안의 중첩 AILabel은 자신의 크기를 유지한다. 설명 조작은 선택값·변경 이벤트에 관여하지 않는다. 그룹의 비활성 fieldset은 설명 버튼도 비활성화하고 개별 입력 비활성은 옆 설명 버튼에 전파하지 않는다. inline 위치·줄 높이는 고정 SCSS에서 생성한다. 원본과 재생성 도구는 [보관 목록](../../references/carbon-reference/upstream/README.md#선택-컨트롤의-ai-변형)에 둔다.

그룹 `name`이 있으면 자식의 이름을 대체한다. 그룹 이름이 없으면 자식 자체의 이름을 사용하고, 그것도 없으면 그룹이 만든 이름을 공유한다. 그룹 `required`를 명시하면 자식에 전달하며 하나가 선택되면 네이티브 라디오 그룹의 필수 조건을 만족한다. 명시한 `aria-required`는 React 원본처럼 그룹의 `fieldset`에 전달한다. 값과 name은 일반 `FormData`로 제출된다. `disabled`는 실제 입력 또는 그룹 `fieldset`에 적용한다.

`RadioButton`의 `onchange`, `onfocus`, `onblur`는 실제 입력 이벤트다. `RadioButtonGroup`의 `onchange`는 선택값 또는 `undefined`를 `detail`에 담는 `CustomEvent`이며 외부 `selected` 변경도 알린다. 초기 렌더와 폼 reset은 그룹 변경 이벤트를 발생시키지 않는다. 나머지 네이티브 속성·이벤트와 `class`는 바깥 `div`에 적용한다. 라벨이 없는 독립 라디오의 `aria-label`만 입력으로 전달한다.

`allowDeselect`를 켜면 선택된 라디오를 다시 클릭할 때 선택을 비운다. 이 클릭을 취소하지 않아 브라우저의 체크 복구가 Svelte 선택값과 어긋나지 않게 한다. 읽기 전용 입력에서는 클릭·Space·방향키의 기본 동작을 취소한다. 네이티브 변경이나 폼 reset이 발생하면 현재 선택에 맞춰 체크 상태를 복원한다. 그룹 읽기 전용 동안 외부 `selected` 변경은 화면에 바로 반영하지 않으며 해제할 때 적용한다.

## 키보드·설명과 폼

Tab으로 그룹에 들어가고 화살표로 선택을 바꾸는 동작은 네이티브 라디오가 맡는다. 별도의 키보드 핸들러로 선택이나 포커스를 재구현하지 않는다. 비활성 항목은 건너뛰며 RTL 방향키도 브라우저의 방향 규칙을 따른다.

범례는 실제 `legend`로 연결하고, 숨긴 범례·라벨도 접근 가능한 이름에 남긴다. 오류·경고·도움말의 우선순위에 따라 실제 표시된 메시지 ID를 자식 `aria-describedby`에 연결한다. 동적으로 `id`를 바꾸면 메시지와 입력 연결도 함께 갱신한다. 비활성·읽기 전용에서는 검증 메시지를 숨기고 도움말을 유지한다. 그룹 읽기 전용 안내는 `fieldset`에, 개별 자식 읽기 전용 안내는 해당 입력에 연결해 중복 안내를 피한다.

폼 reset 후에는 브라우저가 복원한 `checked`를 읽어 상태를 맞춘다. 취소된 reset은 무시하고 읽기 전용은 기존 선택을 다시 표시한다. 클라이언트에서 처음 만든 입력의 `checked=true`는 `defaultChecked`를 바꾸지 않으므로 reset하면 선택이 비워질 수 있다. 서버 HTML에 `checked` 속성이 있으면 그 기본값으로 돌아간다. reset 직전 선택이 숫자면 숫자로 복원하며, 타입을 알 수 없는 상태에서 복원한 DOM 값은 고정 원본처럼 문자열이다.

## 고정 원본의 독립 라디오 경계

독립 라디오의 registry는 고정 원본과 같이 `name`만으로 연결되며 폼 소유자를 구분하지 않는다. 따라서 서로 다른 폼에 같은 이름의 독립 `RadioButton`을 두어도 하나를 선택하면 다른 쪽 바인딩이 해제된다. 일반 네이티브 라디오는 폼마다 독립 선택을 유지한다. 원본과 이식본을 실제 브라우저에서 나란히 실행해 이 차이를 확인했으며, 공개 동작 이식 중 별도의 폼 경계 규칙을 추가하지 않았다.

이름을 동적으로 바꾸거나 컴포넌트를 제거하면 기존 registry에서 빠지고 새 이름으로 다시 연결한다. 외부에서 독립 `checked=true`를 바꾸는 일은 registry 전체 선택 변경을 발생시키지 않는 원본 특성도 유지한다. 애플리케이션의 배타적 선택에는 그룹을 사용하고 각 그룹의 값을 한 곳에서 소유한다.

## 검증

2026-10-29 실제 Chromium에서 390·768·1280px의 `white`·`g100` 조합을 조작했다. [반복 가능한 브라우저 검사](../../scripts/component-tests/radio-button.mjs)는 `npm run preview` 후 `node scripts/check-component-browser.mjs radio-button`으로 실행한다.

- 네이티브 Tab·화살표·Space, 선택 해제, 자식·그룹 읽기 전용, 비활성 건너뛰기, 필수 입력, 숫자 0, 외부 선택, 초기 자식 선택을 확인했다.
- 폼 제출과 reset·취소된 reset, 이름·ID 변경, 이름 없는 그룹의 네이티브 키보드, 독립 registry 재등록·해제와 서로 다른 폼의 원본 특성을 확인했다.
- 사용자 snippet, 숨긴 라벨·범례, 양쪽 라벨 위치, 가로·세로 배치, 긴 라벨, 고대비 포커스, RTL, skeleton 이벤트·모션 줄이기를 확인했다. 선택한 입력만 가운데 점이 표시되는지 계산 스타일과 실제 데스크탑·모바일 스크린샷으로 확인했다.
- [서버 HTML 검사](../../scripts/tests/choice-ssr.test.mjs)는 초기 선택·숫자와 문자열 구분·읽기 전용·상태 설명·skeleton을 재검증한다.

이 범위는 실제 서버 저장, 물리 기기, 화면 낭독기와 다른 브라우저를 포함하지 않는다. 전체 저장소 검사 결과는 [전체 이식 검증](../component-parity.md#통합-검증)에서 관리한다.

AI 변형은 2026-10-29에 Checkbox 계열과 함께 실제 React SSR 64조합과 CSS 24배치를 대조했다. [AI 브라우저 검사](../../scripts/component-tests/choice-ai.mjs)는 세 너비·두 테마에서 개별·그룹의 크기와 배치, 선택·설명 이벤트 분리, 읽기 전용·비활성·숨긴 이름·라벨 없음·일반 장식·slug 우선·중첩·unmount를 확인한다. AI 변형 추가 후 기존 Checkbox와 RadioButton 검사도 각각 6조합을 다시 통과했다.
