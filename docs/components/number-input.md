# 숫자 입력(NumberInput)

2026-12-14 [공식 웹 재검토](../audit-web-inputs.md)를 적용했다. 아래의 과거 비교 기록과 구분한다.

- 원본: `https://carbondesignsystem.com/components/number-input/usage/`(규격 `/style/`, 접근성 `/accessibility/`)
- 확인: 2026-10-21, `carbon-components-svelte` 0.113.1 기준. 사용 안내, 규격, 접근성을 확인했다(AI 변형은 옮기지 않았다).

공통 적용 규격은 [기초 규칙](../foundations.md)을 따른다. 아래 원본 기록과 현재 구현의 구분은 [문서 읽기 기준](README.md)에 있다.

## 언제 쓰나

- 숫자만 입력할 때, 작은 값을 몇 번 눌러 올리고 내릴 때, 정확한 값을 모르고 현재 값에서 상대적으로 바꿀 때.
- 큰 값 변화(1에서 30까지)에는 누를 횟수가 많아 슬라이더, 가격이나 거리처럼 연속된 값이거나 넓은 범위에서 정확한 값이 중요하면 텍스트 입력을 쓴다.

## Carbon 원본 규격

- 스타일은 기본(라벨이 칸 위)과 유동(라벨이 칸 안, 64px). 기본 높이 `sm` 32px, `md` 40px(기본), `lg` 48px. 너비는 내용과 배치에 따른다.
- 글자: 라벨 12px, 입력값 14px(`body-compact-01`), 오류와 경고 12px, 도움말 12px(`helper-text-01`). 라벨과 칸 사이 8px, 칸은 아래 1px 테두리, 포커스와 오류에서 2px. 숫자 왼쪽 여백 16px, 증감 컨트롤 좌우 16px.
- 칸은 기본값을 가진 채로 시작한다.

## 문구

- 라벨은 항상 넣고(맥락을 알리는 라벨을 숨기지 않는다) 짧게, 문장형 대소문자로. 최대와 최소가 있으면 도움말에 알린다. 도움말은 선택이고 오류나 경고가 있으면 그 메시지로 바뀐다. 라벨, 값, 도움말은 두 줄을 넘지 않게 짧게.

## 동작과 접근성

- 입력은 탭 정지 하나이고 증감(+, -) 버튼은 탭 순서에 없다. 포커스가 있을 때 위, 아래 화살표로 값을 바꾸고 숫자는 직접 입력한다. 숫자만 입력된다.
- 오류와 경고는 보조 기술에 전달되고 색만 쓰지 않으며 아이콘과 빨간 글자를 함께 쓴다. 최솟값, 최댓값, 증감 단위를 사용자에게 알리도록 설계한다.
- 오류는 필수 입력이 비었거나 시스템 오류일 때 나오며 해결해야 저장할 수 있다. 비활성은 포커스도 낭독도 되지 않으므로 해석해야 하는 값에는 읽기 전용을 쓴다.

## 공용 NumberInput 전체 계약 이식(2026-10-28)

`NumberInput.svelte`, `NumberInputSkeleton.svelte`, `FluidNumberInputSkeleton.svelte`를 공용 Svelte 5 부품으로 추가했다. 위 `Quantity`는 주문 업무에 맞춘 별도 조합이며 이번에 변경하지 않았다. 따라서 공용 부품은 모바일에서도 원본의 증감 버튼을 유지하고, `hideSteppers`를 명시했을 때만 숨긴다.

동작 기준은 `carbon-components-svelte` 0.113.1의 세 컴포넌트와 타입, `numeric-format`, `field-status`, `form-reset`, `reflect-default-value`, `intl-formatter-cache` 원본이다. 외형은 고정 `@carbon/styles` 1.118.0의 NumberInput·FluidNumberInput·폼·FluidTextInput Skeleton SCSS를 대조했다. 같은 날 [공식 가이드라인](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/accessibility), [Svelte API](https://svelte.carbondesignsystem.com/components/NumberInput.md)를 확인했다. 최신 온라인 API의 `xs`와 스크럽 조작은 고정 Svelte 공개 계약에 없으며 후속 작업으로 남는다. 장식과 AI는 아래 고정 React 원본 대조로 추가했다.

### 공개 API와 전달

| 묶음            | 이식한 계약                                                                                                                                                                                                                                                                                                                       |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 값과 증감       | `bind:value`는 `number \| null`, 생략하면 `stepStartValue` 또는 권장값 1을 최소·최대 범위에 맞춘다. 최솟값 기준의 단계가 맞지 않으면 그 이하의 가장 가까운 단계로 시작한다. `allowEmpty`가 참이면 생략 시 빈 값이다. 명시한 0과 `null`은 그대로 쓴다. `step` 기본 1, `min`, `max`, `stepStartValue`, `allowEmpty`, `allowDecimal` |
| 숫자 표기       | `locale`, `formatOptions`, `validate(raw, locale)`                                                                                                                                                                                                                                                                                |
| 상태와 조작     | `disabled`, `readonly`, `hideSteppers`, `disableWheel`, `selectTextOnFocus`, `light`, `fluid`                                                                                                                                                                                                                                     |
| 크기            | 원본 `sm`, `xl`과 기본 크기. `md`와 `lg`는 각각 기본과 `xl`에 대응하는 이름도 허용                                                                                                                                                                                                                                                |
| 레이블과 메시지 | `labelText`, `labelChildren` snippet, `hideLabel`, `helperText`, `invalid`, `invalidText`, `warn`, `warnText`                                                                                                                                                                                                                     |
| 폼과 참조       | `id`, `name`, `bind:ref`, 기타 네이티브 입력 속성. `class`와 `style`도 입력 요소에 전달                                                                                                                                                                                                                                           |
| 번역            | `translateWithId("increment" \| "decrement")`, 컴포넌트 인스턴스의 `translationIds`. 기본 문구는 원본의 `Increment number`, `Decrement number`                                                                                                                                                                                    |
| 이벤트          | `oninput`·`onchange`는 숫자 또는 `null`을 `CustomEvent.detail`로 전달. `onblur`의 detail은 `{ event, value }`. `onstepperclick`은 `{ value, direction }`, `onstepperblur`는 `{ event, value, direction }`                                                                                                                         |
| 네이티브 이벤트 | 입력의 `onfocus`, `onkeydown`, `onkeyup`, `onpaste`와 래퍼의 `onclick`, `onmouseover`, `onmouseenter`, `onmouseleave`                                                                                                                                                                                                             |

원본의 `click:stepper`와 `blur:stepper` 구독 이름은 Svelte 5 콜백인 `onstepperclick`, `onstepperblur`로 옮겼다. 전달하는 CustomEvent의 `type`과 detail은 원본대로 유지한다. Skeleton은 네이티브 div 속성과 이벤트를 전달하며 일반 Skeleton은 `hideLabel`을 지원한다.

### 동작과 원본 차이

- 일반 입력은 네이티브 `type="number"`를 사용한다. `allowDecimal` 또는 `locale`이 있으면 소수점과 입력 원문을 유지하는 텍스트 입력을 쓰고, 제출할 숫자는 `name`을 가진 숨은 입력에 연결한다. 두 입력의 소속 `form`과 비활성 상태도 함께 전달한다.
- 입력 중 `1.0` 같은 표기와 `1.5.` 같은 수정 중인 원문은 유지한다. 잘못된 원문은 마지막 유효 숫자를 보존하고 `change`에서 정규화한다. 아랍·페르시아·데바나가리·벵골·전각 숫자와 원본의 소수점 정규화를 포함하며 로케일 그룹·소수 구분자는 `Intl.NumberFormat`에서 얻는다.
- 빈 값 또는 0에서 처음 증감할 때 `stepStartValue`가 있으면 그 값으로 이동한다. 그 외 증감은 원본의 네이티브 `stepUp`·`stepDown` 또는 소수 반올림 분기를 따른다. 위·아래 화살표는 한 단계, PageUp·PageDown은 열 단계이며 증감 버튼은 탭 순서에서 제외한다. 범위 밖 값을 직접 입력한 뒤 네이티브 증감을 실행했을 때의 브라우저 동작도 보존한다.
- 명시 `invalid`가 가장 우선하고, 사용자 검증의 `false`·`true`가 그 다음, 범위 검증이 마지막이다. 읽기 전용과 비활성에서는 오류·경고를 표시하지 않는다. 경고와 도움말은 실제 표시하는 요소에만 `aria-describedby`를 연결한다. 원본에서 오류 문구 없이 오류 상태가 되면 존재하지 않는 도움말 ID를 참조할 수 있던 분기는 연결하지 않는다.
- 폼 reset에서 `allowEmpty`가 없으면 현재 값이 유지되고, 있으면 폼의 초기 빈 값으로 돌아간다. 읽기 전용 값, 취소한 reset과 외부 `form` 속성도 보존하며 reset만으로 입력 이벤트를 발생시키지 않는다. 제거할 때 reset·wheel 리스너와 대기 중인 reset 타이머를 정리한다.
- Fluid는 명시 속성 또는 `carbon:Form`의 `isFluid` 문맥을 따른다. 내부 레이블과 상태 영역, 전체 포커스·오류 경계, 긴 레이블 스크롤, 증감 버튼의 경계 연결과 일반·Fluid Skeleton을 포함한다. 고정 Svelte 마크업에 없던 v11 Fluid 상태 클래스의 의미는 조건부 Tailwind로 반영해 오류·비활성 외형을 유지한다.
- 원본의 일반 읽기 전용 `EditOff`는 유지한다. v11 NumberInput SCSS에는 해당 아이콘 전용 위치가 없으므로 기존 텍스트 입력 위치를 그대로 쓰면 증감 버튼과 겹친다. 일반 상태 아이콘과 같은 증감 버튼 앞 공간을 사용하고, `hideSteppers`일 때는 입력 끝에 배치한다. Fluid 읽기 전용은 원본처럼 이 아이콘을 표시하지 않는다.
- 숫자 파서와 step 반올림은 고정 원본 계약을 보존한다. 통화·단위 문자열을 해석하는 별도 파서를 추가하지 않았으며, 주문 정수·단위 정책은 `Quantity`, 금액 표기는 `Money`가 맡는다.

### 검증

독립 화면은 `src/lib/component-preview/NumberInputPreview.svelte`, 반복 조작은 `scripts/component-tests/number-input.mjs`다. `node scripts/check-component-browser.mjs number-input`으로 Chromium의 390·768·1280px와 white·g100 여섯 조합에서 실제 입력과 조작을 확인했다.

- 기본·sm·xl·Fluid 높이, 오류·경고·비활성·읽기 전용, 긴 메시지·레이블, 레이블 snippet·숨김과 네이티브 속성 전달
- 값·ref 바인딩, 사용자 검증 우선권, 화살표·PageUp·PageDown·증감 버튼, 최소·최대, 번역 ID와 증감 이벤트, 휠 취소, 포커스 시 전체 선택
- 소수 원문 유지·잘못 입력한 원문 복구·비라틴 숫자, 로케일 파싱과 숨은 입력의 원시 숫자 제출, 빈 값·시작 값
- 현재 값·빈 값·읽기 전용·취소한 reset·외부 폼 reset, Fluid 문맥 상속, Skeleton 레이블·크기·이벤트
- RTL의 아이콘·증감 버튼 배치, 고대비 포커스, 동작 줄이기 Skeleton, 문서 가로 넘침 없음과 브라우저 오류 없음

모바일 밝은 화면과 데스크탑 어두운 Fluid 화면을 렌더링해 레이블·값·증감·메시지 영역도 육안 확인했다. 해당 소스의 ESLint와 Svelte 진단에는 오류·경고가 없으며 기초 검사도 통과했다. 저장소 전체 포맷과 `verify` 결과는 통합 검증에서 확정한다. 실제 주문 저장, VSCode 확장과 물리 기기 터치 검증을 대신하지 않는다.

## AI 장식과 값 소유권(2026-10-29)

같은 날 공식 [가이드라인](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/guidelines)·[규격](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/specifications)·[접근성](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/accessibility), 고정 `@carbon/react` 1.118.0의 NumberInput 원본과 같은 버전의 NumberInput·FluidNumberInput SCSS를 대조했다. React 원본의 기준 commit은 `44f90d8d6b24889af06cee1422ceb37f58e40bed`다.

선택적 `decorator`와 이전 이름 `slug`는 snippet을 받으며 `slug ?? decorator`를 렌더링한다. AILabel의 mini 크기·kind, 설명과 되돌리기 표시, 일반 장식·문자열·빈 snippet, 증감 컨트롤과 상태 아이콘 사이의 여백을 연결한다. 기존 숫자 입력의 파서·폼·ref·바인딩·증감·이벤트 계약과 `Quantity`는 유지한다. 숨은 제출 입력이나 AI 설명 안의 다른 입력에는 장식 스타일을 적용하지 않는다.

React는 직접 전달한 AILabel만 복제하지만 Svelte는 `InputDecorator` 문맥으로 크기를 제공하므로 감싼 AILabel에도 mini가 적용된다. React 요소 타입 판별·복제·마운트 생명주기를 그대로 제공하는 API는 아니다.

입력·장식·증감은 항상 같은 내부 flex 행을 공유하고 Fluid 메시지는 그 뒤에 둔다. 따라서 일반 요소를 담은 이전 `slug`도 입력 옆에서 원본처럼 줄바꿈하며 AI 표면은 실제 입력 행을 꾸민다. 이 조합을 위해 입력값·이벤트 경로를 분기하거나 입력 DOM을 교체하지 않는다.

크기 비교용 React에는 공식 `Layout`의 `sm`·`lg` 문맥을 조합한다. 고정 NumberInput의 이전 크기 클래스만으로는 새 SCSS layout 크기가 바뀌지 않으므로, 기존 Svelte의 `sm`·`xl`을 실제 32px·48px 원본 문맥에 대응해 AI gap과 divider를 대조한다. 앱에 별도 Layout API를 추가하는 작업은 아니다.

고정 Svelte의 일반 읽기 전용은 `readonly && !isFluid`일 때 EditOff를 표시하지만 고정 React의 같은 상태에는 이 아이콘이 없다. 기존 Svelte 아이콘을 유지하는 AI 조합에서는 아이콘을 AI 앞에 두고 해당 상태의 입력 여백과 구분선을 함께 확보한다. 이 정확한 조합은 기존 아이콘을 보존하는 적응으로 따로 검증하며, AI 위치·표면·Fluid 읽기 전용과 값 계약은 React 기준과 대조한다.

고정 React의 이전 `slug`에는 `!revertActive && slug && defaultValue`일 때 내부값을 되돌리는 effect가 있다. 이 조건은 기본값 0을 제외하고 `decorator`에는 실행되지 않는다. 현재 Svelte 계약은 별도 `defaultValue` 없이 `number | null`인 `bind:value` 하나를 소유하므로 새 초기값 상태나 자동 복원 effect를 추가하지 않는다. 호출자는 `AILabel.onrevertclick`에서 기존 바인딩을 갱신한다. 장식·되돌리기 표시만 바꿨을 때 0·null·외부 바인딩·폼 값과 입력 이벤트는 유지한다.

`number-input-ai-ssr.test.mjs`는 실제 고정 React의 45개 일반·Fluid·장식·상태·크기·0 조합에서 mini·kind·장식 우선권·설명 연결과 네이티브 입력 속성을 대조한다. 기존 Fluid 도움말 계약은 이번에 바꾸지 않으며 양쪽 SSR 예시에는 Fluid 도움말을 넣지 않는다. `number-input-ai-rules.test.mjs`는 AI gap과 Fluid 위치·여백의 다섯 치수를 고정 SCSS에 대조한다. `npm run test:browser -- number-input-ai`는 Chromium의 390·768·1280px와 white·g100 여섯 조합에서 352개 정적 상태를 대조했다. 일반·Fluid, 세 크기·RTL·장식·일반 요소·되돌리기·읽기 전용·비활성·오류·주의와 증감 divider의 hover·focus를 확인했다. 입력 포커스를 유지한 채 양쪽 증감 버튼을 hover하는 조합도 포함해 파란 포커스 경계와 AI 밑줄의 우선순위를 대조했다.

설명의 키보드 열기·닫기·작업과 일반 입력의 스타일 비전파, 호출자의 복원, 입력 DOM·ref 유지, 0·null·외부 바인딩·폼 값·장식 상태 변경 시 이벤트 불변, 로케일의 숨은 원시 숫자 제출·기존 키보드 반올림/증감과 버튼 이벤트, 고대비·동작 줄이기·열린 설명 제거를 통과했다. 기존 `number-input`의 일반·Fluid·Skeleton·입력·폼·RTL·고대비·동작 줄이기 여섯 조합도 다시 통과했다. 모든 새 조합과 회귀에서 브라우저 오류·경고와 문서 가로 넘침이 없었다.
