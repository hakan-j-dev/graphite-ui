# Search — 검색

- 원문: [Search](https://www.carbondesignsystem.com/building-blocks/core/patterns/search)
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

검색은 탐색과 발견의 핵심 패턴이다. 사용자의 기대를 충족하려면 일관되고 예측 가능하며 효과적인 검색 경험을 제공해야 한다.

<a id="overview"></a>

## 개요

검색은 직관적인 발견 방법이다. 사용자는 키워드로 웹사이트나 애플리케이션을 탐색할 수 있다. 대부분의 검색은 넓은 범위에서 시작하며, 필터를 적용하면서 범위가 좁아진다.

어떤 검색 방식을 사용할지는 검색할 데이터 집합의 크기와 제품 안에서 검색이 위치하는 곳에 따라 달라진다.

검색 필드의 배치는 애플리케이션의 구성과 검색 범위에 따라 달라진다. 전역 검색의 배치는 [전역 헤더 패턴](https://www.carbondesignsystem.com/patterns/global-header)을 참고한다. 데이터 테이블 안의 검색 배치는 [데이터 테이블](https://www.carbondesignsystem.com/components/data-table/guidelines#search) 컴포넌트를 참고한다.

<a id="anatomy"></a>

### 구성 요소

![기본 검색의 구성 요소](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/anatomy.png)

기본 검색의 구성 요소.

1. **범위 필터(선택 사항):** 범위 지정 검색을 추가하면 사용자는 웹사이트의 특정 구역이나 콘텐츠 범주로 검색을 제한할 수 있다.
2. **검색 아이콘:** 검색 필드임을 나타낸다. 돋보기 아이콘은 검색을 나타내는 보편적인 방법이다.
3. **플레이스홀더 텍스트:** 검색할 수 있는 대상을 알려 주는 유용하고 짧은 문구다. 예를 들면 “네트워크 또는 장치 검색”이다.
4. **텍스트 입력 필드:** 사용자가 검색어를 입력하는 곳이다.

<a id="types-of-search"></a>

### 검색 유형

<table>
  <tr>
    <th><p>유형</p></th>
    <th><p>사용할 때</p></th>
    <th><p>사용 사례</p></th>
  </tr>
  <tr>
    <td><p><a href="./search.md#basic-search">기본 검색</a></p></td>
    <td><p>사용자가 검색을 실행한 뒤 별도의 결과 페이지로 이동할 때 사용한다.</p></td>
    <td><p>전역 검색 또는 사용자를 별도의 결과 페이지로 이동시키는 모든 검색</p></td>
  </tr>
  <tr>
    <td><p><a href="./search.md#active-search">즉시 검색</a></p></td>
    <td><p>단일 페이지, 웹사이트, 테이블처럼 작은 데이터 집합에 가장 적합하다. 검색어에 대한 지속적인 피드백이 사용자에게 도움이 되고, 서버가 많은 검색 요청을 처리할 수 있을 때 사용한다.</p></td>
    <td><p>데이터베이스를 즉시 검색하여 상위 결과를 결과 패널이나 현재 페이지에 표시한다. 예는 다음과 같다.</p>
<p>– 카탈로그 검색</p>
<p>– 작은 웹사이트 검색</p>
<p>– 테이블 안의 작은 데이터 집합 검색</p>
<p>– 제품 또는 애플리케이션 페이지 안에 포함된 일부 정보 검색</p></td>
  </tr>
  <tr>
    <td><p><a href="./search.md#focused-search">범위 중심 검색</a></p></td>
    <td><p>현재 사용자와 관련된 작업이나 정보에 초점을 맞춰 검색할 때 사용한다. 검색 범위를 좁혀 서버 부하를 제한하면서도, 넓은 범위의 기본 검색 기능을 제공한다.</p></td>
    <td><p>– 할당된 작업</p>
<p>– 제품 카탈로그</p>
<p>– 개인 저장소</p>
<p>– 현재 사용자가 만든 작업</p></td>
  </tr>
</table>

<a id="best-practices"></a>

### 권장 사항

<a id="avoid-dead-ends"></a>

#### 막다른 결과를 피한다

검색 결과가 “결과 없음”이면 다음 행동을 제안한다. 사용자가 원하는 것을 찾도록 추천 항목과 유용한 자료를 제공한다. 검색 결과가 없는 경우의 자세한 내용은 [빈 상태 패턴](https://www.carbondesignsystem.com/patterns/empty-states-pattern)을 참고한다.

<a id="include-a-loading-indicator"></a>

#### 로딩 표시기를 포함한다

검색에 잠깐 이상의 시간이 걸리면 로딩 표시기를 포함한다. 로딩 상태는 빈 상태에 맞추어 구성하고, 검색이 진행 중임을 알리는 유용한 도움말을 제공해야 한다. 복잡하고 많은 자원이 필요한 검색에는 진행 표시줄을 포함한다. 검색이 얼마나 진행되었고 완료까지 대략 얼마나 걸리는지 사용자에게 알린다.

<a id="display-the-number-of-results"></a>

#### 결과 수를 표시한다

결과가 없는 검색을 포함하여 검색 결과 수를 항상 표시한다. 범위 필터를 제공한다면 각 범위 선택 항목의 결과 수도 포함한다.

<a id="dont-include-a-label"></a>

#### 레이블을 추가하지 않는다

검색 필드에 레이블을 추가하지 않는다. 사용자는 검색 필드를 예상하고 이해하므로 레이블이 필요하지 않다. 검색 아이콘과 유용한 플레이스홀더 텍스트로 검색용 필드임을 명확히 나타내야 한다.

![유용한 플레이스홀더 텍스트와 검색 아이콘을 제공한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/2_do.png)

유용한 플레이스홀더 텍스트와 검색 아이콘을 제공한다.

![검색 필드에 레이블을 추가하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/2_dont.png)

검색 필드에 레이블을 추가하지 않는다.

<a id="localize-the-search-field"></a>

#### 검색 필드를 현지화한다

오른쪽에서 왼쪽으로 읽는 언어에서는 다음 예처럼 검색 상자의 배치를 뒤집는다.

![왼쪽에서 오른쪽이 아닌 오른쪽에서 왼쪽으로 읽는 언어의 검색 상자 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/do_hebrew.png)

왼쪽에서 오른쪽이 아닌 오른쪽에서 왼쪽으로 읽는 언어의 검색 상자 예.

![검색 아이콘은 여러 언어와 국가에서 인식되고 사용할 수 있다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dont_hebrew.png)

검색 아이콘은 여러 언어와 국가에서 인식되고 사용할 수 있다.

<a id="add-a-scope-filter-to-your-search-field"></a>

#### 검색 필드에 범위 필터를 추가한다

범위 지정 검색은 선택 사항이다. 모든 것을 한 번에 검색하는 전역 검색과 달리, 웹사이트의 특정 구역이나 콘텐츠 범주로 검색을 제한하도록 한다. 한 번에 하나의 범주만 선택할 수 있다. 드롭다운에는 항상 “전체(All)” 또는 “모두(Any)” 옵션을 포함하고, 기본값으로 선택해야 한다. 이 옵션을 선택하면 필드는 [기본 전역 검색](search.md#basic-search)으로 작동한다.

![검색 필드의 범위 필터 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/5-2.png)

검색 필드의 범위 필터 예.

<a id="basic-search"></a>

## 기본 검색

기본 검색은 사용자를 별도의 결과 페이지로 이동시키는 모든 검색을 뜻한다. 이 경우 현재 사용자의 키워드와 일치하는 인기 검색어, 현재 사용자의 최근 검색어, 또는 둘 다 제공한다.

기본 검색은 사용자가 검색을 실행하기 전까지 실제 데이터 집합을 조회하지 않는다.

![기본 검색 필드 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/basic_search.png)

기본 검색 필드 예.

| 사용할 때               |                                                                                                                                                                                           |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 검색 비용이 클 때       | 많은 정보를 검색하면 자원과 비용이 많이 들 수 있다. 특히 여러 사용자가 같은 정보를 동시에 검색할 때 그렇다. 문자를 입력하거나 지울 때마다 검색을 실행하는 방식은 실용적이지 않을 수 있다. |
| 검색이 느릴 때          | 정보의 양이 매우 많으면 즉시 검색이 너무 느려 실용적이지 않을 수 있다. 문자를 입력할 때마다 처리 시간이 길어지면 애플리케이션이나 웹사이트가 반응하지 않는 것처럼 보인다.                 |
| 정보가 익숙하지 않을 때 | 사용자에게 익숙하지 않은 애플리케이션이나 웹사이트를 검색할 때는 전용 검색 결과 페이지가 데이터 구조와 이용 가능한 자원을 이해하는 데 도움이 될 수 있다.                                  |

<a id="behaviors"></a>

### 동작

<a id="recent-search-suggestions"></a>

#### 최근 검색어 추천

사용자가 검색 필드를 클릭하거나 Tab 키로 들어가면 최근 검색어, 인기 검색어, 또는 둘 다 포함한 메뉴를 표시한다. 사용자가 입력하면 이 메뉴를 검색어에 따른 추천 항목으로 바꾼다.

![최근 검색어 추천 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/6-2.png)

최근 검색어 추천 예.

<a id="type-ahead-suggestions"></a>

#### 입력 중 추천

입력 중 추천은 사용자의 검색 패턴을 지속적으로 분석한 결과로 생성하며, 서버에 주는 부하는 적다. 사용자는 검색을 실행하지 않고도 결과를 미리 보거나, 추가 검색어를 추천받거나, 찾는 대상을 더 구체적으로 좁힐 수 있다.

입력 중 추천은 사용자가 검색 필드에 입력하기 시작하면 바로 나타난다.

![입력 중 추천 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/7-1.png)

입력 중 추천 예.

<a id="results-page"></a>

#### 결과 페이지

사용자가 검색을 실행하면 별도의 결과 페이지로 이동한다. 이 페이지에서 사용자는 필터를 선택하여 검색 결과를 좁힐 수 있어야 한다. 검색 전에 필터를 제공하려면 범위 필터 추가를 고려한다.

결과 페이지의 디자인은 제품의 요구에 크게 좌우된다. 검색 결과 페이지의 더 구체적인 디자인 지침은 향후 패턴 지침에서 다룰 예정이다.

<a id="active-search"></a>

## 즉시 검색

즉시 검색은 애플리케이션이나 데이터 집합을 빠르게 검색하는 방법이다. 문자를 입력할 때마다 검색을 실행하고, 검색 필드 바로 아래에 결과를 표시한다. 키워드로 데이터 집합을 필터링하는 방식으로 생각할 수 있다.

즉시 검색은 검색 필드, 검색 아이콘, 지우기 또는 취소 버튼 역할의 X로 구성한다. 검색을 즉시 실행하고 결과 페이지로 이동하지 않으므로 검색 또는 이동 버튼은 없다.

![즉시 검색 필드 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/active_search.png)

즉시 검색 필드 예.

| 사용할 때                          |                                                                                                                                                                                                          |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 데이터가 적을 때                   | 즉시 검색은 작은 웹사이트나 데이터가 적은 데이터 테이블처럼 정확한 결과를 반환할 가능성이 높은 경우에 사용해야 한다. 제품 카탈로그나 자료실 같은 항목 목록을 살펴볼 때도 사용할 수 있다.                 |
| 사용자가 찾을 대상을 알 때         | 사용자에게 익숙한 웹사이트나 애플리케이션에서는 존재하는 것으로 알고 있는 자원을 찾기 위해 검색할 가능성이 높다. 검색 결과 패널에 결과를 바로 표시하면 사용자가 페이지나 자원으로 곧바로 이동할 수 있다. |
| 페이지 안의 카탈로그를 필터링할 때 | 제품이 페이지에서 카탈로그를 제공한다면 즉시 검색으로 검색어에 따라 선택지를 좁힐 수 있다.                                                                                                               |

<a id="behaviors-2"></a>

### 동작

<a id="search-field"></a>

#### 검색 필드

즉시 검색의 플레이스홀더는 기본 검색보다 구체적이어야 한다. 사용자가 검색 필드에 입력하기 전까지 계속 보여야 한다. 결과 패널에 “모든 결과 보기” 항목을 추가할 수도 있다. 이 항목을 클릭하면 [기본 검색](search.md#basic-search)처럼 작동한다.

카탈로그나 자료실에서 즉시 검색을 사용한다면 사용자가 입력하는 동안 페이지의 결과를 좁힌다.

![URL을 사용한 가져오기 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Example%20of%20importing%20with%20a%20URL1.png)

즉시 검색 필드 예.

<a id="presenting-results"></a>

#### 결과 표시

즉시 검색은 현재 위치에서 더 빠르게 검색하도록 하는 방식이다. 사용자는 결과 패널에서 원하는 것을 찾을 수 있어야 한다. 현재 사용자의 최근 검색어를 검색 필드 아래 패널에 표시한다. 사용자가 입력을 시작하면 일치하는 검색 결과로 바꾼다.

제공 항목 카탈로그처럼 전체 페이지에 표시하는 작은 정보 집합에도 즉시 검색을 구현할 수 있다. 검색을 실행하기 전에는 모든 항목을 보여야 한다. 사용자가 입력을 시작하면 검색어와 일치하는 항목만 표시한다.

<a id="focused-search"></a>

## 범위 중심 검색

범위 중심 검색은 기본 검색과 즉시 검색을 결합한 방식이다. 현재 페이지, 제품 또는 범위 안의 결과를 [즉시 표시](search.md#active-search)한다. 결과 아래에는 범위를 넓혀 이용 가능한 모든 데이터를 검색하는 옵션을 제공한다.

범위 중심 검색은 카탈로그나 제품군에 속한 특정 도구를 사용하는 사용자에게 적합하다.

![결과 패널이 있는 범위 중심 검색 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/focused_search_full.png)

결과 패널이 있는 범위 중심 검색 예.

| 사용할 때                    |                                                                                                                                                                                                                                    |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 제품군 안에서                | 범위 중심 검색은 현재 사용자와 관련된 결과를 즉시 제공할 수 있다. 이 방식은 검색에 필요한 자원을 줄이면서도, 전체 제품 카탈로그나 데이터베이스로 검색 범위를 넓히는 옵션을 제공한다.                                               |
| 폴더 또는 데이터 집합 안에서 | 범위 중심 검색은 폴더나 버킷 안을 검색할 때 적합하다. 사용자가 데이터 구조 안에서 검색 범위를 더 좁히거나 넓힐 수 있기 때문이다. 결과 패널에 필요한 항목이 없다면 검색 필드를 벗어나지 않고도 다른 곳을 검색하도록 선택할 수 있다. |

<a id="behaviors-3"></a>

### 동작

<a id="search-field-2"></a>

#### 검색 필드

범위 중심 검색은 사용자, 범주, 데이터 집합 등 검색의 중심 범위와 관련된 결과를 조회한다. [즉시 검색](search.md#active-search)처럼 패널에 결과를 표시한다. 다만 결과 아래에는 범위를 넓히고 검색 결과를 전체 페이지로 보는 옵션을 추가한다.

![범위 중심 검색 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/11_focused_search.png)

범위 중심 검색 예.

<a id="presenting-results-2"></a>

#### 결과 표시

사용자가 결과 패널에서 하위 범주를 선택하면 필터를 적용한 [기본 검색](search.md#basic-search)처럼 작동한다. 선택한 필터는 사용자가 해제하거나 새 세션을 시작할 때까지 이후 검색에서도 유지해야 한다.

<a id="presenting-results-3"></a>

#### 결과 표시

사용자가 범위 중심 검색 필드를 클릭하거나 Tab 키로 들어가면 현재 사용자의 최근 검색어, 사용자 또는 세션에 맞는 추천 항목, 또는 둘 다 포함한 메뉴가 나타난다. 사용자가 입력을 시작하면 추천 항목은 사라지고, 문자를 입력할 때마다 결과를 좁힌다.

즉시 검색 결과를 범주별로 묶고 각 범주에 “전체 보기” 옵션을 제공할 수도 있다. 정보가 어디에 있는지 모른 채 비슷한 여러 데이터 집합을 검색하는 사용자에게 적합하다. 사용자가 데이터의 위치를 알 가능성이 높다면 범위 필터를 제공한다.

범위 중심 검색이 성공하면 사용자를 페이지나 자원으로 바로 이동시킨다. 사용자가 “모든 결과 보기”를 선택하면 결과 페이지를 표시한다. 결과가 없는 검색을 포함하여 검색 결과 수를 항상 표시한다.

<a id="accessibility"></a>

## 접근성

<a id="search"></a>

### 검색

사용자는 `Tab` 키로 검색 상자의 입력 필드에 들어가 입력을 시작하고, `Enter` 키로 검색을 실행할 수 있어야 한다.

범위 드롭다운이나 입력 중 추천을 사용한다면 이 항목도 키보드로 탐색할 수 있어야 한다. 범위 선택에서는 `Tab` 키로 드롭다운을 선택하고 `Arrow` 키로 열어 메뉴를 이동할 수 있어야 한다. `Enter` 키로 드롭다운 항목을 선택하면 검색 상자의 입력 필드로 이동해야 한다.

입력 중 추천에서는 `Arrow` 키로 표시된 추천 항목을 이동하고, `Enter` 키로 추천 항목을 선택할 수 있어야 한다. `Esc` 키로 아무것도 선택하지 않고 추천 메뉴를 나갈 수 있어야 한다.

<a id="faceted-filtering"></a>

### 패싯 필터링

사용자는 `Tab` 키로 필터 패널에 들어가 여러 그룹을 이동할 수 있어야 한다. `Enter` 키를 누르면 선택 위치가 그룹 안의 패싯으로 이동하고, `Arrow` 키로 패싯 사이를 이동할 수 있어야 한다. 패싯에 포커스가 있을 때 `Enter` 키를 누르면 해당 패싯의 선택 또는 선택 해제를 전환해야 한다.

패싯을 선택하거나 해제한 뒤 콘텐츠를 다시 불러오는 동안 포커스를 유지해야 한다. 그래야 사용자가 목록 아래로 이동할 때마다 `Tab` 키로 모든 항목을 다시 거치지 않아도 된다.

<a id="related"></a>

## 관련 항목

<a id="components"></a>

### 컴포넌트

- [체크박스](https://www.carbondesignsystem.com/components/checkbox/guidelines)
- [날짜 선택기](https://www.carbondesignsystem.com/components/date-picker/guidelines)
- [모달](https://www.carbondesignsystem.com/components/modal/guidelines)
- [페이지 나누기](https://www.carbondesignsystem.com/components/pagination/guidelines)
- [검색](https://www.carbondesignsystem.com/components/search/guidelines)
- [선택 필드](https://www.carbondesignsystem.com/components/button/guidelines#icon-usage)
- [텍스트 입력](https://www.carbondesignsystem.com/components/text-input/guidelines)
- [UI 셸](https://www.carbondesignsystem.com/components/ui-shell-header/guidelines)

<a id="patterns"></a>

### 패턴

- [빈 상태](https://www.carbondesignsystem.com/patterns/empty-states-pattern)
- [필터링](https://www.carbondesignsystem.com/patterns/filtering)

<a id="references"></a>

## 참고 자료

- Apple Human Interface Guidelines, [검색 필드](https://developer.apple.com/design/human-interface-guidelines/macos/fields-and-labels/search-fields/) (2019)
- Nick Babich, [검색 결과의 권장 사항](https://uxplanet.org/best-practices-for-search-results-1bbed9d7a311) (2017)
- Think with Google, [앱 내 검색](https://www.thinkwithgoogle.com/marketing-resources/experience-design/chapter-2-in-app-search/) (2016)

<a id="feedback"></a>

## 피드백

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 피드백, 질문, 기능 요청 또는 그 밖의 의견을 남겨 개선에 참여할 수 있다.
