# 2x Grid — 2x 그리드 / 사용 지침 (guidelines)

- 원문: [2x-grid / guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/guidelines)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/2x-grid/guidelines.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Design의 2x Grid는 타이포그래피, 레이아웃, 아이콘, 일러스트레이션의 기하학적 기반을 제공하여 구조와 일관성을 만든다.

<a id="fit-for-purpose"></a>

## 목적에 맞는 구성

각 페이지에는 사용자가 목표를 달성하거나 원하는 결과에 도달하게 하는 행동으로 끝나는 이야기가 있다. 적절한 레이아웃은 모든 요소를 연결하여 사용자가 그 이야기의 구조를 이해하고, 관련 콘텐츠를 찾고, 목표를 향해 나아가도록 돕는다.

항상 콘텐츠와 사용자의 목표에서 시작한다. 콘텐츠의 목적과 사용자가 목표를 이루는 데 가장 적합한 경험 유형을 고려한다. 예를 들어 긴 글을 읽는 경험을 만드는가, 여러 단계로 작업을 수행하는 경험을 만드는가? 경험의 유형과 목적마다 필요한 레이아웃이 다르다.

<a id="content-hierarchy"></a>

## 콘텐츠의 계층 구조

계층 구조는 사용자, 독자, 관람자가 혼란을 겪거나 길을 잃지 않고 복잡한 개념을 탐색하여 원하는 내용을 찾도록 돕는다. 글자 스타일, 컴포넌트, 패턴을 신중하게 적용하면 콘텐츠를 여러 방식으로 전달하고 우선순위를 정할 수 있다. 컴포넌트 안과 컴포넌트 사이에 있는 콘텐츠의 크기와 거리도 살핀다.

<a id="basic-scaffolding"></a>

### 기본 골격

개요에서는 UI 셸, 콘텐츠 영역, 대화상자 같은 일반적인 화면 영역을 설명했다. 이제 IBM 제품의 콘텐츠 영역 안에서 자주 사용하는 레이아웃 패턴도 살펴본다.

반복해서 사용할 수 있는 이 구조는 UI 전체의 주요 정렬을 일관되게 유지하여 사용자의 인지 부담을 줄인다. 다음은 제품 전반에서 널리 사용하는 구조적 레이아웃 모듈의 예다. 더 자세한 문서는 Carbon for IBM Products PAL의 [IBM Product Layouts](https://pages.github.ibm.com/cdai-design/pal/layouts/library/)를 참고한다.

![그리드의 기본 골격을 보여 주는 그림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/01_basic_scaffolding.png)

거터 너비는 제품마다 다르다. 다음은 제품 디자이너가 2x Grid와 일정한 도입 영역 크기를 함께 사용하여 제품 전반에 반복되는 4열 레이아웃 패턴을 만드는 일반적인 예다.

<a id="four-columns"></a>

### 4열 구조

4열 레이아웃은 IBM.com 페이지뿐 아니라 대부분의 IBM 경험에서 기본 골격을 이룬다. 소프트웨어 사용자도 제품에 처음 들어갈 때 여유 공간을 원하며, 더 깊이 탐색할 때 글자 정렬이 일관되기를 원한다. 따라서 IBM 제품 UI는 4열 구조를 많이 사용하여 사용자가 더 밀도 높은 콘텐츠로 자연스럽게 들어가도록 돕는다.

위 그림에는 2열과 3열 배열의 예도 있지만, 그 안의 글자는 여전히 4열 구조에 맞춰 배치되는 경우가 많다.

![4열 UI의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/02_four_column_UI.png)

<a id="denser-layouts"></a>

### 밀도가 높은 레이아웃

밀도가 더 높은 레이아웃에서도 4열 배열을 볼 수 있다. 도입 영역의 패턴도 유지하여 사용자가 익숙한 기준점을 갖게 한다. 그러나 유동 2x Grid 위에 다른 열 구성이 나타나면서 콘텐츠 밀도는 훨씬 높아진다. 데이터 시각화에서는 고정 그리드도 사용한다. 콘텐츠 밀도가 매우 높으면 유동 열 대신 고정 간격, 즉 [미니 단위 그리드](overview.md#mini-unit)가 필요하기 때문이다.

![밀도가 높은 레이아웃의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/03_denser_layout_UI.png)

<a id="layout-modules-and-micro-layouts"></a>

### 레이아웃 모듈과 작은 레이아웃

Carbon React 라이브러리에는 코드로 구현된 레이아웃 모듈이 없지만, [Carbon for IBM Products 라이브러리](https://v1-ibm-products.carbondesignsystem.com/?path=/story/overview-getting-started--page)에는 있다. _IBM 직원 전용 자료다._ 이 모듈은 참고에 도움이 되지만, 아직 Carbon v11로 이관하는 과정에 있다.

레이아웃 모듈은 컴포넌트, 간격 토큰, 아이콘, 글자 스타일을 조합하여 그리드를 인식하는 하나의 단위로 묶은 코드다. 레이아웃 모듈 체계는 디자이너가 더 엄밀하고 일관되며 품질 높은 페이지 레이아웃을 만들도록 돕는다. 다른 모듈 및 Carbon 컴포넌트와 함께 작동하도록 설계되어 있으므로, 다른 페이지와의 일관성을 확신하면서 빠르게 배치할 수 있다.

이 모듈과 앞서 설명한 페이지 전체의 골격은, 제품 디자이너가 경험 전체에서 크고 작은 반복 레이아웃 패턴을 어떻게 조합해야 하는지 보여 주는 좋은 예다.

![레이아웃 모듈의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/04_layout_modules.png)

<a id="using-odd-column-configurations"></a>

### 홀수 열 구성 사용

2x Grid는 16개 열에서 시작하며 콘텐츠 밀도가 높아질수록 2로 나누는 방식을 권장한다. 그러나 기존 제품 상당수는 12열 그리드를 사용했으므로 콘텐츠를 4개 대신 3개씩 묶어 표시한다.

2x Grid의 장점을 충분히 활용하도록 이러한 UI를 개선할 것을 강하게 권장한다. 다만 일부 제품에서는 3열 골격을 유지할 수 있음을 이해한다. 2x Grid 패키지로도 이 구성을 구현할 수 있다는 점을 알아 둔다.

![홀수 열 구성의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/05_odd_columns.png)

<a id="continuity-and-contrast"></a>

## 연속성과 대비

어떤 컴포넌트도 독립적으로 존재하지 않는다. 개별 레이아웃 컴포넌트가 페이지 유형과 제품 전반의 사용자 여정이라는 큰 맥락에 어떻게 들어맞는지 살핀다. 적절한 패턴 반복은 인지 부담을 줄이는 데 필수적이다. 그러나 지나친 반복은, 특히 빈 공간이 부족할 때 단조로움을 만들 수 있다.

<a id="continuity"></a>

### 연속성

<a id="thinking-across-an-experience"></a>

#### 경험 전체를 고려하기

편집 콘텐츠 경험은 한 페이지에 쌓인 여러 모듈을 따라 사용자를 안내한다. 반면 제품은 작업 완료와 화면 사이의 연속성에 더 집중한다. 따라서 공통된 기하 구조와 주요 정렬은 스크롤 방향뿐 아니라 페이지 사이에서도 특히 중요하다.

Cloud 팀은 최근 경험을 간소화하기 위해 제품의 [도입 영역](<https://www.figma.com/proto/XHddusMshnOcHMWjxtoGrx/Cloud-PAL-Experimental-(Light)?page-id=80%3A124640&node-id=80-131354&viewport=4475%2C1436%2C0.29&scaling=min-zoom&starting-point-node-id=80%3A130876>)에서 글자 정렬을 점검했다. _IBM 직원 전용 자료다._

![화면 사이의 연속성을 보여 주는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/06_continuity_across_screens.png)

도입 영역의 높이는 달라져도 World 개요 페이지에서 제품 화면으로 이어지는 글자 정렬이 사용자의 위치 파악을 돕는다.

<a id="using-aspect-ratios"></a>

#### 종횡비 사용

종횡비도 사용자가 제품을 탐색할 때 시각적 흐름을 일관되게 유지한다. 제품에서는 디지털 경험보다 이미지를 훨씬 적게 사용하지만, 카탈로그와 대시보드에 자주 사용하는 타일 컴포넌트에서 종횡비가 중요한 역할을 한다.

Carbon 전반에서 자주 사용하는 종횡비 목록은 2x Grid 개요 탭의 [종횡비](overview.md#aspect-ratio) 절을 다시 참고한다. 모든 이미지나 컨테이너를 항상 이 크기로 만들 수는 없다. 그러나 특히 같은 크기의 타일을 배치할 때는 이 비율을 레이아웃의 기반으로 사용하는 것이 중요하다.

![종횡비 적용 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/07_using_aspect_ratios.png)

종횡비를 사용하여 대시보드나 카탈로그의 레이아웃을 구성한 예

<a id="adaptive-aspect-ratios"></a>

#### 화면에 따라 조정되는 종횡비

화면 전환점이 바뀌면 타일의 종횡비도 그에 맞게 바뀔 수 있다.

![화면에 따라 종횡비가 바뀌는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/08_adaptive_aspect_ratios.png)

자주 사용하는 종횡비가 레이아웃에 맞지 않으면, 덜 일반적인 종횡비나 [배율](overview.md#scaling-multiple)을 선택해도 된다.

<a id="contrast"></a>

#### 대비

대비는 콘텐츠를 구분하고, 사용자의 관심을 끌고, 중요한 정보를 강조하고, IBM 브랜드 요소를 표현하는 효과적인 방법이다. 텍스트와 이미지를 나란히 놓기, 크기가 다른 UI 컴포넌트와 요소를 조합하기, 그리드·빈 공간·비대칭을 전략적으로 사용하기 등의 방법으로 레이아웃에 대비를 만들 수 있다.

![비대칭 레이아웃의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/09_asymmetrical_layouts.png)

아래 예는 기술적으로 2x Grid를 “올바르게” 사용했지만, 오른쪽 콘텐츠가 사용자에게 과도한 부담을 준다. 모든 정보를 같은 크기로 제시하면 사용자가 방향을 잡는 데 필요한 계층 구조가 사라진다.

##### 올바른 예

![10 대비를 올바르게 적용한 예 A](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/10_Contrast_do_a.png)

관련된 정보와 콘텐츠 유형을 묶은 다음, 적절한 간격을 두어 의존 관계나 유사성을 강조한다.

##### 잘못된 예

![11 대비를 잘못 적용한 예 A](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/11_Contrast_dont_a.png)

콘텐츠를 적절히 정리하고 공간으로 요소를 구분하지 않으면, 한 콘텐츠가 다른 콘텐츠와 어떤 관계인지 파악하기 어렵다.

<a id="grid-influencers"></a>

## 그리드에 영향을 주는 요소

개요에서 설명했듯이, 그리드에 영향을 주는 요소는 UI에 들어올 때 페이지의 기본 그리드를 줄이는 컴포넌트다. 사용자 행동의 결과로 나타날 수도 있고 제품 페이지의 일부로 계속 표시될 수도 있다.

기본 페이지 그리드는 제품의 화면 전환점에만 반응한다. 반면 그리드에 영향을 주는 요소는 표시되거나 작동할 때마다 그리드와 열에 영향을 주어 페이지 콘텐츠의 크기와 배치를 바꾼다.

이 [그리드 영향 요소에 관한 내용](https://pages.github.ibm.com/cdai-design/pal/patterns/grid-influencers/usage/)은 Carbon for IBM Products PAL에서 시작되었다. 더 많은 사람이 참고할 수 있도록 관련 내용을 이 페이지로 가져왔다.

<a id="usage"></a>

### 사용법

콘텐츠가 그리드에 영향을 주는 주요 경우는 왼쪽 내비게이션과 안으로 밀려 들어오는 측면 패널 두 가지다.

<a id="left-hand-navigation"></a>

#### 왼쪽 내비게이션

대부분의 IBM 제품은 [Carbon UI Shell](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/guidelines)의 그리드 영향 요소 변형을 사용한다. 따라서 왼쪽 내비게이션 패널은 Carbon 전반에서 가장 흔한 그리드 영향 요소다. 왼쪽 내비게이션을 열고 닫을 때 열 개수는 유지되며, 열 너비는 할당된 공간에 맞춰 유동적으로 반응한다.

[![왼쪽 내비게이션 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_u8h2z1oh)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_u8h2z1oh)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_u8h2z1oh)

<a id="slide-in-side-panels"></a>

#### 안으로 밀려 들어오는 측면 패널

이 측면 패널도 그리드에 영향을 주는 요소의 한 예다. 사용자가 작업을 완료하기 위해 패널 정보와 페이지를 함께 참고해야 할 때 사용한다.

이 측면 패널은 Carbon for IBM Products에서 개발하고 유지하므로, [측면 패널 크기와 권장 사용법](https://pages.github.ibm.com/cdai-design/pal/components/side-panel/guidelines/)의 자세한 내용은 해당 사이트를 참고한다. _IBM 직원 전용 자료다._

![측면 패널의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/13_grid_influencer_side_panel.png)

측면 패널이 들어오면 페이지 콘텐츠의 크기가 조정되고 그리드의 열 개수가 줄어든다.

<a id="style-models"></a>

## 스타일 모델

스타일 모델은 기본 디자인 요소의 사용 방식을 단순하게 정리하여 디자이너의 결정을 돕는다. 예를 들어 IBM.com의 모든 페이지와 IBM 제품의 모든 화면은 [2x Grid](overview.md)를 사용하지만, 2x Grid는 다양한 동작과 사용 방식을 지원한다. 왼쪽 정렬, 가운데 정렬, 브라우저 전체 너비 사용이 모두 가능하다.

이러한 디자인 결정은 콘텐츠 요구사항에 따라 일관되게 내려야 한다. 스타일 모델은 특정 사용 방식의 조합을 그 조합이 가장 잘 지원하는 콘텐츠 유형과 연결한다.

이 모델에 포함되는 디자인 요소는 다음과 같다.

- 그리드
- [화면 영역](overview.md#screen-regions)
- 주요 컴포넌트: 마스트헤드, 푸터, 제품 UI 셸

스타일 모델을 구분하는 가장 큰 요소는 그리드이며, 특히 최대 화면 전환점보다 넓을 때의 동작이다. 다음은 최대 화면 전환점인 1584px 또는 99rem에서의 2x Grid다.

Carbon 전반에서 확인한 반복적인 스타일 모델은 다음과 같다.

| 스타일 모델            | 사용법과 예                                                                                                                                                                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 편집 콘텐츠 모델       | 이 기본 스타일 모델은 IBM.com의 대부분을 차지하는 마케팅 페이지에서 주로 사용한다. 편안하게 탐색할 수 있도록 콘텐츠를 가운데 배치하며, 다양한 표현형 레이아웃을 지원한다. Checkout 애플리케이션처럼 정보 밀도가 낮은 일부 제품 화면에서도 이 모델을 사용할 수 있다. |
| 제품·문서 모델         | 깊은 조직적 계층 구조를 가진 긴 콘텐츠에는 제품·문서 모델을 사용한다. 왼쪽 내비게이션 패널을 전제로 하며, 콘텐츠 너비를 최댓값 안으로 제한한다. 대부분의 IBM 제품 UI, IBM Docs, Cloud Docs, 이 디자인 시스템 지침 사이트가 그 예다.                                 |
| 고밀도 인터페이스 모델 | 정보와 컨트롤을 표시하기 위해 화면의 모든 공간을 사용해야 할 때가 있다. 복잡한 제품 인터페이스, 카탈로그, 데이터 시각화 대시보드가 주로 해당한다. 이 모델은 브라우저의 전체 너비를 사용하므로, 화면이 클수록 더 많은 정보를 볼 수 있다.                             |

<a id="models"></a>

### 모델

<a id="2x-grid-at-max-breakpoint"></a>

#### 최대 화면 전환점에서의 2x Grid

![최대 크기의 2x Grid](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/14_2x_grid_max.png)

화면이 최대 화면 전환점보다 넓어지면 아래에서 진한 파랑으로 표시한 바깥 여백을 늘리거나, 필요에 따라 열을 2개씩 추가할 수 있다.

<a id="editorial-model"></a>

#### 편집 콘텐츠 모델

![편집 콘텐츠 스타일 모델](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/15_editorial_style_model.png)

최대 너비를 유지하고 그리드를 브라우저 가운데에 배치한다.

<a id="product-and-docs-model"></a>

#### 제품·문서 모델

![제품 스타일 모델](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/16_product_style_model.png)

최대 너비를 유지하고 그리드를 브라우저 왼쪽에 맞춰 배치한다.

<a id="high-density-interface-model"></a>

#### 고밀도 인터페이스 모델

![고밀도 스타일 모델](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/17_hi_density_style_model.png)

전체 너비를 사용하고 필요에 따라 열을 2개씩 추가한다.

<a id="style-models-in-ibm-software-product"></a>

### IBM 소프트웨어의 스타일 모델: 제품

편집 콘텐츠 경험과 제품 경험은 모두 제품·문서 스타일 모델을 사용할 수 있다는 점에서 일부 겹친다. 그러나 Carbon UI Shell의 [그리드 영향 요소](guidelines.md#grid-influencers) 변형은 소프트웨어 UI에서만 사용한다.

IBM 제품에서도 화면 공간을 최대한 활용하기 위해 고밀도 인터페이스 모델을 사용하는 경우가 있다. 현재 제품에서 가장 두드러지는 예는 Cloud Catalog다.

![22 제품 스타일 모델의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/22_product_style_model.png)

IBM 제품 화면에 적용한 제품·문서 모델

![23 고밀도 스타일 모델의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/23_hi-density_style_model.png)

IBM Cloud 카탈로그에 적용한 고밀도 인터페이스 모델

<a id="gutter-modes"></a>

## 거터 모드

Carbon의 Figma 템플릿은 화면 전환점과 관계없이 기본 거터를 32px로 설정한다. 텍스트 블록은 컨테이너 안팎에서 모두 32px보다 좁은 거터를 사용하지 않기 때문이다. 다만 컨테이너와 컴포넌트에는 넓은 모드(기본값), 좁은 모드, 압축 모드의 세 가지 거터 구조가 있다. 이 구조는 컨테이너와 일부 컴포넌트가 거터 안으로 걸쳐 들어가도록 하여 글자 정렬을 맞춘다.

![24 넓은 거터 모드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/24_wide_gutter_mode.png)

넓은 모드의 32px 거터

![25 좁은 거터 모드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/25_narrow_gutter_mode.png)

좁은 모드의 16px 거터

![26 압축 거터 모드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/26_condensed_gutter_mode.png)

압축 모드의 1px 거터

<a id="wide-gutter-mode"></a>

### 넓은 거터 모드

Carbon의 기본 거터 모드로, 16개 열과 32px 거터를 사용한다. 넓은 모드에서는 컨테이너 가장자리가 거터 안으로 들어가지 않으므로 컨테이너 안의 글자는 열 위에 놓이지 않는다.

<a id="when-to-use"></a>

#### 사용할 때

목적지가 서로 다른 별개의 정보를 다룰 때 넓은 거터 모드를 사용한다. 여유 공간을 충분히 확보해야 명확하고 읽기 쉬운 텍스트 중심 상황에도 적합하다.

입력 필드와 드롭다운처럼 라벨이 있는 고정 컴포넌트는 반드시 넓은 거터 모드를 사용해야 한다. 따라서 폼 필드를 배치할 때 이 모드를 사용한다. 모든 거터 모드에 적용되는 공통 규칙은 글자가 거터 안으로 들어가지 않아야 한다는 것이다. 필드의 글자를 열에 맞추려고 라벨을 거터 안으로 밀어 넣지 않는다.

![27 넓은 거터 모드 적용 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/27_wide_gutter_mode_example.png)

참고: 실제 구현된 이 페이지에는 왼쪽 내비게이션 패널도 있지만, 예를 단순하게 보여 주기 위해 그림에서 제거했다.

##### 올바른 예

![28 넓은 거터를 올바르게 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/28_wide_gutter_do.png)

컨테이너 바깥의 글자, 컴포넌트, 타일을 열에 맞춰 정렬한다.

##### 잘못된 예

![29 넓은 거터를 잘못 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/29_wide_gutter_dont.png)

정렬을 맞추려고 글자를 열 구조에서 벗어나게 하지 않는다.

<a id="narrow-gutter-mode"></a>

### 좁은 거터 모드

좁은 거터 모드는 제품 구현에서 가장 흔히 선택하는 방식이다. 목적은 글자 정렬을 더 쉽게 맞추는 것이다. 글자가 아닌 컨테이너가 거터 안으로 16px 들어가게 한다. 그러면 컨테이너 바깥의 제목과 본문을 컨테이너·컴포넌트 안의 글자에 맞춰 정렬할 수 있다. 이 배열은 아랍어와 히브리어처럼 오른쪽에서 왼쪽으로 읽는 언어에도 쉽게 반전하여 적용할 수 있다.

<a id="when-to-use-2"></a>

#### 사용할 때

목적지가 서로 다른 별개의 정보를 다루면서 공간도 절약하고 싶을 때 좁은 거터 모드를 사용한다. 이 모드는 구성을 더 간결하게 보이게 하고 컨테이너 안팎의 글자 정렬을 최대한 맞춘다.

앞서 설명했듯이 입력 필드와 드롭다운처럼 라벨이 있는 고정 컴포넌트는 거터 안으로 들어가지 않아야 한다.

![30 좁은 거터 모드 적용 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/30_narrow_gutter_mode_example.png)

##### 올바른 예

![31 좁은 거터를 올바르게 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/31_narrow_gutter_do.png)

컨테이너 안의 컴포넌트를 열 경계에 맞춰 정렬한다.

##### 잘못된 예

![32 좁은 거터를 잘못 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/32_narrow_gutter_dont.png)

어떤 경우에도 글자를 거터 안으로 넣지 않는다. 탭의 위치를 참고한다.

<a id="condensed-gutter-mode"></a>

### 압축 거터 모드

거터를 구분하려면 타일이나 카드에 배경보다 어두운 1px 테두리를 추가해야 한다. 다크 테마에서는 배경보다 밝은 테두리를 사용한다. 이 테두리는 사용자가 여전히 배경색으로 인식하면서도 거터를 구별할 수 있을 만큼의 선명함을 더한다. 이 테두리에는 `$border-subtle` 층 토큰을 사용한다.

<a id="when-to-use-3"></a>

#### 사용할 때

대시보드나 개요 페이지처럼 별개의 정보가 모여 하나의 큰 그림을 만들 때 압축 거터를 사용하기 좋다. 포털, 리소스 타일, 제품 도입 UI에서도 볼 수 있다. 실제 사용 예는 [IBM Design Language 홈페이지](https://www.ibm.com/design/language/)를 참고한다.

앞서 설명했듯이 입력 필드와 드롭다운처럼 라벨이 있는 고정 컴포넌트는 절대로 거터 안으로 들어가지 않아야 한다.

![33 압축 거터 모드 적용 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/33_condensed_gutter_mode_example.png)

##### 올바른 예

![34 압축 거터를 올바르게 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/34_condensed_do.png)

컨테이너 안팎의 모든 글자를 열 그리드에 맞춰 정렬한다.

##### 잘못된 예

![35 압축 거터를 잘못 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/35_condensed_dont.png)

어떤 경우에도 글자를 거터 안으로 넣지 않는다.

<a id="mixing-gutter-modes"></a>

## 거터 모드 조합

v11부터 [Carbon의 Grid 컴포넌트](https://react.carbondesignsystem.com/?path=/story/elements-grid--default)는 CSS Grid를 사용한다.

<a id="nested-grids-subgrid"></a>

### 중첩 그리드: 서브그리드

그리드 컴포넌트를 서로 중첩하여 복잡한 레이아웃을 만들 수 있다. 다른 그리드의 자식인 그리드는 자동으로 서브그리드가 된다. 서브그리드는 항상 열 안에 넣어야 한다. 그래야 상속할 열 개수와 정의가 올바르게 설정된다. 또한 서브그리드를 열로 감싸면 sm, md 같은 반응형 매개변수를 그 열에 지정할 수 있으며, 서브그리드도 이 값을 상속하여 그 범위 안에서 동작한다.

![36 중첩 그리드의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/36_nested_example.png)

그리드를 중첩하면 서브그리드 안의 항목도 그리드에 맞춰 정렬할 수 있다.

<a id="mix-and-match"></a>

### 조합하여 사용하기

대부분의 플랫폼에서 거터 모드 조합은 예외보다 일반적인 방식이 된다. 특히 입력 필드나 드롭다운처럼 라벨이 있는 컴포넌트에 32px 거터가 필요하기 때문이다. 예를 들어 텍스트 입력 컴포넌트의 라벨 글자는 입력값 글자와 같은 위치에 정렬되지 않는다. 따라서 자주 사용하는 컴포넌트를 배치하려면 좁은 모드와 압축 모드를 모두 넓은 모드와 함께 사용해야 한다.

다음에 몇 가지 예를 제시했다. 유용한 사례를 찾으면 계속 추가할 예정이다.

![37 거터 모드를 조합한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/37_mixing_modes_example.png)
