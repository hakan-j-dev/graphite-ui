# Typography — 타이포그래피 / 코드 참고 (code)

- 원문: [typography / code](https://www.carbondesignsystem.com/building-blocks/foundations/typography/code)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/typography/code.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-29
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.
- 문서 관리: 유동 글자 세부 규격은 [제외 범위](README.md#번역에서-제외한-유동-글자)로 유지하며 이후에도 보완하지 않는다.

Carbon의 타이포그래피 체계는 IBM Plex와 세심하게 설계한 크기 척도, 스타일, 굵기를 사용하여 계층을 만들고, 정보를 구성하고, 사용자를 안내합니다.

<a id="usage"></a>

## 사용법

`@carbon/type` 패키지를 사용하면 IBM Design Language의 글자 크기 척도와 서체, Carbon Design System의 타이포그래피 디자인 토큰을 사용할 수 있습니다. `h1`, `h2`, `p` 같은 일반적인 요소의 글자 스타일에 권장 기본값도 제공합니다.

<a id="type-styles"></a>

### 글자 스타일 적용

특별한 예외가 없다면 글자 스타일을 지정할 때 항상 Carbon 도우미를 사용하세요. 이렇게 하면 코드의 일관성과 유지보수성을 확보할 수 있습니다. `font-weight`나 `font-size` 같은 개별 CSS 속성을 직접 설정하지 말고, Carbon이 모든 타이포그래피 스타일을 처리하도록 하세요.

```scss
.selector {
  // Include a type style
  @include type.style("productive-heading-01");
}
```

<a id="type-classes"></a>

### 글자 스타일 클래스

`type-classes` 믹스인은 특정 HTML 요소에 글자 관련 스타일을 지정할 수 있는 유틸리티 CSS 모음을 출력합니다.

```scss
@mixin type-classes;
```

다음 클래스를 사용할 수 있습니다.

| 클래스                     | 설명                                                                                                                                                                                                                   |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.cds--type-{font-family}` | 지정한 서체의 `font-family` 속성을 설정합니다. `mono`, `sans`, `sans-condensed`, `sans-arabic`, `sans-devanagari`, `sans-hebrew`, `sans-jp`, `sans-kr`, `sans-thai-looped`, `sans-thai`, `serif`를 사용할 수 있습니다. |
| `.cds--type-{font-weight}` | `font-weight` 속성을 설정합니다.                                                                                                                                                                                       |
| `.cds--type-italic`        | `font-style` 속성을 `italic`으로 설정합니다.                                                                                                                                                                           |
| `.cds--type-{token}`       | 지정한 글자 토큰으로 HTML 요소의 스타일을 설정합니다.                                                                                                                                                                  |

<a id="type-styles-2"></a>

### 글자 스타일

`@carbon/type`은 글자 크기 척도 대신, 글자 스타일이라고 부르는 개념을 나타내는 토큰을 제공합니다. 이 토큰에는 페이지에서 글자가 표시되는 방식을 지정하는 다양한 속성이 있습니다.

사용 가능한 글자 스타일의 전체 참조는 [Carbon Design System 웹사이트](type-sets.md)에서 확인할 수 있습니다.

<a id="standard-type-tokens"></a>

#### 표준 글자 토큰

표준 글자 토큰은 모든 뷰포트 크기에서 일정하게 유지되는 고정 글자 크기를 적용합니다.

<a id="reset"></a>

### 초기화

선택적으로 사용할 수 있는 글자 스타일 초기화 기능을 `type.reset()` 믹스인으로 제공합니다.

이 초기화는 `html`과 `body`에 일부 최상위 속성을 설정합니다. 구체적으로는 `font-size`, `font-family`, 일부 `text-rendering` 옵션입니다. 또한 `strong` 태그를 세미볼드 굵기에 연결합니다.

<a id="type-scale"></a>

### 글자 크기 척도

`$type-scale` 변수와 이에 대응하는 `type-scale` 함수 및 믹스인으로 글자 크기 척도를 제공합니다. 그러나 글자 스타일을 지정할 때는 [글자 스타일](code.md#type-styles) 사용을 권장합니다.

<a id="resources"></a>

## 참고 자료

### [Carbon 글자 패키지](https://github.com/carbon-design-system/carbon/tree/main/packages/type)

### [글자 패키지 데모](https://carbon-elements.netlify.app/type/examples/preview/)
