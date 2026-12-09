# Themes — 테마 / 코드 참고 (code)

- 원문: [themes / code](https://www.carbondesignsystem.com/building-blocks/foundations/themes/code)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/themes/code.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

테마는 브랜드나 제품의 시각적 정체성과 미적 요구 사항에 맞게 컴포넌트 스타일을 조정한다.

<a id="usage"></a>

## 사용법

프로젝트에 `@carbon/themes` 패키지를 포함하면 JavaScript 또는 Sass에서 사용할 수 있다. 기본적으로 `@carbon/themes`는 특정 테마에 맞게 미리 정의한 색상 토큰 집합을 제공한다. 현재 제공하는 색상 테마는 white, gray 10, gray 90, gray 100이다.

[색상 사용 지침](../color/guidelines.md) 페이지에서 이 테마의 모든 토큰 값을 미리 볼 수 있다.

<a id="sass"></a>

### Sass

기본적으로 white 테마를 초기화한다. 다른 테마를 포함하려면 `with`로 Sass 모듈을 설정한다.

테마 전환을 위한 인라인 테마 적용은 믹스인으로 수행할 수 있다.

테마에 사용자 정의 토큰을 추가하여 확장할 수도 있다.

<a id="system-preferences"></a>

#### 시스템 환경설정

최신 브라우저와 시스템은 시스템 수준에서 라이트 테마와 다크 테마를 적용하는 방식을 지원한다. 사용자가 선호하는 테마를 지정하지 않았다면 시스템 수준의 테마에 맞춰야 한다.

일부 디자인에는 반대 테마를 적용한 구역이 있다.

```scss
@mixin theme-scheme($default, $compliment) {
  /* apply default theme */
  @include theme($default, true);

  /* apply to the compliment theme */
  [data-carbon-theme--compliment] {
    @include theme($compliment, true);
  }

  /* apply the default theme */
  /* to switch back from within a compliment */
  [data-carbon-theme] {
    @include theme($default, true);
  }
}

/* system preference theme by default */
:root {
  @include theme-scheme(themes.$g10, themes.$g100);
}

@media (prefers-color-scheme: dark) {
  :root {
    @include theme-scheme(themes.$g100, themes.$g10);
  }
}

/* user has configured a theme preference for the current page/app */
[data-carbon-theme="white"] {
  @include theme-scheme(themes.$white, themes.$g90);
}

[data-carbon-theme="g10"] {
  @include theme-scheme(themes.$g10, themes.$g100);
}

[data-carbon-theme="g90"] {
  @include theme-scheme(themes.$g90, themes.$white);
}

[data-carbon-theme="g100"] {
  @include theme-scheme(themes.$g100, themes.$g10);
}
```

<a id="resources"></a>

## 참고 자료

### [Carbon theme 패키지](https://github.com/carbon-design-system/carbon/tree/main/packages/themes)

### [Themes 패키지 데모](https://carbon-elements.netlify.app/themes/examples/preview/)
