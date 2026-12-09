# Flow charts — 흐름 차트

- 원문: [Flow charts](https://www.carbondesignsystem.com/building-blocks/data-visualization/flow-charts)
- 원문 갱신일: 원문에 표시 없음
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](README.md)에서 제외한 항목 이외의 본문·제목·이미지·캡션·링크를 원문 순서대로 전체 번역했다. 원문의 실시간 차트 데모와 프레임워크별 코드 버튼은 옮기지 않았다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

크거나 서로 연결된 데이터 집합에서 복잡한 데이터 관계와 흐름을 드러내어 인사이트와 패턴을 보여 준다.

> **참고:** 아래 차트 일부는 아직 carbon-charts 저장소에 포함되어 있지 않다.

<a id="alluvial-diagrams"></a>

## 충적 도표

충적(Alluvial) 도표 또는 생키(Sankey) 도표는 흐름 도표의 한 종류다. 데이터 집합의 두 지표와 레코드가 두 지표 사이에 어떻게 분포하는지를 보여 주어 상관관계를 강조한다.

두 지표로 된 블록 여러 개를 나란히 놓아 더 넓은 충적 도표를 만들 수 있다. 다만 이 차트는 직접 연결되지 않은 지표 사이의 상관관계를 보여 주지 않는다는 점을 반드시 고려한다. 보통 블록마다 다른 색 집합을 사용하여 이 점을 강조한다.

- [추가 데모 5개](https://charts.carbondesignsystem.com/alluvial)

<a id="network-diagrams"></a>

## 네트워크 도표

네트워크 도표는 네트워크 구조를 시각적으로 나타내는 방법이다. 다양한 아이콘과 연결선으로 네트워크 구조를 그린다. 시각적 표현 덕분에 사용자가 복잡한 연결을 한눈에 이해하기 쉬우므로 네트워크 배치를 공유하는 데 알맞다. 이 도표는 문제를 분리하거나 새 시스템을 설계할 때 특히 유용하다.

<a id="building-blocks"></a>

### 구성 요소

Carbon Charts는 네트워크 도표의 구성 요소를 **React**와 **Angular** 컴포넌트로 제공한다.

Carbon Charts는 도표의 배치를 제공하지 않는다. 이 컴포넌트를 그래프 라이브러리(예: elkjs)와 함께 사용하거나 배치를 직접 구성한다.

- [시작하기 안내서](https://charts.carbondesignsystem.com/diagram)

<a id="node-types"></a>

### 노드 종류

이 네트워크 도표는 부모 노드와 자식 노드로 구성된다. QRadar 예시에서 부모 노드는 조사 중에 일어난 일을 보여 주며 관계 유형에 따라 묶을 수 있다. 자식 노드는 부모 노드 아래에 나타나며 이것도 묶을 수 있다.

네트워크 도표는 다른 데이터 시각화 컴포넌트와 같은 척도 조절 도구를 사용한다. 다만 이 도구는 떠 있는 타일 안에 나타나므로 사용자는 확대와 이동을 동시에 할 수 있다. 모든 노드를 펼치고 접는 기능을 넣으면 도움이 된다. 사용자는 이 기능으로 도표의 상세 화면과 전체 화면 사이를 쉽게 오갈 수 있다.

![떠 있는 확대·이동 도구 세부](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/07_adv_tree_detail_288.png)

_떠 있는 확대·이동 기능의 세부_

![자식 노드 세부](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/08_adv_tree_detail_288.png)

_주 부모 묶음 아래에 묶인 자식 노드의 세부_

<a id="parallel-coordinates"></a>

## 평행 좌표

평행 좌표 차트는 개별 데이터 요소를 여러 변수에 걸쳐 시각화한다. 각 변수는 세로축 하나에 대응한다. 각 데이터 요소는 축을 따라 이어진 점의 계열로 표시된다.

평행 좌표 차트는 축이 있는 레이더 차트와 같다. 그래서 많은 사용 사례에서 더 낫다. 강점은 각 변수가 완전히 다를 수 있고 고유한 척도를 가질 수도 있다는 점이다. 단위가 달라도 된다.

![평행 좌표 도표](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/new_adv_parallel_928.png)

<a id="parallel-coordinate-behaviors"></a>

### 평행 좌표 동작

특정 그룹이나 축을 강조하는 마우스 올림 효과를 더해 기본 평행 좌표 차트를 보강할 수 있다. 이 차트에는 브러시 컴포넌트 같은 대화형 기능도 넣을 수 있다. 축을 따라 클릭하고 끌면 그 차원의 필터를 지정할 수 있다. 브러시 컴포넌트는 갱신된 산점도 행렬 예시에서도 사용한다. 아래 세부를 본다.

![브러시 컴포넌트 세부](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/new_adv_parallel_detail_01_288.png)

_브러시 컴포넌트 동작의 세부_

![툴팁 세부](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/new_adv_parallel_detail_02_288.png)

_마우스를 올렸을 때 비교 툴팁 상호작용의 세부_

<a id="tree-diagrams"></a>

## 트리 도표

Carbon Charts는 트리 도표와 덴드로그램을 모두 지원한다. 둘은 매우 비슷하지만 덴드로그램이 다양한 화면 크기에 더 잘 반응하는 배치를 주는 경향이 있다.

- [추가 데모 1개](https://charts.carbondesignsystem.com/tree)
