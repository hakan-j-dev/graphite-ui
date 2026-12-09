# Global header — 전역 헤더

- 원문: [Global header](https://www.carbondesignsystem.com/building-blocks/core/patterns/global-header)
- 원문 갱신일: 2026-08-11
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

전역 헤더는 일관되고 익숙하며 사용하기 쉬운 상호작용 패턴으로 UI를 탐색하고 현재 위치를 파악하도록 돕는다.

<a id="overview"></a>

## 개요

전역 헤더는 제품 UI의 핵심이다. 현재 제품과 시스템 전체의 기능을 지속적으로 제공한다. macOS 메뉴 막대나 Windows 시작 표시줄처럼 제품의 로컬 탐색을 여는 일정한 위치를 제공하며 시스템 설정, 알림, 제품 전환 같은 전역 기능에 어디서나 접근하게 한다.

이 패턴은 UI Shell로 제품 내부와 제품 사이를 탐색하는 기본 방법을 다룬다. 제품의 일관성을 확보하는 기법도 소개한다.

<a id="anatomy-of-a-global-header"></a>

### 전역 헤더의 구성

![전역 헤더 구성도](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-anatomy.png)

1. **메인 메뉴:** 메인 메뉴 아이콘으로 [왼쪽 패널](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel) 같은 제품 탐색을 연다.
2. **헤더 이름:** IBM 제품은 이름 앞에 항상 ‘IBM’을 붙인다. 이름의 링크는 해당 도메인의 홈으로만 연결해야 한다.
3. **헤더 링크:** 필요하면 제품 탐색용 링크를 제공한다. 새 탭을 열거나 다른 도메인으로 연결하지 않는다. 화면이 좁으면 사이드 메뉴로 이동한다.
4. **하위 메뉴:** 필요하면 제품 탐색용 하위 메뉴를 제공한다. 클릭으로 열고 항목 선택, 메뉴 밖 클릭, 메뉴 레이블 클릭으로 닫는다. 열려 있으면 Chevron이 위쪽을 향해야 한다. 메뉴 레이블은 펼치기 전용이며 다른 제품 페이지로 연결하는 링크를 겸할 수 없다.
5. **유틸리티:** 사이트 어디서나 사용할 시스템 수준의 전역 도구를 배치한다. 아이콘으로 특정 영역에 바로 이동시키지 않는다. 대신 제품의 다른 위치에 접근할 수 있는 패널을 연다.
6. **Switcher:** 제품과 시스템 사이를 쉽게 오가게 한다. 최근 사용 앱, 자주 쓰는 앱, 계정에 연결된 모든 앱을 제공하는 데 적합하다. 목록이 관리 가능한 크기라면 시스템에서 사용할 수 있는 모든 앱·제품을 포함한다.

<a id="header-and-panel-persistence"></a>

### 헤더와 패널의 유지 범위

Global과 Local은 UI에서 헤더 요소가 놓이는 위치와 유지되는 범위를 뜻한다.

| 유지 범위     | 정의                                                                                                                               |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Global — 전역 | UI 어디에서나 존재한다. 탐색, 인증, 알림처럼 언제든 필요할 수 있는 시스템·제품 항목을 포함한다. 맥락이 바뀌어도 일관되게 유지한다. |
| Local — 로컬  | 특정 제품의 맥락 안에 존재하는 탐색이며 제품 수준 과제를 수행하는 수단을 제공한다. 따라서 제품마다 달라진다.                       |

<a id="task-hierarchy"></a>

### 과제의 계층

과제 계층은 각 과제가 영향을 미치는 범위를 설명한다. 여기서 ‘제품’은 제품, 앱, 서비스 제공 항목, 웹 자산을 포괄하는 넓은 의미다.

| 과제   | 정의                                                                                                                   |
| ------ | ---------------------------------------------------------------------------------------------------------------------- |
| 시스템 | 플랫폼의 주요 영역 탐색과 알림·설정 같은 시스템 도구 접근을 포함한다. 시스템 전체에 적용되는 속성을 관리하는 수준이다. |
| 제품   | 제품 내부 탐색과 핵심 기능 접근을 포함한다. 사용자가 제품의 주요 기능과 직접 상호작용하는 수준이다.                    |

<a id="examples"></a>

### 예시

다음 표는 전역·로컬 영역에 나타나는 일반적인 시스템·제품 과제다.

| 시스템 과제   | 제품 과제                                                                            |                                                                                                                                    |
| ------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| **전역 유지** | 로그인, 알림, 프로필, 대시보드 링크, 시간 설정, 청구 정보, 사용자 권한, 제품 간 전환 | 로컬 탐색을 여닫는 햄버거 메뉴. 앱 탐색·문서 미리보기 표시와 숨김. 새 파일·저장·취소처럼 제품들이 공유하는 로컬 행동의 일관된 배치 |
| **로컬 유지** | 사용자 권한 관리, 알림 환경설정 같은 자세한 시스템 전역 설정                         | 문서 댓글, 같은 수준 리소스 사이의 이동. 예를 들어 컨테이너·데이터베이스·문서 간 이동. 제품 내부 모드 선택                         |

<a id="configurations"></a>

## 구성

제품·플랫폼은 사용자와 정보 요구에 맞는 Shell 컴포넌트와 구성을 선택할 수 있다. 단순한 제품은 헤더나 사이드 패널만 사용할 수 있다. 복잡한 제품은 깊은 탐색 구조를 수용하도록 여러 Shell 컴포넌트를 조합해야 한다.

![같은 정보 구조에 헤더와 왼쪽 탐색을 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/configurations.png)

단순한 정보 구조를 헤더만 또는 왼쪽 패널만으로 구성할 수 있음을 보여주는 예시다.

<a id="header-only"></a>

### 헤더만 사용

주요 구역이 적고 보조 탐색이 필요하지 않으면 UI Shell 헤더를 독립적인 탐색으로 사용할 수 있다. 사이트 제목, 탐색 링크·Dropdown, 헤더 아이콘을 제공한다. 사용자가 사이트를 이동하는 동안 항상 화면에 유지한다.

본문의 가로 공간은 넓어지지만 헤더의 탐색 항목 수는 제한된다. 계속 열려 있어야 하는 하위 메뉴는 본문을 덮고 방해하므로 적합하지 않다. 그런 메뉴가 필요하면 왼쪽 패널을 조합한다.

![전역 탐색으로 헤더를 사용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-only-example.png)

헤더만 사용하는 탐색의 예시다.

<a id="header-with-left-panel"></a>

### 헤더와 왼쪽 패널

왼쪽 패널에는 더 많은 항목을 세로로 쌓을 수 있다. 헤더와 조합하면 계층을 한 단계 더 제공한다. 헤더만 쓰는 구성과 달리 하위 메뉴를 열어 두어도 본문을 덮거나 방해하지 않는다.

![왼쪽 패널의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-leftpanel-example.png)

왼쪽 패널만 사용하는 탐색의 예시다.

<a id="navigation"></a>

## 탐색

<a id="global"></a>

### 전역

전역 탐색은 UI에 항상 존재한다. 예시에서는 [UI Shell 헤더](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header)에 시스템 링크 두 개(A)를, Switcher에 시스템 링크 다섯 개를 배치했다.

![전역 탐색으로 헤더를 사용하는 구성도와 화면](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/global.png)

이 예의 전역 헤더에는 시스템 탐색 요소만 있다.

다음 예의 [UI Shell 헤더](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header)는 전역 영역에 시스템(A)과 제품(B) 링크를 함께 둔다. 시스템 링크는 오른쪽, 제품 링크는 왼쪽에 정렬한다. 좁은 화면에서 헤더 공간이 부족하면 시스템 링크는 오른쪽 Shell 패널, 제품 링크는 왼쪽 Shell 패널로 이동한다.

![전역 탐색으로 헤더를 사용하는 구성도와 화면](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/global_02.png)

이 예의 전역 헤더에는 제품(B)과 시스템(A) 탐색 요소가 함께 있다.

<a id="local"></a>

### 로컬

로컬 탐색은 제품 안의 영역 사이를 이동하게 한다. 보통 한 영역을 벗어나지 않고 전체 작업을 수행하도록 관련 페이지들을 묶는다.

![제품 서비스 내부를 탐색하는 왼쪽 패널의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/within-offering.png)

제품 탐색으로 UI Shell 왼쪽 패널을 사용한 예시다.

관련 제품들은 탐색 구조를 공유해야 한다. 플랫폼 전반에서 비슷한 구조를 따르면 전환할 때의 변화를 줄이고 현재 위치를 다시 파악하는 시간을 줄일 수 있다. 화면과 상태를 오갈 때 생산성과 플랫폼이 빠르게 반응한다는 인식도 높아진다.

<a id="best-practices"></a>

## 모범 사례

<a id="persistent-data-and-ui-state"></a>

### 데이터와 UI 상태 유지

UI Shell은 제품·서비스 사이를 쉽게 오가게 한다. 페이지 상태를 유지하거나 복원하면 맥락과 진행 상황을 잃지 않고 영역을 오가며 과제를 끝낼 수 있다. 잃게 된다면 미리 알린다. 상태와 필터를 보존하면 상세 단계나 시작 화면을 거쳐도 원래 작업 위치로 돌아갈 수 있다.

한 방법은 Shell 메뉴의 URL에 중요한 상태를 기록하고 돌아왔을 때 해당 URL로 자동 복귀시키는 것이다. UI Shell 자체 기능이 아니므로 구현할 때 추가해야 한다.

<a id="sense-of-place"></a>

### 현재 위치의 인식

전역 헤더는 다른 영역으로 연결하는 것 이상의 역할을 한다. 전역적으로 유지되므로 사용자가 현재 위치를 자연스럽게 확인하는 데 적합하다.

위치뿐 아니라 상태도 포함한다. 로그인 여부, 사용 중인 계정, 다른 모드에 들어갔는지 등을 헤더에서 나타낼 수 있다.

<a id="drill-down-levels-and-breadcrumbs"></a>

### 상세 단계와 Breadcrumb

[Breadcrumb](https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb)은 앱의 계층에서 현재 위치를 보여주고 상위로 돌아가는 방법을 제공한다.

![상세 단계 탐색의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/drill-down-1.png)

Breadcrumb으로 상위 단계로 이동하는 예시다.

개요에서 특정 프로젝트·장치·자산 화면으로 이동하듯 새로운 맥락의 세부 내용을 탐색해야 하는 경우가 많다.

앱의 어떤 조작 요소도 상세 이동을 시작할 수 있다. 보통 선택한 대상에만 집중하는 새 페이지를 연다. 그 페이지는 제목 위에 루트까지 돌아가는 Breadcrumb 경로를 포함한다.

<a id="organizational-schemes"></a>

### 정보 구성 방식

제품 UI를 계획할 때 사업·기술 제약보다 사용자가 완료해야 하는 과제에 초점을 둔다. 새로운 사고방식을 강요하면 익숙해지는 데 더 오래 걸리고 제품과 플랫폼 사이의 경험도 끊긴다.

UI의 영역마다 다른 정보 구성 방식이 필요할 수 있다. 목표에 맞고 콘텐츠 접근을 개선하는 논리적인 묶음을 만든다.

<a id="most-recent"></a>

#### 최근 사용순

마지막으로 사용한 대상을 자주 찾는 사용자에게 유용하고 과거 맥락을 통해 발견을 돕는다. 다만 논리적인 묶음을 잃으므로 주된 구성보다 대체 구성에 더 적합할 수 있다.

<a id="customized"></a>

#### 사용자 맞춤

사용자가 자신의 요구에 맞게 탐색을 개인화할 수 있다.

<a id="audience"></a>

#### 사용자 유형

역할이나 권한을 반영한다. 해당 유형의 주요 과제를 강조할 수 있지만 과제가 여러 유형에 걸치거나 사용자가 역할을 바꾸면 발견하기 어려워질 수 있다.

<a id="alphabetically"></a>

#### 알파벳순

사용자가 무엇을 찾는지와 항목 이름을 알고 있어야 효과적이다. 같은 대상을 팝업·모달·라이트박스·대화상자처럼 다른 말로 찾으면 발견성이 낮아진다.

<a id="company-organization"></a>

#### 회사 조직

여러 앱·리소스·플랫폼이 함께 구성될 수 있다. 조직도나 기업·기술 인수의 역사가 아니라 적절한 도메인 모델을 탐색에 반영한다.

<a id="unbound-content"></a>

#### 제한 없이 늘어나는 콘텐츠

Shell 사이드 탐색에 수량 제한이 없는 콘텐츠를 넣지 않는다. 항목이 많아지면 사용성이 떨어진다. 사용자 생성 콘텐츠처럼 상한이 없는 항목은 상세 단계 탐색 패턴으로 제공한다.

<a id="accessibility"></a>

## 접근성

<a id="matching-source-code-order-to-the-visual-hierarchy"></a>

### 소스 순서를 시각적 계층과 맞춘다

WCAG 2.1의 [기법 C27](https://www.w3.org/WAI/WCAG21/Techniques/css/C27)은 UI 객체의 시각적 순서와 DOM 순서를 맞추도록 권장한다. 설계한 정보 계층을 시각적 사용자와 보조기기 사용자에게 똑같이 전달한다.

![텍스트 입력이 UI·HTML·접근성 트리에 나타나는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/matching-dom-visual.png)

텍스트 입력이 UI·HTML·접근성 트리에 나타나는 예시다.

프로비저닝이나 Wizard처럼 단계의 의미를 탐색의 구성으로 전달한다면 특히 필요하다. CSS 위치가 DOM 순서와 다르면 의도한 묶음과 순서의 의미를 잃을 수 있다.

특정 상황에서는 CSS로 DOM과 다른 시각적 순서를 사용하는 것이 도움이 될 수 있다. 예를 들어 좁은 모바일 화면에서는 상단 탐색을 사용자 맥락에 더 적합한 다른 위치로 옮길 수 있다.

![넓은 화면의 헤더 탐색과 좁은 화면의 사이드 탐색](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/nav_priority_changes.png)

1. 넓은 화면에서는 탐색 항목이 헤더에 있다. 2. 좁은 화면에서는 사이드 탐색으로 이동한다.

<a id="navigating-content-by-headers"></a>

#### 제목으로 콘텐츠 탐색

화면 읽기 프로그램 사용자는 사이트 영역뿐 아니라 페이지 내용도 해당 도구로 탐색한다. 시각적으로 큰 제목을 훑듯 보조기기 사용자도 정보 계층을 이해해야 효율적으로 탐색할 수 있다.

모든 사용자가 같은 구조를 이해하도록 제목의 모습과 실제 제목 태그의 계층을 맞춘다. 방법은 WCAG의 [제목 구성 설명](https://www.w3.org/WAI/tutorials/page-structure/headings/)을 확인한다.

<a id="keyboard-navigation"></a>

### 키보드 탐색

<a id="skip-to-main-content"></a>

#### 본문으로 건너뛰기

키보드로 사이트를 탐색하는 사용자도 있다. 주 탐색에서 초점을 시작하면 다른 영역으로 빠르게 갈 수 있지만 항목이 많으면 본문에 도달하기 전에 너무 많은 탭 이동이 필요할 수 있다.

[성공 기준 2.4.1 — 반복 영역 건너뛰기](https://www.w3.org/TR/2016/NOTE-WCAG20-TECHS-20161007/G1)는 탐색의 첫 초점 요소에 본문 바로가기 링크를 제공하는 방식을 제안한다. 반복 탐색을 건너뛰고 주 콘텐츠를 바로 조작할 수 있게 한다.

<a id="landmark-regions"></a>

#### Landmark 영역

비슷한 콘텐츠 영역을 묶고 역할을 부여한다. 보조기기 사용자가 개별 요소가 아니라 영역 사이를 이동하여 사이트를 빠르게 탐색할 수 있다.

대표적인 영역은 navigation, main, form, banner, search다. 탐색 영역이 여러 개면 각각 다른 레이블을 부여한다.

![탐색·검색·본문 Landmark](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/landmark_zones.png)

1. 탐색 Landmark 2. 검색 Landmark 3. 본문 Landmark

<a id="navigating-the-page-via-regions"></a>

#### 영역 단위 페이지 탐색

탐색이 시각적으로 묶인 모습을 볼 수 없는 사용자에게 도움이 된다. 콘텐츠 구조를 이해하고 어떤 행동과 이동이 가능한지 파악하는 데 중요한 역할을 한다.

![Rotor 기능을 사용하는 화면](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/voiceover.png)

Rotor 기능을 사용하는 화면이다.

<a id="related"></a>

## 관련 문서

- [UI Shell 헤더](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header)
- [UI Shell 왼쪽 패널](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel)
- [UI Shell 오른쪽 패널](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel)
- [Breadcrumb](https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb)

<a id="references"></a>

## 참고 자료

- David R. Danielson, [웹 탐색에서의 전환 변동성](https://www.researchgate.net/publication/240859594_Transitional_volatility_in_web_navigation), 2003년
- Susan Farrell, [유틸리티 탐색의 의미와 설계 방법](https://www.nngroup.com/articles/utility-navigation/), 2015년
- IBM Design, [접근성 안내서](http://accessibility-handbook.mybluemix.net/design/a11y-handbook/), 2019년
- James Kalbach, [웹 탐색 설계](https://www.oreilly.com/library/view/designing-web-navigation/9780596528102/ch04.html), 2007년
- WebAIM, [탐색 건너뛰기 링크](https://webaim.org/techniques/skipnav/), 2013년
- [웹 콘텐츠 접근성 지침](https://www.w3.org/WAI/standards-guidelines/wcag/), W3C, 2018년

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 의견이나 질문, 기능 요청, 그 밖의 제안을 남겨 이 지침의 개선에 참여할 수 있다.
