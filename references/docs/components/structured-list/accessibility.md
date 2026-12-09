# Structured list — 구조화 목록 / 접근성 (accessibility)

- 원문: [structured-list / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

구조화 목록은 용어와 정의처럼 관련 콘텐츠를 명확한 형식으로 묶어 훑어보기와 이해를 돕는다.

<a id="accessibility-considerations"></a>

## 접근성 고려 사항

구조화 목록에는 추가 접근성 주석이 필요 없다. 하지만 Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

1. 구조화 목록 헤더는 행과 열에 담긴 데이터를 정확하게 설명한다.
2. 구조화 목록에 라벨이 있으면 명확하고 간결해야 한다.
3. 구조화 목록에 캡션이나 설명이 있으면 표 요소에 설명이 있는 요소를 가리키는 값으로 `aria-describedby`를 설정한다.
