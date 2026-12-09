# Data table — 데이터 표 / 사용 지침 (guidelines)

- 원문: [data-table / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

데이터 표는 데이터를 효율적으로 정리하고 보여 준다. 데이터 표 컴포넌트는 제품 사용자에게 필요한 추가 기능으로 맞춤 구성할 수 있다.

> [AI 라벨이 있는](https://react.carbondesignsystem.com/?path=/docs/components-datatable-withailabel--overview) 데이터 표가 이제 안정 단계다. 이 추가 기능은 컴포넌트의 시각적 모양을 바꾸며, 컴포넌트에 AI가 있으면 AI 설명 가능성 기능을 넣는다. 자세한 내용은 [AI 존재 표시](#ai-presence) 절을 참고한다.

<a id="overview"></a>

## 개요

데이터 표의 기능은 UI에서 데이터를 정리하고 보여 주는 데 알맞다. 열 헤더로 데이터를 오름차순이나 내림차순으로 정렬할 수 있고, 행을 펼쳐 정보를 점진적으로 보여 줄 수 있으며, 행에 단일 행동이나 일괄 행동을 할 수 있다.

데이터 표 도구 막대는 Primary 버튼, 검색, 필터링, 표 표시 설정, 그 밖의 유틸리티를 둘 자리를 준다.

<a id="when-to-use"></a>

### 사용할 때

- 데이터를 정리하고 보여 줄 때
- 사용자가 작업을 마치려고 특정 데이터로 이동해야 할 때
- 사용자의 모든 자원을 보여 줄 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 더 복잡한 데이터 표시나 상호작용이 필요할 때
- 스프레드시트 애플리케이션의 대체물로 쓸 때

<a id="variants"></a>

### 변형

| 변형             | 목적                                                                                                                                                                                                            |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _기본_           | 기본 데이터 표에는 헤더와 표 요소 행만 있다. 행 크기는 다섯 가지다.                                                                                                                                             |
| _선택 기능 포함_ | 선택 변형으로 사용자는 데이터 표의 개별 행을 선택할 수 있다. 선택 방식에는 하나만 고르는 라디오 버튼 방식과 여러 개를 고르는 체크박스 방식이 있다. 사용자는 선택한 항목에 단일 행동이나 일괄 행동을 할 수 있다. |
| _펼침 기능 포함_ | 펼침 변형은 좁은 공간에 많은 데이터를 보여 주도록 돕는다. 사용자는 행 패널을 펼치고 접어 추가 정보를 보여 주거나 숨길 수 있다.                                                                                  |

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![데이터 표 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-anatomy-1.png)

1. **제목과 설명**: 데이터 표 제목과 선택 사항인 설명이 있다.
2. **도구 막대**: 검색과 표 설정을 포함한 데이터 표 전체 제어 요소다.
3. **열 헤더**: 행 헤더의 제목이며 선택 사항으로 정렬 동작이 있다.
4. **표 행**: 여러 유형의 데이터를 보여 주도록 구성할 수 있다. 행은 선택·펼침이 가능하고, 줄무늬(zebra stripe) 배경색을 번갈아 쓰도록 수정할 수 있다.
5. **페이지 매김 표 막대**: 데이터가 너무 많아 한 번에 보여 줄 수 없을 때 사용자가 페이지 단위로 데이터를 이동하게 하는 선택 컴포넌트다.

<a id="sizing"></a>

### 크기 지정

<a id="header-and-row-height"></a>

#### 헤더와 행 높이

데이터 표의 헤더와 행 높이는 다섯 가지다. extra small, small, medium, large, extra large이다. 정렬과 시각적 조화를 유지하도록 레이아웃 전체에서 컴포넌트 크기를 일관되게 쓴다.

| 크기             | 높이(px/rem) | 사용 사례                                                                             |
| ---------------- | ------------ | ------------------------------------------------------------------------------------- |
| Extra small (xs) | 24 / 1.5     | 좁은 공간에 정보를 최대한 담는 것이 우선인 매우 조밀한 레이아웃에 쓴다.               |
| Small (sm)       | 32 / 2       | 읽기와 상호작용의 편안함을 유지하면서 컴포넌트 높이를 줄여야 하는 압축된 화면에 쓴다. |
| Medium (md)      | 40 / 2.5     | 기본값이며 가장 흔히 쓰는 크기다. 특정 밀도나 간격 요구가 없을 때 쓴다.               |
| Large (lg)       | 48 / 3       | 강조를 키우고 상호작용을 쉽게 하는 것이 중요한 넓은 레이아웃에 쓴다.                  |
| Extra large (xl) | 64 / 4       | 시각적 간격을 더 주고, 훑어보기를 쉽게 하고, 여러 줄 정보가 있는 행을 수용할 때 쓴다. |

![데이터 표 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-usage-size.png)

_데이터 표의 행·헤더 높이: extra small, small, medium, large, extra large_

열 헤더 행 `.cds--data-table thead`는 항상 표의 행 크기와 같아야 한다. extra large 행 높이는 한 행에 내용이 2줄일 것으로 예상될 때만 권장한다.

![권장: 표 행과 헤더 행에 같은 행 높이를 쓴다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-header-size-do-1.png)

권장: 표 행과 헤더 행에 같은 행 높이를 쓴다.

![비권장: 표 행과 헤더 행의 높이를 섞지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-header-size-dont-1.png)

비권장: 표 행과 헤더 행의 높이를 섞지 않는다.

데이터 표의 행 높이와 짝지을 수 있는 높이는 두 가지다. 높은 도구 막대는 large와 extra large 행 높이와만, 작은 도구 막대는 small과 extra small 행 높이와만 짝짓는다.

![데이터 표 도구 막대 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-toolbar-sizes-1.png)

_낮은 데이터 표의 작은 도구 막대와 일반 데이터 표의 높은 도구 막대_

<a id="toolbar-height"></a>

#### 도구 막대 높이

시각적 정렬과 일관성을 유지하도록 도구 막대 높이는 항상 데이터 표의 행 높이와 같아야 한다.

![도구 막대와 데이터 표 컴포넌트의 크기 짝](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/data-table-usage-size-pairings-toolbar.png)

_도구 막대와 데이터 표 컴포넌트의 크기 짝_

<a id="batch-action-bar-height"></a>

#### 일괄 작업 막대 높이

일괄 작업 막대 높이는 항상 데이터 표의 행 높이와 같아야 한다. 유일한 예외로 extra large 데이터 표에는 large 일괄 작업 막대 높이를 쓴다.

![작업 막대와 데이터 표 컴포넌트의 크기 짝](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/data-table-usage-size-pairings-batchactionbar.png)

<a id="pagination-height"></a>

#### 페이지 매김 높이

시각적 정렬과 일관성을 유지하도록 페이지 매김 높이는 항상 데이터 표의 행 높이와 같아야 한다. 유일한 예외로 extra large 데이터 표에는 large 페이지 매김 높이를 쓴다.

![페이지 매김과 데이터 표 컴포넌트의 크기 짝](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-size-pairings-1.png)

_페이지 매김과 데이터 표 컴포넌트의 크기 짝_

<a id="placement"></a>

### 배치

데이터 표는 페이지의 주 콘텐츠 영역에 두고, 데이터를 잘라 내지 않고 보여 줄 공간을 넉넉히 준다. 데이터 표를 데이터 표 안이나, 정보가 비좁거나 잘려야 하는 작은 컨테이너 안에 두지 않는다.

데이터 표는 2x 그리드 지침에서 설명한 세 가지 [거터 모드](../../foundations/2x-grid/guidelines.md#gutter-modes)를 따라 그리드에 둘 수 있다. 데이터 표는 다른 컴포넌트·콘텐츠와 가로 공간을 나눌 수 있지만, 사용자가 조밀한 데이터를 볼 수 있도록 페이지에서 가장 넓은 너비를 주는 것을 고려한다.

이 세 가지 예시는 넓음(기본), 좁음, 압축 거터 모드의 데이터 표를 보여 준다. 글자 정렬과 거터 크기의 차이를 본다.

<a id="wide-gutter-mode"></a>

#### 넓은 거터 모드

넓은 거터 모드가 기본이며 데이터 표와 다른 컴포넌트·콘텐츠 사이에 가장 여유를 준다.

![넓은 그리드의 데이터 표](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-alignment-wide-1.png)

_넓은(기본) 그리드의 데이터 표_

<a id="narrow-gutter-mode"></a>

#### 좁은 거터 모드

좁은 그리드에서 데이터 표를 쓰면 컴포넌트가 거터로 걸쳐, 데이터 표 제목과 페이지의 다른 글 사이에 바람직한 글자 정렬이 생긴다.

![좁은 그리드의 데이터 표](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-alignment-narrow-1.png)

_좁은 그리드의 데이터 표_

<a id="condensed-gutter-mode"></a>

#### 압축 거터 모드

데이터 표를 압축 그리드에서 쓸 수 있지만, 다른 UI 요소와 의도하지 않은 관계가 생기지 않게 주의한다. 혼합 그리드나 다른 배경색을 써서 컴포넌트끼리 섞여 보이지 않게 한다.

![압축 그리드의 데이터 표](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-alignment-condensed-1.png)

_압축 그리드의 데이터 표_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="data-table-title-and-description"></a>

#### 데이터 표 제목과 설명

- 표 제목은 데이터의 공통점과 UI에서의 목적을 사용자에게 분명히 알려야 한다.
- 제목 아래에 설명을 더해 데이터나 출처에 관한 정보를 더 줄 수 있다.
- 데이터 표의 제목과 설명은 [문장형 대소문자](../../foundations/content/README.md)를 쓴다.

<a id="column-titles"></a>

#### 열 제목

- 열 제목은 그 열의 데이터를 설명하는 한두 단어로 한다.
- 열 제목이 너무 길면 글을 두 줄로 줄바꿈하고 나머지 글은 잘라 낸다. 전체 글은 마우스 올림 때 툴팁으로 보여 준다.
- 열 제목은 [문장형 대소문자](../../foundations/content/README.md)를 쓴다.

<a id="primary-button"></a>

#### Primary 버튼

- 주 행동을 쓰는 데이터 표는 [Primary 버튼](../button/guidelines.md) 사용법과 [행동 라벨](../../foundations/content/README.md) 안내를 따른다.

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="variants"></a>

## 변형

<a id="expandable"></a>

### 펼침형

펼침형 데이터 표는 좁은 공간에 많은 데이터를 보여 주도록 돕는다. 펼친 구역은 보조 정보나 조회 시간이 더 필요한 데이터에 쓴다. 펼친 영역의 콘텐츠가 비좁게 느껴지면 사용자를 전용 페이지, 사이드 패널, 데이터 표로 보내 정보를 보고 작업을 마치게 하는 것을 고려한다.

![행 펼침이 있는 데이터 표 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-expand-1.png)

<a id="batch-expansion"></a>

#### 일괄 펼침

적절하면 표 열 헤더에 일괄 펼침 기능을 더해 사용자가 접힌 구역을 모두 한 번에 열게 할 수 있다. 하지만 펼침형 데이터 표 변형에는 모두 펼치기 갈매기형 아이콘이 기본으로 보이지 않는다. 세부 정보를 펼친 구역에 두면 일부 데이터 조회를 필요할 때까지 미루어 사용자의 로딩 시간을 아낀다. 모든 행을 한 번에 펼치면 보통 펼침형 표의 이 장점이 사라진다.

![일괄 펼침이 있는 데이터 표 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-expand-all-1.png)

<a id="selectable"></a>

### 선택형

기본적으로 선택 변형에서 사용자는 데이터 표의 행을 동시에 여러 개 선택할 수 있다. 행을 선택하려면 그 행의 체크박스를 선택해야 한다. 열 헤더의 체크박스를 선택하면 모든 행을 한 번에 선택할 수 있다. 행의 체크박스에는 선택됨과 선택 안 됨 두 상태만 있다. 하지만 열 헤더의 모두 선택 체크박스에는 선택됨, 선택 안 됨, 미확정 세 상태가 있다.

선택한 항목에 적용하는 행동은 기본 [표 도구 막대](#table-toolbar)나 [일괄 작업 모드](#batch-actions)에 있다.

![선택 기능이 있는 데이터 표 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-multi-select-1.png)

<a id="radio-selection"></a>

#### 라디오 선택

데이터 표는 하나만 고르는 라디오 버튼 제어도 지원하며, 사용자는 한 번에 한 행만 선택할 수 있다. 라디오 버튼은 왼쪽 첫 열에 둔다. 선택한 라디오 항목에 적용하는 단일 행동은 흔히 표 도구 막대 영역의 오른쪽에 둔다. 이 행동은 Primary, Ghost, 아이콘 전용 버튼일 수 있다.

![라디오 선택이 있는 데이터 표 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-radio-select.png)

<a id="expandable-selectable"></a>

### 펼침형 + 선택형

데이터 표는 펼침과 선택 기능을 함께 갖도록 구성할 수 있다. 펼침 아이콘은 항상 먼저, 선택 아이콘의 왼쪽에 나타난다.

![펼침과 선택이 있는 데이터 표 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-expandable%2Bselectable-1.png)

<a id="universal-behaviors"></a>

## 공통 동작

<a id="interactions"></a>

### 상호작용

데이터 표의 도구 막대와 행은 다른 Carbon 컴포넌트의 상호작용 관례를 따른다. 데이터 표에는 버튼, 체크박스, 라디오 버튼, 넘침 메뉴, 검색, 펼침 요소가 쓰이며 모두 각 지침대로 동작한다.

<a id="mouse"></a>

#### 마우스

사용자는 해당 버튼이나 컴포넌트를 클릭하여 표의 행동이나 기능을 실행할 수 있다. 각 행동이나 기능에는 고유한 클릭 대상이 있다. 자세한 내용은 [접근성](accessibility.md) 탭을 참고한다.

![데이터 표 대상 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-target-1.png)

_데이터 표 마우스 상호작용의 대상 영역 강조_

<a id="hover"></a>

#### 마우스 올림

데이터 표의 행 마우스 올림 상태는 항상 켜 둔다. 행이 대화형이 아니어도 사용자가 행의 데이터 열을 눈으로 훑는 데 도움이 된다.

![데이터 표 행 마우스 올림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-hover-1.png)

<a id="pagination"></a>

### 페이지 매김

페이지 매김은 데이터 표를 여러 페이지로 나눈다. 단순 페이지 매김은 현재 보이는 페이지를 나타내고 이전·다음 페이지로 가는 제어를 준다. 고급 페이지 매김에는 페이지당 항목 수를 바꾸고 특정 페이지 번호로 이동하는 선택지가 함께 있다. 페이지 매김 컴포넌트는 항상 데이터 표 아래에 둔다. 자세한 내용은 [페이지 매김](../pagination/guidelines.md) 컴포넌트를 참고한다.

![데이터 표 페이지 매김](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-pagination-1.png)

_단순(위)과 고급(아래) 페이지 매김 구성_

<a id="table-toolbar"></a>

### 표 도구 막대

표 도구 막대는 표 설정, 복잡한 필터, 내보내기, 표 데이터 편집 같은 표 전체 행동에만 쓴다. 도구 막대의 행동에는 Primary, Ghost, 아이콘 전용 버튼을 쓸 수 있다. 표 도구 막대에는 행동을 다섯 개까지 넣는다. 더 많은 행동은 넘침 메뉴, 콤보 버튼, 비슷한 컴포넌트로 제공한다.

![데이터 표 도구 막대](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-toolbar-1.png)

<a id="searching"></a>

### 검색

<a id="collapsed-search"></a>

#### 접힌 검색

데이터 표 도구 막대의 아이콘 버튼으로 검색 필드를 열 수 있다. 기본적으로 검색은 [능동 검색](../../patterns/search.md#active-search) 패턴을 따른다. 검색은 기본적으로 닫혀 있고 표 제목 아래에 둔다.

![데이터 표 접힌 검색](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable_search-928x618.gif)

![데이터 표 검색](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/data-table-usage-search-1.png)

<a id="open-search"></a>

#### 열린 검색

데이터 표에 검색 필드가 항상 열려 있을 수도 있다. 필드는 표 제목 아래 왼쪽에 두고, 오른쪽의 행동과 만날 때까지 늘어난다.

![데이터 표 검색](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-search-2-b-1.png)

<a id="sorting"></a>

### 정렬

열은 오름차순이나 내림차순으로 정렬할 수 있다. 정렬 제어는 열 헤더에 있고, 마우스 올림 때와 열이 정렬되었을 때 화살표 아이콘으로 표시된다.

정렬 가능한 데이터 표에는 세 상태가 있다. 정렬 안 됨(`arrows`), 오름차순(`arrow--up`), 내림차순(`arrow--down`)이다. 아이콘은 현재 정렬 상태를 나타내며 정렬을 실행했을 때만 보인다. 정렬된 열에만 아이콘이 보이고, 정렬 안 됨 아이콘은 마우스 올림 때만 보인다. 정렬 데모는 Carbon의 [React Storybook](https://react.carbondesignsystem.com/?path=/story/components-datatable-sorting--default)에서 볼 수 있다.

![정렬하지 않은 데이터 표](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-sorting-1.png)

<a id="batch-actions"></a>

### 일괄 작업

사용자는 표의 항목 하나 이상에 일괄 작업을 할 수 있다. 표에서 항목을 선택하면 표 위에 일괄 작업 막대가 나타나, 선택한 모든 항목에 적용할 수 있는 행동 묶음을 보여 준다. 이 기능은 여러 표 항목에 같은 인라인 행동을 되풀이하는 것보다 사용자의 효율을 높일 수 있다. 일괄 모드가 켜져 있으면 행의 단일 행동 아이콘과 넘침 메뉴는 비활성화한다.

일괄 작업 모드를 끝내려면 사용자는 막대 맨 오른쪽의 취소 버튼을 누르거나 모든 항목의 선택을 해제한다.

![여러 항목을 선택한 데이터 표](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-batch-action-1.png)

<a id="inline-actions"></a>

### 인라인 행동

인라인 행동은 특정 표 행에 할 수 있는 기능이다. 각 행에는 그 행에만 관련된 행동이 있는 [넘침 메뉴](../menu-buttons/guidelines.md#overflow-menu)가 함께 있다.

넘침 메뉴의 선택지가 세 개 미만이면 행동을 아이콘 버튼으로 행 안에 그대로 둔다. 이렇게 하면 클릭이 하나 줄고 사용 가능한 행동을 한눈에 볼 수 있다.

![데이터 표 인라인 행동](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-inline-actions-1.png)

<a id="overflow-menu"></a>

### 넘침 메뉴

기본적으로 넘침 메뉴 아이콘은 각 행에 항상 보인다. 넘침 메뉴가 항상 보이면 표 행에 행동을 할 수 있다는 신호가 된다. 또는 제품 팀이 `overflowMenuOnHover` 속성으로 마우스 올림과 포커스 때만 넘침 메뉴를 보여 주어, 모든 행에 넘침 메뉴가 있어 생기는 시각적 복잡함을 줄일 수 있다.

모바일과 터치 기기에서는 데이터 표가 사용자 에이전트의 마우스 올림 지원 여부를 감지하여, `overflowMenuOnHover` 속성이 켜져 있어도 넘침 메뉴를 계속 보여 준다.

![항상 보이는 넘침 메뉴(왼쪽), 마우스 올림 때 보이는 넘침 메뉴(오른쪽)](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-persistent-hover-1.png)

_항상 보이는 넘침 메뉴(왼쪽), 마우스 올림 때 보이는 넘침 메뉴(오른쪽)_

<a id="loading"></a>

### 로딩

정보를 보여 주는 데 로딩 시간이 더 걸릴 것으로 예상되면 스피너 대신 스켈레톤 상태를 쓴다.

![데이터 표 스켈레톤](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-skeleton-1.png)

_스켈레톤 상태로 모든 행 펼치기_

<a id="modifiers"></a>

## 수정 옵션

<a id="alternating-row-color"></a>

### 번갈아 쓰는 행 색

데이터 표는 줄무늬 수정자로 표 행의 색을 번갈아 칠해 사용자가 가로 정보를 쉽게 훑게 할 수 있다.

![줄무늬가 있는 데이터 표](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-zebra-1.png)

<a id="ai-presence"></a>

## AI 존재 표시

데이터 표에는 표에 AI가 있을 때 AI 시각 스타일을 적용하는 수정 옵션이 있다. 데이터 표의 AI 변형은 일반 변형과 똑같이 작동하며 AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다. 데이터 표 안에서 AI 라벨의 위치는 데이터의 어느 부분을 AI가 생성했는지에 따라 다르다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

<a id="entire-table"></a>

### 표 전체

데이터 표 전체에 AI 스타일을 적용하면 데이터 표의 모든 부분에 AI가 있음을 사용자에게 알린다.

![AI가 생성한 데이터 표 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-ai-presence-datatable-1.png)

_AI가 생성한 데이터 표 예시_

<a id="individual-cells"></a>

### 개별 셀

데이터 표의 일부 셀만 AI가 생성한 콘텐츠이면 그 셀 옆에 인라인 AI 라벨을 둔다. 이 셀에는 AI 층 스타일을 적용하지 않는다.

![인라인 AI 라벨로 나타낸, AI가 생성한 데이터 표 셀 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-ai-presence-inline-datatable-2.png)

_인라인 AI 라벨로 나타낸, AI가 생성한 데이터 표 셀 예시_

<a id="rows-and-columns"></a>

### 행과 열

데이터 표의 한 행이나 열에 속한 콘텐츠만 AI가 생성했으면 데이터 표 전체가 아니라 해당 행과 열에만 AI 존재 스타일과 AI 라벨을 적용한다.

![AI가 생성한 데이터 표 열 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-ai-presence-datatable-column-ai-1.png)

_AI가 생성한 데이터 표 열 예시_

**라이트 모드**

![AI가 생성한 데이터 표 행의 라이트 모드 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-ai-presence-datatable-row-ai-l-2.png)

**다크 모드**

![AI가 생성한 데이터 표 행의 다크 모드 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-ai-presence-datatable-row-ai-d-1.png)

<a id="related"></a>

## 관련 컴포넌트

<a id="similar-components"></a>

### 비슷한 컴포넌트

다음 컴포넌트도 데이터를 정리하고 탐색하는 방법이다.

- [아코디언](../accordion/guidelines.md)
- [목록](../list/guidelines.md)
- [페이지 매김](../pagination/guidelines.md)
- [구조화 목록](../structured-list/guidelines.md)
