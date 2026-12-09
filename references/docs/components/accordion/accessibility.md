# Accordion — 아코디언 / 접근성 (accessibility)

- 원문: [accordion / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/accordion/accessibility)
- 원문 갱신일: 2026-09-09
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

아코디언은 세로로 쌓은 헤더 목록이다. 각 헤더는 연결된 콘텐츠 구역을 보여 주거나 숨긴다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

아래에 보인 특정 경우에는 디자인 주석이 필요하다. 하지만 표준 아코디언 컴포넌트에는 Carbon이 이미 접근성을 반영했다.

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

각 아코디언은 탭 정지 위치다. `Space`나 `Enter` 키로 아코디언을 펼치거나 접는다. 아코디언은 기본적으로 접혀 있다. 펼친 아코디언 안의 대화형 요소는 자동으로 탭 순서에 들어간다.

![아코디언 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-accessibility-1.png)

_아코디언과 펼친 콘텐츠 안의 대화형 요소는 탭 순서에 있고 키보드로 조작할 수 있다._

<a id="labeling-and-states"></a>

### 라벨과 상태

아코디언의 접힘·펼침 상태는 기본적으로 [프로그램으로 설정](https://www.ibm.com/able/requirements/requirements/#4_1_2)된다. 그래서 디자이너가 갈매기형(chevron) 아이콘의 [대체 텍스트](https://www.ibm.com/able/toolkit/design/content/#alternative-text-for-visuals)를 제공할 필요가 없다.

![펼친 아코디언과 접힌 아코디언](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-accessibility-2.png)

_Carbon이 갈매기형 표시의 접근성을 처리한다._

<a id="design-considerations"></a>

## 디자인 고려 사항

다음 경우에는 디자인 주석이 필요하다.

<a id="headings"></a>

### 제목

Carbon 아코디언은 기본적으로 제목(heading)으로 설정되지 않는다. 접근성을 높이려면 제품에서 처음 나타나는 아코디언에 제목이라고 주석을 단다. 필요하면 아코디언의 제목 수준도 주석으로 단다. [제목 수준 표시](https://www.ibm.com/able/toolkit/design/content/#headings)를 참고한다.

![제목에 대한 H1, H2 주석과 ‘아코디언 제목을 제목으로 포함’하라는 안내](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-accessibility-3.png)

_아코디언 제목이 제목 역할을 하면 개발을 위해 주석을 단다._

<a id="alignment"></a>

### 정렬

Carbon 갈매기형 아이콘은 기본적으로 오른쪽 정렬이다. 하지만 왼쪽 정렬한 갈매기형 아이콘이 저시력 사용자에게 더 접근성이 좋다. 펼침·접힘 표시가 아코디언 제목에 더 가깝기 때문이다.

![‘갈매기형 아이콘을 아코디언 제목 왼쪽에 둔다’는 주석](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-accessibility-4.png)

_아코디언 갈매기형 아이콘을 왼쪽 정렬해야 하면 주석을 단다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 아코디언 헤더의 역할은 `<button>`이며, `aria-expanded` 속성을 `"true"`나 `"false"`로 설정한다.
- 버튼에는 버튼이 제어하는 패널의 고유 id로 설정한 `aria-controls` 속성이 있다.
- 아코디언은 보통 묶어서 쓰므로 Carbon은 각 버튼을 순서 없는 목록의 목록 항목 안에 넣는다. 이는 화면 낭독기 사용자에게 추가 맥락을 준다. 아코디언을 하나만 쓰면 목록에 넣지 않는다.
- 아코디언 제목을 제목으로 쓰면 버튼을 알맞은 제목 수준의 요소로도 감싼다. ARIA로 제목 역할과 수준(`aria-level`)을 모두 설정할 수 있다.
- 자세한 안내는 [ARIA 작성 지침](https://www.w3.org/TR/wai-aria-practices-1.2/#accordion)을 참고한다.
