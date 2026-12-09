# Toggletip — 토글팁 / 사용 지침 (guidelines)

- 원문: [toggletip / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/toggletip/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

토글팁은 사용자 행동으로 실행되면 추가 정보를 보여 주거나 숨기며, 대화형 요소를 담을 수 있다.

<a id="overview"></a>

## 개요

토글팁은 사용자가 버튼을 클릭하면 보조 콘텐츠를 보여 주고, 사용자가 닫을 때까지 열려 있다. 토글팁은 UI 트리거와 토글팁 콘텐츠(팝오버 컴포넌트 기반)로 구성된다. 포커스 순서와 모든 기능을 키보드로 조작할 수 있게 하는 것을 포함해 접근성 요구 사항을 지키면 토글팁에 매우 다양한 정보와 대화형 요소를 넣을 수 있다.

![토글팁 개요](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-tip-usage-1.png)

<a id="toggletips-versus-tooltips"></a>

### 토글팁과 툴팁

툴팁과 토글팁은 생김새가 비슷하고 둘 다 대화형 트리거가 있지만, 실행 방식과 담을 수 있는 것이 다르다. 툴팁은 대화형이 아닌 짧은 보조 정보를 드러내야 할 때 마우스 올림이나 포커스로 나타난다. 토글팁은 사용자가 상호작용해야 하는 버튼 같은 대화형 요소를 보여 줘야 할 때 클릭이나 Enter로 쓴다.

<a id="when-to-use"></a>

### 사용할 때

- 열린 토글팁 안에 대화형 요소를 둬야 할 때 쓴다
- 맥락 안에서 빠르게 편집할 때 쓴다
- 콘텐츠 위에 겹치는 필터 패널에 쓴다

<a id="when-to-not-use"></a>

### 쓰지 않을 때

작업 흐름을 마치는 데 필요한 중요한 정보를 보여 주거나 필수 입력을 요청하는 데 쓰지 않는다. 대신 [모달 컴포넌트](../modal/guidelines.md)를 쓴다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![토글팁 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-tip-usage-anatomy.png)

1. **UI 트리거:** 클릭이나 Enter로 토글팁을 여는 UI 요소다
2. **꺾쇠 꼬리:** 콘텐츠 컨테이너와 트리거를 시각적으로 연결하여 콘텐츠가 어디에서 나왔는지 나타낸다
3. **컨테이너:** 글과 대화형 요소를 담는다

<a id="sizing"></a>

### 크기 지정

토글팁 컨테이너의 최대 너비는 288px이며 높이는 안의 콘텐츠에 따라 다르다. 너비는 네 열 이내로 유지하기를 권장한다. 자세한 내용은 [사양](specifications.md) 탭을 참고한다.

<a id="placement"></a>

### 배치

토글팁은 헤더, 데이터 표, 사이드 패널, 모달, 읽기 전용 카드를 포함해 UI의 여러 부분에서 쓸 수 있다. 실행되면 토글팁 팝오버는 UI 트리거의 **위, 아래, 왼쪽**, **오른쪽**에 놓일 수 있다.

![토글팁 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-tip-usage-6.png)

_트리거를 기준으로 한 팝오버의 배치는 사용하는 팝오버 유형에 따라 다르다._

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

제목, 본문, 바닥글 콘텐츠는 사용 사례에 따라 다를 수 있다. 토글팁 안에서 쓰는 콘텐츠 예시는 [펼침 패턴](../../patterns/disclosures.md)을 참고한다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

토글팁은 유연한 팝오버 컴포넌트와 펼침 패턴을 쓰므로 보통 스크롤이 필요 없다. 예를 들어 드롭다운 같은 상황에서 스크롤이 필요하면 본문 구역이 세로로 스크롤되고, 헤더와 바닥글이 있으면 제자리에 고정된다. 가로로 스크롤하거나 콘텐츠가 페이지 밖으로 넘치게 하지 않는다.

![스크롤되는 토글팁 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-tip-usage-8.png)

_토글팁 안에서 스크롤할 때의 예시. 이 예시는 패턴이며 현재 컴포넌트로 제공되지 않는다._

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

토글팁 컴포넌트에는 두 가지 상태가 있다. **열림**(클릭이나 Enter)과 **닫힘**이다. 기본적으로 토글팁은 숨겨져 있고 비활성이다. 토글팁 상태에 관한 자세한 내용은 [사양](specifications.md#color) 탭을 참고한다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

토글팁은 클릭으로 열리며, 트리거를 다시 클릭하거나 열린 팝오버나 UI 트리거 밖 어디든 클릭하면 닫힌다.

<a id="keyboard"></a>

#### 키보드

토글팁은 트리거 요소에 포커스가 있을 때 `Enter`나 `Space`를 누르면 열린다. 사용자는 `Escape`를 눌러 토글팁을 닫을 수 있다. 추가 키보드 상호작용은 [접근성](accessibility.md) 탭을 참고한다.

<a id="related"></a>

## 관련 컴포넌트

<a id="popover"></a>

### 팝오버

[팝오버](../popover/guidelines.md)는 툴팁, 넘침 메뉴, 드롭다운 메뉴 같은 일부 컴포넌트의 바탕 층으로 쓴다. 자세한 안내는 Carbon의 팝오버 컴포넌트를 참고한다.

<a id="disclosure"></a>

### 펼침

[펼침](../../patterns/disclosures.md)은 팝오버를 바탕 층으로 쓴다. 펼침은 팝오버 컨테이너, 글, 대화형 요소로 구성된다. 대화형 요소는 페이지의 탭 순서에 유지된다.

<a id="tooltip"></a>

### 툴팁

[툴팁](../tooltip/guidelines.md)은 마우스 올림이나 포커스 때 추가 정보를 보여 준다. 담는 정보는 맥락에 맞고, 도움이 되며, 필수가 아니어야 한다. 동시에 사용자와 소통하고 의미를 분명히 하는 추가 능력을 준다.
