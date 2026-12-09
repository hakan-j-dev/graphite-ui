# Tree view — 트리 뷰 / 접근성 (accessibility)

- 원문: [tree-view / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/tree-view/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

트리 뷰는 중첩된 수준이 있는 계층 구조로 콘텐츠를 보여 주며, 사용자가 관련 정보를 탐색하고 살펴보도록 돕는다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

트리 뷰는 탭 정지 위치 하나를 차지하며, 포커스는 선택된 노드나 선택이 없는 트리의 첫 노드에 온다. 트리에 포커스가 있으면 화살표 키로 이동한다. `Right arrow` 키는 닫힌 가지 노드를 연다. 가지가 열려 있으면 `Right arrow`는 첫 자식 노드로 이동한다. 열린 가지에서 `Left arrow` 키를 누르면 가지가 접힌다. 자식에서 왼쪽 화살표를 누르면 포커스가 부모 가지로 옮겨 간다. `Up`과 `Down arrow` 키는 열린 가지와 그 자식 노드 사이를 세로로 이동한다. 노드나 가지는 `Space`나 `Enter` 키로 선택한다.

![트리 뷰는 탭 정지 위치 하나를 차지한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-accessibility-1.png)

![화살표 키로 트리의 노드를 조작하고 이동한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tree-view-accessibility-2.png)

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 컴포넌트는 `ul`에 `tree` 역할을 쓰고, `li`의 모든 노드에 `treeitem` 역할과 `tabindex="-1"`, `aria-selected="false"`를 준다(현재 선택된 노드 제외).
- 모든 가지 노드에는 `aria-expanded` 속성이 있다.
- 추가 고려 사항은 [ARIA 작성 지침의 Tree View 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/)을 참고한다.
