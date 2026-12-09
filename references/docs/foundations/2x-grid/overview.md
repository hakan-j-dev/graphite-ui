# 2x Grid — 2x 그리드 / 개요 (overview)

- 원문: [2x-grid / overview](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/2x-grid/overview.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Design의 2x Grid는 타이포그래피, 레이아웃, 아이콘, 일러스트레이션의 기하학적 기반을 제공하여 구조와 일관성을 만든다.

<a id="overview"></a>

## 개요

[![개요 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_35lz8xds)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_35lz8xds)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_35lz8xds)

<a id="mini-unit"></a>

## 미니 단위

2x Grid 기하 구조의 기본 단위는 한 변이 8픽셀인 정사각형 미니 단위다. 미니 단위의 배수로 열, 행, 박스의 크기와 바깥 여백·안쪽 여백을 구성한다. 미니 단위는 일관된 시각적 리듬을 유지하면서 콘텐츠에 맞게 적용된다.

화면 전환점의 경계에서는 미니 단위가 화면을 고정된 기본 그리드로 나눈다. 미니 단위의 배수는 유동 그리드의 열 너비와 행 높이에 대응한다. 고정 박스와 혼합 박스의 고정 치수도 미니 단위로 정한다.

바깥 여백과 안쪽 여백에는 항상 고정된 미니 단위의 배수를 적용한다. 박스 크기는 고정 미니 단위 또는 유동 열 너비에 기반한 크기 척도와 기본 종횡비를 함께 적용하여 정한다.

[![미니 단위 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_o9azejx0)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_o9azejx0)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_o9azejx0)

<a id="2x-grid-fundamentals"></a>

## 2x Grid의 기본 원리

2x Grid의 핵심 개념은 2로 나누거나 2를 곱하여 시각적 리듬을 만드는 것이다. 유동 그리드는 나누기로, 고정 그리드는 곱하기로 구성한다. 화면 전환점의 경계에서는 두 방식의 크기가 일치한다. 두 경우 모두 바깥 여백과 안쪽 여백을 일관되게 적용한다.

<a id="columns-and-rows"></a>

### 열과 행

열과 행은 시각적 리듬, 특히 타이포그래피에 필수적인 정렬 기준선을 만든다. 공간을 유동 그리드로 나누거나, 고정 박스를 배수 단위로 반복 배치하여 열을 구성한다.

![열과 행](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Columns-rows.svg)

<a id="fluid-grid"></a>

#### 유동 그리드

유동 그리드는 공간을 2로 나눈다. 이 나눔은 2x 열 구조에서 바로 드러난다. 하나의 화면 전환점 구간에서는 열 개수가 일정하고, 단위 크기는 화면 크기에 따라 변한다. 처음에는 열 하나로 시작하고, 필요에 따라 2로 나누어 열 개수를 정한다.

<a id="fixed-grid"></a>

#### 고정 그리드

고정 그리드는 크기 척도에서 고른 고정 단위 크기로 시작한다. 이후 텍스트처럼 필요에 따라 반복 배치하고 다음 줄로 넘긴다. 2x 개념을 적용하려면 원하는 원래 박스 크기를 정한 다음, 그 크기에 2를 곱하는 식으로 레이아웃을 구성한다.

고정 박스를 반복 배치할 때는 열 개수를 미리 알 수 없다. 그러나 일관된 크기 척도를 사용하므로 시각적으로 그리드가 형성된다. 화면 전환점의 경계에서는 고정 크기 척도가 열 크기와 일치한다.

<a id="hybrid-grid"></a>

#### 혼합 그리드

실제 사용에서는 혼합 그리드도 흔하다. 혼합 박스는 두 방식의 속성을 모두 가진다.

<a id="decision-tree"></a>

#### 판단 흐름

밀도가 높은 콘텐츠에는 미니 단위를 사용하여 정렬과 공간 구성을 더 세밀하게 조정한다.

![밀도가 높은 콘텐츠의 열과 행](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Columns-rows-light-dense.svg)

<a id="margins"></a>

### 바깥 여백

열이 유동적이어도 그리드 바깥 가장자리의 여백은 하나의 화면 전환점 구간 안에서 항상 고정 크기를 유지한다. 여백 크기 표는 [화면 전환점](overview.md#breakpoints)을 참고한다.

![바깥 여백](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Margins.svg)

<a id="padding"></a>

### 안쪽 여백

안쪽 여백은 항상 미니 단위의 고정 배수다. 모든 표준 화면 전환점에서 16픽셀을 사용한다. 글자는 항상 박스의 안쪽 여백 경계에 맞춰 정렬한다. 일부 디자인 도구는 텍스트 박스에 기본 안쪽 여백을 추가하므로, 텍스트 박스의 여백을 확인하고 필요하면 제거한다.

![안쪽 여백](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Paddings.svg)

#### 올바른 예

![글자는 항상 안쪽 여백의 경계에 맞춰 배치한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Paddings-do.svg)

글자는 항상 안쪽 여백의 경계에 맞춰 배치한다.

#### 잘못된 예

![글자를 안쪽 여백 위에 배치하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Paddings-dont.svg)

글자를 안쪽 여백 위에 배치하지 않는다.

<a id="gutters"></a>

### 거터

위의 예처럼 그리드에 거터가 없을 수도 있고, 아래의 예처럼 거터가 있을 수도 있다. 각 그리드 박스 주위의 바깥 여백은 안쪽 여백과 같으며, 합계 거터 너비는 32픽셀이다. 밀접하게 관련된 콘텐츠에는 거터가 없는 그리드를 검토한다. 콘텐츠를 더 분리해야 할 때 거터를 적용한다.

![거터](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Gutters.svg)

<a id="breakpoints"></a>

### 화면 전환점

화면 크기가 달라도 레이아웃 구조가 유지되도록 이 표준 화면 전환점 집합을 사용한다. 최상의 결과를 얻으려면 각 표준 화면 전환점에서 디자인과 코드를 검사한다.

특별한 요구사항이 있으면 미디어 쿼리와 CSS 규칙을 직접 작성하여 사용자 정의 화면 전환점을 만든다. 자세한 내용은 [그리드 코드 패키지](https://github.com/carbon-design-system/carbon/tree/main/packages/grid)를 참고한다.

| 화면 전환점 | 값(px/rem) | 열 수 | 크기(%) | 크기  | 안쪽 여백 | 바깥 여백 |
| ----------- | ---------- | ----- | ------- | ----- | --------- | --------- |
| Small       | 320 / 20   | 4     | 25%     | 80 px | 16 px     | 0         |
| Medium      | 672 / 42   | 8     | 12.5%   | 80 px | 16 px     | 16 px     |
| Large       | 1056 / 66  | 16    | 6.25%   | 64 px | 16 px     | 16 px     |
| X-Large     | 1312 / 82  | 16    | 6.25%   | 80 px | 16 px     | 16 px     |
| Max         | 1584 / 99  | 16    | 6.25%   | 96 px | 16 px     | 24 px     |

최상의 결과를 얻으려면 각 표준 화면 전환점에서 디자인과 코드를 검사한다.

[![화면 전환점 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_6lu45vhf)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_6lu45vhf)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_6lu45vhf)

<a id="grid-behaviors"></a>

## 그리드의 동작

사용자 인터페이스의 화면 크기는 기기와 사용자가 선택한 창 크기에 따라 정해진다. 콘텐츠는 미리 알 수 있는 경우도 있고 동적으로 변하는 경우도 있다.

특히 동적 콘텐츠를 표시할 때는 사용자가 화면 공간에서 얻으려는 결과를 신중하게 고려한다. 더 많은 항목을 보려는 경우에는 고정 박스를 반복 배치하여 열 개수를 늘린다. 각 항목 안에서 더 많은 내용을 보려는 경우에는 열 개수를 고정하고 박스를 확대한다.

<a id="fluid-columns"></a>

### 유동 열

유동 열 구조는 편집 콘텐츠, 대시보드, 이미지, 영상, 데이터 시각화 등에 적합하다. 이 경우에는 화면에 보이는 대상의 개수를 늘리는 것보다 대상의 크기를 확대하는 편이 사용자에게 더 유용하다. 유동 그리드에서는 사용할 수 있는 너비를 반으로 나누어 열을 만들고, 필요에 따라 이 작업을 반복한다.

각 화면 전환점에서 열 개수는 고정되며 열 너비는 미니 단위의 배수다. 행 높이는 권장 종횡비에 따라 열 크기의 배수로 정한다. 바깥 여백과 안쪽 여백도 미니 단위의 고정 배수다. 화면 전환점 사이에서는 실제 열 너비가 미니 단위의 배수가 아니라 그리드 영역의 백분율이 된다. 콘텐츠는 유동적으로 확대·축소된다.

[![유동 열 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_sy3d48pv)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_sy3d48pv)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_sy3d48pv)

<a id="fixed-boxes"></a>

### 고정 박스

타일을 인라인 블록으로 배열하거나 도구 모음에 아이콘을 배치하는 등의 방법으로 고정 박스 그리드를 만들 수 있다. 브라우저 너비가 커지면 열 개수도 늘어난다. 타일은 다음 줄로 넘어가며, 경우에 따라 넘침 영역을 스크롤하도록 일부가 잘리기도 한다.

[![고정 박스 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_tzcg1t0h)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_tzcg1t0h)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_tzcg1t0h)

먼저 크기 척도에서 기본 크기를 고른다. 그런 다음 권장 [종횡비](overview.md#aspect-ratio)를 지키면서 기본 크기의 배수로 각 박스를 구성한다. 각 타일이 일관된 기본 크기의 배수를 사용하면 그리드가 형성된다. 이 방법을 따르면 제품이 달라도 타일 크기의 일관성을 유지할 수 있다.

<a id="hybrid-boxes"></a>

### 혼합 박스

혼합 박스는 각 방향의 크기 조절 규칙이 서로 다르므로 종횡비를 사용하지 않는다. 사용자가 브라우저 크기를 바꿀 때 한 방향의 콘텐츠만 늘어나고 다른 방향은 유지되기를 기대한다면 혼합 박스를 사용한다.

고정 치수에는 [크기 척도](overview.md#sizing-scale)를 사용한다. 그리드에 따라 유동적으로 변하는 치수에는 열 너비의 배수를 사용한다. 종횡비는 적용하지 않는다.

[![혼합 박스 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_c8za6jzw)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_c8za6jzw)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_c8za6jzw)

다음은 일반적인 UI 동작의 예다.

| 예            | 너비         | 높이            |
| ------------- | ------------ | --------------- |
| 헤더          | 유동(그리드) | 고정(미니 단위) |
| 도구 모음     | 유동(그리드) | 고정(미니 단위) |
| 측면 패널     | 고정         | 유동(그리드)    |
| 메뉴          | 고정         | 유동(콘텐츠)    |
| 콘텐츠        | 고정         | 유동(콘텐츠)    |
| 데이터 테이블 | 유동(그리드) | 유동(콘텐츠)    |

<a id="key-lines"></a>

### 정렬 기준선

그리드를 어떤 방식으로 구성하든 전체 레이아웃에서 정렬 기준선이 드러나게 한다. 정렬 기준선은 여러 대상이 맞춰지는 수직선과 수평선이다.

수평 정렬과 수직 정렬은 똑같이 중요하다. 정렬 기준선이 있으면 시선이 콘텐츠를 더 쉽게 따라가며, 시각적 조화도 높아진다.

<a id="grid-influencers"></a>

## 그리드에 영향을 주는 요소

디자인 시스템의 레이아웃은 공통 구조를 따르는 경우가 많으며, 특히 내비게이션에서 그렇다. 그리드에 영향을 주는 요소는 반응형 그리드 안에서 콘텐츠의 위치를 결정하는 UI 요소다. 이 절에서는 필요한 패턴, 사용자가 기대하는 위치, 콘텐츠 배치에 미치는 영향을 설명한다.

<a id="screen-regions"></a>

### 화면 영역

사용자는 UI 레이아웃의 특정 영역에서 특정 종류의 콘텐츠를 찾을 것으로 기대한다. 이런 구역을 *화면 영역*이라고 한다. 기기가 달라도 이 구역의 일관성을 유지하고 화면 전환점에 맞게 조정하는 것이 특히 중요하다. [전역 헤더 패턴 페이지에서 자세히 알아본다](../../patterns/global-header.md).

![앱 셸을 보여 주는 그림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/layout-overview-Screen-regions-1.svg)

1. 헤더 2. 전역 측면 내비게이션 3. 로컬 측면 내비게이션

![드롭다운을 보여 주는 그림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/layout-overview-Screen-regions-2.svg)

4. 드롭다운 메뉴 5. 콘텐츠 6. 푸터

![대화상자를 보여 주는 그림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/layout-overview-Screen-regions-3.svg)

7. 대화상자

<a id="panel-behavior"></a>

### 패널의 동작

모든 세로 패널은 브라우저 창의 전체 높이를 채우도록 확장된다.

<a id="flexible-panels"></a>

#### 확장·축소 패널

확장·축소 패널은 접힌 상태와 펼친 상태를 지원한다. 펼친 상태의 너비는 고정되며 사용자가 조절할 수 없다. 접힌 패널의 어느 부분에든 마우스를 올리면 펼쳐진다. 패널이 펼쳐질 때는 콘텐츠와 그리드가 함께 줄어들거나, 콘텐츠가 브라우저 가장자리 밖으로 밀려난다.

[![확장·축소 패널 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_uto06vm9)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_uto06vm9)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_uto06vm9)

<a id="fixed-panels"></a>

#### 고정 패널

고정 패널은 일정한 너비를 유지하고 접을 수 없으며, 반응형 그리드 바깥에 위치한다.

[![고정 패널 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_zcv32omy)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_zcv32omy)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_zcv32omy)

<a id="floating-panels"></a>

#### 부유 패널

이 패널은 기본 콘텐츠 영역 위에 떠 있으며 반응형 그리드에 영향을 주지 않는다. 아래에 있는 UI 요소를 가리므로 사용자가 닫을 수 있어야 한다. 인라인 메뉴, 드롭다운, 툴팁도 같은 방식으로 떠 있다.

[![부유 패널 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_wjyfir70)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_wjyfir70)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_wjyfir70)

<a id="sizing-scale"></a>

## 크기 척도

고정 크기와 유동 크기에 사용할 수 있는 크기 척도를 제공한다. 콘텐츠와 빈 공간의 크기를 정할 때 사용한다. 글자 크기 척도처럼 크기 척도도 선택할 수 있는 크기의 범위를 제한하여 일관성과 리듬을 높이면서, 충분히 다양한 크기를 지원한다. 간격 토큰을 사용하면 UI 전체에 이 관계를 일관되게 적용할 수 있다.

<a id="fixed-base-unit"></a>

### 고정 기본 단위

아이콘 크기, 박스의 반복 배치, 세로 바깥 여백을 정할 때는 정해진 미니 단위 배수로 구성된 이 고정 크기 척도를 사용한다.

![고정 기본 단위](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Fixed-base-unit.svg)

고정 기본 단위로 사용할 크기를 고른다. [화면 전환점 표](overview.md#breakpoints)도 참고한다.

| 크기 척도(px) | 미니 단위 |
| ------------- | --------- |
| 8             | 1x        |
| 16            | 2x        |
| 24            | 3x        |
| 32            | 4x        |
| 48            | 6x        |
| 64            | 8x        |
| 80            | 10x       |

<a id="fluid-base-unit"></a>

### 유동 기본 단위

유동 그리드에서는 열 너비가 기본 단위다. 박스의 너비가 여러 열에 걸칠 수 있듯이 높이도 열 너비의 배수로 정한다. 웹페이지의 도입부, 편집 콘텐츠를 구분한 영역, 모달 등에 사용할 수 있다. 픽셀 크기는 [화면 전환점 표](overview.md#breakpoints)를 참고한다.

![유동 기본 단위](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Fluid-base-unit.svg)

<a id="scaling-multiple"></a>

### 배율

기본 크기를 정한 다음 각 용도에 맞게 배수를 적용한다. 박스 크기를 정할 때는 [종횡비](overview.md#aspect-ratio)도 적용한다.

[![배율 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_1xyynstm)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_1xyynstm)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_1xyynstm)

<a id="aspect-ratio"></a>

### 종횡비

박스 크기를 정할 때는 가능하면 아래 종횡비 중 하나로 치수를 제한한다. 이렇게 하면 제품 사이의 통일감이 높아진다.

표에서 종횡비를 고른 다음, 기본 단위의 가로·세로에 필요한 배수를 적용하여 너비와 높이를 정한다. 세로형과 가로형 모두 해당 비율을 유지한다.

| 종횡비                        |
| ----------------------------- |
| 1:1, 2:1, 2:3, 3:2, 4:3, 16:9 |

예를 들어 가로형 2:1 비율의 유동 박스는 너비를 4개 열, 높이를 열 너비의 2배로 정할 수 있다. 같은 비율의 고정 박스는 기본 단위를 80픽셀로 정한 뒤 너비에 4를, 높이에 2를 곱하여 320×160 크기로 만들 수 있다.

![종횡비](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Aspect-ratio.svg)

<a id="vertical-rhythm"></a>

### 세로 리듬

박스 위나 아래의 바깥 여백에 고정 크기 척도를 적용하여 영역 사이의 세로 간격을 정한다.

[![세로 리듬 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_kmt1akr3)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_kmt1akr3)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_kmt1akr3)

#### 올바른 예

![필요할 때 미니 단위를 기준으로 사용한다. 간격 요소는 텍스트 박스에 맞춰 붙이며 반드시 미니 단위에 맞출 필요는 없다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Visual-rhythm-do.svg)

필요할 때 미니 단위를 기준으로 사용한다. 간격 요소는 텍스트 박스에 맞춰 붙이며 반드시 미니 단위에 맞출 필요는 없다.

#### 잘못된 예

![텍스트 박스가 콘텐츠에 맞게 조정되도록 정렬 설정에서 항상 “Auto”를 사용한다. 간격 요소는 텍스트 박스에 맞춰 붙인다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Layout_overview_Visual-rhythm-dont.svg)

Figma의 Text 패널에서 항상 “Auto height”를 사용하여 텍스트 박스가 콘텐츠에 맞게 조정되도록 한다. 간격 요소는 텍스트 박스에 맞춰 붙인다.

<a id="components"></a>

### 컴포넌트

컴포넌트도 다른 박스처럼 고정 크기 또는 유동 크기로 정할 수 있다. 높이는 고정되고 너비는 유동적인 혼합 방식도 흔하다. 컴포넌트 내부 공간이 좁을 때는 작은 크기 척도를 사용한다.

여러 컴포넌트가 같은 척도를 따르면 그리드 관계가 자연스럽게 형성된다. 예를 들어 체크박스와 라디오 버튼 같은 폼 필드를 세로로 정렬할 때 내부 간격이 일정하면 그리드 효과가 생긴다.

[![컴포넌트 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_anzhsyee)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_anzhsyee)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_anzhsyee)
