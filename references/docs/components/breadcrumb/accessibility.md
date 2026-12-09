# Breadcrumb — 브레드크럼 / 접근성 (accessibility)

- 원문: [breadcrumb / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

브레드크럼은 보조 탐색 패턴이다. 사용자가 수준 사이의 계층을 이해하고 상위 수준으로 되돌아가도록 돕는다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

브레드크럼에는 접근성 주석이 필요 없다. 하지만 Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

브레드크럼의 각 페이지 링크는 `Tab`으로 이동하고 `Enter`로 실행한다. 현재 페이지가 브레드크럼에 나오면 링크가 아니다. 브레드크럼이 잘리면 넘침 메뉴의 줄임표 버튼이 탭 순서에 들어간다. 그 키보드 조작은 [넘침 메뉴](https://carbondesignsystem.com/components/overflow-menu/guidelines/)를 참고한다.

![브레드크럼 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-accessibility-3.png)

_브레드크럼의 링크는 Tab으로 이동하고 Enter로 실행한다._

<a id="labeling-and-regions"></a>

### 라벨과 영역

Carbon은 각 페이지 링크를 “breadcrumb”라는 이름의 탐색 영역 안 목록 항목으로 구현한다. 줄임표 기호는 [넘침 메뉴](https://carbondesignsystem.com/components/overflow-menu/guidelines/)를 여는 “more breadcrumbs”라는 버튼이다.

![aria-label로 탐색 영역을 'breadcrumb', 줄임표 버튼을 'more breadcrumbs'로 지정한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-accessibility-4.png)

_Carbon이 브레드크럼 구조의 접근성 정보를 제공한다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- Carbon 구현은 html5 `<nav>` 요소를 쓴다. `<div>`에 “navigation” 랜드마크를 주어도 같은 결과를 얻을 수 있다.
- 브레드크럼의 각 링크는 순서 없는 목록 항목으로 구현하여 화면 낭독기가 더 많은 맥락을 제공하게 한다.
- 시각적 / 구분자는 글일 필요가 없고(Carbon은 CSS를 쓴다) 탐색 대상이 아니다.
