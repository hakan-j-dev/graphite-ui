# Tree view — 트리 뷰 / 사용 지침 (guidelines)

- 원문: [tree-view / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/tree-view/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

트리 뷰는 중첩된 수준이 있는 계층 구조로 콘텐츠를 보여 주며, 사용자가 관련 정보를 탐색하고 살펴보도록 돕는다.

<a id="overview"></a>

## 개요

트리 뷰는 중첩된 제목 수준으로 구성되며, 사용자에게 콘텐츠 계층을 만들고 많은 정보를 탐색하도록 돕는다. 나무 비유를 이어 가면, 트리 뷰 컴포넌트에는 펼치거나 접어 자식 노드를 보여 주거나 숨기는 가지 노드가 있다. 트리에는 잎 노드도 있을 수 있다. 잎 노드는 트리 계층의 어느 수준에나 나타날 수 있으며 자식 노드가 없다.

![트리 뷰의 중첩 노드 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-3.png)

<a id="when-to-use"></a>

### 사용할 때

- 흔히 폴더와 문서로 된 파일 시스템 구조를 탐색하는 데 쓴다.
- 여러 수준으로 중첩될 수 있는 많은 정보를 정리할 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 페이지의 UI 요소나 콘텐츠를 보여 주고 숨길 때
- 중첩 정보가 한 수준만 필요할 때. 이 경우 한 수준 깊이로 펼치는 보기에는 [아코디언](../accordion/README.md)이나 [데이터 표](../data-table/guidelines.md) 같은 다른 컴포넌트를 쓴다.
- 제품 UI의 주 탐색으로 쓰지 않는다. 대신 제품 탐색에는 [UI 셸 왼쪽 패널](https://)을 쓴다. UI 셸 왼쪽 패널과 [브레드크럼](../breadcrumb/guidelines.md) 컴포넌트를 함께 쓰면 여러 수준 깊이의 정보 구조를 지원할 수 있다.

<a id="feature-flags"></a>

### 기능 플래그

트리 뷰에 접근성을 높이는 기능 플래그가 추가되었다. 이 플래그는 시각적 모양이 아니라 기능 일부를 바꾼다. 코드별 기능 플래그 정보는 [코드 탭](https://www.carbondesignsystem.com/building-blocks/core/components/tree-view/code)을 참고한다. 현재 트리 뷰는 지원 중단되지 않지만, 앞으로 제품에는 기능 플래그 트리 뷰를 쓰기를 권장한다. 다음 주요 릴리스(v12)가 나오면 이 기능 플래그가 컴포넌트의 기본 버전이 된다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

트리 뷰는 많은 정보를 중첩하고 정리하도록 설계한 가지 노드와 잎 노드로 구성된다.

![트리 뷰의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-2.png)

- **가지 노드:** 자식 노드가 하나 이상 있는 노드다. 펼치거나 접어 자식 노드를 보여 주거나 숨길 수 있다.
- **잎 노드:** 자식 노드가 없는 노드이며 트리 뷰 계층의 어느 수준에나 나타날 수 있다. 가지 노드 아래에 중첩되면 자식 노드라고 할 수 있다.
- **꺾쇠 아이콘:** 가지 노드를 펼치거나 접는 아이콘이다.
- **노드 아이콘(선택):** 노드 라벨을 시각적으로 나타내고 보완하는 아이콘이며, 사용자가 서로 다른 콘텐츠 유형을 빠르게 훑어보도록 돕는다.

<a id="sizing"></a>

### 크기 지정

노드 크기는 두 가지다. small(기본)과 extra small이다. 노드 크기를 두 가지 지원하면 트리 뷰를 구성할 때 더 유연하다. 중첩 수준이 복잡한 트리 구조이면 extra small 노드 크기로 최대한 많은 정보를 화면에 보여 준다. 어떤 크기를 쓸지 확실하지 않으면 기본인 small 노드 크기를 쓴다.

| 노드 크기     | 높이(px/rem) | 목적                                                                                        |
| ------------- | ------------ | ------------------------------------------------------------------------------------------- |
| _Small_       | 32 / 2       | 기본 크기이며 UI 셸 왼쪽 탐색 패널과 치수가 비슷하므로 가장 흔히 쓴다.                      |
| _Extra small_ | 24 / 1.5     | 페이지 공간이 좁거나, 화면에 트리 뷰를 더 많이 보여 주도록 더 압축된 보기가 필요할 때 쓴다. |

![두 노드의 크기 비교](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-12.png)

<a id="alignment"></a>

### 정렬

<a id="stacking-nodes"></a>

#### 노드 쌓기

노드는 사이 간격 0px로 서로 바로 위아래에 쌓인다. 노드를 서로 맞붙이면 트리 뷰의 노드 사이 간격과 정렬이 일관된다.

![쌓인 노드 정렬 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-13.png)

<a id="nesting-nodes"></a>

#### 노드 중첩

트리 뷰의 중첩 노드는 세로 글자·아이콘 정렬로 노드를 시각적으로 묶는다. 가지 아이콘과 잎 아이콘은 글 왼쪽에 있으며 세로로 정렬된다.

![중첩 노드 정렬 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-14.png)

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

노드에 직접 라벨을 붙이거나, 라벨이 코드에서 생성될 수 있다. 라벨 이름을 직접 정할 수 있으면 다음 지침을 따른다.

<a id="branch-node-label"></a>

#### 가지 노드 라벨

가지 노드에 어떤 자식 노드가 있는지 요약하며 짧지만 분명하게 쓴다.

<a id="leaf-node-label"></a>

#### 잎 노드 라벨

잎 노드에 어떤 정보가 있는지 짧고 설명적으로 쓴다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

노드 라벨이 트리 뷰의 한 줄에 너무 길면 줄임표 `…`를 넣고 브라우저 기본 툴팁으로 전체 문자열을 보여 준다. 잘라 내는 것은 바람직하지 않지만, 트리 뷰에 계속 보이는 것이 사용자에게 가장 유용한 정보가 무엇인지에 따라 줄임표를 노드 라벨의 앞, 가운데, 끝에 두어 보기를 맞춤 설정할 수 있다.

![넘치는 콘텐츠 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-15.png)

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

가지 노드와 잎 노드는 상태별로 같은 스타일을 쓴다. 둘의 구조상 유일한 차이는 가지 노드를 펼치거나 접는 꺾쇠 아이콘이 더해진다는 것이다.

![노드 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-16.png)

<a id="selection-indicator"></a>

#### 선택 표시

선택된 자식 노드의 가지 노드가 접히면, 사용자가 보이지 않더라도 무엇이 선택되었는지 맥락을 잃지 않도록 부모 노드가 선택 상태를 물려받아야 한다.

![선택된 노드 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-6b.png)

<a id="interactions"></a>

### 상호작용

<a id="focus"></a>

#### 포커스

단일 선택 트리가 포커스를 받으면 다음과 같다.

- 이전에 선택된 노드에 포커스가 간다.
- 트리가 포커스를 받기 전에 선택된 노드가 없으면 첫 노드에 포커스가 간다.

<a id="expanding-and-collapsing"></a>

#### 펼치기와 접기

가지 노드를 펼치거나 접으려면 꺾쇠 아이콘 경계 상자 안 어디든 클릭한다.

![가지 노드의 클릭 대상 영역 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-17.png)

<a id="selecting"></a>

#### 선택

- 가지 노드를 선택하려면 꺾쇠 아이콘 경계 상자를 제외한 노드 어디든 클릭한다.
- 잎 노드를 선택하려면 노드 컨테이너 어디든 클릭한다.

![노드 선택 클릭 대상 영역 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-18.png)

<a id="keyboard-controls"></a>

#### 키보드 제어

| 키              | 상호작용                                                                                                               |
| --------------- | ---------------------------------------------------------------------------------------------------------------------- |
| _오른쪽 화살표_ | 포커스가 닫힌 노드에 있으면 노드를 연다. 포커스는 옮겨 가지 않는다.                                                    |
|                 | 포커스가 열린 노드에 있으면 첫 자식 노드로 포커스를 옮긴다.                                                            |
|                 | 포커스가 잎 노드에 있으면 아무것도 하지 않는다.                                                                        |
| _왼쪽 화살표_   | 포커스가 열린 노드에 있으면 노드를 닫는다.                                                                             |
|                 | 포커스가 잎 노드이거나 닫힌 노드인 자식 노드에 있으면 부모 노드로 포커스를 옮긴다.                                     |
|                 | 포커스가 잎 노드이거나 닫힌 노드인 최상위 노드에 있으면 아무것도 하지 않는다.                                          |
| _아래쪽 화살표_ | 노드를 열거나 닫지 않고 포커스를 받을 수 있는 다음 노드로 포커스를 옮긴다.                                             |
| _위쪽 화살표_   | 노드를 열거나 닫지 않고 포커스를 받을 수 있는 이전 노드로 포커스를 옮긴다.                                             |
| _Enter_         | 노드를 실행한다. 선택이 포커스를 따르지 않는 단일 선택 트리에서 기본 행동은 보통 포커스가 있는 노드를 선택하는 것이다. |

<a id="modifiers"></a>

### 수정 옵션

<a id="node-icons"></a>

#### 노드 아이콘

노드 아이콘을 더해 글로 쓴 노드 라벨을 시각적으로 나타내고 보완할 수 있다. 모든 가지 노드와 잎 노드에 아이콘을 일관되게 쓰기를 권장한다. 아이콘이 관련된 각 노드를 정확하게 나타내는지 확인한다. 가지 노드에 폴더 아이콘, 잎 노드에 문서 아이콘을 쓰는 것은 트리 뷰 구조에서 흔히 알아보는 아이콘 짝이다. 개별 노드 데이터를 식별할 수 없으면 아이콘을 보여 주지 않는다. 확실하지 않으면 아이콘 없는 노드를 쓴다.

![노드 선택 클릭 대상 영역 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-19.png)

<a id="aligning-icons"></a>

#### 아이콘 정렬

트리 뷰의 노드에 아이콘을 더할 때는 모든 노드에 아이콘이 있어야 한다. 모든 가지 노드나 잎 노드에 아이콘이 있지 않으면 정렬이 어긋나고 노드 묶음을 알아보기 어려워질 수 있다.

![트리에 노드 아이콘을 올바르게 쓴 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-do-10a.png)

권장:

![일부 노드에만 아이콘을 쓴 잘못된 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-usage-dont-10b.png)

비권장:

<a id="related"></a>

## 관련 컴포넌트

<a id="tree-view-versus-accordion"></a>

### 트리 뷰와 아코디언

긴 정보를 한 수준 깊이의 구역으로만 정리해야 하면 [아코디언](../accordion/README.md) 컴포넌트를 쓴다. 트리 뷰는 정보 범주를 여러 수준의 계층으로 중첩할 때 가장 알맞다.

<a id="tree-view-versus-ui-shell-left-panel"></a>

### 트리 뷰와 UI 셸 왼쪽 패널

제품 탐색에는 [UI 셸 왼쪽 패널](../ui-shell-left-panel/guidelines.md) 컴포넌트를 쓴다. UI 셸 왼쪽 패널과 [브레드크럼](../breadcrumb/README.md) 컴포넌트를 함께 쓰면 제품의 여러 수준 깊이 정보 구조를 지원할 수 있다. 트리 뷰는 웹사이트나 제품의 구조가 아니라 페이지 안 탐색에 가장 알맞다.

<a id="tree-view-versus-data-table"></a>

### 트리 뷰와 데이터 표

한 화면에서 가로로 쉽게 훑어볼 수 있는 많은 세부 정보를 보여 줄 때는 [데이터 표](../data-table/README.md) 컴포넌트를 쓴다. 데이터 표 행은 펼칠 수 있지만, 한 수준 깊이로만 펼치기를 권장한다. 트리 뷰는 열 구조로 정리할 필요가 없는 간결한 라벨로 여러 중첩 수준의 정보를 정리하는 데 쓴다.
