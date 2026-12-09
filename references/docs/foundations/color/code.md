# Color — 색상 / 코드 참고 (code)

- 원문: [color / code](https://www.carbondesignsystem.com/building-blocks/foundations/color/code)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/color/code.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Carbon의 색상 지침은 디지털 제품과 경험 전반에서 일관되고 흥미로우며 접근 가능한 사용자 인터페이스를 만들도록 돕는다.

<a id="usage"></a>

## 사용법

<a id="sass"></a>

### Sass

`@carbon/colors` 패키지는 Sass에서 IBM Design Language의 색상을 사용할 수 있게 한다.

내보내는 전체 색상 목록은 이 패키지의 Sass 문서에서 [API](https://github.com/carbon-design-system/carbon/blob/main/packages/colors/docs/sass.md#api) 절을 참고한다.

개별 색상 외에도 `$colors` 변수를 사용하여 모든 색상에 `Map`으로 접근할 수 있다.

`$colors` 맵의 각 키는 색상 견본이라고도 하는 색상 그룹의 이름이다. 각 항목의 값은 색상 단계를 키로, 해당 단계의 16진수 색상 코드를 값으로 사용하는 `Map`이다.

```scss
$colors: (
  blue: (
    10: #edf5ff,
    20: #d0e2ff,
    30: #a6c8ff,
    40: #78a9ff,
    50: #4589ff,
    60: #0f62fe,
    70: #0043ce,
    80: #002d9c,
    90: #001d6c,
    100: #001141,
  ),
);
```

<a id="javascript"></a>

### JavaScript

각 색상 견본은 변수로 내보내며, 각 색상 이름은 단계를 지정하여 호출할 수 있는 객체로도 내보낸다.

```javascript
black;
blue[50]; // Using the `blue` object.
warmGray100; // Using the `warmGray100` variable.
```

<a id="resources"></a>

## 참고 자료

### [Carbon 색상 패키지](https://github.com/carbon-design-system/carbon/tree/main/packages/colors)

### [색상 패키지 데모](https://carbon-elements.netlify.app/colors/examples/preview/)
