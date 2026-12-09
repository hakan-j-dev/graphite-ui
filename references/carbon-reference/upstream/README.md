# 공개 컴포넌트 원본 보관

`notification-react-1.118.0.tsx`는 고정 Svelte 패키지에 없는 ActionableNotification과 Callout을 대조하기 위한 공식 `@carbon/react` 1.118.0 원본이다. 실행 코드에서 import하지 않는다.

- 원본: [Carbon Notification.tsx](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Notification/Notification.tsx)
- 버전과 commit: npm `@carbon/react` 1.118.0의 `gitHead`인 `44f90d8d6b24889af06cee1422ceb37f58e40bed`
- 확인일: 2026-10-29
- 라이선스: IBM Corp., Apache-2.0. [라이선스](../licenses/Apache-2.0.txt)
- 적용: 고정 `@carbon/styles` 1.118.0의 notification SCSS와 함께 공개 동작·콘텐츠·접근성을 대조한다. React 전용 feature flag와 propTypes 진단은 Svelte 실행 코드에 연결하지 않는다.

AI label의 공개 API와 상호작용은 같은 버전·commit의 다음 원본을 함께 대조한다. 이 네 파일도 앱 실행 코드에서 import하지 않으며 원본 형식과 라이선스를 유지한다.

| 보관 파일                               | 공식 원본                                                                                                                                                     |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ai-label-react-1.118.0.tsx`            | [AILabel](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/AILabel/index.tsx)       |
| `ai-label-toggletip-react-1.118.0.tsx`  | [Toggletip](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Toggletip/index.tsx)   |
| `ai-label-popover-react-1.118.0.tsx`    | [Popover](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Popover/index.tsx)       |
| `ai-label-iconbutton-react-1.118.0.tsx` | [IconButton](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/IconButton/index.tsx) |

확인일은 2026-10-29다. 외형은 고정 `@carbon/styles` 1.118.0의 `ai-label`·`slug`·`popover`·`toggletip`·`button` SCSS와 대조하며 Svelte 5의 snippet·바인딩·이벤트 표기로 연결한다. 다른 AI 소비 컴포넌트를 이식했다는 뜻은 아니다.

`ai-label-react-1.118.0-ssr.json`은 같은 `@carbon/react`와 React 19.3.0의 실제 서버 렌더링에서 생성한 27개 의미 구조다. `ai-label-reference.mjs`가 생성 ID·외형·장식 SVG만 정규화하며, 원본을 설치한 독립 참고 환경의 경로를 인자로 받아 재생성한다. 앱 의존성에 React나 `@carbon/react`를 추가하지 않는다.

`ai-label-react-1.118.0-static.json`은 같은 원본과 고정 SCSS를 Chromium에서 렌더링해 읽은 96개 정적 위치·모서리·caret 치수다. 기준 상자의 위치와 크기는 JSON에 기록하며 매 상태를 `defaultOpen=true`로 새로 생성한다. 원본을 렌더링하는 참고 환경에 Sass·esbuild가 있을 때 `ai-label-reference.mjs <참고 환경 경로> --browser-assets`가 gitignore 대상인 원본 브라우저 예시를 만든다. `preview:components` 서버를 실행한 상태에서 `ai-label-static-reference.mjs`를 실행하면 측정값을 재생성한다. 이는 원본 비교용 도구이며 앱 실행 의존성을 추가하지 않는다.

## 경로 넘침 메뉴 조합

`breadcrumb-stories-react-1.118.0.tsx`는 같은 고정 commit의 [Breadcrumb.stories.js](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Breadcrumb/Breadcrumb.stories.js)다. 기본·작은 경로의 OverflowMenu 조합과 현재 위치를 대조한다. 파일 확장자는 원본 보관 경계에 맞춰 사용하며 원본 JavaScript 내용과 Apache-2.0 표기를 유지한다. 확인일은 2026-10-29다.

## Tag AI 변형

`tag-react-1.118.0.tsx`와 `selectable-tag-react-1.118.0.tsx`는 같은 고정 commit의 [Tag](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Tag/Tag.tsx)와 [SelectableTag](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Tag/SelectableTag.tsx)다. 원본의 decorator·slug 선택, 작은 inline 정규화와 인터랙티브형 제외를 대조한다. 확인일은 2026-10-29이며 원래 Apache-2.0 라이선스와 형식을 유지한다.

`tag-ai-react-1.118.0-ssr.json`은 같은 React 런타임이 생성한 12개 최초 의미 구조다. `tag-ai-reference.mjs`에 별도 참고 환경 경로를 전달해 생성하며 앱에는 React 실행 의존성을 추가하지 않는다.

## 파일명 넘침 설명

`file-uploader-item-react-1.118.0.tsx`와 `tooltip-react-1.118.0.tsx`는 공식 파일 업로더의 말줄임된 파일명 설명을 대조하는 원본이다. 같은 `@carbon/react` 1.118.0 commit과 Apache-2.0 라이선스를 사용하며 실행 코드에서 import하지 않는다.

- [FileUploaderItem 원본](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/FileUploader/FileUploaderItem.tsx)
- [Tooltip 원본](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Tooltip/Tooltip.tsx)
- 확인일: 2026-10-29. 파일명 너비 측정·조건부 버튼·툴팁과 그 내부 이벤트·접근성 계약을 확인한다.

## 숨긴 숫자 입력의 Slider 값 설명

`slider-react-1.118.0.tsx`는 같은 고정 commit의 [Slider 원본](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Slider/Slider.tsx)이다. `hideTextInput`일 때 단일·범위 핸들의 `ThumbWrapper`에 Tooltip을 연결하는 조건과 현재 값 표시를 대조한다. 위의 `tooltip-react-1.118.0.tsx`와 고정 Slider·Tooltip SCSS를 함께 사용하며, 앱에 React 실행 의존성을 추가하지 않는다. 확인일은 2026-10-29이고 원래 Apache-2.0 라이선스와 형식을 유지한다.

## 선택 컨트롤의 AI 변형

`checkbox-react-1.118.0.tsx`·`checkbox-group-react-1.118.0.tsx`·`radio-button-react-1.118.0.tsx`·`radio-button-group-react-1.118.0.tsx`는 같은 고정 commit의 공식 [Checkbox](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Checkbox/Checkbox.tsx)·[CheckboxGroup](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/CheckboxGroup/CheckboxGroup.tsx)·[RadioButton](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/RadioButton/RadioButton.tsx)·[RadioButtonGroup](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/RadioButtonGroup/RadioButtonGroup.tsx)다. 확인일은 2026-10-29이며 원래 Apache-2.0 라이선스와 형식을 유지한다.

`choice-ai-react-1.118.0-ssr.json`은 실제 React가 생성한 64개 장식·상태 의미 구조다. `choice-ai-reference.mjs <독립 React 참고 환경 경로> --browser-assets`는 이 JSON과 gitignore 대상 브라우저 원본을 만든다. 원본 CSS는 고정 `@carbon/styles`의 전체 entry를 사용해 포함 순서를 보존하며 비교 컨테이너에 CareFlow 글꼴과 body-01 문맥을 준다. `choice-ai-static-reference.mjs`는 Chromium에서 읽은 두 테마의 24개 크기·줄 높이·간격·위치·색상을 `choice-ai-react-1.118.0-static.json`으로 저장한다. 앱 의존성에 React를 연결하지 않는다.

## Select AI 변형

`select-react-1.118.0.tsx`는 같은 고정 commit의 [Select 원본](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Select/Select.tsx)이다. decorator·이전 slug 우선순위, mini 크기, Inline의 장식 생략과 네이티브 선택값 소유권을 대조한다. 원래 형식과 Apache-2.0 라이선스를 유지하며 확인일은 2026-10-29다.

`select-ai-reference.mjs <독립 React 참고 환경 경로> --browser-assets`는 실제 React SSR 29사례와 gitignore 대상 원본 브라우저 예시를 생성한다. `select-ai-static-reference.mjs`는 고정 전체 Carbon CSS와 같은 글꼴·본문 문맥에서 두 테마·두 방향 116사례의 입력·상태·장식·구분선을 측정한다. `--check`로 이식판과 대조한다. 원본 및 React는 앱 실행 코드에서 import하지 않는다.

## Text의 v11 글자 기준

`text-typography-v11.json`은 `text-typography-reference.mjs`가 실제 고정 `@carbon/type` **11.70.0**의 공개 export와 `fluid()`에서 읽은 독립 비교 기준이다. 역할 34개는 고정 Svelte의 실제 Text 선언에서 읽으며, `fluid()`가 사용하는 고정 `@carbon/layout`의 출처도 함께 기록한다. 앱의 생성기·토큰 JSON·CSS는 이 비교 기준의 입력으로 사용하지 않는다. `node references/carbon-reference/text-typography-reference.mjs --check`로 원본·출처·값의 일치를 확인한다.

기본 sans는 앱이 채택한 서체를 유지하고 원본이 명시한 mono·serif만 보관한다. 이전 Svelte의 v10 CSS와 다른 유동 글자 구간·행간은 이 v11 기준으로 별도 비교하며, 원본 Svelte는 공개 API·구조·배치 계약의 기준으로 유지한다. 파일은 앱 실행 코드에서 import하지 않는다.

`textColors`는 실제 고정 `@carbon/themes` **11.84.0**에서 읽은 네 테마의 공용 글자 색상 역할이다. 원본 비교 페이지에서 이전 전체 CSS가 같은 이름의 변수를 덮어쓸 수 있으므로 그 페이지의 변수 값을 비교 기준으로 다시 읽지 않는다. 별도 원본 값으로 유지하는 Text success는 이 공용 색상 표에서 제외한다.

## Form AI 조합

`form-react-1.118.0.tsx`·`form-group-react-1.118.0.tsx`·`form-stories-react-1.118.0.tsx`는 같은 고정 commit의 [Form](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Form/Form.tsx)·[FormGroup](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/FormGroup/FormGroup.tsx)·[Form story](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Form/Form.stories.js)다. 별도 폼 AI prop 없이 입력 부품의 decorator를 호출자가 조합하는 계약을 확인한다. story 파일은 원래 JavaScript 내용과 라이선스를 유지하며 보관 확장자만 통일한다. 확인일은 2026-10-29다.

`form-ai-react-1.118.0-ssr.json`은 같은 고정 React가 만든 기본·Fluid 52개 조합이다. `form-ai-reference.mjs <독립 React 참고 환경 경로>`로 생성한다. 실제 Form story의 공통 decorator 대상 아홉 종류를 입력별로 조합하며 AI 없음·전체·개별, disabled·readonly·invalid와 각 입력의 복원 표시를 담는다. 일반 Checkbox는 모든 적용 범위에서 decorator를 받지 않는다. React의 실제 Form·FormGroup을 사용하며 앱 의존성에 React를 연결하지 않는다.

서버 대조는 프레임워크별 목록 낭독·readonly ARIA 표현과 고정 Svelte의 기존 native name 계약을 구분한다. 공통 레이블·상태·선택·메시지·AI 의미를 비교하고, Svelte의 숨긴 ID·검색어 제출 구조와 실제 이름·설명·오류 연결은 별도로 확인한다. 보관한 전체 story의 아홉 대상과 AI를 받지 않는 입력, Form과 FormGroup의 실제 prop도 AST로 검사한다.

## 텍스트 입력 AI와 Fluid 도움말

`text-input-react-1.118.0.tsx`와 `text-area-react-1.118.0.tsx`는 같은 고정 commit의 [TextInput](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/TextInput/TextInput.tsx)·[TextArea](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/TextArea/TextArea.tsx)다. `fluid-text-input-stories-react-1.118.0.tsx`와 `fluid-text-area-stories-react-1.118.0.tsx`는 각 Fluid 컴포넌트의 같은 commit story이며, Toggletip을 native label 밖에 형제로 배치하는 조합을 대조한다. 확인일은 2026-10-29이고 원래 형식과 Apache-2.0 라이선스를 유지한다.

`text-input-ai-react-1.118.0-ssr.json`은 실제 고정 React 런타임이 만든 50개 최초 장식 의미 구조다. `text-input-ai-reference.mjs <독립 참고 환경 경로> --browser-assets`가 이 JSON과 gitignore 대상의 실제 원본 브라우저 예시를 생성한다. 브라우저 예시는 고정 Carbon 전체 스타일의 순서·레이아웃 토큰을 유지하며 서비스와 같은 글꼴·본문 문맥만 제공한다. 생성물은 내용 hash URL로 열어 참고 산출물을 다시 생성해도 이전 Vite transform을 재사용하지 않는다.

`text-input-ai-static-reference.mjs`는 실제 Chromium에서 두 테마·두 방향의 200개 상태를 읽어 `text-input-ai-react-1.118.0-static.json`을 만든다. 같은 스크립트의 `--check`는 저장한 원본과 이식판을 대조한다. 경계 너비가 0이면 그려지지 않는 경계색은 비교하지 않으며, 입력·AI 위치는 같은 너비의 참고 상자에서 읽는다. React와 원본 CSS는 앱 실행 코드에서 import하지 않는다.

## 타일 AI와 feature flag

`tile-react-1.118.0.tsx`와 `radio-tile-react-1.118.0.tsx`는 같은 고정 commit의 [Tile 계열](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Tile/Tile.tsx)과 [RadioTile](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/RadioTile/RadioTile.tsx) 원본이다. 확인일은 2026-10-29이며 원래 형식과 Apache-2.0 라이선스를 유지한다.

`tile-ai-reference.mjs <독립 React 참고 환경 경로>`는 실제 React의 115개 장식·아이콘·선택·비활성·실행 flag 의미 구조를 `tile-ai-react-1.118.0-ssr.json`으로 만든다. `tile-ai-browser-reference.mjs <같은 경로>`는 고정 Carbon 전체 스타일의 포함 순서와 레이아웃 토큰을 유지한 독립 브라우저 기준을 생성한다. Sass 스타일 flag 세 개의 8개 조합을 별도 스타일시트로 만들고 같은 Pretendard 글꼴에서 측정한다. 양쪽 본문은 전역 문단 스타일의 차이를 피하는 일반 div 콘텐츠이며 추가 행동 버튼은 같은 기초 초기화를 적용한다. 타일 자체의 스타일을 재정의하지 않는다. 스타일 로드와 글꼴 준비 뒤에 React를 마운트해 Expandable 측정값을 읽는다. 생성한 비교용 브라우저는 gitignore 대상이며 앱 실행에서 import하지 않는다.

## Data table AI와 확장 행

`data-table-table-{container,header,cell,row,decorator-row,slug-row,expand-row,expanded-row}-react-1.118.0.tsx` 여덟 파일은 같은 고정 commit의 공식 [DataTable 디렉터리](https://github.com/carbon-design-system/carbon/tree/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/DataTable) 원본이다. 확인일은 2026-10-29이며 원본 형식과 Apache-2.0 표기를 유지한다. 앱에서 import하지 않는다.

`data-table-ai-reference.mjs <독립 React 참고 환경 경로>`는 실제 고정 React가 생성한 51개 최초 의미 구조를 `data-table-ai-react-1.118.0-ssr.json`으로 보관한다. 전체·행·열·셀 범위, 장식과 이전 slug, 일반 요소·긴 문자열·빈 fragment·혼합 텍스트와 요소, mini 정규화, 선택과 확장·셀 순서·접근성 속성을 대조한다. 프레임워크 전용 자식 분할·요소 복제는 공용 컴포넌트 문서의 snippet 적응 범위에 따른다.

`data-table-ai-browser-reference.mjs <독립 React 참고 환경 경로>`는 실제 React 부품과 전체 고정 Carbon SCSS를 함께 사용하는 gitignore 대상 브라우저 예시를 만든다. `preview:components` 서버를 켠 뒤 `data-table-ai-static-reference.mjs`를 실행하면 Chromium에서 읽은 두 테마의 140개 표면을 `data-table-ai-react-1.118.0-static.json`으로 보관한다. 일반·확장 행, 다섯 크기·RTL·선택·펼침·부모/자식 호버·일반 요소·긴 문자열·혼합 fragment을 포함한다. 서비스에서 채택한 같은 글꼴 문맥을 제공하고 셀 경계·그림자·그라데이션·여백·행 높이, 장식 크기와 긴 문자열·혼합 요소의 최소 너비를 비교한다. 앱에 React 실행 의존성을 추가하지 않는다.

Data table의 참고 브라우저 JS와 CSS는 생성기 내용의 hash 파일명을 사용한다. 같은 경로를 다시 생성해도 Vite가 이전 참고 bundle이나 CSS를 재사용하지 않게 하며 제품 실행 코드에는 연결하지 않는다. 140개 기준에는 선택된 비첫 일반 행과 마지막 확장 본문의 네 벡터가 포함된다.

## 날짜와 숫자 입력 AI

`date-picker-react-1.118.0.tsx`·`date-picker-input-react-1.118.0.tsx`·`fluid-date-picker-react-1.118.0.tsx`·`fluid-date-picker-input-react-1.118.0.tsx`와 `number-input-react-1.118.0.tsx`·`fluid-number-input-react-1.118.0.tsx`는 같은 고정 commit의 공식 DatePicker·DatePickerInput·FluidDatePicker·FluidDatePickerInput·NumberInput·FluidNumberInput 원본이다. 확인일은 2026-10-29이며 원래 형식과 Apache-2.0 표기를 유지한다. 앱에서 import하지 않는다.

`date-picker-ai-reference.mjs <독립 React 참고 환경 경로>`는 실제 React의 날짜 장식 58개 의미 구조를 `date-picker-ai-react-1.118.0-ssr.json`으로, `number-input-ai-reference.mjs <같은 경로>`는 숫자 장식 45개를 `number-input-ai-react-1.118.0-ssr.json`으로 저장한다. 크기·kind·장식 우선권·설명 연결·일반 요소와 문자열·상태·네이티브 입력 속성을 비교하며 DatePicker 원래 값 바인딩과 NumberInput의 승인된 단일 값 소유권 적응은 공용 컴포넌트 문서에 따른다.

`date-number-ai-browser-reference.mjs <같은 경로>`는 전체 고정 Carbon SCSS와 실제 React를 사용한 gitignore 대상 브라우저 예시를 만든다. 서비스와 같은 글꼴·본문 문맥만 제공하고 참고 JS·CSS의 내용 hash를 실제 파일명에 포함한다. `date-number-ai-static-reference.mjs`는 두 테마의 원본 표면·입력 여백·장식 위치와 숫자 증감 divider의 호버·포커스 236개를 `date-number-ai-react-1.118.0-static.json`으로 보관한다. 입력 포커스와 증감 호버를 함께 적용한 상태도 포함한다. Fluid는 실제 FluidNumberInput wrapper를 쓰며, 숫자의 작은·큰 크기는 공식 Layout 문맥으로 고정한다. 양쪽 숫자 입력은 같은 280px 참고 상자에서 일반 요소의 flex 줄바꿈까지 대조한다. 날짜의 기존 아이콘·지우기 여백 여섯 값은 고정 Svelte CSS에서 추출한 별도 프로필로 보관하고, React AI 위치·표면 대조에서 구분한다. React와 전체 원본 CSS는 앱 실행 의존성에 연결하지 않는다.

## Dropdown·ComboBox·ListBox와 AI 장식

`dropdown-react-1.118.0.tsx`, `combo-box-react-1.118.0.tsx`, `fluid-combo-box-react-1.118.0.tsx`, `list-box-react-1.118.0.tsx`와 Dropdown·ComboBox·FluidComboBox·FluidDropdown의 네 `*-stories-react-1.118.0.tsx`는 같은 고정 commit의 공식 [Dropdown](https://github.com/carbon-design-system/carbon/tree/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Dropdown), [ComboBox](https://github.com/carbon-design-system/carbon/tree/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/ComboBox), [FluidComboBox](https://github.com/carbon-design-system/carbon/tree/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/FluidComboBox), [ListBox](https://github.com/carbon-design-system/carbon/tree/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/ListBox) 원본이다. 확인일은 2026-10-29이며 실제 Git blob과 일치하는 내용·형식·Apache-2.0 표기를 보존한다. 앱에서 import하지 않는다.

`dropdown-ai-reference.mjs <독립 React 참고 환경 경로> --browser-assets`는 실제 고정 React의 Dropdown·ComboBox 75개 최초 장식 의미 구조와 gitignore 대상 브라우저 예시를 만든다. `upstream/dropdown-ai-react-1.118.0-ssr.json`은 mini 정규화, slug 우선권, 일반 요소·문자열·빈 fragment·상태·선택·inline·Fluid를 기록한다. 감싼 AI 하위에 크기 문맥을 적용하는 Svelte snippet의 차이는 별도 사례로 구분한다.

`dropdown-ai-static-reference.mjs`는 같은 280px 참고 상자에서 두 테마·두 방향의 300개 실제 필드·AI·일반 장식·상태 아이콘·구분선과 그라데이션·합성 배경·보이는 아래 경계를 읽어 `dropdown-ai-react-1.118.0-static.json`으로 보관한다. `--check`는 이식판과 대조한다. 원본 예시는 실제 Fluid wrapper와 전체 Carbon SCSS의 포함 순서를 유지하며 같은 글꼴·본문 문맥만 제공한다. 일반 행동 버튼은 두 예시에서 같은 호출자 초기화 스타일을 명시해 브라우저 기본값과 앱 preflight의 차이를 배제한다. 그려지지 않는 0너비·투명 구분선은 비교하지 않는다. 생성 참고 JS·CSS는 내용 hash 파일명을 사용한다. 앱에는 React나 전체 Carbon CSS 실행 의존성을 추가하지 않는다.

## MultiSelect와 AI 장식

`multi-select-react-1.118.0.tsx`·`filterable-multi-select-react-1.118.0.tsx`·`fluid-multi-select-react-1.118.0.tsx`와 일반·Fluid의 두 `*-stories-react-1.118.0.tsx`는 같은 고정 commit의 공식 [MultiSelect](https://github.com/carbon-design-system/carbon/tree/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/MultiSelect)·[FluidMultiSelect](https://github.com/carbon-design-system/carbon/tree/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/FluidMultiSelect) 원본이다. 실제 Git blob의 내용과 Apache-2.0 표기를 보존한다. story는 원래 JavaScript·JSX 내용을 유지하며 보관 확장자만 통일했다. 확인일은 2026-10-29다.

`multi-select-ai-reference.mjs <독립 React 참고 환경 경로> --browser-assets`는 실제 고정 React의 일반·검색형 AI 78개 의미 구조와 gitignore 대상 브라우저 예시를 만든다. `multi-select-ai-react-1.118.0-ssr.json`은 장식·slug·mini·일반 콘텐츠·선택·상태·Inline·Fluid를 기록한다. 감싼 AI의 크기 문맥 차이는 공용 부품 문서의 Svelte snippet 적응과 구분한다.

`multi-select-ai-static-reference.mjs`는 두 테마·두 방향 312개 상태의 실제 필드·입력·장식·상태 아이콘·선택 Tag·구분선과 그라데이션을 `multi-select-ai-react-1.118.0-static.json`으로 저장한다. `multi-select-menu-static-reference.mjs`는 열린 일반·검색형 목록의 기본 88개와 기존 light·Layer 문맥 40개를 합친 128개 조합에서 행·선택·Checkbox의 실제 배치를 `multi-select-menu-react-1.118.0-static.json`으로 저장한다. 두 스크립트의 `--check`는 같은 측정으로 이식판을 대조한다. 결과의 완료 여부는 [공용 부품의 검증 기록](../../../docs/design-system/components/multi-select.md#검증-상태)을 따른다.

원본 예시는 실제 Fluid wrapper와 전체 고정 Carbon SCSS의 포함 순서를 유지한다. 양쪽에는 같은 글꼴·본문 문맥과 일반 행동 버튼의 호출자 초기화만 제공한다. 참고 JS·CSS는 내용 hash 파일명을 사용하며 React와 원본 전체 CSS는 앱 실행 코드에서 import하지 않는다.

메뉴 배치는 양쪽에 Home을 입력해 같은 강조 상태에서 읽는다. 최초 강조 선택은 고정 Svelte와 React의 각 계약으로 구분한다. 원본 React Checkbox의 Text는 `dir="auto"`이고 고정 Svelte는 문서 방향을 상속하므로, glyph 위치만 원본 Text의 dir를 동기 측정 동안 제거해 공통 상속 방향에서 읽고 즉시 복원한다. 원본의 기본 방향과 이식판이 같다는 뜻은 아니며 이 조건은 비교 메타에도 기록한다. 나머지 상자·글자 규격·색·가상 요소는 원본 상태 그대로 대조한다.
