# Select

2026-10-28에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/select/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/select/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/select/accessibility)과 [Svelte 문서](https://svelte.carbondesignsystem.com/components/Select.md)를 확인했고 2026-10-29에 AI 지침과 접근성을 다시 확인했다. 고정 `carbon-components-svelte` **0.113.1**의 실제 공개 export는 Select·SelectItem·SelectItemGroup·SelectSkeleton·FluidSelectSkeleton 다섯 개다. 동작·타입·내부 문맥은 이 소스, 외형은 `@carbon/styles` **1.118.0**의 Select·Fluid Select·Form·Skeleton SCSS를 기준으로 한다.

공통 규격은 [기초](../foundations.md)를 따른다. 운영체제의 네이티브 목록에서 한 값을 고르는 부품이며, 사용자 정의 목록인 [Dropdown](dropdown.md)과 별도 구현이다. 고정 Svelte에 없는 AI 표시는 같은 버전의 공식 `@carbon/react` **1.118.0** 원본과 실제 렌더링을 대조해 추가한다. 최신 온라인 문서의 다른 추가 API는 고정판과 구분한다.

## 공개 계약

다섯 부품은 실제 Svelte 5와 Tailwind 코드이며 Carbon Svelte·호환 CSS를 실행 의존성으로 사용하지 않는다.

| 부품                | 제공하는 계약                                                                                                                                                                                                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Select              | 바인딩 가능한 `selected: string \| number \| undefined`와 `ref`, `size="xs\|sm\|xl"`와 원본 기본 크기, `inline`, `light`, `disabled`, `required`, `readonly`·`readonlyText`, `fluid`, `id`·`name`, `invalid`·`invalidText`, `warn`·`warnText`, `helperText`, `noLabel`, `labelText`, `hideLabel` |
| Select 콘텐츠       | 옵션을 받는 `children`과 레이블의 `labelChildren` snippet. 나머지 네이티브 속성·class·style은 실제 select에 전달한다.                                                                                                                                                                            |
| Select 이벤트       | 네이티브 `onchange`, `oninput`, `onfocus`, `onblur`와 나머지 네이티브 이벤트. `onupdate(CustomEvent<선택값>)`는 바인딩에 반영하는 원본 값과 타입을 전달한다.                                                                                                                                     |
| SelectItem          | `value`(기본 빈 문자열), `text`(생략하면 value 표시), `hidden`, `disabled`, option의 `class`·`style`                                                                                                                                                                                             |
| SelectItemGroup     | `label`(원본 기본 `Provide label`), `disabled`, `children`과 optgroup의 네이티브 속성                                                                                                                                                                                                            |
| SelectSkeleton      | `hideLabel`과 바깥 요소의 네이티브 속성·마우스 이벤트                                                                                                                                                                                                                                            |
| FluidSelectSkeleton | 바깥 요소의 네이티브 속성·마우스 이벤트                                                                                                                                                                                                                                                          |

## 선택과 폼

`selected`가 없으면 처음 등록한 SelectItem의 값을 기본값으로 쓴다. 초기 바인딩 동기화와 외부 selected 변경은 update 이벤트를 만들지 않는다. 사용자가 실제 새 값을 고르거나 최초 항목의 value가 변경되어 바인딩을 바꾸면 원본처럼 update를 알린다. 최초 항목 값 변경이 현재 선택에 반영되는 원본 동작도 유지한다.

네이티브 select가 반환한 문자열은 등록한 항목 타입에 따라 숫자로 복원한다. DOM 동기화는 tick 뒤 한 번으로 묶어 나중에 추가된 항목, 제거·재마운트와 실제 빈 문자열 옵션을 처리한다. 선택값에 해당하는 항목이 없으면 selectedIndex -1을 유지한다. SelectItem은 `carbon:Select`와 `carbon:TimePickerSelect`의 원본 문맥을 지원한다.

각 option의 defaultSelected는 현재 선택을 반영하므로 폼 reset에서도 현재 선택을 유지한다. name·required·form·disabled와 optgroup의 비활성은 네이티브 의미를 사용한다. 숨긴 비활성 첫 옵션으로 자리표시자를 만들 수 있다. `noLabel`은 label을 만들지 않으므로 호출자가 별도 접근성 이름을 제공하고, `hideLabel`은 label을 DOM에 유지한다.

## 상태와 표시

읽기 전용은 disabled로 바꾸지 않는다. 포커스와 폼 값을 유지하면서 mousedown의 목록 열기, 방향키·Home·End·문자 검색 등 값 변경 키를 막는다. Tab·Shift와 Ctrl/Cmd 조합은 허용한다. `aria-readonly` 외에 번역 가능한 readonlyText를 설명으로 연결한다.

오류가 경고보다 우선하며 읽기 전용·비활성에서는 둘을 숨긴다. 현재 메시지와 읽기 전용 안내를 `aria-describedby`로 연결한다. Fluid는 prop 또는 `carbon:Form`의 isFluid 문맥에서 적용하고 inline이면 끈다. Fluid의 내부 레이블·화살표·상태 아이콘·구분선·메시지와 외곽 포커스 경계를 구현했다.

고정 원본의 고유 치수는 참고 SCSS에서 생성한 토큰으로 연결한다. 긴 오류는 [상태 표시와 위치 유지](../patterns.md#상태-표시와-위치-유지)에 따라 전체 높이를 표시한다. 선택한 옵션의 한 줄 말줄임과 운영체제 목록 모양은 원본 네이티브 select를 따른다. Skeleton은 원본 키프레임, 강제 색상과 동작 줄이기를 사용하며 입력용 탭 정지는 만들지 않는다.

## AI 표시와 되돌리기

`decorator` snippet으로 [AILabel](ai-label.md)을 전달하며 이전 `slug`도 지원한다. 둘을 함께 전달하면 원본처럼 slug가 우선한다. 장식 문맥은 AILabel의 크기만 mini로 정하며 kind와 콘텐츠는 호출자가 정한다. 일반 요소·문자열 장식도 유지하고 빈 snippet은 실제 출력에 따라 외형을 정한다. Inline Select는 원본처럼 장식을 렌더링하지 않는다.

AI 설명형에는 원본의 입력 그라데이션과 구분선을 표시한다. `revertActive`는 복원 버튼으로 전환하며 그라데이션을 제거한다. Fluid의 오류·경고·화살표와 장식은 실제 원본 CSS의 우선순위와 위치를 따른다. 값·name·폼 소유자와 네이티브 select의 수명은 장식 변경에 영향을 받지 않는다.

Select가 AI 원본 값을 저장하거나 선택을 자동 복원하지 않는다. 호출자는 수정 여부와 `revertActive`, `onrevertclick`에서 되돌릴 값을 소유한다. 필드의 disabled·readonly를 AI 설명에 자동 전파하지 않으며 AI 버튼의 상태는 전달한 AILabel props를 따른다. 고정 AILabel 설명형의 disabled는 바깥 span에 전달되어 버튼을 비활성화하지 않는 원본 경로이고, 복원형의 disabled는 네이티브 버튼에 적용된다.

## 검증

독립 화면은 `src/lib/component-preview/SelectPreview.svelte`다. 공통 미리보기를 실행한 뒤 `node scripts/check-component-browser.mjs select`로 저장한 조작을 반복한다.

2026-10-28 Chromium에서 **390·768·1280px 각각의 white·g100**을 조작하고 표시를 확인했다. 네이티브 선택 API를 통한 문자열·숫자 바인딩과 이벤트, 초기·외부 변경의 이벤트 구분, 폼 제출·reset·required, 비활성 그룹, ref·Tab 포커스, 읽기 전용의 실제 키·포인터 차단과 단축키 허용, 오류·경고·비활성, Inline·Fluid 전환과 문맥 상속이 통과했다. 최초 항목 값 변경, 나중에 추가한 항목·빈 값 옵션·제거·재마운트, 크기 네 가지, 레이블·네이티브 속성, Skeleton 치수·이벤트, RTL·강제 색상·동작 줄이기도 확인했다. 페이지 오류와 문서 가로 넘침은 없었다.

이 Chromium 자동화 환경에서는 순수 HTML select도 ArrowDown·Enter로 운영체제 옵션 창의 선택을 확정하지 못했다. 따라서 네이티브 옵션 창의 키보드 선택 완료를 검증했다고 보지 않는다. 실제 기기의 OS 목록·터치·화면 낭독기와 업무 저장 API는 별도 확인 범위다.

담당 파일 ESLint와 전체 Svelte 검사에서 오류·경고 0개를 확인했다. 저장소 format·verify 결과는 통합 검증에서 기록한다.

2026-10-29 AI 원본 대조는 `select-ai-ssr.test.mjs`의 실제 React SSR 29사례와 `select-ai-static-reference.mjs`의 두 테마·두 방향 116사례를 통과했다. 입력 여백·경계·그라데이션, 상태 아이콘, mini·복원·일반 장식과 구분선의 위치를 실제 Chromium에서 비교했다.

`SelectAIPreview.svelte`와 `select-ai.mjs`는 **390·768·1280px 각각의 white·g100**에서 통과했다. 실제 선택·제출·폼 소유자와 이름 변경·reset, 장식 교체 중 값과 DOM 유지, 설명·행동·Escape·포커스·호출자 복원, slug 우선순위와 mini 크기, 일반·빈·Inline 장식, disabled·readonly·Fluid 상태와 열린 설명 안에서 제거·재마운트를 확인했다. RTL·강제 색상·동작 줄이기, 페이지 오류·경고 0개와 가로 넘침 없음도 확인했다. 기존 `select` 여섯 조합의 회귀 검사도 다시 통과했다. OS 옵션 창의 키보드 선택 완료는 앞의 환경 제한을 그대로 따른다.
