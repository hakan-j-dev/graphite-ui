# 날짜와 시간 선택(DatePicker, TimePicker)

2026-10-29에 Carbon 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker/specifications)과 [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker/accessibility)을 확인했다. 온라인 원문은 날짜와 시간을 같은 범주에서 다룬다. 공용 구현은 고정 `carbon-components-svelte` 0.113.1의 본체·타입·달력 helper와 `@carbon/styles` 1.118.0을 대조한 Svelte 5와 Tailwind 이식이다. 달력 엔진과 플러그인은 원본과 같은 flatpickr 4.6.13을 사용한다. 원본 저작권과 Apache-2.0 출처는 코드에 표시한다.

공통 글자·크기·색상·간격·모션과 검증 기준은 [디자인 시스템](../README.md)과 [기초 규격](../foundations.md)을 따른다. 공용 DatePicker 계열 4개와 TimePicker 계열 4개, DatePickerInput의 AI 장식을 이식했다. 전체 범위는 [컴포넌트 이식 현황](../component-parity.md)에 있다.

## 용도와 문구

## 공용 DatePicker API

공개 `DatePickerProps`·`DatePickerDateRule`·`DatePickerType`·`DatePickerDetail`·문맥 타입은 `date-picker.ts`에서 제공하고 JavaScript 본체의 props JSDoc과 연결한다.

`DatePicker` 안에 `DatePickerInput`을 한 개, `range`에서는 두 개 둔다. 원본 기본 `datePickerType="simple"`과 `single`·`range`·`month`·`year`·`week`·`multiple`의 일곱 모드를 제공한다. 월과 연도 선택의 별도 격자·고정 높이, 복수 선택의 말줄임 표시와 Shift 범위 선택도 포함한다. 주 선택은 locale의 주 시작일을 값으로 쓰며 외부에서 지정한 값은 그대로 유지한다.

- `value`, 범위의 `valueFrom`·`valueTo`, `selectedDates`, `calendar`와 `open`을 바인딩할 수 있다. 문자열 값이 비어 있을 때 초기 Date 배열을 적용하며, 두 값이 함께 있으면 문자열이 우선한다. `calendar`는 원본 flatpickr 인스턴스이고 직접 메서드를 호출할 수 있다.
- `dateFormat`은 값과 제출 형식, `displayFormat`은 별도로 표시할 형식이다. 별도 표시는 `simple`·`range`에서 지원하지 않는다. 생성한 대체 입력에도 라벨·검증·읽기 전용·비활성 상태와 키보드 이벤트를 연결하고 이름 있는 원래 입력의 제출 형식을 유지한다.
- `locale`, 최소·최대 날짜, `disabledDates`·`enabledDates`, `initialMonth`와 범위의 최소·최대 일수를 제공한다. 날짜 규칙은 문자열·Date·구간·함수를 받으며 목록은 원본처럼 재할당해 갱신한다. 허용 날짜 목록이 함께 있으면 그 목록이 우선한다. 범위 일수 제한은 달력 후보를 제한하며 직접 입력하거나 프로그램으로 지정한 값을 검증하지 않는다.
- `initialMonth`는 선택이 없을 때만 적용하며 최소·최대 범위 안으로 보정한다. locale을 바꾸면 월과 요일은 갱신되지만 월·연도 순서는 고정 원본처럼 생성 시 locale을 기준으로 한다. 문자열 locale 키는 flatpickr에 먼저 등록하고 사용자 locale 객체도 전달할 수 있다.
- `inline`은 달력을 계속 표시하고 팝업 열기·닫기 이벤트를 내보내지 않는다. 읽기 전용이나 비활성 입력이 있으면 inline 달력의 선택도 막는다. `clearable`은 마지막 입력에 하나의 지우기 버튼을 두고 전체 선택을 비운 뒤 입력으로 포커스를 돌린다.
- `short`, `light`, `fluid`와 `FluidForm` 문맥을 제공한다. 입력의 기본 크기와 원본 `sm`·`xl` 크기, 라벨 숨김·snippet·도움말·오류·주의·자동 pattern·포커스 때 전체 선택과 `ref`를 유지한다. 오류는 주의보다 우선하며 비활성·읽기 전용이면 둘 다 숨긴다.
- `flatpickrProps`와 사용자 hook을 제공하며 Carbon hook을 먼저 유지한다. 지원하지 않거나 다른 속성이 소유하는 옵션의 원본 경고도 유지한다. 플러그인은 필요한 모드에서 동적으로 불러오고, 모드·inline·별도 표시 사용 여부가 바뀌면 이전 인스턴스를 해제하고 재생성한다.
- 원본 슬롯은 `children`, 입력 라벨 슬롯은 `labelChildren` snippet이다. `onchange`, `onopen`, `onclose`, `onclear`, `onerror`는 원본 이름의 `CustomEvent`와 `detail`을 제공한다. 닫기 원인은 선택·바깥 클릭·Escape·프로그램 조작으로 구분하며, flatpickr의 네이티브 change로 같은 변경을 중복 알리지 않는다.

`portalMenu`는 달력을 잘림 영역 밖으로 보내며 Modal 안에서는 원본처럼 기본 활성이다. native dialog나 popover의 조상이 있으면 모달 이동 효과가 적용되어도 달력이 입력에 붙도록 그 top layer의 좌표로 배치한다. 스크롤과 화면 크기 변경 때 위치를 갱신한다. 입력과 달력의 Escape는 달력만 닫으며 포털 dialog의 기본 취소까지 막는다. 아래 방향키는 선택 날짜나 첫 활성 날짜에 포커스를 보내고 달력 안의 탐색과 Enter는 엔진·플러그인의 키보드 동작을 따른다.

Svelte 5가 외부의 가변 plain object를 깊은 Proxy로 바꾸면 flatpickr가 직접 갱신한 선택과 열림 상태가 가려진다. 이를 막기 위해 인스턴스에 기존 prototype을 상속하는 빈 prototype 한 층을 추가한다. 원래 객체 자체·constructor·메서드·own key와 hook에 전달한 인스턴스는 유지한다. 이는 원본의 공개 값과 동작을 보존하기 위한 Svelte 5 연결이다.

날짜 격자 밖까지 방향키로 이동하면 월을 전환하고 이동할 날짜에 포커스를 둔다. 고정 달력 엔진에서 2026년 11월 1일 바로 왼쪽이 10월의 마지막 격자 칸인 11월 7일로 이동하던 문제를 보완했다.

소유 폼을 초기화하면 실제 입력의 초기화 결과를 값과 달력에 반영한다. 별도 표시 입력은 원본처럼 보이는 대체 입력의 초기화 값을 읽는다. `DatePickerSkeleton`은 단순·범위·짧은 형식을, `FluidDatePickerSkeleton`은 단일·범위의 전용 placeholder 배치와 구분선을 제공한다.

입력기가 문자를 조합할 때 Enter·Escape·방향키는 날짜 선택이나 달력 닫기에 사용하지 않는다. `isComposing` 또는 키 코드 229를 확인하고 flatpickr가 키를 해석하기 전에 전달을 중단한다. 입력기의 기본 동작과 입력 컴포넌트에 전달한 키보드 콜백은 유지한다. `displayFormat`을 지정해 별도 표시 입력을 쓰는 경우에도 같은 규칙을 적용한다.

## DatePickerInput AI 장식

2026-10-29에 위 공식 자료의 AI 안내와 고정 `@carbon/react` 1.118.0의 DatePicker·DatePickerInput·FluidDatePicker·FluidDatePickerInput 원본을 확인했다. 기준 commit은 `44f90d8d6b24889af06cee1422ceb37f58e40bed`이며 외형은 같은 버전의 DatePicker·FluidDatePicker 전체 SCSS를 따른다.

`DatePickerInput`의 선택적 `decorator`와 이전 이름 `slug`는 snippet을 받으며 `slug ?? decorator`가 우선한다. 장식 안의 AILabel은 mini 크기와 원래 kind를 유지하고 설명 열기·닫기와 되돌리기 콜백은 AILabel이 맡는다. 일반 요소·문자열·빈 snippet도 원본처럼 허용한다. `revertActive`는 표시 상태이며 실제 날짜 복원은 호출자가 AILabel의 `onrevertclick`에서 기존 `value`·`valueFrom`·`valueTo`를 갱신한다. 장식만 바꿔 입력값·선택 날짜·폼 값·네이티브 이벤트를 변경하지 않는다.

React는 직접 전달한 AILabel 요소의 size만 복제한다. Svelte는 공통 `InputDecorator` 문맥으로 mini를 제공하므로 다른 요소 안에 감싼 AILabel에도 적용된다. React 요소 타입 판별·객체 복제·마운트 생명주기가 같다는 뜻은 아니다. 기본 부모·달력 엔진과 입력의 기존 이벤트 경로는 유지하며, flatpickr가 입력을 옮긴 경우에도 원래 입력 또는 직접 flatpickr wrapper 안의 날짜 입력에만 AI 표면을 적용한다. 복수 날짜의 표시 overlay에는 텍스트 여백만 연결하고 설명 패널 안의 다른 입력에는 전파하지 않는다.

기존 아이콘·지우기 여백은 고정 Svelte CSS의 별도 보완을 유지한다. `with-icon`의 단일 48px·기간 32px, 지우기 48px·기간 지우기 36px, 지우기와 아이콘의 64px을 원본에서 추출해 검증한다. 따라서 AI 표면이 없는 `none`·되돌리기·일반 장식의 아이콘 여백은 React의 기본 16px과 구분한다. AI 활성 표면의 64px 여백과 장식 위치는 고정 React 원본에 대조한다.

AI 원본 API는 이 여덟 공개 부품 중 DatePickerInput에만 있다. DatePicker·Skeleton·TimePicker 계열에 별도의 AI prop이나 업무 날짜의 AI 값·근거·복원 상태를 만들지 않는다. DatePicker의 기존 `fluid` 문맥에서 Fluid AI 외형도 제공한다.

`date-picker-ai-ssr.test.mjs`는 실제 고정 React의 58개 단순·단일·기간·Fluid·장식·상태 조합에서 mini·kind·장식 우선권·설명 연결·네이티브 입력 속성과 실제 메시지 연결을 대조한다. `date-picker-ai-rules.test.mjs`는 기존 Carbon 간격과 Fluid 아이콘 위치 역할의 재사용을 고정 SCSS에 대조한다. `npm run test:browser -- date-picker-ai`는 Chromium의 390·768·1280px와 white·g100 여섯 조합에서 260개 정적 상태를 대조했다. AI·이전 slug·일반 요소·문자열·빈 snippet·되돌리기, Fluid·읽기 전용·비활성·오류·주의·RTL을 확인했다. 설명의 키보드 열기·닫기·작업, 호출자 날짜 복원과 이벤트 독립성, 같은 입력 DOM·ref·flatpickr 인스턴스/own key/constructor, altInput과 일곱 모드·고대비·동작 줄이기·제거 후 정리도 통과했다. 설명 안의 일반 입력에는 날짜 AI 스타일이 없었다.

기존 Svelte의 지우기와 오류·주의 아이콘이 함께 있으면 원본 AI 위치와 겹쳤다. 이 정확한 조합에만 AI 끝 위치를 64px로 옮기고 mini·되돌리기 버튼에 각각 88px·104px 입력 여백을 확보했다. 일반/Fluid × 오류/주의 × mini/되돌리기의 여덟 조합을 각 화면·테마에서 확인해 세 조작의 비중첩과 값·이벤트 불변을 검증했다. 지우기는 기존 flatpickr의 native input 경로를 유지하며 버튼이 사라지면 원본 AI 위치 40px로 돌아간다. 다른 조합의 AI 기본 위치는 바꾸지 않는다.

같은 변경에서 기존 `date-picker`의 독립 스타일 6개와 서비스 CSS 혼합 6개를 다시 통과했다. 모든 새 조합과 회귀에서 브라우저 오류·경고와 문서 가로 넘침이 없었다.

## 공용 TimePicker API

`TimePicker`는 문자열 값 바인딩, 크기·light·fluid, 라벨 snippet·숨김·도움말·오류·주의·읽기 전용·비활성·포커스 때 전체 선택·네이티브 속성과 이벤트·입력 ref·폼 초기화를 제공한다. 취소한 초기화에서는 시간 값을 유지한다. 기본 pattern과 자리 표시는 원본의 12시간제이며 호출자가 다른 형식을 선택할 수 있다.

`TimePickerSelect`는 AM/PM이나 시간대를 조합한다. `SelectItem`과 같은 문맥을 사용하고 숫자·문자열 선택값, 기본 항목과 명시적인 빈 항목을 구분한다. 공개 선택 store의 쓰기도 바인딩과 네이티브 선택에 반영한다. 부모의 비활성·읽기 전용은 모든 선택에 전달한다. 읽기 전용 선택은 탭과 복사 같은 조작을 남기고 마우스·방향키로 값이 바뀌는 것을 막으며 별도 설명으로 읽기 전용을 알린다.

Fluid는 선택 수에 따라 원본의 열 비율을 사용하고 라벨을 각 칸 안에 둔다. 오류·주의는 그룹 아래에 표시한다. `TimePickerSkeleton`과 `FluidTimePickerSkeleton`은 원본 조합을 유지하며 Fluid의 `isOnlyTwo`도 제공한다.

## 검증

`npm run test:browser -- date-picker time-picker`는 실제 Chromium의 390·768·1280px와 white·g100을 각각 확인한다. 패키지 스타일만 적용한 여섯 조합을 각 계열에 반복한다. 날짜의 일곱 모드, 키보드·포커스·값/Date/열림 바인딩·지우기·별도 표시와 제출 값·동적 locale·범위 제약·복수 Shift 선택·inline 읽기 전용·native dialog 포털과 Escape를 검증했다. 인스턴스의 객체 정체성·own key·constructor도 hook 결과와 대조했다. SVG의 접근성 이름과 `clickOpens=false`에서 원본 아이콘 click 경로를 확인했으며 Fluid 오류·범위의 너비·높이·메시지 아이콘·여백·구분선은 고정 원본의 실제 DOM 치수와 대조했다.

시간은 입력과 숫자 선택값·원본 네이티브 이벤트·부모 상태 전파·읽기 전용 키보드 차단·오류 우선순위·크기와 Fluid를 확인했다. 업무 Time은 연결 전 구현을 고정한 비교 예시와 입력 너비·높이·여백·경계·배경, 오류 때 같은 너비, 숫자 보정·즉시 부분 값 반영, 실제 편집표의 키보드 선택·읽기 전용·탭 제외와 값 복원을 대조했다. 모든 조합에서 문서 전체의 가로 넘침과 브라우저 오류·경고가 없었다.

`date-picker-ssr.test.mjs`는 날짜·시간의 24가지 최초 서버 입력 속성과 라벨·설명, locale 순서 5가지를 고정 원본과 대조한다. 실제 주문 API 저장·Firefox·Safari·물리 기기·화면 낭독기 검증은 포함하지 않는다. CLI 검사와 VSCode 확장 진단은 별개이며, 기존 주문 폼의 통합 검증 범위는 [주문 폼 검증](#검증)에 있다.
