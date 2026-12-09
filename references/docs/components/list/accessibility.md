# List — 목록 / 접근성 (accessibility)

- 원문: [list / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/list/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

목록은 관련 콘텐츠를 세로로 묶은 것이다. 항목은 글머리 기호나 번호로 정리하여 읽기 쉽고 구조가 분명하게 한다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

목록에는 접근성 주석이 필요 없다. 하지만 Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

목록 항목 자체가 조작 가능하지 않으면 목록은 키보드로 조작할 수 없다. 목록 항목이 조작 가능하면 그 컴포넌트의 기본 키보드 상호작용을 유지한다. 예를 들어 링크 목록에서는 각 [링크](../link/guidelines.md#overview)가 탭 순서에 있고 `Enter`로 실행할 수 있다.

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 이 점을 기억한다.

- Carbon은 HTML 기본 순서 없는 목록(`ul`), 순서 있는 목록(`ol`), 목록 항목(`li`)을 쓰고 CSS로 스타일을 입힌다.
- Carbon은 목록의 번호와 글머리 기호에 CSS 가상 요소 `::before`와 `::marker`를 쓰며, [화면 낭독기](https://www.ibm.com/able/toolkit/verify/screen-reader/) 같은 보조 기술이 이를 제대로 읽는다.
