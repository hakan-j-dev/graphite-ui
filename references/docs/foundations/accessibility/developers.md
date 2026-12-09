# Accessibility — 접근성 / 개발자 지침 (developers)

- 원문: [accessibility / developers](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/developers)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/accessibility/developers.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Carbon은 접근성 권장 사항을 따라 포용적이고 접근 가능한 웹·소프트웨어 경험을 만들도록 돕는다.

<a id="overview"></a>

## 개요

명확하고 논리적인 코드를 작성한다. 대체 텍스트와 이미지 설명은 구체적으로 작성한다. 매 단계에서 다른 기술을 통해 제품을 경험하는 사용자를 고려한다.

<a id="html-best-practices"></a>

## HTML 권장 사항

<a id="structuring-code-and-navigation"></a>

### 코드와 내비게이션 구성

콘텐츠를 구성할 때 코드의 계층 구조를 고려한다. 화면 읽기 프로그램 사용자와 키보드만 사용하는 사용자가 탭 이동으로 상호작용 요소에 논리적이고 예측 가능한 순서로 접근할 수 있어야 한다. 헤더, 기본 내비게이션, 페이지 내비게이션의 순서로 진행하고, 왼쪽에서 오른쪽·위에서 아래로 탐색한 뒤 푸터에서 끝내는 구조를 사용한다. 키보드 사용자에게도 마우스 사용자와 비슷한 수준으로 의도하여 설계한 경험을 제공해야 한다.

<a id="use-semantic-html"></a>

### 의미에 맞는 HTML 사용

가능한 한 브라우저의 기본 HTML 요소를 사용한다. 이 요소에는 접근성 이점이 내장되어 있다. 화면 읽기 프로그램에 요소의 종류와 기능을 전달하며, 버튼 같은 표준 상호작용 요소에는 키보드 기능도 포함된다. 기본 HTML은 접근성을 높일 뿐 아니라 개발과 유지보수가 쉽고, 모바일에서 더 잘 작동하며, 검색 엔진 최적화에도 도움이 된다.

```typescript
<button>Play Video</button>
<header></header>
<main></main>
<nav></nav>
<footer></footer>
<aside></aside>
<section></section>
<article></article>
```

<a id="use-clear-language"></a>

### 명확한 언어 사용

콘텐츠를 추가할 때는 인지 장애가 있는 사람, 콘텐츠의 언어가 모국어가 아닌 사람, 화면 읽기 프로그램을 고려한다. 가능하면 대시, 약어, 머리글자 약어는 피하며 특히 처음 등장할 때 풀어서 쓴다. 표가 필요하지 않으면 표를 배치 목적으로 사용하지 않는다. 약어를 사용한다면 기본 `<abbr />` 요소와 title 속성을 사용한다.

```typescript
"9 to 5" "November" <abbr title="November">Nov</abbr>
```

<a id="use-meaningful-text-labels"></a>

### 의미 있는 텍스트 라벨 사용

요소에 라벨을 붙일 때 시각 장애가 있는 사용자를 고려한다. 화면 읽기 프로그램이 이해할 수 있는 텍스트 문맥을 제공한다.

<a id="correct"></a>

#### 올바른 예

```typescript
<a>Read more about pricing</a>
```

<a id="incorrect"></a>

#### 잘못된 예

```typescript
<a>Click here</a>
```

<a id="designing-accessible-data-tables"></a>

### 접근 가능한 데이터 테이블 설계

표의 머리글은 항상 `<th />` 요소로 지정하고 눈에 잘 띄게 한다. 필요하면 `scope` 속성으로 행 머리글인지 열 머리글인지 지정한다. 시각 장애가 있는 사용자를 위해 표와 함께 대체 설명을 제공한다. `<caption />`이 권장되지만 `<table />`의 summary도 사용할 수 있다.

```typescript
<table summary="Names and Ages of My Coworkers">
  <caption>
    Names and Ages of My Coworkers
  </caption>
  <thead>
    <tr>
      <th scope="col">Firstname</th>
      <th scope="col">Lastname</th>
      <th scope="col">Age</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Jane</td>
      <td>Smith</td>
      <td>22</td>
    </tr>
    <tr>
      <td>Tom</td>
      <td>West</td>
      <td>47</td>
    </tr>
  </tbody>
</table>
```

<a id="designing-accessible-data-visualizations"></a>

### 접근 가능한 데이터 시각화 설계

데이터 시각화를 넣을 때 시각 장애가 있는 사용자를 고려한다. 화면 읽기 프로그램에 의존하는 사용자가 대안으로 사용할 수 있도록 시각 자료와 함께 데이터 표를 제공하는 방안을 검토한다. 색각 이상 사용자를 위한 색상 선택도 고려한다.

<a id="multimedia-text-alternatives"></a>

### 멀티미디어의 텍스트 대안

장식용이 아닌 모든 이미지에는 의미 있는 이미지 설명을 담은 `alt` 텍스트가 있어야 한다. 장식용 이미지에는 빈 `alt` 속성을 사용한다. `alt` 속성 자체를 생략하면 화면 읽기 프로그램이 이미지 URL 전체를 읽을 수 있다.

<a id="be-detailed-and-succinct"></a>

#### 구체적이고 간결하게 작성하기

```typescript
<img src="puppy.jpg" alt="Sleeping puppy in a cup" />
```

<a id="give-decorative-images-an-empty-alt-attribute"></a>

#### 장식용 이미지에는 빈 alt 속성을 지정한다.

```typescript
<img src="puppy.jpg" alt="" />
```

<a id="audio-alternatives"></a>

### 소리의 대안

영상에는 자막을, 오디오 파일에는 대본을 제공한다.

```typescript
<video controls>
  <source src="example.mp4" type="video/mp4" />
  <source src="example.webm" type="video/webm" />
  <track kind="subtitles" src="subtitles_english.vtt" srclang="en" />
</video>
```

<a id="avoid-font-icon-libraries"></a>

### 아이콘 글꼴 라이브러리 피하기

아이콘 글꼴 라이브러리 대신 SVG를 사용한다.

```typescript
<svg width="80" height="10">
  <line class="line" x1="200" y1="0" x2="0" y2="0" />
</svg>
```

<a id="utilize-aria-roles-and-landmark-roles"></a>

### ARIA 역할과 랜드마크 역할 사용

ARIA(Accessible Rich Internet Application) 역할은 요소의 목적이나 의미를 보조 기술에 전달한다. 레이아웃을 볼 수 없는 사용자의 탐색을 돕고, 여러 기능에 관한 추가 문맥을 제공한다.

랜드마크 역할은 페이지의 영역을 식별하며, 의미 전달 측면에서 기본 HTML 태그와 비슷하게 작동한다. 표지 역할은 페이지의 특정 요소가 수행하는 기능에 관한 다른 정보를 설명한다. 복잡한 사용자 정의 인터페이스를 만들거나 기본 HTML 요소의 의미를 보강할 때 특히 유용하다.

<a id="landmark-roles"></a>

#### 랜드마크 역할

```typescript
<nav role="navigation"></nav>
<main role="main"></main>
```

<a id="signpost-roles"></a>

#### 표지 역할

```typescript
<div role="banner">This is a banner.</div>
<div role="tabgroup"><div role="tab"></div></div>
<div role="combobox"></div>
<div role="slider"></div>
<button role="button"></button>
```

<a id="css-best-practices"></a>

## CSS 권장 사항

<a id="css-rule-of-thumb"></a>

### CSS의 기본 원칙

디자인에 맞게 페이지 요소의 스타일을 조정할 수는 있지만, 예상한 모습이나 동작을 알아볼 수 없을 정도로 바꾸지 않는다.

<a id="style-focus-indicators"></a>

### 포커스 표시 스타일

탭 이동이 가능한 요소에는 호버와 포커스 스타일을 적용하여 키보드만 사용하는 사용자도 현재 탐색 위치를 명확히 볼 수 있게 한다. 포커스 표시를 완전히 없애지 않는다.

<a id="hiding-elements"></a>

### 요소 숨김

화면 읽기 프로그램에서 콘텐츠를 숨길 때는 소스 순서를 고려한다. CSS에서 `visibility: hidden`과 `display: none`을 함께 사용한다.

<a id="mouse-specific-events"></a>

## 마우스 전용 이벤트

키보드만 사용하는 사용자를 위해 마우스 전용 이벤트에 대응하는 다른 이벤트도 함께 제공한다.

```javascript
const foo = document.querySelector(".foo-class");

foo.onmouseover = someFunction();

foo.onmouseout = anotherFunction();

foo.onfocus = someFunction();

foo.onblur = anotherFunction();
```
