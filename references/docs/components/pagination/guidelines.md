# Pagination — 페이지 매김 / 사용 지침 (guidelines)

- 원문: [pagination / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/pagination/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

페이지 매김은 콘텐츠나 데이터를 여러 페이지로 나누고, 다음 페이지나 이전 페이지로 이동하는 제어를 제공한다.

<a id="overview"></a>

## 개요

페이지 매김은 많은 콘텐츠를 여러 페이지로 정리하고 나누며, 사용자가 페이지마다 볼 콘텐츠 양을 제어하게 한다. 페이지 매김은 데이터 표와 함께 쓰거나 페이지에서 쓸 수 있다.

![맥락 속 페이지 매김 사용 개요](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-overview-in-context-1.png)

_UI 안의 페이지 매김 컴포넌트 예시_

<a id="when-to-use"></a>

### 사용할 때

- 사용 가능한 데이터를 한 번에, 또는 스크롤 화면으로 불러오는 데 상당한 시간이 걸릴 수 있을 때
- 한 페이지나 컴포넌트 화면 하나에 보여 주기에 데이터가 너무 많을 때
- 사용자가 많은 데이터를 더 쉽게 볼 수 있게 할 때
- 페이지 공간을 최적화할 때
- 사용자가 많은 정보를 보는 방식을 더 잘 제어하게 할 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 폼 진행처럼 선형 여정을 보여 주는 데 쓰지 않는다. 대신 [진행 막대](../progress-bar/guidelines.md)나 [버튼](../button/guidelines.md) 컴포넌트로 앞뒤로 이동한다.
- 페이지 매김을 불필요하게 쓰지 않는다. 사용성이나 성능을 높이는 데 쓴다.

<a id="variants"></a>

### 변형

| 변형                                | 사용법                                                                                            |
| ----------------------------------- | ------------------------------------------------------------------------------------------------- |
| [페이지 매김](#pagination)          | 페이지 매김 변형은 보통 데이터 표 컴포넌트 아래에 연결하여 많은 데이터를 페이지로 나눈다.         |
| [페이지 매김 탐색](#pagination-nav) | 페이지 매김 탐색 변형은 주로 페이지 위에서 전체 페이지나 페이지의 구역을 페이지로 나누는 데 쓴다. |

<a id="formatting"></a>

## 형식

<a id="anatomy-of-pagination"></a>

### 페이지 매김의 구조

![pagination-usage-anatomy ](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-anatomy-1.png)

_페이지 매김 변형의 구조_

1. **페이지당 항목 수:** 페이지마다 나타나는 현재 항목 수를 보여 준다.
2. **항목 범위:** 현재 항목 범위와 전체 항목 수를 보여 준다.
3. **현재 페이지:** 사용자가 있는 현재 페이지와 전체 페이지 수를 보여 준다.
4. **이전·다음 버튼:** 이전 페이지나 다음 페이지로 이동하는 버튼이다.
5. **컨테이너:** 페이지 매김 컴포넌트 전체를 담는 막대다.

<a id="anatomy-of-pagination-nav"></a>

### 페이지 매김 탐색의 구조

![pagination-usage-anatomy-nav](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-anatomy-nav.png)

_페이지 매김 탐색 변형의 구조_

1. **선택 안 된 페이지 버튼:** 사용자가 골라 볼 수 있는 페이지다.
2. **선택된 페이지 버튼:** 사용자가 보고 있는 현재 페이지다.
3. **넘침 버튼:** 이동할 수 있지만 현재 화면 크기 때문에 컴포넌트에 바로 보여 줄 수 없는 페이지를 담는다.
4. **이전·다음 버튼:** 이전 페이지나 다음 페이지로 이동하는 버튼이다.
5. **컨테이너:** 페이지 매김 컴포넌트 전체를 담는 컨테이너다.

<a id="sizing"></a>

### 크기 지정

<a id="pagination"></a>

#### 페이지 매김

페이지 매김 컴포넌트 크기는 네 가지다. extra small, small, medium, large이다.

| 크기             | 높이(px/rem) | 사용 사례                                                                                                          |
| ---------------- | ------------ | ------------------------------------------------------------------------------------------------------------------ |
| Extra small (xs) | 24 / 1.5     | 좁은 공간에 정보를 최대한 담는 것이 우선인 매우 조밀한 레이아웃에 쓴다.                                            |
| Small (sm)       | 32 / 2       | 공간이 좁을 때 쓴다.                                                                                               |
| Medium (md)      | 40 / 2.5     | 기본 크기이며 가장 흔히 쓰는 크기다. 확실하지 않으면 medium 크기를 쓴다.                                           |
| Large (lg)       | 48 / 3       | 쓸 수 있는 공간이 넉넉할 때 쓴다. large 크기는 보통 사용자가 페이지 화면에서 콘텐츠를 검색하는 전역 수준에서 쓴다. |

![페이지 매김 크기: extra small, small, medium, large](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-sizes-1.png)

_페이지 매김 크기: extra small, small, medium, large_

<a id="pagination-nav"></a>

#### 페이지 매김 탐색

페이지 매김 탐색 컴포넌트 크기는 세 가지다. small, medium, large이다.

| 크기        | 높이(px/rem) | 사용 사례                                                                                                          |
| ----------- | ------------ | ------------------------------------------------------------------------------------------------------------------ |
| Small (sm)  | 32 / 2       | 공간이 좁을 때 쓴다.                                                                                               |
| Medium (md) | 40 / 2.5     | 기본 크기이며 가장 흔히 쓰는 크기다. 확실하지 않으면 medium 크기를 쓴다.                                           |
| Large (lg)  | 48 / 3       | 쓸 수 있는 공간이 넉넉할 때 쓴다. large 크기는 보통 사용자가 페이지 화면에서 콘텐츠를 검색하는 전역 수준에서 쓴다. |

![페이지 매김 탐색 크기: small, medium, large](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-sizes-pagination-nav.png)

_페이지 매김 탐색 크기: small, medium, large_

<a id="data-table-size-pairings"></a>

### 데이터 표와의 크기 짝

연결된 데이터 표 컴포넌트의 행과 같은 높이의 페이지 매김을 쓰기를 권장한다. 페이지 매김에는 extra small과 extra large 크기가 없으므로 두 컴포넌트의 높이가 같지 않은 경우가 있다. extra large 데이터 표 행 높이를 쓰면 large 페이지 매김을 쓴다. extra small 데이터 표 행 높이를 쓰면 small 페이지 매김을 쓴다.

![페이지 매김과 데이터 표 컴포넌트의 크기 짝](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-size-pairings-1.png)

_페이지 매김과 데이터 표 컴포넌트의 크기 짝_

<a id="placement"></a>

### 배치

<a id="placing-pagination-with-data-table"></a>

#### 데이터 표와 페이지 매김 배치

데이터 표와 페이지 매김 변형을 함께 쓰면 페이지 매김은 표 아래에 여백 없이 쌓는다.

![페이지 매김 변형의 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-placement-pagination.png)

_페이지 매김 변형의 배치_

![권장: 페이지 매김 컴포넌트를 데이터 표 아래에 쌓는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-placement-data-table-do.png)

권장: 권장: 페이지 매김 컴포넌트를 데이터 표 아래에 쌓는다.

![비권장: 페이지 매김 컴포넌트를 데이터 표 위에 쌓지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-placement-data-table-dont.png)

비권장: 비권장: 페이지 매김 컴포넌트를 데이터 표 위에 쌓지 않는다.

<a id="placing-pagination-nav-on-a-page"></a>

#### 페이지에 페이지 매김 탐색 배치

페이지에서 페이지 매김 탐색 변형을 쓰면 페이지로 나누는 관련 콘텐츠 아래에 띄워 둔다. 페이지 매김은 위 콘텐츠에 맞추어 오른쪽이나 왼쪽 정렬할 수 있다. 확실하지 않으면 오른쪽 정렬을 고른다.

![페이지 매김 탐색 변형의 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-placement-pagination-nav.png)

_페이지 매김 탐색 변형의 배치_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="label-text"></a>

#### 라벨 글

페이지 매김 컴포넌트의 라벨 글은 간결하고 안내하는 글이어야 한다. 페이지당 항목 수와 페이지 수나 항목 수를 설명한다. 특정 사용 사례에 필요한 경우가 아니면 라벨 글을 바꾸지 않기를 권장한다.

<a id="select-component-option-text"></a>

#### 선택 입력 컴포넌트의 선택지 글

선택 입력 컴포넌트의 선택지 글은 숫자로 보여 주며 페이지당 항목 수와 현재 페이지를 나타낸다. "Items per page" 선택은 숫자 대신 단어로 나타낼 수도 있다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

페이지 매김 탐색 변형에서는 페이지 사이에 줄임표 버튼이 나타나, 줄임표 버튼 메뉴 안에 이동할 페이지가 많다는 것을 나타낸다. 페이지 매김 컴포넌트의 페이지 묶음 처음이나 끝에 줄임표 버튼을 두지 않기를 권장한다.

![페이지 매김 탐색 변형의 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-overflow-pagination-nav.png)

_페이지 매김 탐색 변형에서 넘치는 콘텐츠를 위한 줄임표 버튼 예시_

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="pagination"></a>

## 페이지 매김

페이지 매김 변형은 보통 데이터 표 아래에 붙어 데이터를 페이지로 나누는 막대다.

![페이지 매김의 사용 맥락](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-pagination-in-context.png)

_UI 안의 페이지 매김 변형 예시_

<a id="states"></a>

### 상태

페이지 매김 변형 안에는 선택 입력 컴포넌트와 Ghost 아이콘 버튼 컴포넌트가 들어 있으며 그 상태를 물려받는다. 이 상태에 관한 자세한 내용은 [선택 입력](../select/specifications.md)과 [Ghost 아이콘 버튼](../button/specifications.md) 사양 탭 안내를 참고한다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

- 선택 입력 컴포넌트를 클릭하면 메뉴가 열리고 선택지가 보인다.
- 메뉴를 닫으려면 다른 선택지를 고르거나 메뉴 영역 밖을 클릭한다.
- 이전·다음 버튼을 클릭하면 이전 페이지나 다음 페이지로 이동한다.

<a id="keyboard"></a>

#### 키보드

- 포커스가 있으면 `Space`나 `Up`, `Down` 화살표로 선택 입력 컴포넌트 메뉴가 열리며, 화살표는 값 사이도 돈다.
- `Space`나 `Enter`를 누르면 값을 고르고 메뉴를 닫는다.
- `Esc`를 눌러 메뉴를 닫을 수 있다.
- 이전·다음 Ghost 아이콘 버튼은 `Space`나 `Enter`로 실행한다.

<a id="responsive-behavior"></a>

### 반응형 동작

페이지 매김 변형은 small 브레이크포인트를 제외한 모든 브레이크포인트에서 모든 콘텐츠와 들어 있는 컴포넌트를 유지한다. small 브레이크포인트에서는 선택 입력 컴포넌트가 빠지지만, 전체 항목 수, 보여 주는 항목, 이전·다음 버튼 정보는 남는다.

![페이지 매김 사용의 반응형 동작을 보여 주는 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-responsiveness-pagination.png)

_모든 브레이크포인트와 small 브레이크포인트에서 페이지 매김 변형의 반응형 동작_

<a id="clickable-areas"></a>

### 클릭 영역

페이지 매김 변형 안에는 클릭 영역이 네 곳 있다. 선택 입력 컴포넌트 두 개로 페이지당 항목 수와 페이지 번호를 바꾼다. Ghost 아이콘 버튼 두 개로 이전 페이지나 다음 페이지로 이동한다.

![페이지 매김의 클릭 영역을 보여 주는 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-clickable-areas-pagination.png)

_페이지 매김 변형의 클릭 영역_

<a id="pagination-nav"></a>

## 페이지 매김 탐색

페이지 매김 탐색 변형은 전체 페이지나 페이지의 콘텐츠 구역을 페이지로 나누는 데 가장 흔히 쓴다. 관련 콘텐츠 아래 가까이에 띄워 둔다.

![맥락 속 페이지 매김 탐색을 보여 주는 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-pagination-nav-in-context.png)

_UI 안의 페이지 매김 탐색 변형 예시_

<a id="states"></a>

### 상태

페이지 매김 탐색 변형 안에는 Ghost 아이콘 버튼 컴포넌트와 브레드크럼 넘침 버튼 컴포넌트가 들어 있으며 그 상태를 물려받는다. 이 상태에 관한 자세한 내용은 [선택 입력](../select/specifications.md)과 [브레드크럼 넘침 버튼](../breadcrumb/specifications.md) 사양 탭 안내를 참고한다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

- 번호 버튼을 클릭하면 그 페이지로 이동한다.
- 이전·다음 꺾쇠 버튼을 클릭하면 지금 보는 페이지의 이전 페이지와 다음 페이지로 이동한다.
- 넘침 줄임표 버튼을 클릭하면 이동할 페이지를 고르는 선택 메뉴가 열린다. 메뉴에서 페이지 선택지를 클릭하면 그 페이지로 이동한다.

<a id="keyboard"></a>

#### 키보드

- 아이콘 버튼이 포커스를 받으며, `Up`이나 `Down` 화살표를 눌러 버튼 사이를 이동할 수 있다.
- 페이지 번호 버튼은 `Space`나 `Enter`로 실행한다.
- 이전·다음 버튼은 `Space`나 `Enter`로 실행한다.

<a id="responsive-behavior"></a>

### 반응형 동작

작은 화면에서는 페이지 매김 탐색 변형이 줄임표 버튼을 두어 줄임표 버튼 메뉴 안에 이동할 페이지가 더 있음을 나타낼 수 있다.

![large와 small 브레이크포인트에서 페이지 매김 탐색 변형의 반응형 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-responsive-behavior-pagination-nav.png)

_large와 small 브레이크포인트에서 페이지 매김 탐색 변형의 반응형 동작_

<a id="clickable-areas"></a>

### 클릭 영역

페이지 매김 탐색 변형의 모든 버튼은 클릭할 수 있다. Ghost 아이콘 버튼 두 개는 이전 페이지나 다음 페이지로 이동한다. 나머지 페이지 번호 버튼은 그 페이지로 이동한다.

![페이지 매김 탐색 변형 안의 클릭 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-clickable-areas-pagination-nav.png)

_페이지 매김 탐색 변형 안의 클릭 영역_

<a id="modifiers"></a>

## 수정 옵션

<a id="page-looping"></a>

### 페이지 반복

페이지 매김 탐색 변형에서는 첫 페이지나 마지막 페이지에 이르렀을 때 이전·다음 꺾쇠 버튼을 끄는 대신, 사용 가능한 페이지를 계속 돌도록 하는 옵션을 켤 수 있다.

<a id="page-naming"></a>

### 페이지 이름 표시

기본적으로 선택 입력 컴포넌트의 선택지 글은 숫자로 보여 주며 페이지당 항목 수와 현재 페이지를 나타낸다. 하지만 요구에 더 잘 맞으면 "Items per page" 선택에 숫자 대신 단어를 쓰는 대안도 제공한다.

![페이지 매김 수정 옵션의 페이지 이름 표시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-modifier-page-naming.png)

_선택 입력 컴포넌트 콘텐츠의 숫자와 단어 대안_
