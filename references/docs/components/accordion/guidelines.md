# Accordion — 아코디언 / 사용 지침 (guidelines)

- 원문: [accordion / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/accordion/guidelines)
- 원문 갱신일: 2026-09-09
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

아코디언은 세로로 쌓은 헤더 목록이다. 각 헤더는 연결된 콘텐츠 구역을 보여 주거나 숨긴다.

<a id="overview"></a>

## 개요

아코디언 컴포넌트는 점진적 공개로 좁은 공간에 많은 콘텐츠를 담는다. 헤더 제목은 콘텐츠의 큰 개요를 보여 주어 사용자가 읽을 구역을 정하게 한다.

아코디언은 정보 처리와 발견을 더 효과적으로 만들 수 있다. 하지만 사용자에게 콘텐츠를 숨기므로, 사용자가 포함된 콘텐츠를 모두 알아차리거나 읽지 못할 수 있다는 점을 고려해야 한다.

<a id="when-to-use"></a>

### 사용할 때

- 관련 정보를 정리할 때
- 콘텐츠를 모두 읽는 것이 중요하지 않을 때 페이지를 줄이고 스크롤을 줄이려는 경우
- 모바일 화면이나 사이드 패널처럼 공간이 부족하여 긴 콘텐츠를 한 번에 모두 보여 줄 수 없을 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 중첩할 수 있는 많은 정보를 정리할 때는 [트리 뷰](../tree-view/guidelines.md)를 대신 고려한다.
- 사용자가 콘텐츠를 모두 읽을 가능성이 높으면 아코디언을 쓰지 않는다. 클릭이 한 번 더 필요해 부담이 늘기 때문이다. 대신 일반 제목이 있는 스크롤 페이지를 쓴다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![아코디언 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-anatomy.png)

1. **헤더:** 구역 제목이 있으며 패널을 보여 주는 제어 요소다.
2. **아이콘:** 패널이 열렸는지 닫혔는지 나타낸다.
3. **패널:** 아코디언 헤더와 연결된 콘텐츠 구역이다.

<a id="alignment"></a>

### 정렬

<a id="flush-alignment"></a>

#### 맞붙임(flush) 정렬

사이드 패널이나 사이드바처럼 페이지의 좁은 공간에서 설계할 때는 맞붙임 정렬을 사용하여 다른 콘텐츠와 글자 정렬을 더 잘 맞춘다. 맞붙임 정렬은 페이지에서 서로 가까운 컴포넌트 사이에 구분선이 겹쳐 모이는 것을 피하는 데도 쓴다.

![아코디언 맞붙임 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-flush.png)

맞붙임 정렬은 행 제목과 갈매기형 아이콘을 안쪽 여백 0px로 두어 구분선에 딱 붙인다. 마우스 올림과 포커스 상호작용 상태에서는 왼쪽과 오른쪽에 16px 안쪽 여백이 추가된다.

![아코디언 맞붙임 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-flush-spec.png)

<a id="icon-alignment"></a>

#### 아이콘 정렬

기본적으로 갈매기형 아이콘은 헤더의 `end` 쪽에 있다. 그래서 `start` 쪽의 제목이 레이아웃의 다른 글자 요소와 정렬된다. 이것이 선호하는 정렬이다.

하지만 드물게 아코디언을 수정하여 아이콘을 제목 앞 `start` 쪽에 두고 트리처럼 동작하게 할 수 있다. 대부분은 기본 `end` 정렬을 사용한다. 특히 순수한 콘텐츠나 문서 용도에서는 더 그렇다. 아코디언의 아이콘 위치는 페이지 전체에서 일관되어야 하며 번갈아 바꾸지 않는다.

![권장: 기본 end 아이콘 정렬을 사용하여 아코디언 글을 페이지의 다른 콘텐츠와 정렬한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-alignment-do-1.png)

권장: 대부분의 경우 기본 end 아이콘 정렬을 사용하여 아코디언 글을 페이지의 다른 콘텐츠와 정렬한다.

![권장: 트리 같은 기능에는 아이콘을 start 쪽에 둔다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-alignment-do-2.png)

권장: 드물게 트리 같은 기능에는 아이콘을 start 쪽에 둘 수 있다.

<a id="placement"></a>

### 배치

아코디언은 페이지 주 콘텐츠와 함께 두거나 사이드 패널, 타일 같은 컨테이너 안에 둘 수 있다.

![아코디언 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-placement-2.png)

<a id="grid-placement"></a>

#### 그리드 배치

기본 정렬의 아코디언을 2x 그리드에 둘 때는 들여 쓴 제목과 콘텐츠가 그리드 열에 맞고, 위·아래 테두리는 거터로 걸친다. 하지만 아코디언을 [맞붙임 정렬](#alignment)로 수정할 수 있다. 이때 제목과 콘텐츠는 안쪽 여백 0px인 위·아래 테두리와 맞붙는다.

![아코디언 그리드 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-placement-1.png)

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="title"></a>

#### 제목

- 제목은 명확하고 설명적이면서도 최대한 짧아야 한다.
- 각 제목은 페이지의 정보 구조에 맞는 [heading 역할](https://www.w3.org/TR/wai-aria-practices-1.1/#wai-aria-roles-states-and-properties)(h1-h6)로 감싼다.

<a id="body-copy"></a>

#### 본문

- 구역 안의 콘텐츠는 필요하면 문단으로 나누고 하위 제목을 넣을 수 있다.

<a id="scrolling-content"></a>

### 스크롤 콘텐츠

아코디언 콘텐츠가 화면보다 길면 아코디언 전체가 세로로 스크롤되어야 한다. 개별 패널 안에서 콘텐츠를 스크롤하지 않는다. 아코디언에서 콘텐츠를 가로로 스크롤하지 않는다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

아코디언 컴포넌트에는 **접힘**과 **펼침**의 두 가지 주 상태가 있다. 아코디언 끝의 갈매기형 아이콘이 현재 상태를 나타낸다. 아래를 가리키면 접힘, 위를 가리키면 펼침이다.

아코디언은 기본적으로 모든 콘텐츠 패널이 닫힌 접힘 상태로 시작한다. 접힘 상태로 시작하면 사용자는 제공되는 정보의 큰 개요를 볼 수 있다.

![아코디언 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-state-1.png)

사용자는 아코디언의 각 구역을 따로 펼칠 수 있다. 여러 구역을 동시에 열어 둘 수 있다.

![여러 구역을 펼친 아코디언](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-state-2.png)

접힘·펼침 상태 외에도 아코디언에는 포커스, 마우스 올림, 비활성의 상호작용 상태가 있다. 자세한 내용은 [사양 탭](specifications.md)을 참고한다.

![아코디언 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-state-3.png)

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 갈매기형 아이콘을 클릭하거나 헤더 영역 어디를 클릭해도 상태를 바꿀 수 있다.

![아코디언 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-click-target-1.png)

<a id="keyboard"></a>

#### 키보드

사용자는 `Tab`이나 `Shift-Tab`을 눌러 아코디언 헤더 사이를 이동할 수 있다. 헤더 영역에 포커스가 있을 때 `Enter`나 `Space`를 누르면 상태를 바꿀 수 있다. 추가 키보드 상호작용은 [접근성 탭](accessibility.md)을 참고한다.

<a id="related"></a>

## 관련 컴포넌트

다음 컴포넌트도 콘텐츠를 정리하는 방법이다. 콘텐츠 컨테이너를 고를 때는 다루는 콘텐츠의 종류와 길이를 고려한다. 긴 콘텐츠에는 탭이나 콘텐츠 전환기가 나을 수 있고, 아주 짧은 콘텐츠에는 구조화 목록이 나을 수 있다.

- [콘텐츠 전환기](../content-switcher/guidelines.md)로 사용자는 화면의 같은 공간에서 둘 이상의 콘텐츠 구역 사이를 전환할 수 있다.
- [진행 표시기](../progress-indicator/guidelines.md)는 완료한 단계, 현재 단계, 앞으로의 단계를 보여 주어 선형 다단계 작업을 안내한다.
- [구조화 목록](../structured-list/guidelines.md)은 용어와 정의처럼 비슷하거나 관련된 콘텐츠를 묶는다.
- [탭](../tabs/guidelines.md)은 같은 맥락에 나타나는 정보 그룹 사이를 이동하게 하여 관련 콘텐츠를 정리한다.
- [트리 뷰](../tree-view/guidelines.md)는 중첩된 탐색 수준을 제공하는 계층 구조다.
