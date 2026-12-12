# Popover

트리거 주변에 배치하는 짧은 콘텐츠의 표면과 caret을 제공한다. `Popover` 자체는 트리거, 내용의 역할, 포커스 이동·가두기를 결정하지 않는다. 툴팁·메뉴 등 상위 컴포넌트가 목적에 맞는 접근성 관계를 구성한다. 공통 기초는 [기초 규격](../foundations.md), 위치를 별도 DOM으로 옮길 때는 [Portal](portal.md)을 따른다.

## 원본과 구현 기준

2026-10-28에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/popover/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/popover/accessibility), [Svelte API](https://svelte.carbondesignsystem.com/components/Popover.md)를 확인했다. 공개 계약과 상태·12개 물리 방향은 고정 `carbon-components-svelte` 0.113.1, 공통 테마 역할은 `@carbon/styles` 1.118.0을 기준으로 한다.

Svelte 원본의 caret 치수·그림자와 최대 너비는 해당 CSS에서 추출한다. 화살표가 있는 경우 기준점과 내용 사이에는 현재 Carbon의 10px 간격을 적용한다. 간격을 별도로 지정할 때는 `--cds-popover-offset`을 쓴다. 2026-12-13에 확인한 [웹 규격](https://www.carbondesignsystem.com/building-blocks/core/components/popover/specifications)에 따라 기본 팝오버는 최대 22rem(352px)이다. 고정 CSS의 23rem은 원본 대조용으로 보존한다. 위치 계산과 한 쌍인 Svelte의 caret 구조를 유지하고 색상·글자·모서리는 현재 Carbon 기초 역할을 사용한다. 원본의 왼쪽·오른쪽 방향 이름은 RTL에서도 물리 방향이다. `ui/Popover.svelte`는 Tailwind와 네이티브 요소로 구현하며 기존 Carbon 컴포넌트·가공 CSS를 실행 의존성으로 가져오지 않는다.

## 공개 계약과 동작

- `bind:open`, `caret`, `align`, `light`, `highContrast`, `relative`, `children()`과 네이티브 속성·이벤트·class·style을 제공한다.
- `align`은 `top`, `top-left`, `top-right`, `bottom`, `bottom-left`, `bottom-right`, `left`, `left-top`, `left-bottom`, `right`, `right-top`, `right-bottom`이다.
- `closeOnOutsideClick`과 `closeOnEscape`는 기본적으로 끈다. 바깥 클릭은 자동 닫기와 별개로 `onclickoutside`에 `CustomEvent("click:outside", { detail: { target } })`를 전달한다.
- 닫기 옵션이 켜진 상태에서 바깥 클릭 또는 Escape를 받으면 `open`을 바꾸고 `onclose`에 `detail.trigger="outside-click"` 또는 `"escape-key"`를 전달한다. 열기 클릭이 같은 전파 과정에서 즉시 닫히지 않게 한다.
- 입력기 조합 중의 Escape와 내부 조작이 이미 기본 동작을 취소한 Escape는 무시한다. 열린 Popover가 Escape를 처리하면 기본 동작을 취소해 바깥 네이티브 Modal이 동시에 닫히지 않게 한다. 설명을 닫은 뒤 다시 누른 Escape는 Modal에 전달된다.
- `--cds-popover-offset`과 `--cds-popover-caret-offset`으로 원본의 위치 변수를 전달할 수 있다. `light`와 `highContrast`는 표면 역할을 바꾸며, 둘 다 켜면 고대비 표면을 우선한다.

닫힌 콘텐츠는 DOM에 남기되 숨겨서 내부 상태를 유지한다. 콘텐츠 안의 클릭과 내부 DatePicker가 소유한 달력 클릭은 바깥 클릭으로 처리하지 않는다. 내부 조작의 접근성 이름과 키보드 이동은 호출자가 제공한다.

## 검증

2026-10-28 실제 Chromium의 390·768·1280px와 `white`·`g100`에서 [포털 브라우저 검사](../../scripts/component-tests/portal.mjs)를 실행했다. 내용 클릭·바깥 클릭·Escape, 자동 닫기 옵션, 변경 이벤트·외부 바인딩, 고대비 표면과 상대 배치를 확인했다. 데스크탑에서는 LTR·RTL 각각 12개 정렬의 실제 좌표와 사용자 caret 변수를 대조했다. 강제 색상·동작 줄이기와 [서버 HTML](../../scripts/tests/portal-ssr.test.mjs)도 검사했다.

명령은 `npm run preview` 실행 후 `node scripts/check-component-browser.mjs portal`이다. 실제 서비스의 DatePicker 조합과 화면 낭독기, 다른 브라우저 검증은 포함하지 않는다. 저장소 전체 검사 결과는 [전체 이식 기록](../component-parity.md)에서 관리한다.
