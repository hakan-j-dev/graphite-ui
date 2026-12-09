# Tree view — 트리 뷰 / 사양 (specifications)

- 원문: [tree-view / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/tree-view/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

트리 뷰는 중첩된 수준이 있는 계층 구조로 콘텐츠를 보여 주며, 사용자가 관련 정보를 탐색하고 살펴보도록 돕는다.

<a id="color"></a>

## 색상

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

![트리 뷰의 닫힘·열림 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-style-1.png)

<a id="interactive-states"></a>

### 상호작용 상태

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

![트리 뷰 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-style-2.png)

<a id="typography"></a>

## 글자

<a id="structure"></a>

## 구조

각 노드의 내부 구조는 노드 유형과 수준에 따라 다르다. 같은 수준의 노드 라벨은 항상 세로로 정렬해야 한다. 글만 있는 노드와 아이콘 노드를 섞지 않는다. 라벨 정렬이 어긋나기 때문이다.

<a id="tree-view-text-only"></a>

### 트리 뷰 (글만)

![글만 있는 트리 뷰의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-style-3.png)

<a id="tree-view-with-icons"></a>

### 트리 뷰 (아이콘 포함)

![아이콘이 있는 트리 뷰의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-style-4.png)
