# 텍스트 입력(TextInput, PasswordInput)

2026-12-14 [공식 웹 재검토](../audit-web-inputs.md)를 적용했다. 아래의 과거 비교 기록과 구분한다.

- 원본: `https://carbondesignsystem.com/components/text-input/usage/`(규격 `/style/`, 접근성 `/accessibility/`). 텍스트 영역(TextArea)은 같은 페이지에 있다.
- 확인: 2026-10-28, `carbon-components-svelte` 0.113.1의 두 입력과 Skeleton 3개 전체 계약을 대조했다. 여러 줄 입력은 [TextArea](text-area.md)에 따로 기록한다.

공통 적용 규격은 [기초 규칙](../foundations.md)을 따른다. 아래 원본 기록과 현재 구현의 구분은 [문서 읽기 기준](README.md)에 있다.

## 언제 쓰나

- 미리 정한 선택지로 예측할 수 없는 고유한 정보, 자유롭게 빠르게 입력하는 기억하기 쉬운 데이터.
- 정해진 목록에서만 고를 수 있으면 자유 입력 대신 드롭다운, 선택, 라디오 같은 선택 컨트롤을 쓴다(오류가 생기기 쉽다).
- 한 줄이면 텍스트 입력, 몇 단어를 넘어 여러 줄이면 텍스트 영역.

## 종류와 구조

- 기본(`default`): 라벨과 도움말이 칸 밖에 있고 컴포넌트 사이에 여백이 필요한 곳. 유동(`fluid`): 표현적인 순간, 유동 폼, 툴바에 붙은 곳. 유동은 주변 컴포넌트와 붙는다.
- 구성: 라벨(접근성 면제 승인이 없으면 필수), 값, 칸(3:1 비텍스트 대비 필요), 도움말(선택, 데이터 형식 설명).
- 텍스트 영역은 크기 조절 손잡이(높이만, 최소 40px), 선택과 필수 표시, 글자 수와 단어 수 계수기가 있고 비밀번호 기능은 없다.

## Carbon 원본 규격

- 기본 높이: `xs` 24px, `sm` 32px, `md` 40px(기본), `lg` 48px(여유가 있거나 단순 폼). 같은 화면에서 짝이 되는 폼 컴포넌트는 같은 높이를 쓴다. 유동은 64px 하나이며 오류와 경고에서는 높이가 커진다.
- 글자: 라벨 12px(`label-01`), 칸 글자 14px(`body-compact-01`), 도움말 12px, 오류와 경고 12px.
- 라벨과 칸 사이 8px(`spacing-03`), 도움말은 칸 아래 4px, 칸 안 좌우 여백 16px. 칸은 아래 1px 테두리이고 포커스와 오류 때 2px.
- 정렬: 라벨이 격자와 다른 글자에 세로로 맞도록 기본 입력은 열에 붙이고 유동 입력은 여백으로 걸쳐 놓는다. 칸의 너비는 입력할 내용의 길이에 맞춘다.

## 문구

- 라벨과 칸 글자는 문장형 대소문자로 두며 라벨은 세 단어 이하.

## 동작과 접근성

- 입력칸마다 탭 정지이며 비밀번호는 Enter나 Space로 보이기를 바꾼다. 한 줄 입력과 비밀번호는 포커스를 받을 때 기존 텍스트를 선택한다. 여러 줄은 자동 선택하지 않는다.
- 라벨, 도움말, 오류 메시지는 보조 기술에 연결되어 낭독된다.

## 공용 입력 전체 계약 이식(2026-10-28)

동작은 고정 `carbon-components-svelte` 0.113.1의 `src/TextInput/` 아래 `TextInput`, `PasswordInput`, `TextInputSkeleton`, `FluidTextInputSkeleton`, `PasswordInputSkeleton` 소스·타입과 `field-status`, `form-reset`, `grapheme-count`, `PortalTooltip` 의존성을 기준으로 한다. 외형은 고정 `@carbon/styles` 1.118.0의 TextInput·FluidTextInput·Form SCSS와 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/accessibility)을 대조했다. 두 공개 입력과 Skeleton은 Carbon Svelte를 실행 중 불러오지 않는다.

- 공통 API는 `size` 기본 미지정과 `xs`·`sm`·`xl`, `value=""`, `placeholder=""`, `light=false`, `disabled=false`, `helperText=""`, `labelText=""`, `hideLabel=false`, 생성 ID, 선택적 `name`, `invalid=false`·`invalidText=""`, `warn=false`·`warnText=""`, `inline=false`, `readonly=false`, `fluid=false`, `selectTextOnFocus=true`다. `value`와 입력 DOM `ref`는 바인딩하며 `labelChildren` snippet은 레이블 내용을 대체한다.
- `TextInput`은 `maxCount`를 네이티브 `maxlength`와 grapheme 계수기에 연결한다. 계수기는 레이블이 있을 때 표시하며 네이티브 제한의 UTF-16 단위는 바꾸지 않는다. 예를 들어 `maxCount=2`에서 이모지 하나는 `1/2`로 표시되지만 UTF-16 두 단위를 차지하므로 추가 입력은 제한된다. `type="number"`의 값은 숫자이며 빈 입력은 `null`이다.
- `TextInput`의 `oninput`·`onchange`는 문자열·숫자·`null`을 `CustomEvent.detail`로 전달한다. input 콜백에서는 갱신한 바인딩 값을 읽는다. `PasswordInput`의 같은 콜백은 네이티브 이벤트를 그대로 받고 input 콜백은 원본처럼 바인딩 갱신 전에 호출된다.
- `PasswordInput`은 `bind:type="password" | "text"`, `showPasswordLabel="Show password"`, `hidePasswordLabel="Hide password"`, `tooltipPosition="bottom"`, `tooltipAlignment="end"`, 선택적 `portalTooltip`을 제공한다. 읽기 전용에서도 보기·숨기기를 할 수 있으며 비활성에서는 버튼도 비활성이다. 인라인 Tooltip은 네 방향과 세 정렬을 지원한다. 포털은 고정판처럼 `top`만 위쪽이고 나머지는 아래쪽으로 요청한다. `portalTooltip`을 생략하면 Modal 문맥을 따른다.
- `onclick`·`onmouseover`·`onmouseenter`·`onmouseleave`는 바깥 div에 연결하며 입력의 키보드·포커스·붙여넣기 콜백과 나머지 네이티브 속성은 input으로 전달한다. `class`, `style`, `required`, `form`과 사용자가 지정한 ARIA 속성도 입력에 전달한다.
- 오류가 경고보다 우선하며 비활성·읽기 전용에서는 둘을 숨긴다. 오류는 `aria-invalid`·`aria-errormessage`, 경고·도움말은 `aria-describedby`로 연결한다. Fluid는 명시 prop 또는 `carbon:Form`의 `isFluid`를 따르고 Inline이 우선한다. Fluid의 레이블 스크롤·내부 메시지·분리선·보기 버튼 위치도 포함한다.
- 네이티브 폼 초기화 뒤 DOM의 값을 바인딩에 반영한다. 별도 초기값이 없는 일반 입력은 빈 문자열로, 숫자 입력은 `null`로 돌아간다. 초기화 자체가 input·change 콜백을 발생시키지는 않는다.
- 일반 두 Skeleton은 `hideLabel=false`와 div 네이티브 속성·포인터 이벤트를 제공한다. Fluid Skeleton도 div 속성·이벤트를 전달하며 원본의 고정된 두 로딩 영역을 유지한다. 모션은 공통 Skeleton 구현으로 연결한다.

일반 크기·색·글자·모션은 [기초 규격](../foundations.md)을 사용한다. Fluid의 고유 레이블·상태·버튼 위치와 Inline 레이블 너비는 `references/carbon-reference/text-input-rules.mjs`에서 추출하며 직접 수치를 재정의하지 않는다. 네이티브 `fieldset disabled`도 입력·버튼의 비활성 외형과 레이블·도움말 색을 적용한다.

### 원본 재현과 구분한 차이

고정판의 TextInput Inline 도움말과 PasswordInput 기본 도움말은 `aria-describedby`가 가리키는 ID가 실제 도움말에 없다. 실제 원본 브라우저에서 재현한 후 두 요소에 ID를 추가했다. PasswordInput Inline은 TextInput과 달리 label·helper·입력 영역이 직접 형제인 원본 구조를 유지한다. 원본에 공식 v11 CSS를 적용해 긴 한글 레이블·도움말의 좁은 배치를 대조했다.

현재 Svelte 5에서 원본 TextInput의 진짜 `bind:value`는 취소된 reset에도 값을 초기화한다. 한 방향 `value`를 쓰는 원본 PasswordInput은 취소를 지킨다. 이식판은 두 입력 모두 취소된 초기화에서 입력값과 바인딩을 유지한다. 비밀번호 보기 버튼에서 Escape를 누르면 설명을 먼저 닫는다. 포털 설명 위로 포인터를 옮겨도 계속 표시한다.

### 검증

`TextInputPreview.svelte`와 `npm run test:browser -- text-input`에서 실제 Chromium의 390·768·1280px × white·g100을 확인했다. 입력 크기, 값·type·ref 바인딩, 두 입력의 이벤트 순서, 숫자·빈 값, UTF-16 제한·grapheme 계수, 오류·경고·읽기 전용·비활성, FluidForm·Inline 우선권, 레이블 snippet·숨김, 네이티브 속성과 ARIA 재지정, Skeleton, 폼 초기화와 취소 차이, 서비스 입력 변환을 반복 검증한다. RTL·강제 색상·고대비·동작 줄이기와 문서 가로 넘침도 검사한다.

추가로 Tooltip 네 방향 × 세 정렬과 포털 네 방향, Modal 자동 포털·닫기 수명, 네이티브 fieldset 비활성의 실제 색·커서·경계를 확인했다. 밝은 데스크탑 기본 입력과 어두운 모바일의 Fluid 오류·Inline 스크린샷을 육안 확인했으며 브라우저 오류와 경고가 없었다. `text-input-ssr.test.mjs`는 공개 입력 속성 28사례를 실제 고정 원본의 서버 HTML과 대조하고 도움말 보정도 검사한다. 해당 소스 ESLint·Svelte·기초·Tailwind 검사는 오류·경고가 없었다. 실제 화면 낭독기·물리 터치·계정 저장은 별도 검증이며 전체 저장소 포맷과 `verify`는 이 묶음의 통합 검증에 기록한다.

### 고정판 이후 별도 범위

같은 날 확인한 최신 [TextInput API](https://svelte.carbondesignsystem.com/components/TextInput.md)와 [PasswordInput API](https://svelte.carbondesignsystem.com/components/PasswordInput.md)의 `md`·`lg` 및 Form 크기 문맥, `counterText`·`limitReachedText`, Skeleton 크기, PasswordInput의 Escape·TooltipGroup·일반 overflow 자동 포털은 고정 Svelte 계약과 구분한다. 아래의 AI 장식은 최신 Svelte API를 옮기는 작업과 별도로 고정 React의 공식 변형을 연결한다.

## AI 장식과 호출자의 되돌리기

2026-10-29에 공식 [AI 표시·되돌리기 지침](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines#ai-presence)과 고정 `@carbon/react` 1.118.0의 [TextInput](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/TextInput/TextInput.tsx), 같은 버전의 TextInput·FluidTextInput SCSS를 대조했다. 이 변형은 기존 Svelte의 값·이벤트·네이티브 폼 계약 위에 연결한다.

`TextInput`의 선택적 `decorator`와 폐기 예정 호환 `slug`는 Snippet이다. 둘을 주면 `slug`를 사용한다. `decorator`는 장식 컨테이너를 만들고 `slug`는 직접 렌더한다. 일반 element와 텍스트도 보존하며, 실제 AILabel이 있고 되돌리기 표시가 없을 때만 AI 그라데이션과 경계를 적용한다. 장식만 바꾸며 기존 input 요소는 유지한다.

입력값, 최초 AI 제안값과 수정 여부는 호출자가 소유한다. 호출자가 `AILabel.revertActive`를 바꾸면 설명 대신 되돌리기 버튼을 표시하고, `onrevertclick`에서 바인딩 값을 복원한다. 입력 본체는 AI 이력을 저장하거나 수정 여부를 추측하지 않으며 되돌리기를 이유로 input·change를 합성하지 않는다. AILabel의 네이티브 `onclick`을 함께 주면 고정 React처럼 그 콜백이 `onrevertclick`보다 우선한다.

원본은 AILabel의 크기만 `mini`로 정규화하며 종류, 비활성, 되돌리기 상태와 콜백은 변경하지 않는다. 따라서 입력의 `disabled`·`readonly`를 AI 자식에 자동 전파하지 않는다. AILabel에 직접 준 `disabled`는 일반 설명형에서는 Toggletip span에 전달되어 버튼 동작을 막지 않으며, 되돌리기형에서는 native button을 비활성화한다. 이 고정 React의 전달 경로도 유지한다. `PasswordInput`에는 이 원본의 decorator·slug API가 없으므로 새로운 AI API를 추가하지 않는다.

React의 직접 element 판별은 Svelte의 장식 Snippet 문맥으로 연결한다. 이 문맥은 감싼 element 안의 AILabel에도 `mini`를 적용하므로, React에서 `<div><AILabel size="lg" /></div>`를 전달했을 때 큰 크기가 남는 경우와는 다르다. 일반 장식은 숨기지 않는다. AILabel은 이 문맥을 자신만 소비하므로 설명 내부의 중첩 AILabel은 독립적인 크기를 유지한다. React element의 정체성이나 마운트 수명이 같다는 의미는 아니다.

## Fluid 레이블 옆 도움말

고정 React의 [FluidTextInput 예시](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/FluidTextInput/FluidTextInput.stories.js)는 Toggletip을 입력의 레이블 밖에 형제로 배치한다. 입력의 새로운 Tooltip prop을 제공하지 않는다. 사용처가 [Toggletip](toggletip.md)을 함께 배치해 클릭·Enter·Space로 안내를 열고 Escape로 닫으며, native label은 입력만 가리킨다. `labelChildren` 안에 상호작용 버튼을 넣어 이 조합을 만들지 않는다.

Fluid에서 기존 `helperText`를 숨기는 동작은 유지하며, 그 내용을 자동으로 Tooltip으로 바꾸지 않는다. 예시의 Toggletip 내용과 위치는 사용처가 정한다. 원본 story의 좌표는 그 예시의 레이블 길이에 맞춘 값으로 범용 입력의 새 규격으로 사용하지 않는다.

AI·Fluid 조합의 독립 예시는 `TextInputAIPreview.svelte`다.

### AI와 Fluid 도움말 검증

2026-10-29에 `npm run test:browser -- text-input-ai`로 Chromium의 **390·768·1280px × white·g100** 여섯 조건을 확인했다. AI 설명의 키보드 열기·닫기와 작업, 호출자 소유의 수정 표시·되돌리기와 콜백 우선권, 일반 장식·slug·중첩 AI, 입력의 비활성·읽기 전용과 독립적인 AI 상태를 검증했다. 장식을 교체하고 값·폼 소유자·이름을 바꾸거나 reset해도 같은 입력 DOM을 유지하며 가짜 input·change를 발생시키지 않는다. Fluid 도움말은 레이블 밖에서 키보드로 조작하고 native label은 입력을 포커스한다. RTL·강제 색상·동작 줄이기와 가로 넘침도 확인했으며 오류·경고가 없었다.

`text-input-ai-ssr.test.mjs`는 두 입력의 최초 AI 의미 구조 50사례를 실제 고정 React와 비교한다. `text-input-ai-static-reference.mjs --check`는 white·g100과 LTR·RTL의 200사례에서 실제 원본 CSS의 입력 여백·그라데이션·경계와 AI·일반 장식의 위치를 대조한다. 원본과 이식판은 같은 글꼴·본문 문맥·280px 참고 상자를 사용한다. 좁은 밝은 화면과 넓은 어두운 화면의 캡처도 육안 확인했다.

### 초기 원본 대조

2026-10-25에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/accessibility)을 직접 확인했다. 온라인 문서와 별도로 고정한 `@carbon/styles` 1.118.0의 `scss/components/text-input/_text-input.scss`, `form/_form.scss`와 `utilities/_focus-outline.scss`를 대조했다. 기존 Svelte API는 [TextInput 문서](https://svelte.carbondesignsystem.com/components/TextInput.md)와 설치한 0.113.1을 확인했다.

2026-10-25에 [공식 사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines)와 [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/accessibility), 고정한 `@carbon/styles` 1.118.0의 TextInput SCSS와 기존 `carbon-components-svelte` 0.113.1의 DOM·상태 연결을 대조했다. 온라인 문서는 확인일의 자료이며 패키지 버전과 구분한다.
