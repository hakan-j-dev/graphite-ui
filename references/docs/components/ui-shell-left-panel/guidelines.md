# UI shell left panel — UI 셸 왼쪽 패널 / 사용 지침 (guidelines)

- 원문: [ui-shell-left-panel / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/guidelines)
- 원문 갱신일: 2026-10-02
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

왼쪽 패널은 Carbon UI 셸의 일부이며, 여러 제품에서 일관된 경험을 만드는 공유 상호작용 패턴을 제공한다.

<a id="overview"></a>

## 개요

UI 셸은 세 컴포넌트로 구성된다. [헤더](../ui-shell-header/README.md), 왼쪽 패널, [오른쪽 패널](../ui-shell-right-panel/guidelines.md)이다. 셋 모두 따로 쓸 수 있지만 함께 작동하도록 설계했다.

| 셸 UI 컴포넌트 |                                                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------------------- |
| 헤더           | 가장 높은 수준의 탐색이다. 헤더는 단순한 제품에서는 단독으로 쓰거나, 왼쪽·오른쪽 패널을 여는 데 쓸 수 있다. |
| 왼쪽 패널      | 제품의 탐색에 쓰는 선택 사항인 패널이다.                                                                    |
| 오른쪽 패널    | 헤더의 시스템 아이콘과 연결된 시스템 수준 추가 행동이나 콘텐츠를 보여 주는 선택 사항인 패널이다.            |

![UI 셸 컴포넌트](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/shell-usage-1.png)

_UI 셸 컴포넌트_

<a id="anatomy"></a>

## 구조

왼쪽 패널에는 보조 탐색이 있으며 헤더 아래 왼쪽에 고정된다. 사이드 탐색에는 링크와 하위 메뉴를 모두 쓸 수 있고 섞어 쓸 수 있다.

![중첩 하위 메뉴가 있는 왼쪽 패널](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/left-panel-usage-1.png)

_중첩 하위 메뉴가 있는 왼쪽 패널_

<a id="behavior"></a>

## 동작

보조 탐색 항목이 다섯 개보다 많거나 사용자가 보조 항목 사이를 자주 오갈 것으로 예상되면 왼쪽 패널을 쓴다. 하위 메뉴는 갈매기형 아이콘으로 나타내며 클릭하면 펼쳐져 패널의 다른 항목을 아래로 민다. 하위 메뉴를 접으려면 사용자가 왼쪽 패널의 메뉴 헤더를 다시 클릭해야 한다.

왼쪽 패널은 3단계 탐색을 지원하지 않는다. 하위 메뉴 아래에 보여 줄 콘텐츠가 더 있으면 페이지 안에서 탭을 쓴다.
