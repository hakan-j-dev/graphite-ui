# Popover — 팝오버 / 사용 지침 (guidelines)

- 원문: [popover / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/popover/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

팝오버는 현재 화면을 떠나지 않고 추가 정보, 맥락, 행동을 주도록 페이지 콘텐츠 위에 나타나는 층이다.

<a id="overview"></a>

## 개요

팝오버는 페이지의 다른 모든 콘텐츠 위에 나타나는 층이다. 한 번에 팝오버 하나만 나타날 수 있고, 다양한 글과 대화형 요소를 담을 수 있다. 팝오버는 툴팁, 넘침 메뉴, 드롭다운 메뉴 같은 일부 컴포넌트의 바탕 층으로 쓴다.

<a id="when-to-use"></a>

### 사용할 때

- 링크, 버튼, 풍부한 미디어 같은 대화형 요소를 넣어 컴포넌트를 더 접근하기 쉽게 할 때 쓴다. 대화형 요소가 있는 펼침(disclosure)은 이 접근성 기준을 충족하려고 팝오버를 바탕 컨테이너 층으로 쓴다. 팝오버 안에 콘텐츠를 보여 주는 방법에 관한 자세한 안내는 [펼침 패턴](../../patterns/disclosures.md)을 참고한다.
- 페이지의 특정 요소에 추가 세부 정보를 보여 줘야 할 때 쓴다. 팝오버 너비가 네 열을 넘으면 대신 모달을 쓴다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

팝오버를 중첩하거나 다른 팝오버 안에 두지 않는다. 상호작용이 헷갈리고 접근성 문제가 생길 수 있다. 대신 모달이나 다른 경험을 고려한다.

<a id="variants"></a>

### 변형

기본적으로 팝오버 구조는 꼬리가 없는 컨테이너로 구성된다. 사용 사례에 따라 컨테이너에 꺾쇠 꼬리나 탭 꼬리를 더해 팝오버와 팝오버를 연 곳의 관계를 보여 줄 수 있다.

| 변형                    | 목적                                                                                                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [꼬리 없음](#no-tip)    | 꼬리 없는 팝오버는 보통 트리거 버튼에 시각적으로 정의된 눌림 상태가 있을 때 쓴다.                                                                                        |
| [꺾쇠 꼬리](#caret-tip) | 꺾쇠 꼬리가 있는 팝오버는 팝오버와 팝오버를 연 곳의 관계를 보여 주는 데 쓴다. 꺾쇠 꼬리는 보통 트리거 버튼에 시각적으로 정의된 눌림 상태가 없을 때와 아이콘 버튼에 쓴다. |
| [탭 꼬리](#tab-tip)     | 팝오버가 도구 막대나 헤더 영역에 연결될 때 탭 꼬리를 가질 수 있다.                                                                                                       |

![팝오버 변형](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-1.png)

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![팝오버 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-2.png)

1. **UI 트리거 버튼:** 클릭, 마우스 올림, 포커스로 팝오버를 여는 대화형 요소다.
2. **꼬리:** 팝오버 컨테이너에 더해 팝오버와 팝오버를 연 곳의 관계를 보여 주는 표시다.
3. **콘텐츠 영역:** 글과 대화형 요소를 두는 영역이다.
4. **컨테이너:** 글과 대화형 요소를 두는 영역이다.

<a id="sizing"></a>

### 크기 지정

<a id="container"></a>

#### 컨테이너

팝오버 컨테이너의 너비와 높이는 안에 넣는 콘텐츠 양에 따라 다를 수 있다. 팝오버 너비가 네 열을 넘지 않기를 권장한다.

![팝오버 컨테이너 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-3.png)

![권장: 너비를 한 열에서 네 열 사이로 유지한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-4-do.png)

권장: 권장: 너비를 한 열에서 네 열 사이로 유지한다.

![비권장: 너비가 네 열을 넘지 않게 한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-4-dont.png)

비권장: 비권장: 너비가 네 열을 넘지 않게 한다.

<a id="trigger-button"></a>

#### 트리거 버튼

팝오버는 트리거 버튼으로 제어한다. 기본적으로 아이콘 버튼으로 팝오버를 연다. 하지만 트리거 버튼이 대화형이기만 하면 사용 사례에 따라 모양과 크기를 시각적으로 바꿀 수 있다.

트리거 버튼은 쓰임새에 따라 클릭, 마우스 올림, 포커스로 팝오버를 열 수 있다. 트리거 버튼에 관한 자세한 내용은 [펼침 패턴](../../patterns/disclosures.md)을 참고한다.

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

제목, 본문, 바닥글 콘텐츠는 사용 사례에 따라 다를 수 있다. 팝오버에 쓰는 콘텐츠 예시는 [펼침 패턴](../../patterns/disclosures.md)을 참고한다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

팝오버에는 보통 스크롤이 필요 없다. 예를 들어 드롭다운 같은 상황에서 스크롤이 필요하면 본문 구역이 세로로 스크롤되고, 헤더와 바닥글이 있으면 제자리에 고정된다. 가로로 스크롤하거나 콘텐츠가 페이지 밖으로 넘치게 하지 않는다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="no-tip"></a>

## 꼬리 없음

꼬리 없는 팝오버는 매우 다양한 사용 사례에 쓸 수 있다. 꼬리 없는 팝오버는 보통 트리거 버튼에 시각적으로 정의된 눌림 상태가 있을 때 쓴다.

<a id="placement"></a>

### 배치

팝오버 방향은 기본적으로 자동이다. 팝오버는 열릴 때 브라우저 가장자리를 감지하여 컨테이너가 잘리지 않도록 화면 안에 알맞게 배치된다. 또는 팝오버에 특정 방향을 지정할 수도 있다. 방향 선택지는 팝오버 변형에 따라 다르다.

팝오버에 꼬리가 없으면 트리거 버튼은 팝오버의 한 변에 맞붙어야 한다. 팝오버는 트리거 버튼의 왼쪽, 오른쪽, 아래, 위로 열릴 수 있다.

![꼬리 없는 팝오버의 위·아래 방향과 왼쪽·오른쪽 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-5.png)

![꼬리 없는 팝오버의 왼쪽·오른쪽 방향과 위·아래 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-6.png)

<a id="alignment"></a>

### 정렬

트리거 버튼은 팝오버 컨테이너에서 4px 떨어뜨려 두며, 버튼 크기와 관계없이 항상 팝오버 컨테이너와 같은 거리를 유지한다.

![꼬리 없는 팝오버 컨테이너와 트리거 버튼 사이의 간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-7.png)

![권장: 팝오버 가장자리를 트리거 버튼에 맞붙인다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-8-do.png)

권장: 권장: 팝오버 가장자리를 트리거 버튼에 맞붙인다.

![비권장: 팝오버를 트리거 버튼 근처에 임의로 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-8-dont.png)

비권장: 비권장: 팝오버를 트리거 버튼 근처에 임의로 두지 않는다.

<a id="caret-tip"></a>

## 꺾쇠 꼬리

팝오버와 팝오버를 연 곳의 관계를 보여 주도록 팝오버에 꺾쇠 꼬리를 더한다. 꺾쇠 꼬리는 보통 트리거 버튼에 시각적으로 정의된 눌림 상태가 없을 때와 아이콘 버튼에 쓴다.

<a id="placement"></a>

### 배치

팝오버는 트리거 버튼의 왼쪽, 오른쪽, 아래, 위로 열릴 수 있다. 꺾쇠 꼬리를 쓰면 트리거 버튼과 꺾쇠 꼬리의 가운데를 맞춘다.

<a id="alignment"></a>

### 정렬

팝오버 컨테이너는 페이지 밖으로 넘치거나 중요한 정보를 가리지 않도록 시작, 가운데, 끝에 맞출 수 있다.

![꺾쇠 꼬리 팝오버의 위·아래 방향과 왼쪽·가운데·오른쪽 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-9.png)

![꺾쇠 꼬리 팝오버의 왼쪽·오른쪽 방향과 위·가운데·아래 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-10.png)

꼬리 없는 팝오버와 마찬가지로 꺾쇠 꼬리 팝오버와 짝을 이룬 트리거 버튼은 팝오버 컨테이너에서 4px 떨어뜨려 둔다.

![꺾쇠 꼬리 팝오버 컨테이너와 트리거 버튼 사이의 간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-11.png)

![권장: 꺾쇠 꼬리의 가운데를 트리거 버튼에 맞춘다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-12-do.png)

권장: 권장: 꺾쇠 꼬리의 가운데를 트리거 버튼에 맞춘다.

![비권장: 꺾쇠 꼬리를 트리거 버튼과 어긋나게 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-12-dont.png)

비권장: 비권장: 꺾쇠 꼬리를 트리거 버튼과 어긋나게 두지 않는다.

<a id="tab-tip"></a>

## 탭 꼬리

팝오버가 트리거 버튼이 있는 도구 막대나 헤더 영역에 연결될 때 탭 꼬리를 가질 수 있다.

<a id="placement"></a>

### 배치

탭 꼬리 팝오버는 페이지의 다른 층 안에 들어간다. 탭 꼬리는 컨테이너의 왼쪽과 오른쪽에 나타날 수 있으며, 가장자리는 들어 있는 층의 가장자리에 맞붙어야 한다.

![탭 꼬리 팝오버의 아래 방향과 왼쪽·오른쪽 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-13.png)

<a id="alignment"></a>

### 정렬

탭 꼬리가 있는 팝오버는 트리거 버튼과 컨테이너가 서로 연결되어 있으므로 사이 간격이 0px다.

![탭 꼬리 팝오버 컨테이너와 트리거 버튼 사이의 간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-14.png)

![권장: 탭 꼬리의 위쪽을 뒤의 층과 맞춘다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-15-do.png)

권장: 권장: 탭 꼬리의 위쪽을 뒤의 층과 맞춘다.

![비권장: 탭 꼬리를 뒤의 층과 어긋나게 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-15-dont.png)

비권장: 비권장: 탭 꼬리를 뒤의 층과 어긋나게 두지 않는다.

<a id="universal-behaviors"></a>

## 공통 동작

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용 사례에 따라 사용자는 트리거 버튼을 클릭하거나 마우스를 올려 팝오버를 열고 닫는다.

클릭: 트리거 버튼을 클릭하여 팝오버를 연다. 트리거 버튼을 다시 클릭하거나 열린 팝오버 컨테이너 밖 어디든 클릭하면 팝오버가 닫힌다.

마우스 올림: 트리거 버튼에 마우스를 올려 팝오버를 연다. 팝오버에서 마우스를 떼거나 열린 팝오버 컨테이너 밖 어디든 클릭하면 팝오버가 닫힌다.

![팝오버 닫기 클릭 대상 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-16.png)

<a id="keyboard"></a>

#### 키보드

포커스: 팝오버 제어에 포커스가 있을 때 `Enter`나 `Space`로 팝오버 제어를 실행하여 팝오버 콘텐츠 표시를 켜고 끈다.

<a id="screen-readers"></a>

#### 화면 낭독기

VoiceOver: 버튼에 포커스가 있을 때 `Enter`나 `Space`를 눌러 팝오버를 여는 버튼을 실행할 수 있다.

JAWS: 버튼에 포커스가 있을 때 `Enter`나 `Space`를 눌러 팝오버를 여는 버튼을 실행할 수 있다.

NVDA: 버튼에 포커스가 있을 때 `Enter`나 `Space`를 눌러 팝오버를 여는 버튼을 실행할 수 있다.

<a id="nesting"></a>

### 중첩

팝오버 안에 다른 팝오버를 두면 상호작용이 헷갈리고 접근성 문제가 생길 수 있다. 대신 모달이나 다른 경험을 고려한다.

팝오버 안의 대화형 요소에 툴팁을 쓸 수 있지만 위치를 신중하게 고려한다. 툴팁이 팝오버 컨테이너 안에서 잘리지 않도록 배치한다.

![팝오버 안의 툴팁](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-nested.png)

_팝오버 안의 툴팁 예시_

<a id="modifiers"></a>

## 수정 옵션

<a id="colors"></a>

### 색상

팝오버는 세 가지 컨테이너 색상에서 가장 흔히 쓴다. `$layer-01`, `$layer-02`, `$background-inverse`이다.

![팝오버 컨테이너 색상 (스타일)](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-style-2.png)

<a id="corners"></a>

### 모서리

팝오버 컨테이너의 모서리는 기본적으로 둥글며 반지름은 2px다. 팝오버 구조에 탭 꼬리가 있고 도구 막대나 헤더에 연결되면, 팝오버와 아래 층 사이의 선을 깔끔하게 유지하도록 직각 모서리를 쓴다.

![팝오버 컨테이너 모서리 선택지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-usage-18.png)

<a id="related"></a>

## 관련 컴포넌트

<a id="form-components"></a>

### 폼 컴포넌트

드롭다운처럼 메뉴가 있는 폼 컴포넌트는 팝오버를 바탕 층으로 쓴다.

<a id="disclosures"></a>

### 펼침

펼침은 팝오버를 바탕 층으로 쓴다. 펼침은 팝오버 컨테이너, 글, 대화형 요소로 구성된다. 자세한 안내는 Carbon의 [펼침 패턴](../../patterns/disclosures.md)을 참고한다.

<a id="overflow-menus"></a>

### 넘침 메뉴

넘침 메뉴는 팝오버를 바탕 층으로 쓴다. 넘침 메뉴 아이콘 버튼을 실행하면 메뉴가 열리며 탭 꼬리 팝오버를 바탕으로 쓴다. 자세한 안내는 Carbon의 [넘침 메뉴](https://www.carbondesignsystem.com/components/overflow-menu/guidelines)를 참고한다.

<a id="toggletips"></a>

### 토글팁

토글팁은 팝오버를 바탕 층으로 쓴다. 토글팁은 접근성을 유지하면서 팝오버 컨테이너 안에 대화형 요소를 넣게 한다. 자세한 안내는 Carbon의 [토글팁 컴포넌트](../toggletip/guidelines.md)를 참고한다.

<a id="tooltips"></a>

### 툴팁

툴팁은 팝오버를 바탕 층으로 쓴다. 툴팁은 트리거 버튼, 팝오버 컨테이너, 글로 구성된다. 자세한 안내는 Carbon의 [툴팁 컴포넌트](../tooltip/guidelines.md)를 참고한다.
