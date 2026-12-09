# Accessibility — 접근성 / 키보드 (keyboard)

- 원문: [accessibility / keyboard](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/keyboard)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/accessibility/keyboard.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Carbon은 접근성 권장 사항을 따라 포용적이고 접근 가능한 웹·소프트웨어 경험을 만들도록 돕는다.

<a id="overview"></a>

## 개요

키보드 접근성은 키보드에 의존하거나 키보드를 선호하는 사용자가 제품을 사용할 수 있게 한다. 모든 상호작용 콘텐츠와 요소에는 키보드 기능이 포함되어야 한다.

<a id="keyboard-accessibility"></a>

## 키보드 접근성

일반적인 키보드 조작에는 `tab` 키로 페이지의 상호작용 요소를 이동하고, `enter` 키나 `spacebar`로 포커스를 받은 요소를 실행하는 방법이 포함된다.

### [IBM 점검 항목 2.1.1 키보드](https://www.ibm.com/able/requirements/requirements/#2_1_1)

<a id="focus-indicators"></a>

### 포커스 표시

`tab` 키는 HTML 문서에 나오는 순서에 따라 페이지의 모든 상호작용 요소를 이동한다. 브라우저는 기본 시각 표시를 제공하며, 보통 포커스된 요소 주위의 테두리로 나타난다. 포커스를 받은 요소는 키보드로 실행할 수 있다.

#### [IBM 점검 항목 2.4.7 포커스 표시](https://www.ibm.com/able/requirements/requirements/#2_4_7)

<a id="navigation-order"></a>

### 탐색 순서

상호작용 요소가 포커스를 받는 순서는 논리적이고 예측 가능해야 한다. 소스 코드에서 요소를 배치하여 키보드 탐색의 탭 이동 계층을 만든다. 일반적인 흐름은 헤더, 기본 내비게이션, 콘텐츠 내비게이션의 순서이며, 왼쪽에서 오른쪽·위에서 아래로 이동한 뒤 푸터에서 끝난다. 모든 사용자에게 같은 경험을 제공하려고 노력한다.

내비게이션에는 기본적으로 접근 가능한 요소를 사용하여 키보드로 링크, 버튼, 폼 컨트롤을 실행할 수 있게 한다. 요소의 겉모습만 정의하지 말고 [의미에 맞는 HTML](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/keyboard/developers#use-semantic-html)로 목적과 의미를 전달한다. 필요하면 ARIA(Accessible Rich Internet Application) 라벨로 보강한다.

#### [IBM 점검 항목 2.4.3 포커스 순서](https://www.ibm.com/able/requirements/requirements/#2_4_3)

<a id="landmarks"></a>

### 랜드마크

적절한 HTML5 라벨을 사용하여 화면의 각 영역과 기능을 화면 읽기 프로그램 사용자에게 전달한다. 그러면 사용자가 원하는 영역으로 빠르게 이동할 수 있다.

#### [IBM 점검 항목 1.3.1 정보와 관계](https://www.ibm.com/able/requirements/requirements/#1_3_1)
