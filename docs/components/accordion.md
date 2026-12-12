# 아코디언(Accordion)

2026-10-28에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/accordion/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/accordion/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/accordion/accessibility), [Svelte API와 예시](https://svelte.carbondesignsystem.com/components/Accordion.md)를 직접 확인했다. 디자인 문서의 갱신일은 2026-09-09다. 온라인 문서와 설치한 패키지의 버전은 구분한다.

내용에 포커스가 있을 때 외부에서 항목을 닫으면 다음 프레임에 제목 버튼으로 포커스를 돌린다. 이미 다른 요소로 이동했거나 항목이 비활성화된 경우에는 이동하지 않는다.

## 기준과 구현

- 동작 기준은 `carbon-components-svelte` 0.113.1의 `Accordion.svelte`, `AccordionItem.svelte`, `AccordionSkeleton.svelte`다. 열림 문맥, 그룹·개별 비활성, 지연 마운트와 이벤트 경로를 대조했다.
- 외형 기준은 고정한 `@carbon/styles` 1.118.0의 `scss/components/accordion/_accordion.scss`다. 제목·아이콘·내용·테두리, 상태, Flush와 RTL을 이식한다. 원본 `SkeletonText`의 막대와 로딩 모션도 함께 구현한다.
- 실행 코드는 `ui/Accordion.svelte`, `AccordionItem.svelte`, `AccordionSkeleton.svelte`다. Svelte 5 props·바인딩·snippet과 Tailwind를 사용하며 Carbon Svelte와 원본 CSS를 실행 의존성으로 가져오지 않는다. 앱에서 아직 쓰지 않는 공개 변형도 제공한다.
- 기본 크기는 원본 `md`다. Svelte의 기존 `xl`은 v11의 `lg`와 같은 크기로 유지하고, 온라인 Svelte API의 `md`·`lg` 별칭도 받는다. 공통 글자·색상·간격·모션은 [기초 규격](../foundations.md)을 따른다.

## 공개 API

| 컴포넌트            | 제공하는 API와 기본값                                                                                                                                                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Accordion`         | `align="end"`, `size`, `flush=false`, `disabled=false`, `skeleton=false`, `type="multiple"`, `children`. Skeleton 경로에는 `count`·`open`을 전달한다. 나머지 HTML 속성과 이벤트는 루트 `ul`에 전달한다.                                |
| `AccordionItem`     | `title`, 바인딩 가능한 `open=false`·`disabled=false`·`ref=null`, `ariaLabel`, `lazy=false`, `titleChildren`, `children`, `id`, 아래 이벤트. 나머지 HTML 속성은 `li`에 전달한다. `id`가 있으면 버튼·내용 ID에도 접미사를 붙여 연결한다. |
| `AccordionSkeleton` | `count=4`, `align="end"`, `size`, `flush=false`, `open=true`. 열린 첫 행과 접힌 나머지 행, 모두 접힌 목록을 지원한다. `count=0`·`open=false`이면 빈 목록이다. 나머지 속성과 이벤트는 `ul`에 전달한다.                                  |

원본 기본 슬롯은 `children`, 제목 슬롯은 `titleChildren` snippet으로 옮긴다. 제목 snippet이 있으면 `title`보다 우선한다. 원본 이벤트를 콜백으로 옮긴 `onclick`·`onmouseover`·`onmouseenter`·`onmouseleave`·`onfocus`·`onblur`·`onkeydown`은 실제 제목 버튼의 이벤트를 전달한다. `onanimationend`와 그 밖의 `li` 이벤트는 바깥 항목에 연결한다. `ontoggle`은 사용자가 제목을 실행했을 때만 `CustomEvent<{ open: boolean }>`을 전달하며 외부 바인딩이나 문맥에 따른 접힘으로 추가 발행하지 않는다.

## 상태와 상호작용

- 기본은 모두 접힌 `multiple`이다. 각 항목은 독립적으로 열리고 닫힌다. `single`에서는 클릭·키보드·외부 `open` 변경·동적으로 추가한 열린 항목 모두 다른 열린 항목을 닫는다. 여러 항목을 연 상태에서 `multiple`을 `single`로 바꾸면 먼저 등록된 열린 항목을 남긴다. 중첩 Accordion은 각각의 문맥을 가진다.
- 그룹 비활성은 모든 항목에 전달되고 열린 항목을 접는다. 원본처럼 그룹을 다시 활성화해도 처음부터 비활성인 항목은 유지한다. 개별 `disabled`는 외부에서 바꿀 수 있다. 비활성 상태에서 외부 `open=true`를 전달해도 접힌 상태를 유지한다.
- `lazy`는 처음 열기 전에는 내용 DOM을 만들지 않는다. 한 번 연 뒤에는 접어도 DOM과 입력 상태를 보존한다. 기본 항목의 내용은 처음부터 DOM에 존재한다. 닫힌 내용은 표시와 Tab 순서에서 제외하며 닫기 모션 중에도 `inert`를 적용한다.
- 제목은 네이티브 `button`이다. Tab·Shift+Tab으로 제목과 열린 내용의 조작 요소를 이동하고 Enter·Space로 전환한다. 원본에 없는 방향키 이동 정책을 추가하지 않는다. `aria-expanded`·`aria-controls`를 연결하고 열린 내용만 이름 있는 `region`으로 노출한다. 아이콘은 접근성 이름에서 제외한다.
- `align="start"`에서는 아이콘을 시작 쪽에 놓고 내용도 같은 시작 여백에 맞춘다. Flush는 끝 정렬에서만 적용하며 원본처럼 항목 테두리의 양쪽 여백을 줄인다. 긴 제목은 높이를 늘린다. RTL의 시작 정렬 여백도 원본 별도 규칙을 따른다.
- 기본·호버·포커스·비활성·열림·Skeleton을 각각 구현한다. 고대비에서는 그림자로 만든 포커스를 시스템 `Highlight` 윤곽선으로 보완한다. 동작 줄이기에서는 펼침과 Skeleton 애니메이션을 정지한다.

## 원본 버전 차이와 구현 수단

현재 온라인 사양의 본문 여백 표와 고정 SCSS의 특수 전환점은 값이 다르다. 실행 기준은 고정 SCSS이며, 원본에서 추출한 `accordion-content-medium`·`accordion-content-wide` 변형을 사용한다. 전환점이나 값을 이 컴포넌트에서 재정의하지 않는다. 추출과 검사 기준은 [기초 규격](../foundations.md)을 따른다.

고정 Svelte는 내용을 직접 감싸고 구형 CSS의 펼침 상태 클래스를 사용한다. 이식본은 v11의 별도 wrapper 구조를 사용하고, 펼침·접힘은 같은 원본 시간·곡선을 Web Animations API로 실제 내용 높이에 적용한다. 끝나면 고정 높이를 제거해 내용과 화면 크기 변경을 자연스럽게 따른다. `onanimationend`는 네이티브 CSS 애니메이션 이벤트를 전달하는 API이며 Web Animations의 완료 이벤트를 인위적으로 만들어 발행하지 않는다.

고정 Svelte에는 명시적인 `id` prop과 `md`·`lg` 타입이 없고 온라인 Svelte API에는 있다. 여기서는 온라인 API의 ID 연결과 크기 별칭을 제공한다. 원본의 임의 `$$restProps` 전달 범위와 Svelte 5 이벤트 콜백·snippet 전환은 위 표에 구분했다. `titleChildren` 안의 내용은 제목 버튼 안에 들어가므로 별도 버튼이나 입력을 넣지 않는다.

## 검증

실제 검증 예시는 `src/lib/component-preview/AccordionPreview.svelte`다. `npm run preview`로 실행하고 `scripts/component-preview.html?component=accordion`에서 확인한다. 서버를 켠 상태에서 `node scripts/check-component-browser.mjs accordion`으로 같은 조작 검사를 반복할 수 있다.

2026-10-28 실제 Chromium에서 기본 배율의 390·768·1280px와 `white`·`g100`을 각각 확인했다. 모든 조합에서 클릭, Enter·Space·Tab, 여러 항목 펼침, `single` 전환, 외부 `open` 제어, 그룹·개별 비활성, `bind:ref` 포커스, 지연 마운트와 입력 보존, 동적 항목 추가·제거, 중첩 문맥, 제목 snippet·접근성 이름, Skeleton 전환과 기본 항목 수를 조작했다. 모든 크기의 계산 높이와 긴 문구, 가로 넘침도 확인했다.

원본 특수 전환점의 직전·경계인 479/480px와 639/640px에서 실제 본문 여백을 확인했다. RTL의 시작 여백, 동작 줄이기의 Skeleton 정지, 고대비의 포커스 윤곽선도 브라우저에서 확인했다. 자동 진단은 전체 tsconfig의 `svelte-check` 오류·경고 0개와 해당 파일의 ESLint 오류·경고 0개를 확인했다. 전체 저장소 검증은 이식 작업의 통합 검증 결과와 구분한다.

물리 기기의 터치와 화면 낭독기 실사용은 이번 검증에 포함하지 않았다. 원본과 픽셀 단위 이미지 차이를 자동 비교한 결과도 아니다.
