# Spacing — 간격 / 개요 (overview)

- 원문: [spacing / overview](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/spacing/overview.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

Carbon의 간격 체계는 레이아웃 설계에 일관된 접근 방식을 제공하여 명확하고 기능적이며 통일된 사용자 경험을 만드는 데 도움이 된다.

<a id="introduction"></a>

## 소개

간격은 요소와 컴포넌트 사이의 빈 영역이다. 코드에서는 주로 `margin`과 `padding`으로 조절한다. Carbon은 제품에서 간격을 더 쉽고 일관되게 구현할 수 있도록 토큰과 레이아웃 컴포넌트 등 여러 방법을 제공한다.

<a id="spacing"></a>

## 간격

Carbon의 간격 척도는 2, 4, 8의 배수를 사용하여 2x 그리드와 글자 크기 척도를 보완한다. 세부 설계에서 적절한 공간적 관계를 만드는 데 필요한 작은 단위부터 디자인의 밀도를 조절하는 큰 단위까지 포함한다. 간격 척도의 각 단계에는 고유한 토큰이 있다. 간격 토큰은 컴포넌트 내부를 구성할 때와 컴포넌트 사이의 배치 간격을 정할 때 사용할 수 있다.

<a id="spacing-scale"></a>

### 간격 척도

개별 컴포넌트를 만들 때 간격 척도를 사용한다. 세부 설계에서 적절한 공간적 관계를 만드는 데 필요한 작은 단위를 포함한다. 이 척도는 모든 Carbon 컴포넌트 내부에 적용되어 사용된다.

| 토큰          | rem   | px  | 예시                                                                                                                                                       |
| ------------- | ----- | --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$spacing-01` | 0.125 | 2   | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-01.svg" width="2" height="2" alt="spacing-3xs 예시" />     |
| `$spacing-02` | 0.25  | 4   | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-02.svg" width="4" height="4" alt="spacing-2xs 예시" />     |
| `$spacing-03` | 0.5   | 8   | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-03.svg" width="8" height="8" alt="spacing-xs 예시" />      |
| `$spacing-04` | 0.75  | 12  | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-04.svg" width="12" height="12" alt="spacing-sm 예시" />    |
| `$spacing-05` | 1     | 16  | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-05.svg" width="16" height="16" alt="spacing-md 예시" />    |
| `$spacing-06` | 1.5   | 24  | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-06.svg" width="24" height="24" alt="spacing-lg 예시" />    |
| `$spacing-07` | 2     | 32  | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-07.svg" width="32" height="32" alt="spacing-xl 예시" />    |
| `$spacing-08` | 2.5   | 40  | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-08.svg" width="40" height="40" alt="spacing-2xl 예시" />   |
| `$spacing-09` | 3     | 48  | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-09.svg" width="48" height="48" alt="spacing-3xl 예시" />   |
| `$spacing-10` | 4     | 64  | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-10.svg" width="64" height="64" alt="spacing-3xl 예시" />   |
| `$spacing-11` | 5     | 80  | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-11.svg" width="80" height="80" alt="spacing-5xl 예시" />   |
| `$spacing-12` | 6     | 96  | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-12.svg" width="96" height="96" alt="spacing-5xl 예시" />   |
| `$spacing-13` | 10    | 160 | <img src="https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-13.svg" width="160" height="160" alt="spacing-5xl 예시" /> |

<a id="applying-spacing"></a>

### 간격 적용

간격 척도는 `margin` 또는 `padding` 속성에 적용할 수 있으며, 세로와 가로 가장자리 모두에 적용할 수 있다. 일반적으로 `margin`과 `padding`에 지정하는 값을 토큰으로 대체한다. 다음은 모두 Carbon 간격 토큰을 적용할 때 사용할 수 있는 구문이다.

```css
margin: $spacing-03;
margin: $spacing-03 $spacing-01;
margin: $spacing-07 0 $spacing-04 0;
margin-right: $spacing-05;
padding: $spacing-04;
padding: $spacing-05 $spacing-03;
padding: $spacing-07 $spacing-04 0 $spacing-04;
```

![간격 토큰 적용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-1_revised.png)

간격 토큰 적용 예시

<a id="other-spacing-options"></a>

### 그 밖의 간격 설정 방법

요소 사이의 간격에는 토큰을 사용하지 않는 몇 가지 방법도 있다. 각 방법에는 고유한 사용 사례가 있다.

| 방법     | 목적                                                                                                                                      |     |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --- |
| `center` | 두 가장자리 사이에서 요소를 유동적으로 가운데에 배치하는 데 사용한다.                                                                     |     |
| `auto`   | 화면 크기에 따라 크기가 정해지지 않은 공간이 자동으로 늘어나거나 줄어들도록 요소의 한쪽에 사용한다. 주로 비대칭적인 유동 간격에 사용한다. |     |
| `gutter` | 그리드의 12개 열 사이에서 항목의 간격을 정하는 데 사용한다.                                                                               |     |

<a id="stacking"></a>

## 같은 간격으로 쌓기

같은 간격으로 쌓기는 컴포넌트나 항목 그룹 사이에 동일한 거리를 만드는 간격 설정 방식이다. Carbon은 Carbon 간격 척도를 사용하여 항목 사이의 간격을 결정하는 Stack 컴포넌트를 제공한다. Stack 컴포넌트는 가로와 세로 방향을 모두 지원한다.

Stack 컴포넌트는 컴포넌트 기반 모델에서 유용한 레이아웃 도구다. 개별 컴포넌트가 margin을 사용하지 않고 위치와 레이아웃의 책임을 상위 컴포넌트에 맡길 수 있다. 사용자 정의 `gap` 속성도 지원하므로 사용자가 레이아웃 간격에 원하는 값을 지정할 수 있다.

![Stack 컴포넌트로 간격 토큰을 적용한 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/spacing-stack.png)

Stack 컴포넌트로 간격 토큰을 적용한 예시

<a id="designing-with-space"></a>

## 공간을 활용한 설계

요소 사이의 빈 공간을 포함하여 UI의 모든 부분에는 의도가 있어야 한다. 항목 사이의 공간 크기는 관계와 계층을 만든다.

<a id="creating-relationships"></a>

### 관계 만들기

디자인에서 서로 가까이 있는 요소는 의미상 관련이 있는 것으로 인식된다. 요소 사이에 공간을 더 많이 둘수록 인식되는 관계는 약해진다.

간격이 만드는 패턴도 관계를 형성할 수 있다. 같은 간격 패턴으로 배치한 요소는 중요도가 같은 관련 부분으로 인식된다.

공간은 서로 관련된 정보의 그룹을 나타내는 데도 사용할 수 있다. 이렇게 하면 선이나 다른 그래픽 요소를 구분자로 사용하지 않고도 페이지에 콘텐츠 구역을 만들 수 있다.

<a id="creating-hierarchy"></a>

### 계층 만들기

주변 공간이 넓은 요소는 주변 공간이 좁은 요소보다 더 중요하게 인식되는 경향이 있다. 이 페이지가 한 예다. 최상위 제목에는 더 넓은 주변 공간이 있어서 시선이 모이고 두드러진다. 제목의 중요도가 낮아질수록 공간이 줄어들어 하위 계층임을 나타낸다.

서로 가깝게 배치한 요소는 쉽게 지나칠 수 있다. 사용자가 그룹은 보더라도 각 항목은 개별적으로 처리하지 않을 수 있다. 따라서 페이지에 중요한 요소나 콘텐츠가 있다면 주변에 공간을 더 주어 시선을 끌 수 있도록 검토한다.

<a id="white-space"></a>

### 여백

여백이라고도 하는 빈 공간은 디자인에서 중요하다. 페이지의 구역을 나누거나 특정 요소에 시선을 모으는 데 사용할 수 있다. 여백은 정보 처리를 돕는다. 정보가 너무 빽빽하면 사용자가 방향을 잃거나 부담을 느낄 수 있다. UI의 일부 구역은 정보 밀도가 높아도 되지만 페이지 전체가 빽빽해서는 안 된다. 사용자의 눈이 쉴 수 있는 여백이 있어야 한다.

<a id="faq"></a>

## FAQ

**척도에 없는 간격 단위를 사용해도 되는가?**<br />규칙에는 항상 예외가 있지만, 가능하면 간격 척도에서 벗어나지 않는다.

**가로 간격에 Carbon 그리드를 계속 사용할 수 있는가?**<br />그렇다. 실제로 권장하는 방법이다.

**간격에 백분율을 사용할 수 있는가?**<br />50%(1/2)나 33%(1/3) 같은 백분율은 페이지를 나누는 데 사용할 수 있다. 백분율은 최대 너비와 최소 너비를 조절하는 데도 사용할 수 있다.

**간격 토큰은 반응형인가?**<br />아니다. 토큰 자체의 값은 화면 크기에 따라 바뀌지 않는다. 다만 필요한 간격에 맞추기 위해 페이지의 화면 전환점에서 간격 척도를 한 단계 이상 바꾸어도 된다. 예를 들어 1440 px에서는 `padding-right: $spacing-05`를 사용하고, 768px 전환점에서는 `padding-right: $spacing-03`을 사용할 수 있다.
