# 2x Grid — 2x 그리드 / 코드 참고 (code)

- 원문: [2x-grid / code](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/code)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/2x-grid/code.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Design의 2x Grid는 타이포그래피, 레이아웃, 아이콘, 일러스트레이션의 기하학적 기반을 제공하여 구조와 일관성을 만든다.

<a id="documentation"></a>

## 문서

<a id="css-grid"></a>

### CSS Grid

Carbon은 개발자가 2x Grid를 사용하도록 돕는 CSS Grid 기반 그리드 컴포넌트를 제공한다. `Grid`와 `Column`이 포함되며, 16열 그리드를 기준으로 화면 전환점별 열 너비를 정할 수 있다.

#### [CSS Grid 데모](https://carbon-elements.netlify.app/grid/examples/css-grid/)

> Carbon 그리드는 화면에 요소를 배치하는 중요한 도구다. 올바르게 사용하면 `display: flex`, `position` 선언, 크기·너비 재정의 같은 사용자 정의 CSS를 거의 또는 전혀 작성하지 않고도 복잡한 레이아웃을 구현할 수 있다.

<a id="aspect-ratio"></a>

### 종횡비

유동 레이아웃을 설계할 때 자료나 카드에 특정 종횡비를 적용하면 도움이 된다. `AspectRatio` 컴포넌트는 ratio 속성으로 지정한 종횡비에 맞춰 콘텐츠를 표시한다. 이를 통해 콘텐츠의 너비와 높이 사이의 비율을 지정할 수 있다.

<a id="api-helpers"></a>

## API와 도우미

제공되는 API를 사용하여 애플리케이션에 2x Grid를 적용하는 방법은 다양하다.

도우미를 사용하여 특정 화면 전환점에서 화면에 표시할 요소를 제어할 수도 있다.

### [Carbon 그리드 패키지](https://github.com/carbon-design-system/carbon/tree/main/packages/grid)

### [Carbon 그리드 API 문서](https://github.com/carbon-design-system/carbon/blob/main/packages/grid/docs/sass.md#api)

### [Storybook의 화면 전환점별 숨김 도우미](https://react.carbondesignsystem.com/?path=/story/helpers-hideatbreakpoint--hide-at-breakpoint)
