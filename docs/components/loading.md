# Loading

2026-10-28에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/loading/guidelines)·[접근성](https://www.carbondesignsystem.com/building-blocks/core/components/loading/accessibility)과 [Svelte 문서](https://svelte.carbondesignsystem.com/components/Loading.md)를 확인했다. 공개 계약은 고정 `carbon-components-svelte` 0.113.1의 Loading과 delayed-setter, 외형·모션은 고정 `@carbon/styles` 1.118.0의 loading SCSS와 z-index를 기준으로 한다. 공통 척도와 생성 규칙은 [기초 규격](../foundations.md)을 따른다.

## 공개 계약

`ui/Loading.svelte`는 원본의 `small=false`, `active=true`, `withOverlay=true`, `description="loading"`, `delay=0`을 제공한다. 추가 네이티브 속성은 오버레이가 있으면 바깥 오버레이 div, 없으면 스피너 div에 전달한다. `class`는 공통 클래스와 합치고 `style`은 호출자의 값으로 유지한다. 내용 슬롯이나 선택 이벤트를 새로 만들지 않는다.

- 기본형과 작은형의 SVG 원, 작은형의 배경 원, 진행 중·종료 상태를 구현한다. 스피너는 `aria-atomic`과 활성일 때 `assertive`, 종료 시 `off`인 라이브 영역을 사용한다. SVG의 `title`은 `description`이다.
- `delay`가 양수이면 서버 렌더링에는 스피너를 넣지 않고 클라이언트에서 활성화할 때마다 지연 뒤 표시한다. 비활성화하면 예약을 취소하고 표시를 초기화한다. 지연이 0 이하인 비오버레이 스피너는 종료 모션을 위해 남고 오버레이는 비활성 시 숨긴다.
- 오버레이는 화면 전체와 원본 overlay 층을 사용한다. 원본 0.113.1에는 포커스 가두기나 복귀 로직이 없다. 확인일의 온라인 Svelte 문서에는 후속 포커스 동작 설명이 있으므로 버전을 구분하며 현재 원본 계약으로 혼합하지 않는다.
- 회전, 진입 stroke와 두 단계 종료 회전·stroke는 원본에서 생성한 수치·곡선을 Web Animations API로 실행한다. `small` 변경으로 생기는 배경 원도 별도 진입 모션을 갖는다. 동작 줄이기에서는 원본처럼 stroke 모션을 끄고 작업 중임을 알리는 회전은 유지한다. Safari의 음수 dash offset 보정도 보존한다.
- 상태·지연 변경과 제거 시 예약 타이머, 애니메이션, DOM 관측과 미디어 관측을 정리한다.

## 검증

실제 예시는 `src/lib/component-preview/LoadingPreview.svelte`, 반복 조작은 `scripts/component-tests/loading.mjs`다. 검증 서버를 켜고 `npm run test:browser -- loading`으로 실행한다.

2026-10-28 Chromium에서 390·768·1280px 각각의 white·g100 테마를 조작했다. 기본·작은 크기, 활성·종료, 지연 전 취소와 지연 후 표시·중단, 오버레이 표시·제거, 설명과 라이브 속성을 확인했다. 원본 Svelte를 별도 화면에 실행해 두 크기의 계산 치수와 원 반지름·선 두께·dash array·offset이 같음을 확인했다. 원본 회전 주기와 두 번째 종료 단계의 시간·지연도 검사했다. 긴 주변 콘텐츠의 가로 넘침은 없고 RTL·고대비·동작 줄이기에서도 이름과 상태를 유지했다. 실제 화면 캡처를 확인했고 브라우저 런타임 오류는 없었다.

물리 터치 기기·화면 낭독기·Safari 실기 검증과 픽셀 차이 자동 검사는 포함하지 않는다. CLI와 전체 저장소 검사 결과는 [전체 이식 현황](../component-parity.md)에 별도로 기록한다.
