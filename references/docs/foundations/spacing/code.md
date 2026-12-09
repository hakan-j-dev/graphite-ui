# Spacing — 간격 / 코드 참고 (code)

- 원문: [spacing / code](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/code)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/spacing/code.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

Carbon의 간격 체계는 레이아웃 설계에 일관된 접근 방식을 제공하여 명확하고 기능적이며 통일된 사용자 경험을 만드는 데 도움이 된다.

<a id="usage"></a>

## 사용법

`@carbon/layout` 패키지는 Carbon Design System의 간격 토큰과 변환 도구를 제공한다.

<a id="api"></a>

### API

| 내보내는 항목       | 설명 | !default |
| ------------------- | ---- | -------- |
| `$spacing-01`       |      | ✅       |
| `$spacing-02`       |      | ✅       |
| `$spacing-03`       |      | ✅       |
| `$spacing-04`       |      | ✅       |
| `$spacing-05`       |      | ✅       |
| `$spacing-06`       |      | ✅       |
| `$spacing-07`       |      | ✅       |
| `$spacing-08`       |      | ✅       |
| `$spacing-09`       |      | ✅       |
| `$spacing-10`       |      | ✅       |
| `$spacing-11`       |      | ✅       |
| `$spacing-12`       |      | ✅       |
| `$spacing-13`       |      | ✅       |
| `$spacing`          |      |          |
| `$fluid-spacing-01` |      | ✅       |
| `$fluid-spacing-02` |      | ✅       |
| `$fluid-spacing-03` |      | ✅       |
| `$fluid-spacing-04` |      | ✅       |
| `$fluid-spacing`    |      |          |
| `@function em`      |      |          |
| `@function rem`     |      |          |
| `$base-font-size`   |      | ✅       |

<a id="configuration"></a>

### 설정

Sass 모듈로 `@carbon/layout` 패키지에서 `!default`인 부분을 설정할 수 있다.

<a id="resources"></a>

## 참고 자료

### [Carbon layout 패키지](https://github.com/carbon-design-system/carbon/tree/main/packages/layout)

### [Layout 패키지 데모](https://carbon-elements.netlify.app/layout/examples/preview/)
