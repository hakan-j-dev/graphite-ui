# Menu buttons — 메뉴 버튼 / 사용 지침 (guidelines)

- 원문: [menu-buttons / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/menu-buttons/guidelines)
- 원문 갱신일: 2026-09-28
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

메뉴 버튼, 콤보 버튼, 넘침 메뉴를 포함한 메뉴 버튼류는 대화형 선택지 목록이 있는 메뉴를 연다.

<a id="overview"></a>

## 개요

메뉴 버튼(메뉴 트리거) 변형은 세 가지다. 메뉴 버튼, 콤보 버튼, 넘침 메뉴 버튼이다. 메뉴 버튼은 버튼과 [메뉴](../menu/guidelines.md)로 구성된다. 클릭하여 행동을 실행하거나 메뉴에서 골라 행동을 시작한다.

![메뉴 버튼 개요 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-button-overview.png)

<a id="when-to-use"></a>

### 사용할 때

<a id="hiding-extra-actions-in-limited-screen-space"></a>

#### 좁은 화면 공간에 추가 행동 숨기기

메뉴 버튼, 콤보 버튼, 넘침 메뉴는 선택지를 많이 보여 줘야 하지만 표시할 화면 공간이 부족할 때 유용하다. 덜 자주 쓰거나 고급인 옵션을 사용자가 필요할 때까지 숨겨 주 화면이 선택지로 어수선해지지 않게 한다.

<a id="variants"></a>

### 변형

| 변형                                     | 목적                                                                                            |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [메뉴 버튼](guidelines.md)               | 메뉴 목록의 모든 행동이 같은 중요도일 때 메뉴 버튼을 쓴다. 보통 페이지 헤더에서 쓴다.           |
| [콤보 버튼](guidelines.md#combo-button)  | 화면 공간이 부족하고 행동 중 하나가 특히 중요할 때 콤보 버튼을 쓴다. 보통 페이지 헤더에서 쓴다. |
| [넘침 메뉴](guidelines.md#overflow-menu) | 사용자에게 추가 선택지가 있고 공간 제약이 있을 때 넘침 메뉴를 쓴다. 보통 행이나 카드에서 쓴다.  |

<a id="feature-flags"></a>

### 기능 플래그

메뉴 버튼의 넘침 메뉴 변형에 접근성을 높이는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags)가 추가되었다. 이 플래그는 시각적 모양이 아니라 기능 일부를 바꾼다. 코드별 기능 플래그 정보는 [코드](https://www.carbondesignsystem.com/building-blocks/core/components/menu-buttons/code) 탭을 참고한다. 현재 넘침 메뉴는 지원 중단되지 않지만, 앞으로 제품에는 기능 플래그 넘침 메뉴를 쓰기를 권장한다. 다음 주요 릴리스(v12)가 나오면 이 기능 플래그가 컴포넌트의 기본 버전이 된다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![메뉴 버튼 구조도](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-button-anatomy.png)

1. 메뉴 버튼
   A. Primary 버튼<br>B. 메뉴

2. 콤보 버튼
   A. Primary 버튼<br>B. 메뉴<br>C. 아이콘 버튼

3. 넘침 메뉴
   A. 아이콘 버튼<br>B. 메뉴

<a id="sizing"></a>

### 크기 지정

<a id="height"></a>

#### 높이

메뉴 버튼 크기는 네 가지다. **extra small**, **small**, **medium**, **large**이다. 메뉴 버튼을 쓸 때 메뉴 각 항목의 높이는 사용하는 트리거 버튼과 같은 크기를 따른다. 크기 사양은 [스타일](specifications.md) 탭에서 자세히 본다.

| 크기        | 높이(px / rem) |
| ----------- | -------------- |
| Extra small | 24 / 1.5       |
| Small       | 32 / 2         |
| Medium      | 40 / 2.5       |
| Large       | 48 / 3         |

![콤보 버튼 높이](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-combo-button-height.png)

![권장: 메뉴 버튼과 메뉴의 높이를 맞춘다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-sizing-height-do-1.png)

권장: 권장: 메뉴 버튼과 메뉴의 높이를 맞춘다

![비권장: 메뉴 버튼과 메뉴의 높이를 섞지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-sizing-height-dont-1.png)

비권장: 비권장: 메뉴 버튼과 메뉴의 높이를 섞지 않는다

<a id="width"></a>

#### 너비

기본적으로 [메뉴 버튼](guidelines.md)과 [콤보 버튼](guidelines.md#combo-button)은 [버튼 구조 스타일](../button/specifications.md#structure)을 따르며, 메뉴는 좁아 보이지 않도록 최소 너비 160px를 유지한다.

![메뉴 너비](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-buttons-width.png)

_버튼 라벨과 메뉴 선택지 라벨이 모두 짧을 때의 메뉴 기본 너비_

메뉴 항목 라벨이 길어지면 메뉴 버튼과 콤보 버튼은 크기를 유지하고, 메뉴 컴포넌트는 최대 288px까지 넓어질 수 있다. 반대로 버튼 라벨이 길어지면 메뉴 컴포넌트가 더 좁아 보이면 안 되며, 메뉴 버튼 너비에 맞게 늘어나야 한다.

[유동 너비 기본 버튼](../button/guidelines.md#alignment)을 고르면 메뉴 버튼(또는 콤보 버튼)과 메뉴는 너비가 같아야 한다.

![권장: 메뉴의 최소 너비를 쓴다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-width-do-1.png)

권장: 권장: 최소 너비를 쓴다

![비권장: 다른 요소에 맞추려고 메뉴를 좁히지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-width-dont-1.png)

비권장: 비권장: 다른 요소에 맞추려고 메뉴를 좁히지 않는다

![권장: 메뉴 버튼이나 콤보 버튼 라벨이 길어지면 너비를 맞춘다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-width-do-2.png)

권장: 권장: 메뉴 버튼이나 콤보 버튼 라벨이 길어지면 너비를 맞춘다

![비권장: 메뉴가 메뉴 버튼이나 콤보 버튼보다 짧아 보이게 하지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-width-dont-2.png)

비권장: 비권장: 메뉴가 메뉴 버튼이나 콤보 버튼보다 짧아 보이게 하지 않는다

Ghost 버튼은 [버튼](../button/specifications.md) 스타일만 따른다. Ghost 버튼 너비를 메뉴 너비에 맞게 넓히면, 특히 메뉴 버튼이 닫혀 있을 때 꺾쇠가 연결된 버튼과 떨어져 보이기 때문이다.

![usage-menu-ghost-button-width-do](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-ghost-button-width-do-1.png)

권장: 권장: 모든 경우에 기본 Ghost 버튼을 쓴다

![usage-menu-ghost-button-width-dont](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-ghost-button-width-dont-1.png)

비권장: 비권장: 어떤 경우에도 유동형 Ghost 버튼을 쓰지 않는다

<a id="alignment"></a>

### 정렬

<a id="default"></a>

#### 기본

기본적으로 메뉴가 열리면 콤보 버튼, 메뉴 버튼, 넘침 버튼은 사용 가능한 공간과 레이아웃에 따라 메뉴의 위쪽, 왼쪽이나 오른쪽에 놓인다.

![메뉴 기본 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-alignment-menu-button-default.png)

<a id="alternatives"></a>

#### 대안

또는 사용 가능한 공간과 레이아웃에 따라 열린 메뉴를 연결된 메뉴 버튼 트리거의 아래쪽, 왼쪽이나 오른쪽에 둘 수 있다.

![메뉴 대안 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-alignment-menu-button-alternatives.png)

<a id="placement"></a>

### 배치

<a id="menu-and-combo-buttons"></a>

#### 메뉴 버튼과 콤보 버튼

이 버튼은 서로 다른 여러 행동이 페이지 콘텐츠에 영향을 줄 수 있고 공간이 부족한 페이지 헤더에 알맞다. 페이지 헤더 컴포넌트에서는 작은 화면 크기에서 여러 버튼이 하나의 행동 버튼이 된다. 이 버튼은 행동이 전체 페이지나 페이지의 큰 객체(예: 캔버스 UI, 도표, 데이터 표 전체)에 영향을 줄 때만 쓴다.

![메뉴 버튼 정렬 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-placement-1.png)

<a id="overflow-menu"></a>

#### 넘침 메뉴

표 행이나 카드처럼 행동이 페이지의 작은 부분에 영향을 주면 넘침 메뉴를 쓴다.

![넘침 메뉴 정렬 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-placement-2.png)

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="label"></a>

#### 라벨

버튼의 글 라벨은 사용자가 상호작용할 때 실행되는 행동을 전달하는 데 중요하다. 글 라벨은 버튼 행동을 정확하게 설명하거나, 상호작용하면 가능한 행동 목록이 나타난다는 것을 나타내야 한다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="universal-behaviors"></a>

## 공통 동작

<a id="states"></a>

### 상태

메뉴 버튼의 기본 상태와 상호작용 상태는 버튼 [스타일](../button/specifications.md) 지침을 따른다.

- 콤보 버튼은 Primary 버튼으로만 제공된다.
- 메뉴 버튼의 버튼 유형은 세 가지다. Primary, Tertiary, Ghost이다.
- 넘침 메뉴의 아이콘 버튼은 Ghost 버튼으로 다루며, 아이콘만 보여 주고 정해진 색과 스타일을 따른다.

<a id="interactions"></a>

### 상호작용

<a id="menu-button"></a>

#### 메뉴 버튼

사용자는 다음 방법으로 메뉴를 열 수 있다.

- 메뉴 버튼의 컨테이너 어디든 클릭한다
- 또는 메뉴 버튼으로 탭 이동하여 `Return`이나 `Enter`를 누른다

####

![메뉴 버튼 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-keyboard-menu-button.png)

_메뉴 버튼의 마우스·키보드 상호작용_

<a id="combo-button"></a>

#### 콤보 버튼

사용자는 다음 방법으로 메뉴를 열 수 있다.

- Primary 버튼이나 아이콘 버튼의 컨테이너 어디든 클릭한다. Primary 버튼을 클릭하면 사용자 상호작용에 따라 특정 요소에 적용된다.
- 또는 콤보 버튼으로 탭 이동한다. 먼저 Primary 버튼, 그다음 아이콘 버튼이 포커스를 받는다. 그다음 `Return`이나 `Enter`를 눌러 Primary 버튼의 행동이나 아이콘 버튼 아래 메뉴를 실행한다.

![콤보 버튼 마우스 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-mouse-combo-button.png)

_콤보 버튼의 마우스 상호작용_

####

![콤보 버튼 키보드 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-keyboard-combo-button.png)

_콤보 버튼 키보드 상호작용_

<a id="overflow-menu"></a>

#### 넘침 메뉴

사용자는 다음 방법으로 넘침 메뉴를 열 수 있다.

- 아이콘 버튼의 컨테이너 어디든 클릭한다
- 또는 아이콘 버튼으로 탭 이동하여 `Return`이나 `Enter`를 누른다

![넘침 메뉴 정렬 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-mouse-keyboard-overflow-menu.png)

_넘침 메뉴의 키보드 상호작용_

<a id="menu-button"></a>

## 메뉴 버튼

메뉴 버튼은 같은 중요도의 행동을 묶는다. 메뉴 버튼 안의 아이콘은 고를 선택지가 있음을 시각적으로 전달하도록 항상 꺾쇠여야 한다. 메뉴 버튼을 권장하는 주요 사용 사례는 세 가지다.

- 같은 공통 행동을 가진 객체 묶기
- 공통 라벨과 관련된 행동
- 같은 객체나 페이지에 적용하는 서로 다른 행동

메뉴 버튼의 버튼 유형은 세 가지다. Primary, Tertiary, Ghost이다. 자세한 시각 자료는 [스타일](specifications.md#menu-button-color) 탭을 참고한다.

![메뉴 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-button-1.png)

<a id="best-practices"></a>

### 모범 사례

<a id="grouping-objects-with-the-same-common-action"></a>

#### 같은 공통 행동을 가진 객체 묶기

메뉴 버튼은 행동 하나가 서로 다른 여러 객체에 영향을 줄 때 효과적이다. 특히 사용자가 여러 객체를 Create하거나 Add해야 하고, 그 객체들이 모두 똑같이 관련된 선택지일 때 해당한다.

공유하는 행동을 메뉴 목록에서 되풀이하지 않는다. 불필요하게 어수선해지고 각 선택지가 한눈에 덜 구별된다.

###

![권장: 행동에 대해 구별되는 항목을 넣는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-button-2.png)

권장: 권장: 행동에 대해 구별되는 항목을 넣는다

![비권장: 행동 항목에서 행동을 되풀이하지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-button-3.png)

비권장: 비권장: 행동 항목에서 행동을 되풀이하지 않는다

<a id="actions-associated-with-a-shared-label"></a>

#### 공통 라벨과 관련된 행동

메뉴 버튼의 또 다른 흔한 사용은 공통 라벨과 관련된 행동을 묶는 것이다. 예를 들어 사용자가 행동을 실행하는 방법이 여러 가지이고, 모두 메뉴 버튼 안의 선택지로 제시되는 경우다.

![공통 라벨과 관련된 행동](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-button-4.png)

<a id="distinct-actions-applied-to-the-same-object-or-page"></a>

#### 같은 객체나 페이지에 적용하는 서로 다른 행동

많은 경우 페이지의 행동이 같은 동사를 쓰지 않거나 메뉴 버튼의 공통 라벨이 없을 수 있다. 묶인 행동이 서로 다르면 메뉴 버튼 라벨을 ‘Actions’로 하여 모든 선택지를 아우르는 것을 고려한다.

![같은 객체나 페이지에 적용하는 서로 다른 행동](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-button-5.png)

_탭 콘텐츠 안의 데이터에 영향을 줄 수 있는 행동이 있는 메뉴 버튼 예시_

<a id="combo-button"></a>

## 콤보 버튼

콤보 버튼은 버튼 두 개로 구성된다. 왼쪽은 기본 선택지(가장 흔히 쓰는 선택)이고, 오른쪽(갈매기형 아이콘)은 나머지 사용 가능한 선택지를 보여 준다. 콤보 버튼은 기본 행동에 빠르게 접근하게 하면서 관련 행동이나 선택지 목록도 제공한다.

콤보 버튼은 메뉴 버튼보다 덜 쓰일 것으로 예상된다. 추가 행동이 메뉴 버튼보다 더 숨겨지기 때문이다. 하지만 화면 공간이 부족하고 행동 중 하나가 특히 중요할 때 특별히 쓸모가 있다.

콤보 버튼의 버튼 유형은 Primary 하나뿐이다.

![콤보 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-combo-button-1.png)

<a id="best-practices"></a>

### 모범 사례

<a id="choose-a-default-action"></a>

#### 기본 행동을 고른다

Primary 버튼에 보여 줄 기본 주 행동을 골라, 그 행동이 추가 행동 메뉴 안에 숨지 않게 한다. 기본 주 행동은 보통 가장 흔히 하는 행동이다.

####

![기본 행동을 고른다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-combo-button-2.png)

_사용자가 대부분 레코드 저장을 고르고, 덜 흔한 선택지는 추가 행동으로 숨긴 예시_

<a id="reduce-visual-complexity-on-a-page"></a>

#### 페이지의 시각적 복잡도 줄이기

콤보 버튼은 비슷한 명령을 함께 묶어 시각적 복잡도를 줄인다. 탐색 메뉴가 관련 선택지를 함께 묶어 사이트 정보 구조를 개념적으로 이해하게 하는 것과 같다.

![페이지의 시각적 복잡도 줄이기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-combo-button-3.png)

_같은 데이터에 적용하는 많은 행동(Ghost 버튼)을 콤보 버튼으로 바꿀 수 있는 예시_

<a id="overflow-menu"></a>

## 넘침 메뉴

넘침 메뉴도 공간 제약이 있을 때 사용자에게 제공하는 또 다른 선택지이며, 보통 데이터 표 행이나 카드에서 쓴다. 넘침 메뉴는 Ghost 버튼 스타일만 있다.

![넘침 메뉴 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-overflow-1.png)

<a id="best-practices"></a>

### 모범 사례

<a id="overflow-menu-in-cards"></a>

#### 카드 안의 넘침 메뉴

대화형 아이콘이 세 개보다 많으면 덜 중요한 것을 넘침 메뉴로 옮기는 것을 고려한다. 그러면 넘침 메뉴가 세 번째 행동의 자리를 차지한다.

![카드 안의 넘침 메뉴 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-overflow-2.png)

<a id="overflow-menu-icon"></a>

#### 넘침 메뉴 아이콘

넘침 아이콘은 제품의 요구에 맞게 맞춤 설정할 수 있다. 하지만 제품 전체의 일관성과 일관된 사용자 경험을 위해 넘침 메뉴 아이콘은 최소한으로만 바꾸기를 권한다.

![다른 넘침 메뉴 아이콘 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-overflow-3.png)

<a id="overflow-versus-tab-tip-popover"></a>

#### 넘침 메뉴와 탭 팁(팝오버)

넘침 메뉴는 추가 선택지를 단순한 글로 보여 주며 보통 데이터 표 행이나 카드 안에서 쓴다. [탭 팁](../popover/guidelines.md#tab-tip) 팝오버는 체크박스 그룹이나 라디오 버튼 그룹 같은 더 복잡한 입력을 넣을 수 있으며, 보통 데이터 표 도구 막대에 연결된다.

![넘침 메뉴 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-overflow-menu.png)

_데이터 표 행에는 넘침 메뉴를 쓴다_

![팝오버 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-popover.png)

_데이터 표 도구 막대에는 팝오버를 쓴다_

<a id="related"></a>

## 관련 컴포넌트

###

<a id="menu"></a>

#### 메뉴

메뉴 컴포넌트의 사용법은 [메뉴 버튼](../menu/guidelines.md)을 참고한다.

<a id="dropdown"></a>

#### 드롭다운

메뉴 컴포넌트를 드롭다운 컴포넌트와 어떻게 다르게 쓰는지는 [드롭다운](../dropdown/guidelines.md)을 참고한다.

<a id="popover"></a>

#### 팝오버

팝오버 컴포넌트는 메뉴와 생김새가 비슷하지만 다른 목적에 쓴다. 자세한 내용은 [팝오버](../popover/guidelines.md)를 참고한다.
