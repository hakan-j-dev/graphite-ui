# Icons — 아이콘 / 코드 참고 (code)

- 원문: [icons / code](https://www.carbondesignsystem.com/building-blocks/foundations/icons/code)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/icons/code.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

아이콘은 개념, 사물 또는 동작을 나타내는 시각적 기호다. 의미를 전달하고, 상호작용할 수 있음을 알리고, 주의를 끄는 데 도움이 된다.

<a id="get-started"></a>

## 시작하기

Carbon 아이콘은 여러 프레임워크에서 사용할 수 있도록 여러 패키지로 제공된다. 일반 JavaScript, React, Angular, Vue에서 아이콘을 지원한다.

<a id="usage"></a>

## 사용법

<br />이 패키지의 아이콘은 `16`, `20`, `24`, `32`픽셀 크기를 지원한다. 이 크기는 아이콘의 너비와 높이를 뜻한다. 기본 아이콘 크기는 `16`이다. `size` 속성을 추가하여 아이콘 크기를 바꿀 수 있다.

<br />_참고: 아이콘의 가져오기 경로는 [아이콘 라이브러리](https://www.carbondesignsystem.com/building-blocks/foundations/icons/library)를 참고한다._

<a id="icon-fill"></a>

### 아이콘 채우기 색상

라이브러리의 모든 아이콘은 `fill` 속성으로 스타일을 지정할 수 있다. 이 속성을 설정하는 사용자 정의 클래스 이름을 전달하여 아이콘 색상을 바꿀 수 있다. 이 방법을 권장한다. 인라인 스타일을 전달하는 방법도 있다. 다음은 예시다.

```css
// CSS custom class name to set the fill of the icon to `rebeccapurple`
svg.my-custom-class {
  fill: rebeccapurple;
}
```

<a id="two-tone-icons"></a>

#### 두 가지 색상의 아이콘

라이브러리의 일부 아이콘은 서로 다른 두 가지 채우기 색상을 지원한다. `[data-icon-path="inner-path"]` 속성 선택자로 내부 경로를 지정할 수 있다. 다음은 예시다.

```css
// CSS custom class name to set the fill of the icon to `yellow`
svg.outer-icon-fill {
  fill: yellow;
}

// Use the `data-icon-path` attribute selector to target the inner path
// where we want to set the fill to `black`. We also set `opacity` to `1` so
// that this inner-path is visible.
svg.outer-icon-fill [data-icon-path='inner-path'] {
  fill: black;
  opacity: 1;
}
```

<a id="focus-and-aria-label"></a>

### 포커스와 aria-label

기본적으로 `@carbon/icons-react`의 아이콘 컴포넌트는 장식용 콘텐츠로 취급한다. 즉, 특정 속성을 컴포넌트에 전달하지 않으면 `aria-hidden="true"`를 설정한다.

스크린 리더가 아이콘을 읽도록 하려면 `aria-label` 또는 `aria-labelledby`를 제공할 수 있다.

이렇게 하면 `<svg>` 노드에 적절한 `role`도 추가된다.

`<svg>`가 포커스를 받도록 하려면 `tabIndex` 값을 전달해야 한다.

<a id="resources"></a>

### 참고 자료

#### [Carbon 아이콘 패키지](https://github.com/carbon-design-system/carbon/tree/main/packages/icons)

#### [아이콘 패키지 데모](https://carbon-elements.netlify.app/icons/examples/preview/)
