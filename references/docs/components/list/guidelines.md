# List — 목록 / 사용 지침 (guidelines)

- 원문: [list / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/list/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

목록은 관련 콘텐츠를 세로로 묶은 것이다. 항목은 글머리 기호나 번호로 정리하여 읽기 쉽고 구조가 분명하게 한다.

<a id="overview"></a>

## 개요

목록 컴포넌트는 관련 콘텐츠를 구조화되고 훑어보기 쉬운 형식으로 보여 준다. 사용자가 묶인 정보를 쉽게 탐색하고 이해하도록 돕는다. 목록은 콘텐츠 계층과 중요도에 따라 순서 없는 목록(글머리 기호)이나 순서 있는 목록(번호)으로 만들 수 있다. 흔히 탐색 메뉴, 데이터 표시, 폼 관련 요소에 쓴다.

![UI 안의 목록 컴포넌트 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-overview-in-context.png)

_UI 안의 목록 컴포넌트 예시_

<a id="when-to-use"></a>

### 사용할 때

- 단순하고 관련된 항목 묶음을 보여 줄 때
- 콘텐츠에 구조와 명확성을 줄 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 복잡한 데이터이거나 정렬, 필터링, 선택 같은 고급 기능이 필요하면 목록을 쓰지 않는다. 콘텐츠에 컴포넌트 안의 여러 열과 행이 필요하면 [데이터 표](../data-table/guidelines.md#overview)를 대신 고려한다.
- 표나 구분선이 있는 기본 계층이 필요하면 [구조화 목록](../structured-list/guidelines.md#overview)이나 [포함 목록](../contained-list/guidelines.md#overview) 컴포넌트를 대신 쓴다.

<a id="variants"></a>

### 변형

| 변형                              | 목적                                                   |
| --------------------------------- | ------------------------------------------------------ |
| [순서 없는 목록](#unordered-list) | 특정 순서 없이 중요도가 같은 항목을 보여 줄 때 쓴다.   |
| [순서 있는 목록](#ordered-list)   | 분명한 순서나 계층을 나타낼 때 쓴다. 흔히 안내에 쓴다. |

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

순서 없는 목록과 순서 있는 목록 모두 표시 기호와 목록 항목으로 구성된다.

![순서 없는 목록과 순서 있는 목록 변형의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-anatomy.png)

_순서 없는 목록과 순서 있는 목록 변형의 구조_

<a id="1-unordered-list"></a>

#### 1. 순서 없는 목록

A. 표시 기호(1수준)<br>B. 표시 기호(2수준)<br>C. 목록 항목(1수준)<br>D. 목록 항목(2수준)

<a id="2-ordered-list"></a>

#### 2. 순서 있는 목록

A. 표시 기호(1수준)<br>B. 표시 기호(2수준)<br>C. 목록 항목(1수준)<br>D. 목록 항목(2수준)

<a id="sizing"></a>

### 크기 지정

목록의 글자 크기는 **productive**와 **expressive** 두 가지다. productive 목록은 `$body-01`을, expressive 목록은 `$body-02`를 쓴다. productive 목록은 기능적이고 작업 중심인 경험에, expressive 목록은 더 시각적이고 몰입감 있는 경험에 알맞다. 대부분의 제품 디자인에서는 productive 목록이 더 나은 선택일 것이다.

![목록의 productive·expressive 글자 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-sizing.png)

_목록의 productive·expressive 글자 크기_

<a id="alignment"></a>

### 정렬

목록은 읽기 쉽고 명확하도록 보통 세로 형식으로 보여 준다. 개별 목록 항목을 가로로 배치하지 않는다. 그리드 정렬을 흐트러뜨리고 읽기 어렵게 하기 때문이다. 하지만 별개의 목록 그룹은 그리드 열에 맞으면 나란히 둘 수 있다.<br>

![목록 항목이 많은 목록 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-alignment-content.png)

_목록 항목이 많은 목록 예시_

![권장: 명확하도록 목록을 세로로 배치한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-alignment-do.png)

권장: 권장: 명확하도록 목록을 세로로 배치한다.

![비권장: 목록을 가로로 배치하지 않는다. 읽기 어려워진다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-alignment-dont.png)

비권장: 비권장: 목록을 가로로 배치하지 않는다. 읽기 어려워진다.

항목 번호가 두 자리(10 이상) 이상인 순서 있는 목록에서는 번호를 왼쪽이나 오른쪽으로 맞추어 어긋나지 않는 분명한 구조를 유지한다. 기본적으로 번호는 왼쪽 정렬이지만 둘 사이를 바꾸는 옵션이 있다.

![두 자리 이상 항목이 있는 순서 있는 목록의 번호 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-ordered-alignment-number.png)

_두 자리 이상 항목이 있는 순서 있는 목록의 번호 정렬_

<a id="nested-items"></a>

#### 중첩 항목

목록에는 계층이나 하위 범주를 나타내는 중첩 항목을 넣을 수 있다. 들여쓰기로 각 수준을 구분한다.

![중첩 항목이 있는 순서 없는 목록과 순서 있는 목록](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-alignment-nested.png)

_중첩 항목이 있는 순서 없는 목록과 순서 있는 목록_

<a id="placement"></a>

### 배치

목록 항목은 간결해야 하며 구조화된 레이아웃을 유지하도록 그리드 열에 맞춘다. 지나치게 긴 문장을 피한다. 콘텐츠가 사용 가능한 공간을 넘으면 너비를 억지로 늘리지 않고 여러 줄로 줄바꿈한다.

![권장: 명확하도록 목록을 세로로 배치한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-placement-do.png)

권장: 권장: 목록 표시 기호를 그리드에 맞붙인다.

![비권장: 목록 표시 기호를 그리드 거터에 걸치지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-placement-dont.png)

비권장: 비권장: 목록 표시 기호를 그리드 거터에 걸치지 않는다.

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="list-item"></a>

#### 목록 항목

- 목록 안의 개별 항목을 나타낸다.
- 글, 링크, 그 밖의 인라인 요소를 담을 수 있다.
- 긴 콘텐츠는 정렬을 유지하며 여러 줄로 줄바꿈할 수 있다.
- 목록은 단순한 정보를 보여 줘야 한다. 복잡한 데이터에는 [데이터 표](../data-table/guidelines.md#overview)를 대신 고려한다.
- 1수준 목록 항목은 주 구조를 정하고, 2수준(중첩) 목록 항목은 계층이나 하위 범주를 준다.
- 순서 있는 목록 항목은 중요도 순위, 가장 높은 값에서 가장 낮은 값, 가나다·숫자 순처럼 논리적으로 배열한다.
- 문장 구조를 일관되게 유지하여 목록 항목이 문법적으로 대등하게 한다(예: 수동태와 능동태를 섞지 않는다).

<a id="marker"></a>

#### 표시 기호

- 명확하고 일관되도록 표시 기호를 첫 목록 항목의 위쪽에 맞춘다.
- 순서 없는 목록의 1수준 항목은 엔 대시(–)로, 2수준 항목은 사각형으로 표시한다.
- 순서 있는 목록의 1수준 항목은 숫자로, 2수준 항목은 글자로 표시한다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

목록의 글은 표시 기호 아래로 줄바꿈하여 첫 목록 항목의 위쪽 정렬을 유지해야 읽기 쉽다. 잘라 내지 말고 여러 줄로 줄바꿈한다.

![순서 없는 목록과 순서 있는 목록의 글 줄바꿈](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-overflow.png)

_순서 없는 목록과 순서 있는 목록의 글 줄바꿈_

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="unordered-list"></a>

## 순서 없는 목록

순서 없는 목록은 특정 순서 없이 보여 주는 항목 모음이다. 각 목록 항목은 엔 대시로 시작하므로 순서가 없는 콘텐츠에 알맞다.

![UI 안의 순서 없는 목록 변형 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-unordered-in-context.png)

_UI 안의 순서 없는 목록 변형 예시_

<a id="ordered-list"></a>

## 순서 있는 목록

순서 있는 목록은 특정 순서 없이 보여 주는 항목 모음이다. 목록 항목은 위치를 나타내는 숫자로 시작하므로 순서가 있는 콘텐츠에 알맞다.

![UI 안의 순서 있는 목록 변형 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-usage-ordered-in-context.png)

_UI 안의 순서 있는 목록 변형 예시_
