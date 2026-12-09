# Filtering — 필터링

- 원문: [Filtering](https://www.carbondesignsystem.com/building-blocks/core/patterns/filtering)
- 원문 갱신일: 2026-08-11
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

필터링은 미리 정의된 속성을 선택하여 항목을 포함하거나 제외함으로써 표시된 데이터 집합을 좁히는 방법이다.

<a id="overview"></a>

## 개요

필터링은 큰 데이터 집합을 다룰 때 화면에 보이는 항목을 줄일 수 있게 한다. 사용자가 찾는 대상을 발견하거나, 특정 조건에서 가능한 선택지를 확인하거나, 많은 선택지 사이에서 결정을 내리는 데 도움이 된다.

<a id="selection-methods"></a>

## 선택 방식

적절한 필터 선택 방식을 사용하면 사용성과 작업 효율을 높일 수 있다. Carbon은 상황에 맞게 선택할 수 있는 여러 방식을 제공한다. 사용자가 보고 있는 데이터, 달성하려는 목표, 데이터를 직관적으로 좁힐 수 있는 방법을 검토한다.

| 선택 방식               | 설명                                                    |
| ----------------------- | ------------------------------------------------------- |
| _단일 선택_             | 하나의 속성만 선택하여 데이터 결과를 변경한다.          |
| _다중 선택_             | 둘 이상의 속성을 선택하여 데이터 결과를 변경할 수 있다. |
| _여러 분류_             | 여러 데이터 분류에 걸쳐 속성을 선택할 수 있다.          |
| _여러 필터를 일괄 적용_ | 여러 필터를 선택한 뒤 별도의 행동으로 필터를 적용한다.  |
| _여러 필터를 즉시 적용_ | 각 필터를 선택할 때마다 데이터를 갱신한다.              |

<a id="single-selection"></a>

### 단일 선택

하나의 속성만 선택하여 데이터 결과를 변경해야 할 때 단일 선택 필터를 사용한다. 내부 동작은 [라디오 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/guidelines#overview)과 같다. 다음과 같은 컨트롤로 제공할 수 있다.

- 기본 Dropdown
- 인라인 Dropdown
- 라디오 버튼 그룹. 독립적으로 배치하거나 메뉴 안에 넣을 수 있다.

![알림을 필터링하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/filter-8.png)

인라인 Dropdown에 단일 선택 필터를 제공한 예시다.

<a id="multiselect"></a>

### 다중 선택

둘 이상의 속성을 선택하여 데이터 결과를 변경할 수 있어야 할 때 다중 선택 필터를 사용한다. 내부 동작은 [Checkbox](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/guidelines)와 같다. 다음과 같은 컨트롤로 제공할 수 있다.

- 다중 선택 Dropdown
- 인라인 다중 선택 Dropdown
- Checkbox 그룹. 독립적으로 배치하거나 메뉴 안에 넣을 수 있다.

![Checkbox 그룹에 다중 선택 필터를 제공한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/filter-2.png)

Checkbox 그룹에 다중 선택 필터를 제공한 예시다.

<a id="selecting-multiple-categories"></a>

### 여러 분류 선택

분류는 같은 주제에 속한 필터 항목의 묶음이다. 예를 들어 ‘크기’는 분류이고 `작음`, `중간`, `큼`, `아주 큼`은 해당 분류의 선택지다. 같은 데이터 집합에 여러 필터 분류를 적용할 수 있다. 크기, 색상, 가격 범위로 함께 필터링하는 경우가 이에 해당한다.

여러 분류를 선택하는 구성은 보통 페이지 왼쪽에 세로로 배치하거나 데이터 집합 위쪽에 가로로 배치한다. 여러 분류를 하나의 메뉴나 Dropdown 안에 넣어서는 안 된다.

![여러 필터 분류의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/filter-3.png)

여러 필터 분류를 제공한 예시다.

<a id="multiple-filters-with-batch-updates"></a>

### 여러 필터를 일괄 적용

선택 과정이 끝난 뒤 모든 필터를 함께 적용할 때 일괄 필터를 사용한다. 사용자가 실행했을 때만 데이터 집합을 한 번 갱신한다. 일반적으로 ‘필터 적용’ 버튼이 실행 계기가 된다.

사용자가 여러 분류에서 조건을 선택하고 이를 판단하는 데 시간이 필요한 경우 일괄 필터가 적합하다. 데이터 응답이 느린 경우에도 좋은 선택이다. 조건을 하나 선택할 때마다 데이터가 다시 불러와질 때까지 기다리는 상황을 피할 수 있다.

![필터를 일괄 적용하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/filter-4.png)

필터를 일괄 적용하는 예시다.

<a id="multiple-filters-with-instant-updates"></a>

### 여러 필터를 즉시 적용

개별 조건을 선택할 때마다 결과를 반환한다. 각 선택이 실행 계기가 되어 실시간으로 데이터를 필터링한다. 한 분류 안에서만 선택하거나 필터를 한 번만 선택할 것으로 예상되는 상황에 적합하다.

<a id="filter-states"></a>

## 필터 상태

각 분류의 필터는 _전체 미선택_ 또는 _전체 선택_ 상태에서 시작해야 한다. 분류가 여러 개이면 분류마다 시작 상태가 달라도 된다. 사용자가 보통 한두 조건만 결과에서 제외하려고 한다면 전체 선택으로 시작한다. 특정 조건과 관련된 결과만 보려고 한다면 전체 미선택으로 시작한다.

![선택된 조건이 없는 필터의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/filter-5.png)

선택된 조건이 없는 필터의 예시다.

필터를 Drawer, Dropdown 또는 메뉴에 숨길 수 있다면 닫힌 상태에서도 필터가 적용되어 있음을 나타내는 표시가 있어야 한다. 최소한 적용된 필터의 개수를 표시하고, 필터 컨테이너를 다시 열지 않고도 필터를 해제할 수 있어야 한다.

![선택된 조건이 있는 필터의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/filter-6.png)

선택된 조건이 있는 필터의 예시다.

<a id="resetting-filters"></a>

## 필터 초기화

분류별로 각 항목을 하나씩 조작하지 않고 적용된 필터를 모두 해제하는 방법을 제공해야 한다. 해제하면 필터는 원래의 기본 시작 상태로 돌아간다.

같은 데이터 집합에 여러 분류를 적용했다면 모든 분류의 필터를 한 번에 해제하는 방법도 제공해야 한다.

![필터 초기화의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/filter-7.png)

<a id="related"></a>

## 관련 문서

<a id="components"></a>

### 컴포넌트

- [Radio button — 라디오 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/guidelines#overview)
- [Dropdown](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines#overview)
- [Checkbox](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/guidelines#overview)
- [Data table — 데이터 테이블](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines#overview)

<a id="patterns"></a>

### 패턴

- [Clear — 비우기](https://www.carbondesignsystem.com/building-blocks/core/patterns/common-actions/tab-1#clear)
- [Notifications — 알림](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications/notifications#overview)
- [Search — 검색](https://www.carbondesignsystem.com/building-blocks/core/patterns/search/search#overview)

<a id="references"></a>

## 참고 자료

- Patternfly, [필터](https://www.patternfly.org/patterns/filters/design-guidelines/), 2019년
- Nick Babich, [검색 결과 설계의 모범 사례](https://uxplanet.org/best-practices-for-search-results-1bbed9d7a311), 2017년
- Think with Google, [앱 내부 검색](https://www.thinkwithgoogle.com/marketing-resources/experience-design/chapter-2-in-app-search/), 2016년

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 의견이나 질문, 기능 요청, 그 밖의 제안을 남겨 이 지침의 개선에 참여할 수 있다.
