# UI shell right panel — UI 셸 오른쪽 패널 / 사용 지침 (guidelines)

- 원문: [ui-shell-right-panel / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/guidelines)
- 원문 갱신일: 2026-10-02
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

오른쪽 패널은 Carbon UI 셸의 일부이며, 여러 제품에서 일관된 경험을 만드는 공유 상호작용 패턴을 제공한다.

<a id="general-guidance"></a>

## 일반 안내

UI 셸은 세 컴포넌트로 구성된다. [헤더](../ui-shell-header/README.md), [왼쪽 패널](../ui-shell-left-panel/README.md), 오른쪽 패널이다. 셋 모두 따로 쓸 수 있지만 함께 작동하도록 설계했다.

| 셸 UI 컴포넌트 |                                                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------------------- |
| 헤더           | 가장 높은 수준의 탐색이다. 헤더는 단순한 제품에서는 단독으로 쓰거나, 왼쪽·오른쪽 패널을 여는 데 쓸 수 있다. |
| 왼쪽 패널      | 제품의 탐색에 쓰는 선택 사항인 패널이다.                                                                    |
| 오른쪽 패널    | 헤더의 시스템 아이콘과 연결된 시스템 수준 추가 행동이나 콘텐츠를 보여 주는 선택 사항인 패널이다.            |

![UI 셸 컴포넌트](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/shell-usage-1.png)

_UI 셸 컴포넌트_

<a id="anatomy"></a>

## 구조

오른쪽 패널은 헤더 오른쪽의 아이콘으로 열며 그 아이콘에 붙어 있다. 오른쪽 패널은 너비가 일정하고, 화면 전체 높이를 차지하며, 화면 오른쪽 가장자리에 맞붙는다.

전환기도 오른쪽 패널에 있다는 점에 유의한다.

![헤더 패널과 전환기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/right-panel-usage-1.png)

_빈 헤더 패널로 구성한 오른쪽 패널(왼쪽)과 전환기(오른쪽)_

**전환기 항목**

전환기 항목은 UI 셸을 차지하는 제품, 서비스, 속성을 바꾸는 모든 것이다. 제품에서 달력에서 메일함으로, Kubernetes에서 Catalog로 바꾸는 순간을 생각해 본다. 이런 항목은 전환기에 속한다.

**전환기 구분선**

전환기 구분선은 비슷한 전환기 항목을 묶는다. 구분선으로 상위 영역을 따로 두거나, 상위와 계층이 비슷한 하위 영역을 묶거나, 추가 자료를 따로 둘 수 있다. 모든 전환기 항목을 나누는 데 구분선을 쓰지 않는다.

<a id="switcher"></a>

### 전환기

헤더의 가장 오른쪽 아이콘은 전환기 아이콘 자리다. 전환기 아이콘과 전환기 패널은 함께만 쓴다.

![전환기 아이콘을 올바르게 쓴 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/right-panel-usage-2.png)

권장: 전환기를 가장 오른쪽에 둔다.

![전환기 아이콘이 가장 오른쪽에 있지 않다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/right-panel-usage-3.png)

비권장: 비권장: 전환기 오른쪽에 다른 아이콘을 두지 않는다.

![전환기 아이콘을 쓰지 않은 전환기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/right-panel-usage-4.png)

비권장: 비권장: 전환기에 다른 아이콘을 쓰지 않는다.

<a id="behavior"></a>

## 동작

<a id="expansion"></a>

### 펼침

오른쪽 패널은 항상 페이지 콘텐츠 위에 떠 있고, 항상 연결된 아이콘에 붙어 있다. 오른쪽 패널은 여러 개 둘 수 있지만 한 번에 하나만 펼칠 수 있다.

<a id="dismissal"></a>

### 닫기

펼쳐지면 패널과 연결된 아이콘에 테두리가 생기고, 그 아래 테두리가 패널로 이어진다. 패널을 닫으려면 사용자가 항목을 고르거나 헤더 아이콘을 클릭하거나 탭해야 한다.

<a id="selected-state"></a>

### 선택 상태

오른쪽 패널 항목에는 선택 상태가 없다. 사용자가 지금 패널 항목 중 하나에 있더라도 그 항목은 선택되지 않은 상태로 남는다.
