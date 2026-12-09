# Accessibility — 접근성 / 색상 (color)

- 원문: [accessibility / color](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/color)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/accessibility/color.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Carbon은 접근성 권장 사항을 따라 포용적이고 접근 가능한 웹·소프트웨어 경험을 만들도록 돕는다.

<a id="overview"></a>

## 개요

시각 장애에는 저시력, 색각 이상, 전맹이 포함된다. Carbon 컴포넌트는 시각 장애의 전체 범위를 지원하도록 설계되어 있지만, 디자이너는 컴포넌트를 올바르게 사용하도록 계속 주의해야 한다.

<a id="color-contrast"></a>

## 색상 대비

Carbon은 색상 대비 비율을 포함하여 시스템의 모든 표준 테마에서 [WCAG AA 기준](https://www.w3.org/TR/UNDERSTANDING-WCAG20/visual-audio-contrast-contrast.html)을 충족하기 위해 노력한다.

| 요소 유형   | 대비 비율 |
| ----------- | --------- |
| 일반 글자   | 4.5:1     |
| 큰 글자     | 3:1       |
| UI 컴포넌트 | 3:1       |

**일반 글자**

일반 글자와 글자가 포함된 이미지는 대비 비율이 최소 **4.5:1**이어야 한다.

**큰 글자**

큰 글자, 즉 보통·가는 굵기에서 최소 24px이거나 세미볼드에서 최소 19px인 글자는 대비 비율이 **3:1**이어야 한다.

**고정되지 않은 배경 위의 글자**

그라데이션 배경이나 이미지 위에 글자를 표시할 때는 글자가 나타나는 모든 위치에서 색상 대비 기준을 충족하는지 확인한다. 글자와 배경이 서로 독립적으로 움직이는 패럴랙스 화면이나 애니메이션에서는 특히 중요하다.

UI 컴포넌트의 상태와 경계를 나타내는 시각 정보는 인접한 색상과 대비 비율이 3:1이어야 한다. [IBM 점검 항목 1.4.11 비텍스트 대비](https://www.ibm.com/able/requirements/requirements/#1_4_11)를 참고한다.

<a id="use-of-color-and-color-blindness"></a>

### 색상 사용과 색각 이상

정보 전달, 행동 표시, 응답 요청, 시각 요소 구분에 색상만 사용하지 않는다. 색상을 사용하여 설계할 때는 색각 이상 시뮬레이터로 콘텐츠가 잘 보이는지 살피면 도움이 된다. Figma에서는 [Stark](https://www.figma.com/community/plugin/732603254453395948/Stark) 플러그인을 권장한다.

![색각 이상 사용자에게 색상이 어떻게 대응되는지 보여 주는 무지개 팔레트](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-accessibility-1.png)

<a id="tools"></a>

## 도구

### [High Contrast Chrome 플러그인](https://chrome.google.com/webstore/detail/high-contrast/djcfdncoelnlbldjfhinnjlhdjlikmph/related?hl=en)

### [Stark Figma 플러그인](https://www.figma.com/community/plugin/732603254453395948/Stark)

### [색상 대비 검사 도구](https://marijohannessen.github.io/color-contrast-checker/)

<a id="resources"></a>

## 참고 자료

### [IBM Equal Access 도구](https://www.ibm.com/able/toolkit/tools/)

### [IBM 웹 접근성 점검표](https://www.ibm.com/able/requirements/requirements/)

### [WCAG 2.1 지침](https://www.w3.org/TR/WCAG21/)

### [W3C 저시력 요구사항](https://www.w3.org/TR/low-vision-needs/)
