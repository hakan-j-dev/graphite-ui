# Fluid styles — Fluid 스타일

- 원문: [Fluid styles](https://www.carbondesignsystem.com/building-blocks/core/patterns/fluid-styles)
- 원문 갱신일: 2026-08-11
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

일부 컴포넌트의 Fluid 변형은 기본 패턴을 보완하는 대안 스타일이다. IBM의 Expressive·Productive 설계 원칙을 반영한다.

<a id="overview"></a>

## 개요

컴포넌트가 ‘Fluid’라는 것은 컨테이너의 하나 이상의 가장자리에 여백 없이 붙어서 더 큰 복합 컴포넌트의 일부가 된다는 뜻이다. 단독으로 존재하지 않고 모달이나 폼 같은 다른 컴포넌트·구조에 항상 포함된다. Fluid는 컴포넌트를 표현하는 고유한 스타일이다. 이에 비해 생산적인 작업 공간에서 더 흔하게 사용하는 표현을 Default 스타일이라고 부른다.

Default와 Fluid는 같은 기능을 제공하지만 모습과 정렬 규칙이 다르다. Fluid라는 이름은 반응 방식과 배치 가능한 위치에서 나왔다. 항상 컨테이너 가장자리에 하나 이상 붙으며 컨테이너 크기가 바뀌면 그리드와 함께 움직인다.

![Condensed gutter를 사용하는 Fluid 모달 컨테이너 안의 Fluid 입력과 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/fluid-pattern-overview.png)

Condensed gutter를 사용하는 Fluid 모달 컨테이너 안의 Fluid 텍스트 입력과 버튼이다.

<a id="key-terms"></a>

### 주요 용어

| 용어            | 정의                                                                                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 고정 너비       | 너비를 특정 값으로 정한다. 브라우저 크기가 변해도 너비는 바뀌지 않는다.                                                                                                                    |
| 유동 너비       | 너비가 반응형으로 변한다. 보통 분기점 사이에서 비례하여 바뀌거나 컨테이너의 백분율로 설정한다.                                                                                             |
| Default 스타일  | 컴포넌트의 기본 스타일과 동작이다. 레이아웃과 반응형 전략에 따라 고정 또는 유동 너비를 사용할 수 있다. Productive 성격이 더 강하며 제품 UI에서 가장 흔하게 사용한다.                       |
| Fluid 스타일    | 일부 컴포넌트가 제공하는 대안 스타일과 동작이다. 항상 유동 너비를 사용한다. 큰 구조의 일부이므로 비율을 기준으로 크기를 정한다. Expressive 성격이 더 강하며 경험에 인상과 강조를 부여한다. |
| Productive 순간 | 사용자가 집중하여 복잡한 과제를 완료하게 하는 경험이다. 해당 요소는 전체적으로 절제되고 안정적이며 효율적인 인상을 줄 수 있다.                                                             |
| Expressive 순간 | 레이아웃에 의도한 인상이나 잠시 멈추는 순간을 만드는 경험이다. 사용자가 배우고 탐색하는 긴 글·편집 중심 경험에 자주 사용한다. 개성과 감정을 더 강하게 드러낼 수 있다.                      |

<a id="when-to-use-fluid-styles"></a>

### Fluid 스타일을 사용할 때

- 표현을 강조하거나 중요한 순간에 사용한다. 사용자의 주의를 끌고 생산적인 작업 경험에 리듬감 있는 변화를 제공한다.
- 복합 컴포넌트 안이나 그 가장자리에 붙여 사용한다.
- 충분히 펼쳐지고 여유를 가질 수 있는 넓은 레이아웃에 사용한다.

<a id="when-not-to-use-fluid-styles"></a>

### Fluid 스타일을 사용하지 않을 때

- 입력 사이에 여백이 필요하거나 작은 컴포넌트가 더 적합한 조밀한 레이아웃에는 사용하지 않는다.
- 복잡한 폼처럼 매우 높은 작업 효율이 필요한 순간에는 사용하지 않는다.
- Accordion이나 비슷하게 나뉜 컨테이너 안에서 Fluid 가장자리와 구분선이 같은 선에 맞춰지는 구성을 피한다. 계층을 혼동하게 할 수 있다.

<a id="types-of-fluid-components"></a>

## Fluid 컴포넌트 유형

모든 컴포넌트에 Fluid 스타일이 있는 것은 아니다. 다만 Fluid 변형에는 대응하는 Default 변형이 있다. 입력, 버튼, 컨테이너, 폼이 대표적이다.

<a id="fluid-inputs"></a>

### Fluid 입력

레이블을 필드 안에 두고 입력 텍스트와 정렬하는 대안 스타일이다. 레이블과 도움말이 필드 위·아래 바깥에 있는 Default와 달리 모든 텍스트를 필드 안에 담는다. 높이는 64px 한 가지이며, 너비는 유동적으로 변하면서 컨테이너의 하나 이상의 가장자리에 붙는다. 각 변형의 자세한 사용법은 개별 입력 컴포넌트 지침을 확인한다.

![Fluid 컴포넌트의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/fluid-pattern-inputs-1.png)

Fluid 컴포넌트의 예시다.

<a id="fluid-buttons"></a>

### Fluid 버튼

버튼의 정렬 방식이 레이아웃에서 Default인지 Fluid인지 결정한다. Fluid이면 컨테이너 너비의 25%, 50%, 100% 같은 비율로 너비를 정하고 보통 컨테이너 바닥에 붙인다. 작업 흐름이나 배치 중간에 독립적으로 넣어서는 안 되며 가장자리에 적어도 하나는 붙어야 한다. 주요 흐름과 주요 행동 아래에 추가 선택이나 행동이 이어진다면 Default 버튼을 사용한다. 자세한 비교는 [Button 컴포넌트](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines#overview)를 확인한다.

![Fluid 버튼 배치의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/fluid-pattern-buttons.png)

Fluid 버튼 배치의 예시다.

<a id="fluid-width-default-buttons"></a>

#### 유동 너비의 Default 버튼

Default 버튼은 고정 또는 유동 너비를 사용할 수 있다. 고정 너비 버튼은 텍스트 너비에 오른쪽 64px, 왼쪽 16px 고정 여백을 더한다. 반면 독립적으로 놓인 Default 버튼이 반응형 열 그리드의 정해진 열 수를 차지하는 혼합 구성이 있다. 이를 ‘유동 너비의 Default 버튼’이라고 한다.

레이아웃에서는 고정 너비보다 유동 너비의 Default 버튼을 우선한다. 가능하면 버튼 컨테이너를 반응형 그리드에 맞춰 배치하고 다른 요소의 너비와 맞춘다. Ghost 버튼을 제외한 관련 버튼 묶음은 모두 같은 너비로 만드는 것이 이상적이다.

![혼합형 Fluid 버튼의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/fluid-pattern-button-2.png)

혼합형 Fluid 버튼의 예시다.

<a id="fluid-containers"></a>

### Fluid 컨테이너

정식 단일 컴포넌트는 아니지만 여러 기존 컴포넌트에 Fluid·고정 컨테이너 방식을 적용한다. 모달 같은 Fluid 컨테이너는 열 수나 백분율로 너비를 계산하며 크기가 변한다. 사이드 패널 같은 고정 컨테이너는 일정한 너비를 유지하고 접히지 않으며 반응형 그리드 밖에도 존재할 수 있다. 자세한 내용은 [2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)를 확인한다.

![Fluid 기본 단위](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Fluid-base-unit.svg)

<a id="fluid-forms"></a>

### Fluid 폼

Fluid 폼은 구조적 성격이 강해 입력 사이에 가로·세로 여백을 두지 않는다. Condensed 또는 Narrow gutter를 사용하며 레이블 정렬을 해치지 않고 gutter 영역까지 확장할 수 있다. Default 폼은 Wide gutter를 사용하고 그리드 열에 맞춰 붙이며 레이블의 세로 정렬을 우선한다.

Fluid 폼은 단순하고 직접적인 과제에만 사용한다. 복잡하거나 여러 구역으로 나뉜 폼은 Default 스타일을 사용한다. 자세한 비교는 [Form 컴포넌트](https://www.carbondesignsystem.com/building-blocks/core/components/form/guidelines)를 확인한다.

![위쪽 Fluid 폼과 아래쪽 Default 폼의 그리드 정렬 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/fluid-pattern-form.png)

위는 Fluid 폼, 아래는 Default 폼의 그리드 정렬을 보여준다.

<a id="designing-with-fluid"></a>

## Fluid 설계

<a id="visual-guidance"></a>

### 시각 지침

<a id="alignment"></a>

#### 정렬

- Fluid 컴포넌트는 서로 사이의 여백을 0px로 하여 맞붙인다.
- Default 컴포넌트는 일정하게 쌓되 각 컴포넌트 사이를 여백으로 구분한다.
- Fluid는 Condensed 또는 Narrow gutter를, Default는 Wide 또는 Narrow gutter를 사용한다.

![Fluid 입력을 올바르게 쌓은 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-usage-4-do.png)

권장: 구조적 요소이며 하나의 일관된 단위여야 하므로 서로 맞붙여 쌓는다.

![Fluid 입력을 잘못 배치한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-usage-4-dont.png)

비권장: Fluid 컴포넌트 사이에 가로·세로 여백을 추가하지 않는다.

<a id="placement"></a>

#### 배치

- Fluid 컴포넌트는 항상 컨테이너의 하나 이상의 가장자리에 여백 없이 붙는다.
- 단독으로 존재하지 않으며 항상 다른 컴포넌트나 구조의 일부다.

![Fluid 패턴의 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/fluid-pattern-placement-1.png)

Fluid 컴포넌트를 컨테이너에 붙이는 다양한 방식의 예시다.

<a id="sizing"></a>

#### 크기

- 너비는 Fluid 컨테이너 크기나 차지하는 열 수에 따라 정한다. 분기점 또는 정해진 비율에 따라 바뀔 수 있다.
- Default도 일정 범위까지 유동 너비를 사용할 수 있지만 계속 커지지 않도록 보통 최소·최대 너비를 둔다.

<a id="accessibility"></a>

#### 접근성

- 가로·세로로 맞붙인 Fluid 컴포넌트 사이 경계는 대비 3:1을 확보해야 한다.

<a id="best-practices"></a>

### 모범 사례

- Fluid는 항상 컨테이너 안이나 구조 단위로 배치한다. Default는 컨테이너 안팎 어디에도 배치할 수 있고 그리드상의 위치에 따라 바깥 여백이 달라진다.
- Fluid 컴포넌트들이 합쳐 Fluid 컨테이너를 구성한다. Default는 컨테이너 없이 페이지에 놓거나 내부 여백이 있는 컨테이너 안에 놓을 수 있다.
- 특정 혼합 구성에서는 Default와 Fluid를 함께 쓸 수 있다. 모달이나 사이드 패널 같은 제한된 폼 안에서 Default 입력과 Fluid 버튼을 조합하는 방식이 대표적이다.

<a id="related"></a>

## 관련 문서

<a id="components"></a>

### 컴포넌트

- [Button — 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- [Date picker — 날짜 선택](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker/guidelines)
- [Dropdown](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines)
- [Form — 폼](https://www.carbondesignsystem.com/building-blocks/core/components/form/guidelines)
- [Number input — 숫자 입력](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/guidelines)
- [Search — 검색](https://www.carbondesignsystem.com/building-blocks/core/components/search/guidelines)
- [Select — 선택](https://www.carbondesignsystem.com/building-blocks/core/components/select/guidelines)
- [Text input — 텍스트 입력](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines)

<a id="patterns"></a>

### 패턴

- [Forms — 폼](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms/forms)
- [Login — 로그인](login.md)

<a id="guidelines"></a>

### 지침

- [2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)
- [Motion — 모션](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview)
- [Typography — 타이포그래피](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview)

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 의견이나 질문, 기능 요청, 그 밖의 제안을 남겨 이 지침의 개선에 참여할 수 있다.
