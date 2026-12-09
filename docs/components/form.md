# 폼(Form, FormGroup)

- 원본: [Form 지침](https://www.carbondesignsystem.com/building-blocks/core/components/form/guidelines), [Forms 패턴](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms).
- 확인: 2026-10-25. 폼의 구성·정렬·필수 표시·검증·긴 폼·접근성을 직접 확인했다. 온라인 패턴의 갱신일은 2026-08-11, Form 지침은 2026-09-30이며 고정 스타일 참고는 `@carbon/styles` 1.118.0이다.

## 공용 Svelte 전체 계약

2026-10-28에 위 공식 지침·패턴과 [Form](https://svelte.carbondesignsystem.com/components/Form), [FluidForm](https://svelte.carbondesignsystem.com/components/FluidForm)의 현재 문서를 다시 확인했다. 구현 기준은 `carbon-components-svelte` 0.113.1의 Form·FluidForm·FormGroup·FormItem·FormLabel 실제 소스와 타입, `@carbon/styles` 1.118.0 Form SCSS다. 아래 공용 부품은 업무별 입력 순서·검증 시점·크기 선택을 추가로 결정하지 않는다.

| 부품        | 보존한 공개 계약                                                                                                                                                                          |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Form`      | 네이티브 form 속성·이벤트, `bind:ref`, 함수 또는 `[action, parameter]`로 구성한 `actions`, 기본 콘텐츠. 제출·초기화·브라우저 제약 검증을 네이티브에 유지                                  |
| `FluidForm` | Form의 전체 계약과 `carbon:Form`의 Fluid 문맥. Dropdown·Select·NumberInput·TextArea가 명시적 fluid prop 없이 같은 문맥을 사용                                                             |
| `FormGroup` | `noMargin`, `invalid`, `disabled`, `message`, `messageText`, `legendText`, `legendId`, 네이티브 fieldset 속성·이벤트·콘텐츠. 제목이 있을 때 legend를 만들고 message 표시와 설명 ID를 연결 |
| `FormItem`  | 콘텐츠와 div의 네이티브 속성·이벤트. 원본 flex column·auto·시작 정렬과 본문 글자                                                                                                          |
| `FormLabel` | 콘텐츠와 label의 네이티브 속성·이벤트. `id`는 원본 실제 구현처럼 label의 `for` 값이며, label 자체의 DOM id가 아니다. 명시적인 `for`가 기본 연결보다 우선                                  |

Svelte 5에서 슬롯은 `children` snippet, 전달 이벤트는 같은 DOM 이벤트를 받는 콜백으로 표현한다. `FormAction`은 서로 다른 매개변수 타입의 Svelte action과 update만 반환하는 action을 허용한다. FluidForm은 사용자 입력 부품이 사용할 `CarbonFormContext` 타입도 공개한다. action은 mount 때 배열 순서대로 한 번 실행하며 반환한 destroy도 같은 순서로 실행한다. 원본에 없는 action 재적용이나 `update` 호출을 추가하지 않는다. 배열·매개변수 변경은 다음 mount에 적용된다.

FormGroup의 `aria-labelledby`와 `aria-describedby`는 호출자의 명시적인 네이티브 속성이 기본 계산보다 우선한다. `message`를 없애면 내부 설명과 기본 연결을 함께 없앤다. `disabled`는 네이티브 fieldset 동작이며 하위 입력·버튼의 조작과 폼 데이터 포함을 브라우저가 제어한다. legend나 설명 내용을 부품이 업무 오류로 자동 해석하지 않는다.

고정 Svelte CSS에만 남은 FormGroup의 기본 아래 여백, `noMargin`, Fluid 내부 여백 제거, 그룹 메시지와 오류 아이콘, Fluid FormLabel의 위치를 보존한다. label 행간은 v11 SCSS의 별도 재정의를 추출한 `type-form-label`을 쓴다. 공통 척도에 없는 메시지 아이콘과 Fluid label 치수도 참고 환경에서 추출한다. Fluid label은 인라인 시작에 위치하고, 오류 아이콘의 좌우 여백은 글 방향을 따른다. 새로운 폼 배치는 공통 [간격 문맥](../foundations.md#컴포넌트-배치-간격)을 선택하며 부모 간격과 그룹 여백을 함께 둘 필요가 없으면 `noMargin`을 명시한다.

온라인 최신 Form의 크기 전달 문맥은 고정 0.113.1 계약 밖의 API다. 이번 [전체 이식 범위](../component-parity.md)에 포함하지 않으며 패키지의 `provideInputSize`와도 구분한다.

## AI 조합

2026-10-29 공식 Form 지침의 AI presence와 고정 `@carbon/react` 1.118.0의 Form·FormGroup·Form story를 대조했다. Form과 FormGroup에는 별도의 AI prop이 없다. 호출자가 생성 내용이 있는 입력에 `decorator`를 전달하고 전체 또는 일부 적용 범위를 정한다. 값·선택·수정 여부와 개별 복원 콜백, 검증·제출은 기존 입력과 호출자가 맡는다. 생성 이력이나 모든 자식에 장식을 주입하는 폼 API를 추가하지 않는다.

공식 story가 공통 decorator를 전달하는 TextInput·TextArea·NumberInput·DatePickerInput·Dropdown·ComboBox·MultiSelect·FilterableMultiSelect·Select의 아홉 종류를 기본·Fluid 조합으로 제공한다. Svelte의 FilterableMultiSelect 예시는 같은 `MultiSelect`의 `filterable` 변형으로 연결한다. 같은 종류의 중복 예시는 늘리지 않는다. 공통 decorator를 받지 않는 일반 Checkbox도 조합하며 지원 입력 전체·개별·없음의 모든 범위에서 일반 입력으로 유지한다.

조합은 각 부품의 기존 native 제출 계약을 유지한다. Dropdown은 숨긴 input의 선택 ID를, ComboBox는 실제 text input의 검색 문자열을, 두 MultiSelect는 같은 name의 선택별 숨긴 input을 제출한다. 다중 선택의 검색 input은 선택 name을 중복 제출하지 않는다. ComboBox의 외부 선택 ID 변경에 따른 기존 select 콜백도 유지한다. 복원은 호출자가 해당 값만 바꾸며 가짜 native input·change를 만들지 않는다. reset 예시 콜백은 기록만 하고 기존 입력의 native reset과 선택 콜백 결과를 그대로 관찰한다.

`form-ai-ssr.test.mjs`는 실제 고정 React의 52개 기본·Fluid 조합과 레이블·상태·선택·AI 버튼·설명·개별 복원 표시를 대조한다. `form-ai-source.test.mjs`는 실제 story의 아홉 대상과 decorator를 받지 않는 Search·PasswordInput·Checkbox·RadioButtonGroup, native FormProps와 FormGroupProps의 항목을 확인한다. Svelte의 실제 name·숨긴 선택 ID·검색어와 모든 이름·도움말·오류 연결, 중복되지 않는 ID도 별도로 검사한다.

목록의 기존 낭독 문구와 readonly ARIA 방식은 프레임워크별 고정 부품 계약이다. React의 readonly 목록 버튼은 원본 클래스와 `aria-disabled`로 상태를 판별하고, Svelte의 `aria-readonly`와 같은 의미로 비교한다. 모든 DOM 속성이나 낭독 문구가 같다고 주장하지 않는다. SSR 날짜 값은 React의 mount 뒤 값 처리와 Svelte 서버 값 전달을 구분하기 위해 두 쪽 모두 빈 값으로 대조하며, 실제 값의 변경은 브라우저 검증 범위다. 원본 보관과 생성 절차는 [Form AI 조합](../../references/carbon-reference/upstream/README.md#form-ai-조합)을 따른다.

2026-10-29 `FormAIPreview.svelte`와 `npm run test:browser -- form-ai`로 Chromium의 390·768·1280px와 white·g100, 기본·Fluid를 곱한 12개 조합을 통과했다. 아홉 입력의 AI 없음·전체·개별 적용, 설명·행동·개별 복원과 호출자의 값 소유권, 같은 네이티브 필드와 단일 form·ref 유지, 입력별 name·선택·검색어 제출, required·오류·disabled fieldset·readonly와 native reset을 확인했다. AI 변경과 복원이 가짜 input·change·제출을 만들지 않는 것도 확인했다. RTL·강제 색상·동작 줄이기, 열린 설명과 폼 제거 정리, 브라우저 오류·경고 0개와 가로 넘침 없음을 확인했고 세 너비의 기본·Fluid 캡처를 직접 검토했다. 전체 저장소 format·verify 결과는 [전체 이식 목록](../component-parity.md#통합-검증)에 기록한다.

검증(2026-10-28): `FormPreview.svelte`와 `npm run test:browser -- form`으로 Chromium의 390·768·1280px × white·g100에서 표시와 실제 조작을 확인했다. Enter 제출·required 제약·reset·FormData, action의 적용 순서·한 번 실행·해제·재마운트와 ref 해제, label의 포커스 연결, 그룹의 상태·설명·여백, disabled fieldset의 조작·포커스 차단, Fluid 문맥에 연결한 네 입력의 표시와 선택·입력·제출이 통과했다. 긴 설명과 레이블, RTL의 원본 물리 위치, 강제 색상 포커스와 reduced-motion 조건에서도 확인했으며 콘솔 오류·경고와 가로 넘침이 없었다. 실제 서버 제출·SvelteKit enhance 통신·물리 터치·화면 낭독기는 이 독립 폼 검증에 포함하지 않았다. 전체 통합 검사 결과는 [전체 이식](../component-parity.md#통합-검증)에 기록한다.
