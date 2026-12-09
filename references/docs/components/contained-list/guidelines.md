# Contained list — 포함 목록 / 사용 지침 (guidelines)

- 원문: [contained-list / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/contained-list/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

포함 목록은 비슷하거나 관련된 콘텐츠를 묶으며 읽기 전용 정보나 대화형 정보를 담을 수 있다.

<a id="overview"></a>

## 개요

포함 목록은 흔히 카드, 사이드바, 펼침 상황 같은 컨테이너 안에서 쓴다. 이 목록에는 정보 헤더 열 하나와 목록 항목 행 여러 개가 있다. 포함 목록은 UI의 좁은 공간 안에서 관련 콘텐츠를 정리하고, 인라인 행동과 대화형 요소를 넣게 한다.

![포함 목록 변형](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-31.png)

_포함 목록 변형_

<a id="when-to-use"></a>

### 사용할 때

- 페이지의 좁은 공간이나 펼침 상황에서 쓴다.
- 목록에 대화형 요소나 인라인 행동을 넣을 때 쓴다.
- 같은 콘텐츠 구조를 따르는 항목을 논리적으로 묶을 때 쓴다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 목록 콘텐츠를 한 수준보다 깊게 중첩해야 해서 지나치게 복잡하고 길어지면 쓰지 않는다. 이때는 [데이터 표](../data-table/guidelines.md) 컴포넌트를 쓴다.
- 목록에 열 헤더가 여러 개 필요하면 쓰지 않는다. 대신 [구조화 목록](../structured-list/guidelines.md) 컴포넌트를 쓴다.

<a id="variants"></a>

### 변형

| 변형                         | 목적                                                                                      |
| ---------------------------- | ----------------------------------------------------------------------------------------- |
| [페이지 목록](#on-page-list) | 카드나 사이드바처럼 UI의 주 영역 같은 지속적인 맥락에 목록을 둘 때 이 변형을 쓴다.        |
| [펼침 목록](#disclosed-list) | 그림자나 테두리로 띄운 팝오버나 층처럼 임시 맥락 안에서 목록을 보여 줄 때 이 변형을 쓴다. |

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

포함 목록은 목록 헤더 영역, 목록 제목, 목록 항목 행, 선택 사항인 대화형 요소로 구성된다.

![포함 목록 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-17.png)

- **목록 헤더 영역:** 뒤따르는 목록 항목을 묶는 영역이다.
- **목록 항목 영역:** 목록 행의 글과 요소를 묶는 영역이다.
- **목록 제목:** 목록 항목 그룹의 설명적인 이름이다.
- **목록 항목:** 목록 항목 행의 콘텐츠다.
- **대화형이 아닌 아이콘(선택):** 목록 항목을 시각적으로 설명하는 장식 아이콘이다.
- **검색 아이콘 버튼(선택):** 포함 목록의 검색이나 필터 기능을 위한 아이콘 버튼이다.
- **대화형 요소(선택):** 헤더나 행의 버튼, 링크, 아이콘, 태그, 토글 같은 대화형 요소다.

<a id="alignment"></a>

### 정렬

포함 목록은 여러 구역을 가질 수 있고 위아래로 쌓을 수 있다. 페이지 목록 여러 개를 쌓을 때는 목록 사이에 16px 안쪽 여백(`$spacing-05`)을 둔다. 펼침 목록 여러 개를 쌓을 때는 사이에 0px 여백으로 맞붙여 쌓는다.

![포함 목록 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-18.png)

_페이지 목록과 펼침 목록의 정렬_

<a id="scrolling"></a>

### 스크롤

포함 목록 헤더 영역은 목록 항목 행이 아래로 스크롤되는 동안 제자리에 고정될 수 있다. 이 기능은 사용 사례에 따라 선택 사항이다.

![포함 목록 스크롤](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-19.png)

_포함 목록 스크롤_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="list-title"></a>

#### 목록 제목

- 목록 제목은 목록 항목 그룹의 설명적인 이름이다.
- 목록 제목은 짧고 명확해야 하며, 한 단어에서 세 단어로 목록 그룹을 설명한다.
- 문장형 대소문자를 쓴다.

<a id="list-item"></a>

#### 목록 항목

- 목록 항목 글은 다를 수 있지만, 같은 포함 목록에서는 행마다 콘텐츠 구조가 비슷해야 한다.
- 목록 항목 글에는 간결한 콘텐츠를 여러 줄 넣을 수 있지만, 긴 정보를 여러 문단으로 넣지 않는다.
- 문장형 대소문자를 쓴다.

<a id="on-page-list"></a>

## 페이지 목록

UI의 일반 페이지에 목록을 둘 때 페이지 목록 변형을 쓴다. 페이지 목록은 보통 카드나 사이드바 같은 좁은 공간에 나타난다. 페이지 목록 스타일에는 고정 정보가 있는 보이는 배경 헤더가 없다. 스크롤 기능이 있으면 헤더가 고정되고, 아래로 스크롤되는 목록 항목 행과 구분되도록 배경 층을 갖는다.

<a id="placement"></a>

### 배치

페이지 목록은 공간을 가장 잘 쓰고 페이지의 다른 글·컴포넌트와 세로 글자 정렬을 맞추도록 들어간 컨테이너의 전체 너비를 차지해야 한다.

![맥락 속 포함 목록 페이지 변형 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-20.png)

_맥락 속 포함 목록 페이지 변형 예시 이미지_

<a id="sizing"></a>

### 크기 지정

페이지 목록의 높이 크기는 네 가지다. extra large(64px), large(48px), medium(40px), small(32px)이다. 기본 크기는 large다.

![페이지 변형의 높이 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-21.png)

_small, medium, large, extra large 크기의 페이지 목록_

목록 헤더 높이는 항상 고정이고, 목록 항목 행 높이는 각 행의 콘텐츠 양에 따라 다를 수 있다. 각 행의 콘텐츠는 유연하지만, 기본적으로 콘텐츠가 한 줄인 목록 항목 행 높이는 extra large, large, small 높이 크기를 따른다.

![페이지 변형의 행 콘텐츠 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-22.png)

_페이지 변형의 행 콘텐츠 크기_

<a id="disclosed-list"></a>

## 펼침 목록

보통 테두리나 그림자로 둘러싼 팝오버나 펼침 같은 임시 맥락 안에 목록을 둘 때 펼침 목록 변형을 쓴다. 펼침 목록 스타일에는 헤더 아래에 배경 층이 있다. 펼침 목록이 주로 나타나는 좁고 스크롤되는 공간에서 자리를 덜 차지하도록 각 헤더는 페이지 목록 스타일보다 높이가 낮다.

<a id="placement"></a>

### 배치

펼침 목록은 공간을 가장 잘 쓰도록 들어간 컨테이너의 전체 너비를 차지해야 한다.

![맥락 속 포함 목록 펼침 변형 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-23.png)

_맥락 속 포함 목록 펼침 변형 예시 이미지_

<a id="sizing"></a>

### 크기 지정

펼침 목록 헤더의 높이는 32px이고 목록 항목 행의 기본 높이는 48px다. 펼침 목록은 흔히 좁고 제한된 곳에 나타나므로 높이를 낮게 유지하면 귀한 공간을 아끼고 세로 스크롤을 줄일 수 있다.

![펼침 변형의 높이 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-24.png)

_펼침 변형의 높이 크기_

페이지 목록 변형과 마찬가지로 목록 헤더 높이는 항상 고정이고, 목록 항목 행 높이는 각 행의 콘텐츠 양에 따라 다를 수 있다. 각 행의 콘텐츠는 유연하지만, 기본적으로 콘텐츠가 한 줄인 목록 항목 행 높이는 48px다.

![펼침 변형의 행 콘텐츠 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-10.png)

_펼침 변형의 행 콘텐츠 크기_

<a id="modifiers"></a>

## 수정 옵션

<a id="inset-row-dividers"></a>

### 들여 쓴 행 구분선

사용 사례에 따라 포함 목록의 행 구분선을 들여 쓸 수 있다. 기본적으로 행 항목에는 끝까지 이어진 행 구분선을 쓴다. 들여 쓴 행 구분선은 보통 행 구분선이 있는 다른 컴포넌트와 가까이 있을 때 써서 구분선끼리 부딪쳐 시각적 긴장이 생기지 않게 한다.

![포함 목록 행 구분선](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-11.png)

_포함 목록 행 구분선_

<a id="clickable-rows"></a>

### 클릭 가능한 행

포함 목록은 선택 기능으로 클릭 가능한 행을 지원한다.

![포함 목록의 클릭 가능한 행](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-12.png)

_포함 목록의 클릭 가능한 행_

<a id="inline-actions"></a>

### 인라인 행동

포함 목록에는 목록의 행 항목을 닫거나 없애는 것 같은 인라인 행동을 넣을 수 있다.

![포함 목록 인라인 행동](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-13.png)

_포함 목록 인라인 행동_

<a id="interactive-elements"></a>

### 대화형 요소

포함 목록의 헤더와 행에는 링크, 아이콘 버튼, 토글 같은 대화형 요소를 둘 수 있다. 포함 목록에는 행 열이 여러 개 있을 수도 있다. 추가 행 열은 그 행의 첫 목록 항목에 관한 세부 정보 역할을 한다. 목록에 행 열이 지나치게 많고 열 헤더가 여러 개 필요하면 데이터 표를 쓰기를 권장한다.

![포함 목록 대화형 요소](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-14.png)

_포함 목록 대화형 요소_

<a id="non-interactive-icons"></a>

### 대화형이 아닌 아이콘

포함 목록의 각 행 글 앞에 대화형이 아닌 아이콘을 두어 목록 항목, 범주, 상태를 시각적으로 설명할 수 있다. 이 아이콘은 장식 요소이며 시각적 목적으로만 쓴다. 상태 표시가 아니면 아이콘은 보통 행 글과 같은 색이어야 한다.

![포함 목록의 대화형이 아닌 아이콘](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-non-interactive-icons-usage-1.png)

_포함 목록의 대화형이 아닌 아이콘_

<a id="search-and-filtering"></a>

### 검색과 필터링

포함 목록에는 검색이나 필터 기능을 넣을 수 있다. 검색이나 필터는 사용 사례에 따라 목록 헤더 영역에서 접히고 펼쳐지거나, 목록 헤더 영역 아래 페이지에 계속 보일 수 있다.

![포함 목록의 검색과 필터링 기능](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-usage-15.png)

_포함 목록의 검색과 필터링 기능_
