# Tile — 타일 / 사용 지침 (guidelines)

- 원문: [tile / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/tile/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

타일은 정보, 안내, 다음 단계, 시작하기 자료 등 다양한 콘텐츠를 보여 주는 유연한 컨테이너다.

> [AI 라벨이 있는](https://react.carbondesignsystem.com/?path=/story/components-tile--with-ai-label) 타일은 컴포넌트의 시각적 모양을 바꾸며, 컴포넌트에 AI가 있으면 AI 설명 가능성 기능을 넣는다.

<a id="overview"></a>

## 개요

타일은 다양한 콘텐츠와 중첩 컴포넌트를 담을 수 있고 대화형 기능을 가질 수 있는 컴포넌트다. 타일은 흔히 그룹으로 배치하며, UI 배경과 다른 색이고, 그리드에 반응한다. 타일에는 미리 정한 스타일이 없으며 일부러 유연하게 만들어 제품 팀이 특정 사용 사례에 맞게 타일 콘텐츠를 정할 수 있게 했다.

![UI 안의 타일 컴포넌트 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-overview.png)

_UI 안의 타일 컴포넌트 예시_

###

<a id="tiles-versus-cards"></a>

#### 타일과 카드

타일은 단순하고 기초적이다. 카드는 매우 복잡할 수 있다. 카드는 타일을 바탕으로 만들며 여러 정보 계층 패턴, 여러 행동, 넘침 메뉴, 선택 기능 등이 있다. Carbon에는 카드 패턴이 없지만, 아래 패턴 자산 라이브러리(PAL) 생태계의 여러 카드 패턴으로 연결한다.

- [Productive 카드](#)와 [Expressive 카드](#) (Carbon for IBM Products)
- [대시보드 카드](#) (IBM Sustainability Software Design)
- [카드](https://www.ibm.com/standards/carbon/components/cards) (Carbon for IBM.com)

<a id="when-to-use"></a>

### 사용할 때

타일은 카드와 다른 모듈을 빨리 만들게 하는 재사용 가능한 컴포넌트다. 관련 정보를 유연한 컨테이너로 묶을 때 타일을 쓴다. 타일을 쓰는 흔한 사용 사례는 다음과 같다.

- 관련 정보나 행동의 묶음을 담을 때
- 사용자가 행동하거나 이동하도록 안내할 때
- 단일 선택이나 다중 선택의 선택지를 보여 줄 때
- 많은 콘텐츠를 숨기거나 보여 줄 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

타일은 페이지 배경 층과 같은 평면에 있으며 높이감이 없다. 타일은 꼭 필요한 정보를 정리하며 같은 페이지의 콘텐츠와 시각 계층이 같다.

타일에 그림자를 더하여 보조 정보, 행동, 알림을 보여 주는 데 쓰지 않는다. 대신 높이감이 있고 이 사용 사례에 알맞은 [모달](../modal/guidelines.md#overview), [팝오버](../popover/guidelines.md#overview), [대화 상자](../../patterns/dialogs.md)를 쓴다.

<a id="variants"></a>

### 변형

타일은 기능이 다양하며 네 가지 방식으로 구현한다. 기본, 클릭 가능, 선택 가능, 펼침이다. 이 타일 변형은 더 복잡한 카드 기능을 만들 때 여러 사용 사례를 지원할 만큼 유연하다.

| 변형                                  |     | 목적                                                                                                                     |
| ------------------------------------- | --- | ------------------------------------------------------------------------------------------------------------------------ |
| [기본](guidelines.md#base)            |     | 기능, 요금제, 제공 서비스처럼 개괄적이고 짧으며 소화하기 쉬운 콘텐츠에 쓴다.                                             |
| [클릭 가능](guidelines.md#clickable)  |     | 행동을 유도하거나, 주제에 관한 다른 정보로 이동시키거나 안내하는 데 쓴다. 이 변형에는 사용할 수 있는 기능 플래그가 있다. |
| [선택 가능](guidelines.md#selectable) |     | 요금제 묶음처럼 사용자에게 선택지를 구조화된 방식으로 보여 주는 데 쓴다. 이 변형에는 사용할 수 있는 기능 플래그가 있다.  |
| [펼침](guidelines.md#expandable)      |     | 특정 정보에 집중하도록 많은 콘텐츠를 숨기고 보여 주는 데 쓴다. 이 변형에는 사용할 수 있는 기능 플래그가 있다.            |

<a id="feature-flags"></a>

### 기능 플래그

타일의 클릭 가능, 선택 가능, 펼침 변형에 접근성을 높이는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags#overview)가 추가되었다. 이 플래그는 기능이 아니라 시각적 모양을 바꾼다. 코드별 기능 플래그 정보는 [코드](https://www.carbondesignsystem.com/building-blocks/core/components/tile/code#overview) 탭을 참고한다. 현재 타일 변형은 지원 중단되지 않지만, 앞으로 제품에는 기능 플래그 타일을 쓰기를 권장한다. 다음 주요 릴리스(v12)가 나오면 이 기능 플래그가 컴포넌트의 기본 버전이 된다.

다음은 타일에 적용한 기능 플래그 변경 사항이다.

- 타일의 클릭 가능, 선택 가능, 펼침 변형에 조작할 수 있음을 시각적으로 나타내는 테두리를 더했다.
- 단일 선택 타일 아이콘은 체크 표시 아이콘에서 라디오 버튼 아이콘으로, 다중 선택 타일 아이콘은 체크 표시 아이콘에서 체크박스 아이콘으로 바뀌었다. 이 아이콘은 선택하기 전 마우스 올림 때만이 아니라 활성 상태에서도 나타난다.

**플래그 켬**

![기능 플래그를 켠 대화형 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-feature-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 대화형 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-feature-flag-disabled.png)

<a id="formatting"></a>

## 형식

<a id="sizing"></a>

### 크기 지정

타일 너비는 세 가지 기본 거터 모드에 따라 다르다. **넓음**, **좁음**, **압축**이다. 타일 높이는 [간격 토큰](../../foundations/spacing/overview.md#spacing)을 쓰고 [종횡비](../../foundations/2x-grid/guidelines.md#continuity)를 따르면서 안에 넣는 콘텐츠에 따라 다르다. 최소 타일 높이는 2:1 종횡비다. 콘텐츠가 늘어나면 콘텐츠 영역 안의 구역 사이에 세로 간격을 둔다.

<a id="alignment"></a>

### 정렬

<a id="tile-groups"></a>

#### 타일 그룹

타일 그룹은 관계가 강한 타일을 정렬할 때 유용하다. 타일 그룹은 보통 왼쪽에서 오른쪽으로 가로로 흐르며, 탐색 타일이나 카탈로그 타일처럼 계층적 중요도가 있다.

![넓은 그리드의 타일 예시 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-wide-grid.png)

_넓은 그리드의 타일 예시 이미지_

![좁은 그리드의 타일 예시 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-narrow-grid.png)

_좁은 그리드의 타일 예시 이미지_

![압축 그리드의 타일 예시 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-condensed-grid.png)

_압축 그리드의 타일 예시 이미지_

![tile-usage-group-do.png](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-group-do.png)

권장: 권장: 그룹 안의 타일 변형을 맞춘다.

!["타일을 섞는 비권장 예시"](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-group-dont.png)

비권장: 비권장: 그룹 안에 서로 다른 타일 변형을 섞지 않는다.

<a id="layout"></a>

#### 레이아웃

타일의 기본 레이아웃은 세 가지다. **표준**, **세로 벽돌쌓기**, **가로 벽돌쌓기**다. 표준 레이아웃을 가장 흔히 쓴다.

- 표준 레이아웃에서 타일은 그룹의 다른 모든 타일과 높이와 너비가 같다.
- 세로 벽돌쌓기 레이아웃에서 타일은 높이가 다를 수 있지만 너비는 일정하다.
- 가로 벽돌쌓기 레이아웃에서 타일은 너비가 다를 수 있다. 타일 행마다 높이가 다를 수 있지만, 한 행 안의 타일은 높이가 일정해야 한다.

![타일 레이아웃](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-18.png)

_표준, 세로 벽돌쌓기, 가로 벽돌쌓기 타일 레이아웃 예시_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="tile-text"></a>

#### 타일 글

타일 글은 콘텐츠에 따라 다를 수 있다. 제목 글, 본문 글, 라벨 글로 구성될 수 있으며 대화형 요소를 넣을 수 있다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="base"></a>

## 기본

기본 타일은 기능이나 제공 서비스 같은 정보를 사용자에게 보여 주는 데 쓴다. 기본 타일은 흔히 콘텐츠를 홍보하는 마케팅 페이지나 상호작용이 많은 대시보드에서 볼 수 있다. 이 타일에는 [버튼](../button/guidelines.md#overview)이나 [링크](../link/guidelines.md#overview) 같은 내부 행동 유도(CTA)를 넣을 수 있다.

![기본 타일 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-base.png)

_기본 타일 예시_

<a id="anatomy"></a>

### 구조

![기본 타일의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-base-anatomy.png)

_기본 타일의 구조_

####

1. **컨테이너**: 타일의 모든 콘텐츠를 담는다.
2. **글**: 타일 안의 글이다.
3. **대화형 요소(선택)**: 타일 안의 링크나 버튼 같은 대화형 요소다.

<a id="alignment"></a>

### 정렬

####

기본 타일 안에 대화형 요소를 둘 때는 링크를 타일 왼쪽 아래에 두고, 버튼은 아래쪽에 너비 전체로 늘려 행동 유도 항목임을 나타낸다.

![기본 타일의 권장 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-base-link-do.png)

권장: 권장: 링크를 기본 타일 아래쪽에 왼쪽 정렬한다.

![기본 타일의 권장 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-base-button-do.png)

권장: 권장: 버튼을 기본 타일 아래쪽에 너비 전체로 늘린다.

<a id="states"></a>

### 상태

클릭 가능한 타일에는 **활성**, **마우스 올림**, **포커스**, **비활성** 상태가 있다. 클릭 가능한 타일 상태에 관한 자세한 내용은 [스타일](specifications.md#overview) 탭을 참고한다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

기본 타일은 안에 대화형 요소가 없으면 마우스로 조작할 수 없다. 대화형 요소는 클릭하여 실행할 수 있다.

<a id="keyboard"></a>

#### 키보드

- 기본 타일은 대화형 요소가 없으면 포커스를 받지 않는다.
- `Tab` moves focus forward through interactive elements within base tile in a logical order.
- `Shift` + `Tab` moves focus backward through interactive elements within base tile in a logical order.
- `Enter`는 기본 타일의 대화형 요소를 실행한다.

<a id="clickable-areas"></a>

### 클릭 영역

기본 타일 안에는 클릭할 수 있는 링크나 버튼 같은 대화형 요소를 둘 수 있다.

![대화형 요소가 있는 기본 타일의 클릭 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-base-clickable-areas.png)

_대화형 요소가 있는 기본 타일의 클릭 영역_

<a id="clickable"></a>

## 클릭 가능

클릭 가능한 타일은 사용자를 새 페이지로 보내는 탐색 요소로 쓸 수 있다. 이때 타일 전체가 클릭 가능한 상태다. 접근성 문제 때문에 클릭 가능한 타일에는 별도의 내부 행동 유도를 넣을 수 없지만, 픽토그램, 아이콘, 그림이나 이미지 같은 미디어는 넣을 수 있다.

클릭 가능한 타일에는 사용할 수 있는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags#overview)가 있다.

**플래그 켬**

![기능 플래그를 켠 클릭 가능한 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-clickable-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 클릭 가능한 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-clickable-flag-disabled.png)

<a id="anatomy"></a>

### 구조

![기능 플래그를 켠 클릭 가능한 타일의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-clickable-anatomy.png)

_기능 플래그를 켠 클릭 가능한 타일의 구조_

####

1. **컨테이너**: 타일 안의 모든 콘텐츠를 담는다.
2. **글**: 타일 안의 글이다.
3. **아이콘**: 타일이 탐색용임을 시각적으로 나타내는 아이콘이다.
4. **테두리**: 타일이 대화형임을 시각적으로 나타내는 테두리다.

<a id="alignment"></a>

### 정렬

<a id="icons"></a>

#### 아이콘

클릭 가능한 타일에는 `$icon-interactive` 색상 토큰과 짝지은 화살표 아이콘을 쓴다. 아이콘을 오른쪽 아래에 두어 탐색을 나타낸다. 타일 전체가 이미 클릭 가능하므로 대화형 링크나 버튼처럼 클릭 대상을 여러 개 두어 사용자를 헷갈리게 하지 않는다.

![클릭 가능한 타일의 권장 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-clickable-arrow-do.png)

권장: 권장: 화살표 아이콘만 있을 때 오른쪽 정렬한다.

![클릭 가능한 타일의 권장 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-clickable-arrow-pdf-do-1.png)

권장: 권장: 추가 글이 있을 때 화살표 아이콘을 오른쪽 정렬한다.

![클릭 가능한 타일의 권장 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-clickable-arrow-pictogram-do-1.png)

권장: 권장: 장식 아이콘이나 픽토그램이 있을 때 화살표 아이콘을 오른쪽 정렬한다.

![클릭 가능한 타일의 비권장 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-clickable-link-dont-1.png)

비권장: 비권장: 클릭 가능한 타일에 대화형 링크나 컴포넌트를 넣지 않는다.

<a id="states"></a>

### 상태

클릭 가능한 타일에는 **활성**, **마우스 올림**, **포커스**, **비활성** 상태가 있다. 클릭 가능한 타일 상태에 관한 자세한 내용은 [스타일](specifications.md#overview) 탭을 참고한다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

클릭 가능한 타일은 타일 컨테이너 안 어디를 클릭해도 실행된다.

<a id="keyboard"></a>

#### 키보드

- `Tab` moves focus forward through clickable tiles in a logical order.
- `Shift` + `Tab` moves focus backward through clickable tiles in a logical order.
- `Enter` activates the tile and navigates you to its destination.

<a id="clickable-areas"></a>

### 클릭 영역

클릭 가능한 타일은 타일 컨테이너 어디를 클릭해도 실행할 수 있다.

![기능 플래그를 켠 클릭 가능한 타일의 클릭 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-clickable-clickable-areas.png)

_기능 플래그를 켠 클릭 가능한 타일의 클릭 영역_

<a id="selectable"></a>

## 선택형

선택 가능한 타일은 사용자가 고를 여러 선택지를 보여 주는 데 쓴다. 선택 가능한 타일에는 문서 링크 같은 내부 행동 유도를 넣을 수 있다. 단, 행동 유도에 타일의 클릭 대상과 별도로 고유한 클릭 대상을 준다. 선택 가능한 타일은 단일 선택이나 다중 선택일 수 있다.

선택 가능한 타일에는 사용할 수 있는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags#overview)가 있다.

<a id="single-select"></a>

### 단일 선택

사용자가 타일 그룹에서 타일 하나만 고를 수 있으면 단일 선택 타일을 쓴다.

**플래그 켬**

![기능 플래그를 켠 단일 선택 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-selectable-single-select-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 단일 선택 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-selectable-single-select-flag-disabled.png)

<a id="multi-select"></a>

### 다중 선택

사용자가 타일 그룹에서 타일 여러 개를 고를 수 있으면 다중 선택 타일을 쓴다.

**플래그 켬**

![기능 플래그를 켠 다중 선택 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-selectable-multi-select-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 다중 선택 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-selectable-multi-select-flag-disabled.png)

<a id="anatomy"></a>

### 구조

![기능 플래그가 있는 선택 가능한 타일의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-selectable-anatomy.png)

_기능 플래그를 켠 선택 가능한 타일의 구조_

####

1. **컨테이너**: 타일 안의 모든 콘텐츠를 담는다.
2. **글**: 타일 안의 글이다.
3. **아이콘**: 타일을 선택할 수 있음을 시각적으로 나타내는 라디오나 체크박스 아이콘이다.
4. **테두리**: 타일이 대화형임을 시각적으로 나타내는 테두리다.

<a id="states"></a>

### 상태

선택 가능한 타일에는 **활성**, **마우스 올림**, **선택됨 마우스 올림**, **선택됨**, **포커스**, **비활성** 상태가 있다. 기본 타일 상태에 관한 자세한 내용은 [스타일](specifications.md) 탭을 참고한다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

클릭 가능한 타일은 타일 컨테이너 안 어디를 클릭해도 실행된다.

<a id="keyboard"></a>

#### 키보드

- `Tab` moves focus forward through selectable tiles in a logical order.
- `Shift` + `Tab` moves focus backward through selectable tiles in a logical order.
- `Enter` selects the tile.

<a id="clickable-areas"></a>

### 클릭 영역

![기능 플래그를 켠 선택 가능한 타일의 클릭 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-selectable-clickable-areas.png)

_기능 플래그를 켠 선택 가능한 타일의 클릭 영역_

<a id="expandable"></a>

### 펼침형

펼침 타일은 사용자에게 추가 정보를 보여 주거나 숨기는 데 쓰며, 콘텐츠에 따라 펼치고 접는 방식이 다를 수 있다. 펼침 타일에 대화형 요소가 없으면 타일 어디를 클릭해도 타일이 펼쳐지고 접힌다. 펼침 타일에 대화형 요소가 있으면 갈매기형 아이콘 버튼이 타일을 펼치고 접는다.

펼침 타일에는 사용할 수 있는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags#overview)가 있다.

<a id="without-interactive-elements"></a>

### 대화형 요소가 없을 때

대화형 요소가 없으면 컨테이너 펼침 기능으로 타일을 펼치고 접는다.

**플래그 켬**

![기능 플래그를 켠, 대화형 요소가 없는 펼침 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-expandable-non-interactive-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈, 대화형 요소가 없는 펼침 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-expandable-non-interactive-flag-disabled.png)

<a id="with-interactive-elements"></a>

### 대화형 요소가 있을 때

대화형 요소를 넣을 때는 버튼 펼침 기능으로 타일을 펼치고 접는다.

**플래그 켬**

![기능 플래그를 켠, 대화형 요소가 있는 펼침 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-expandable-interactive-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈, 대화형 요소가 있는 펼침 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-expandable-interactive-flag-disabled.png)

<a id="anatomy"></a>

### 구조

![기능 플래그를 켠 펼침 타일의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-expandable-anatomy.png)

_기능 플래그를 켠 펼침 타일의 구조_

####

1. **컨테이너**: 타일 안의 모든 콘텐츠를 담는다.
2. **글**: 타일 안의 글이다.
3. **대화형 요소(선택)**: 타일 안에 둔 링크나 버튼 같은 대화형 요소다.
4. **아이콘**: 타일을 펼칠 수 있음을 시각적으로 나타내는 아이콘이다.
5. **테두리**: 타일이 대화형임을 시각적으로 나타내는 테두리다.

<a id="states"></a>

### 상태

펼침 타일에는 **활성**, **마우스 올림**, **포커스**, **비활성** 상태가 있다. 펼침 타일 상태에 관한 자세한 내용은 [스타일](specifications.md) 탭을 참고한다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

- 대화형 요소가 없을 때: 타일 컨테이너 안 어디를 클릭해도 타일이 펼쳐진다.
- 대화형 요소가 있을 때: 타일 오른쪽 아래의 버튼을 클릭하면 타일이 펼쳐진다.

<a id="keyboard"></a>

#### 키보드

- `Tab`은 타일 사이에서 포커스를 앞으로 옮긴다. 대화형 요소가 있으면 `Tab`은 논리적인 순서로 포커스를 앞으로 옮긴다.
- `Shift` + `Tab`은 타일 사이에서 포커스를 뒤로 옮긴다. 대화형 요소가 있으면 `Tab`은 논리적인 순서로 포커스를 앞으로 옮긴다.
- `Enter` expands and collapses the tile.

<a id="clickable-areas"></a>

### 클릭 영역

펼침 타일에 대화형 요소가 없으면 타일 컨테이너 어디를 클릭해도 펼치거나 접을 수 있다. 펼침 타일에 대화형 요소가 있으면 오른쪽 아래 모서리의 버튼을 클릭하여 펼치거나 접을 수 있다. 타일 안의 대화형 요소도 클릭할 수 있으며 고유한 클릭 대상이 있다.

![기능 플래그를 켠 펼침 타일의 클릭 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-expandable-clickable-areas.png)

_기능 플래그를 켠 펼침 타일의 클릭 영역_

<a id="ai-presence"></a>

## AI 존재 표시

타일에는 컨테이너에 AI 라벨이 있을 때 AI 시각 스타일을 적용하는 수정 옵션이 있다. AI 변형은 일반 버전과 똑같이 작동하며 AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

![AI 존재 표시와 기능 플래그를 켠 기본, 클릭 가능, 선택 가능한 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-usage-AI-presence.png)

_AI 존재 표시와 기능 플래그를 켠 기본, 클릭 가능, 선택 가능한 타일_

<a id="related"></a>

## 관련 컴포넌트

###

<a id="grid"></a>

#### 그리드

그리드에서 타일을 올바르게 만드는 방법은 Carbon의 [2x 그리드](../../foundations/2x-grid/overview.md)를 참고한다.

<a id="aspect-ratio"></a>

#### 종횡비

종횡비는 타일과 이미지를 만들 때 중요하다. 자세한 안내는 Carbon의 [종횡비](../../foundations/2x-grid/guidelines.md#using-aspect-ratios)와 [구현](../../foundations/2x-grid/code.md#aspect-ratio)을 참고한다.

<a id="buttons"></a>

#### 버튼

확실하지 않으면 타일 안에서 전체 너비 버튼 정렬을 쓴다. 자세한 안내는 Carbon의 [버튼](../button/guidelines.md)을 참고한다.

<a id="link"></a>

#### 링크

링크에는 맥락에 따라 변형이 있다. 자세한 안내는 Carbon의 [링크](../link/guidelines.md)를 참고한다.

<a id="spacing"></a>

#### 간격

간격은 명확하고 기능적인 레이아웃을 만드는 데 도움이 된다. 자세한 안내는 Carbon의 [간격](../../foundations/spacing/overview.md)을 참고한다.
