# TextArea

2026-10-28에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines#text-area), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/specifications)과 [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/accessibility), [Svelte 문서](https://svelte.carbondesignsystem.com/components/TextArea.md)를 확인했다. 동작과 공개 계약은 고정 `carbon-components-svelte` **0.113.1**의 TextArea·TextAreaSkeleton·FluidTextAreaSkeleton과 글자 수·폼 초기화 유틸리티를 대조했다. 외형은 `@carbon/styles` **1.118.0**의 TextArea·Fluid TextArea·Form·Skeleton SCSS를 따른다.

온라인 Svelte 문서에는 고정 버전에 없는 `counterMode="word"`와 Skeleton의 `rows` 등이 추가되어 있다. 고정 Svelte의 값·입력 계약은 아래처럼 유지하며 AI 장식은 별도로 고정 React 원본의 공식 변형을 연결한다. 전체 범위의 진행은 [전체 이식 목록](../component-parity.md)에서 관리한다.

공통 규격은 [기초](../foundations.md), 질문의 목적과 순서는 [입력 흐름](../patterns.md)을 따른다. 여러 줄 자유 입력에 사용하는 공용 부품이며 한 줄 입력·비밀번호와 업무용 `TextField multiline`은 각각의 계약을 유지한다.

## 전체 공개 계약

`ui/TextArea.svelte`와 두 Skeleton은 실제 Svelte 5 코드이며 기존 Carbon Svelte·호환 CSS를 실행 의존성으로 사용하지 않는다.

| 영역          | 공개 계약                                                                                                                                                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 값과 요소     | 바인딩 가능한 `value: string \| null`(기본 `""`)와 `ref: HTMLTextAreaElement \| null`, `id`, `name`, `placeholder`                                                                                                                                            |
| 크기          | `rows`(기본 4), `cols`, `grow`(기본 false), `maxRows`. `cols` 또는 `grow`를 지정하면 기본 크기 조절을 끄며 네이티브 `style`로 `resize`를 재정의할 수 있다.                                                                                                    |
| 글자 수       | `maxCount`, `counterText(count, max)`, `limitReachedText`. 기본 안내는 원본의 영어 문구이며 호출부에서 번역할 수 있다.                                                                                                                                        |
| 상태          | `disabled`, `readonly`, `light`, `fluid`, `invalid`·`invalidText`, `warn`·`warnText`, `helperText`. 불리언 기본값은 false다.                                                                                                                                  |
| 레이블        | `labelText`, `hideLabel`, 원본 슬롯을 옮긴 `labelChildren` snippet. 숨긴 레이블도 `for`로 입력과 연결한다.                                                                                                                                                    |
| 장식          | 선택적 `decorator`와 폐기 예정 호환 `slug` snippet. `slug`가 우선하며 AI·되돌리기의 별도 계약은 아래에서 설명한다.                                                                                                                                            |
| 포커스        | `selectTextOnFocus`(기본 false). 기본은 textarea의 네이티브 커서 동작을 유지한다.                                                                                                                                                                             |
| 네이티브 전달 | 나머지 속성·`class`·`style`은 textarea에 전달한다. `oninput`, `onchange`, `onkeydown`, `onkeyup`, `onfocus`, `onblur`, `onpaste` 등은 네이티브 이벤트를 전달한다. `onclick`, `onmouseover`, `onmouseenter`, `onmouseleave`는 원본처럼 바깥 래퍼에서 전달한다. |

`TextAreaSkeleton`은 `hideLabel`을 제공한다. 두 Skeleton 모두 바깥 요소의 네이티브 속성과 마우스 이벤트를 전달하고, 공통 `animateSkeleton`으로 원본 키프레임·동작 줄이기·강제 색상을 적용한다. 입력용 탭 정지는 만들지 않는다.

## 입력과 글자 수

Enter 줄바꿈, 선택, 커서 이동, 네이티브 `maxlength`와 폼 제출을 유지한다. owning form의 reset 이후 실제 textarea 값을 읽어 바인딩도 동기화하며 취소한 reset은 적용하지 않는다. `name`·`form` 같은 네이티브 속성은 실제 textarea가 받는다.

글자 수는 `Intl.Segmenter`의 사용자 인식 글자 단위로 센다. 가족 이모지와 결합 문자를 UTF-16 길이로 나누지 않는다. Segmenter가 없는 환경은 원본처럼 코드 포인트를 사용한다. `beforeinput`의 삽입·붙여넣기·줄바꿈이 한도를 넘으면 선택된 범위를 고려해 남은 글자만 넣고 네이티브 input 이벤트를 발생시킨다. 한도 도달 안내는 값이 한도에 처음 도달할 때 갱신하고 한도에서 벗어나면 비운다.

조합 중인 입력은 가로채지 않는다. 외부에서 전달한 초과값도 자르지 않고 원본 값을 유지하며 계수기를 오류 색으로 표시하고 `aria-invalid`를 설정한다. 읽기 전용·비활성에서는 초과 오류 표시도 억제한다. 이는 업무의 저장 가능 여부를 정하는 검증이 아니며 호출부가 실제 제출 규칙을 정한다.

## 자동 높이와 상태

`grow`는 실제 `scrollHeight`, padding, border, box-sizing과 행간으로 높이를 계산한다. `rows`가 기본 높이이며 `maxRows`를 넘으면 내부 세로 스크롤을 사용한다. 내용·컨테이너 크기·글꼴 로딩 변화에 맞춰 다시 측정하고, grow를 끄거나 컴포넌트를 제거하면 예약한 프레임과 관찰자를 정리한다. 측정 결과는 인라인 높이로 전달하며 고정 외형은 Tailwind 클래스에 둔다.

오류는 경고보다 우선하고 비활성·읽기 전용에서는 둘을 숨긴다. 일반 도움말·경고·계수기는 `aria-describedby`, 오류는 `aria-errormessage`와 alert에 연결한다. Fluid에서는 도움말을 숨기고 상태 메시지를 필드 안에 둔다. Fluid 경고의 `aria-describedby` 제외도 고정 Svelte 원본과 동일하다. 아이콘은 장식으로 처리한다.

Fluid는 명시적 prop 또는 `carbon:Form`의 `isFluid` 문맥으로 적용한다. 내부 레이블, 계수기, 구분선과 오류 컨테이너의 포커스 경계를 포함하며 모달 문맥의 면 색도 연결한다. 기본 textarea는 원본 `body-01`을 사용한다. 원본 고유 여백·최소 너비·Skeleton 치수는 SCSS에서 추출한 생성 속성을 사용하며 소비 코드에서 다시 정의하지 않는다.

긴 상태 문구는 패키지의 [상태 표시와 위치 유지](../patterns.md#상태-표시와-위치-유지)에 따라 전체를 표시하고 실제 높이로 전환한다. Fluid 오류선은 안쪽 outline으로 그려 입력의 너비와 시작 위치를 유지한다. `light`는 Fluid 표면과 상태 메시지에도 입력과 같은 `field-02` 배경을 적용한다. 내용이 넘치는 자동 높이 입력은 공통의 보이는 스크롤바를 사용한다.

## AI 장식과 되돌리기

2026-10-29에 고정 `@carbon/react` 1.118.0의 [TextArea](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/TextArea/TextArea.tsx)와 같은 버전의 TextArea·FluidTextArea SCSS를 대조했다. `decorator?: Snippet`과 폐기 예정 `slug?: Snippet`을 제공하고, 둘을 주면 `slug`를 사용한다. 장식은 기존 textarea 뒤에 놓으며 native 요소, 값 바인딩, 글자 수, 자동 높이와 폼 연결은 유지한다.

AILabel의 `mini` 크기 정규화, 일반 장식 보존, 입력 상태와 독립적인 AI 비활성, 호출자가 소유하는 AI 기준값·수정 여부·되돌리기 콜백은 [한 줄 입력의 AI 계약](text-input.md#ai-장식과-호출자의-되돌리기)과 같다. React element 판별 대신 Snippet 문맥을 사용하므로 감싼 element 내부의 AILabel에도 작은 크기가 적용되는 차이도 함께 따른다. 글자 수를 React의 UTF-16·단어 계수로 바꾸거나 별도 AI 수정 이력을 만들지 않는다.

실제 AILabel이 있고 되돌리기 표시가 없을 때 필드의 AI 그라데이션을 켜며 Fluid에서는 바깥 표면에도 적용한다. 오류·경고와 되돌리기 위치는 실제 원본 CSS의 우선순위로 연결한다. 일반 장식과 되돌리기 버튼에는 AI 표면을 적용하지 않는다.

고정 원본에서는 일반 장식의 관계 선택자가 상태용 여백보다 높아 오류·경고에도 일반 장식 여백을 유지한다. Fluid 오류에서도 AI 그라데이션의 경계 선택자가 경계 제거 규칙보다 우선한다. SCSS 주석만으로 다른 결과를 추측하지 않고 실제 React·CSS 측정값을 보존한다.

Fluid 도움말은 고정 React의 [FluidTextArea 예시](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/FluidTextArea/FluidTextArea.stories.js)처럼 레이블 밖의 Toggletip과 조합한다. 입력의 도움말 prop을 새로 만들거나 기존 `helperText`를 자동 변환하지 않는다. [레이블 옆 도움말 기준](text-input.md#fluid-레이블-옆-도움말)을 함께 따른다.

2026-10-29의 AI·Fluid 도움말 검증은 [한 줄 입력의 검증 결과](text-input.md#ai와-fluid-도움말-검증)에 함께 기록한다. 두 입력의 실제 React SSR 50사례와 두 테마·방향의 정적 배치 200사례를 대조했고 신규 AI·기존 TextArea 각각의 여섯 화면 조건을 통과했다. 여러 줄 값·되돌리기·폼 reset·DOM 유지와 상태별 장식 위치, 레이블 밖 Toggletip의 조작을 포함한다.

## 검증

독립 화면은 `src/lib/component-preview/TextAreaPreview.svelte`이며 공통 미리보기를 실행한 뒤 `node scripts/check-component-browser.mjs text-area`로 저장한 실제 브라우저 조작을 반복한다.

2026-10-28 Chromium에서 **390·768·1280px 각각의 white·g100** 테마를 확인했다. 기본 높이·여백·크기 조절, 입력·Enter·폼 제출·reset·외부 바인딩·null·ref·전체 선택, 비활성·읽기 전용·오류·경고 우선순위와 포커스, Fluid 내부 메시지·문맥 상속, 레이블 snippet·숨김과 네이티브 속성 전달을 검증했다.

복합 이모지·결합 문자·한글 계수, 한도 삽입과 선택 범위 치환, 외부 초과값 보존, 한도 알림, 자동 높이의 확장·축소·최대 행 스크롤과 해제, 일반·Fluid Skeleton 치수·이벤트도 통과했다. 시스템 클립보드 붙여넣기와 합성 조합 이벤트 경로를 확인하고, RTL·강제 색상·동작 줄이기에서 포커스와 Skeleton 모션 정지를 확인했다. 긴 문구의 문서 가로 넘침과 페이지 오류는 없었다.

해당 파일들의 ESLint와 Svelte 검사에서 오류·경고가 없었다. 저장소 전체 format·verify는 통합 결과에 별도로 기록한다. 실제 업무 저장 API, 물리 기기 터치, OS의 실제 한글 IME와 화면 낭독기 검증은 이 독립 검증에 포함하지 않는다.
