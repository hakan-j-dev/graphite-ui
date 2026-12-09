# Search — 검색 / 사용 지침 (guidelines)

- 원문: [search / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/search/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

검색으로 사용자는 단어나 구를 입력하여 관련 콘텐츠를 찾을 수 있다. 페이지나 메뉴를 거쳐 탐색할 필요를 줄인다.

<a id="overview"></a>

## 개요

검색은 키워드로 웹사이트나 애플리케이션을 탐색하는 방법을 사용자에게 준다. 검색은 콘텐츠를 발견하는 주 수단으로 쓰거나, 사용자가 콘텐츠를 찾도록 돕는 필터로 쓸 수 있다.

<a id="when-to-use"></a>

### 사용할 때

- 복잡하거나 큰 데이터 집합에서 사용자가 데이터를 더 효율적으로 찾도록 도울 때
- 사이트 전체를 검색할 때 전역 수준에서 쓴다.
- 특정 페이지 하나의 콘텐츠를 검색할 때 페이지 수준에서 쓴다.
- [데이터 표](../data-table/guidelines.md) 같은 컴포넌트의 데이터를 검색할 때 컴포넌트 수준에서 쓴다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 데이터가 적거나 제한될 때는 쓰지 않는다.
- 정보가 단순하고 한 화면에서 쉽게 찾을 수 있을 때는 쓰지 않는다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

- **필드:** 사용자가 검색어를 입력하는 곳이다.
- **검색 아이콘:** 검색 필드임을 나타낸다. 돋보기 아이콘은 검색을 나타내는 보편적인 방법이다.
- **필드 글:** 사용자가 입력한 검색 글이다. 사용자가 필드에 입력하기 전에는 자리 표시 글이 보인다.
- **닫기 아이콘:** 사용자가 검색 필드에 입력한 뒤 나타난다. 검색 필드를 지우는 기능을 한다.

**기본**

![기본 검색 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-anatomy-fixed.png)

**유동형**

![유동형 검색 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-anatomy-fluid.png)

<a id="styling"></a>

### 스타일

검색 스타일은 기본형과 유동형 두 가지다. 기능은 같지만 생김새가 달라 쓰는 곳이 달라진다.

| 스타일 | 생김새                                                                            | 사용 사례                                                                                               |
| ------ | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 기본   | 라벨이 표시되지 않는 전통적인 스타일이다.                                         | 컴포넌트 사이에 여백이 필요할 때 쓴다. 예를 들어 기본 검색 스타일은 보통 전역이나 페이지 수준에서 쓴다. |
| 유동형 | 라벨이 검색 필드 안에 있고 사용자 입력 필드 글과 위아래로 쌓이는 대안 스타일이다. | expressive 상황, 유동형 폼, 둘러싸인 공간에서 쓴다.                                                     |

![위쪽은 기본 스타일 입력, 아래쪽은 유동형 스타일 입력이다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-styles.png)

_위쪽은 기본 스타일 입력, 아래쪽은 유동형 스타일 입력이다._

<a id="sizing"></a>

### 크기 지정

<a id="default-input-heights"></a>

#### 기본 입력 높이

검색 크기는 네 가지다. extra small, small, medium, large이다. 정렬과 시각적 조화를 유지하도록 레이아웃 전체에서 컴포넌트 크기를 일관되게 쓴다.

| 크기             | 높이(px/rem) | 사용 사례                                                                                                                                             |
| ---------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Extra small (xs) | 24/ 1.5      | 좁은 공간에 정보를 최대한 담는 것이 우선인 매우 조밀한 레이아웃에 쓴다.                                                                               |
| Small (sm)       | 32 / 2       | 읽기와 상호작용의 편안함을 유지하면서 컴포넌트 높이를 줄여야 하는 압축된 화면에 쓴다.                                                                 |
| Medium (md)      | 40 / 2.5     | 기본값이며 가장 흔히 쓰는 크기다. 특정 밀도나 간격 요구가 없을 때 쓴다.                                                                               |
| Large (lg)       | 48 / 3       | 강조를 키우고 상호작용을 쉽게 하는 것이 중요한 넓은 레이아웃에 쓴다. large 크기는 보통 사용자가 페이지 화면에서 콘텐츠를 검색하는 전역 수준에서 쓴다. |

![기본 검색 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-sizes-fixed-1.png)

_선택 입력 크기: extra small, small, medium, large_

<a id="fluid-input-height"></a>

#### 유동형 입력 높이

입력 높이는 64px 하나뿐이며 기본 입력 높이보다 커 보인다.

![유동형 검색 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-sizes-fluid.png)

_검색의 유동형 입력 높이 크기_

<a id="width"></a>

#### 너비

검색에는 최소·최대 너비가 없다. 맥락에 알맞게 너비를 맞춤 설정할 수 있다.

<a id="placement"></a>

### 배치

검색 컴포넌트는 사용자가 찾을 것으로 기대하는 곳, 그리고 전역 수준, 특정 페이지 수준, 컴포넌트 안 등 맥락에서 쓰는 방식에 알맞은 곳에 둔다.

기본 검색은 그리드에 배치하여 컨테이너를 다른 컴포넌트 컨테이너와 정렬할 수 있다. 사용 사례에 따라 같은 페이지의 다른 걸친 컴포넌트 컨테이너와 정렬하도록 검색을 걸칠 수도 있다.

![권장: 기본 검색 컨테이너를 페이지의 다른 글과 세로로 정렬한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-do-fixed.png)

권장:

![권장: 유동형 검색 컨테이너를 다른 걸친 컴포넌트와 함께 걸친다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-do-fluid.png)

권장:

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="placeholder-text"></a>

#### 자리 표시 글

사용자가 무엇을 검색할 수 있는지 힌트를 주는 유용하고 짧은 글이다. 예를 들어 "Search for networks or devices."다.

<a id="field-text"></a>

#### 필드 글

- 사용자가 검색 결과를 찾으려고 입력한 핵심 단어다.
- 필드 글은 간결하게 하고 찾으려는 결과와 최대한 가깝게 관련짓는다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

검색 컴포넌트에는 네 가지 상태가 있다. 활성, 포커스, 채워짐, 비활성이다.

**기본**

![기본 검색 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-states-fixed.png)

**유동형**

![유동형 검색 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-states-fluid.png)

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

검색 필드 입력을 클릭하여 입력을 시작한다. 입력을 시작하면 닫기 아이콘('x')이 나타나며, 이 아이콘을 클릭하여 입력 필드를 지울 수 있다.

<a id="keyboard"></a>

#### 키보드

`Enter`를 눌러 글을 검색어로 제출하거나 `Esc`를 눌러 검색 필드를 지운다. 입력을 시작하면 닫기 아이콘('x')이 나타나며, `Space`나 `Enter` 키를 눌러 입력 필드를 지울 수 있다.

**기본**

![기본 검색 클릭 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-click-area-fixed.png)

**유동형**

![유동형 검색 클릭 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-click-area-fluid.png)

<a id="related"></a>

## 관련 컴포넌트

컴포넌트

- [Data table](../data-table/guidelines.md)
- [UI 셸 헤더](../ui-shell-header/guidelines.md)

패턴

- [필터링](../../patterns/filtering.md)
- [검색](../../patterns/search.md)
