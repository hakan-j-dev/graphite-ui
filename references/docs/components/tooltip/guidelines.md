# Tooltip — 툴팁 / 사용 지침 (guidelines)

- 원문: [tooltip / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

툴팁은 마우스 올림이나 포커스 때 추가 정보를 보여 주며, 사용자에게 의미를 분명히 하는 도움 되고 맥락에 맞는 필수가 아닌 안내를 준다.

> **문서 갱신:** 표준 툴팁과 아이콘 버튼 툴팁을 더 이상 별도 변형으로 구분하지 않도록 안내를 고쳤다. 툴팁은 다른 컴포넌트 안에 내장되어 있으므로 다시 넣을 필요가 없다. 호환성이 깨지는 변경은 없으며, 일부 컴포넌트의 툴팁 표시를 코드에서 개선하고 있다.

<a id="overview"></a>

## 개요

툴팁은 독립 컴포넌트로 쓰지 않고 다른 컴포넌트 안에 내장된다. 툴팁은 다른 컴포넌트 안에 내장되어 있으므로 다시 넣을 필요가 없다. 유일한 예외는 정의 툴팁이며, 별도 컴포넌트로 남아 있다. 툴팁은 사용자가 UI 요소에 마우스를 올리거나 포커스를 줄 때 추가 정보를 주며, 화면을 어수선하게 하지 않고 빠르게 맥락을 줘야 할 때만 쓴다.

![툴팁 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-usage-2.png)

<a id="when-to-use"></a>

### 사용할 때

기본적으로 아이콘 버튼, 아이콘 탭, 슬라이더, 복사 버튼 같은 대부분의 컴포넌트에는 이미 툴팁이 내장되어 있으므로 따로 더할 필요가 없다. 맞춤 설정은 허용되지만 권장하지 않는다.

툴팁은 다음에 쓸 수 있다.

- 아이콘 버튼처럼 보이는 라벨이 없는 제어 요소의 이름을 보여 줄 때
- 포커스를 받을 수 있는 요소에 추가 정보를 주어 사용자가 충분히 알고 결정하도록 도울 때
- 특정 요소에 맥락이나 설명을 더 줄 때
- 용어를 정의하거나 인라인 항목의 세부 정보를 줄 때(정의 툴팁)

<a id="definition-tooltip"></a>

#### 정의 툴팁

정의 툴팁은 용어를 정의하거나 글 안에서 추가 도움을 주는 데 쓴다. UI 라벨, 문단 안의 단어, 아이콘을 더 넣으면 화면이 어수선해질 수 있는 데이터 표 같은 좁은 공간에서 잘 작동한다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

<a id="provide-critical-information"></a>

#### 중요한 정보 제공

툴팁은 사용자가 마우스를 떼면 사라지므로 사용자가 작업을 마치는 데 필요한 정보를 넣지 않는다. 필수 필드 같은 중요한 정보에는 항상 보이고 접근할 수 있는 도움말 글을 쓴다.

<a id="include-interactive-elements"></a>

#### 대화형 요소 넣기

툴팁 안에 대화형 요소를 넣지 않는다. 툴팁은 포커스를 받지 않으므로 툴팁 안의 대화형 요소는 일부 사용자에게 접근할 수 없고 모든 사용자가 쓰기 어렵다. 보조 정보에 이미지, 버튼, 링크를 넣어야 하면 탭 이동과 포커스 구조가 더 나은 [토글팁](../toggletip/guidelines.md) 컴포넌트와 펼침 패턴을 써서 모든 사용자의 경험을 높인다.

![필요한 정보에 툴팁 대신 도움말 글을 쓴 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-usage-3-do.png)

권장: 권장: 필요한 정보에는 도움말 글을 쓴다.

![비밀번호 요구 사항에 툴팁을 쓴 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-usage-3-dont.png)

비권장: 비권장: 사용자가 작업을 마치는 데 필요한 정보에 툴팁을 쓰지 않는다.

![툴팁에 글만 쓴 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-usage-4-do.png)

권장: 간결하고 지시하는 글을 쓴다.

![툴팁 안의 링크 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-usage-4-dont.png)

비권장: 비권장: 툴팁 안에 대화형 요소를 쓰지 않는다.

<a id="tooltips-versus-toggletips"></a>

#### 툴팁과 토글팁

툴팁과 토글팁은 생김새가 비슷하고 둘 다 대화형 트리거가 있다. 두 컴포넌트는 여닫는 방식과 사용자가 콘텐츠와 상호작용해야 하는지가 다르다. 툴팁은 대화형이 아닌 짧은 보조 정보를 드러내야 할 때 마우스 올림이나 포커스로 나타난다. 토글팁은 사용자가 상호작용해야 하는 버튼 같은 대화형 요소를 보여 줘야 할 때 클릭이나 Enter로 쓴다.

![툴팁과 토글팁 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-toggletip.png)

_툴팁과 토글팁 예시_

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![툴팁 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-usage-anatomy.png)

1. **UI 트리거:** 툴팁이 내장된 모든 컴포넌트나 점선 밑줄이 있는 정의 용어다
2. **꺾쇠 꼬리:** 컨테이너와 관련 트리거 요소를 가깝게 연결한다
3. **컨테이너:** 짧은 글을 담는다

<a id="alignment"></a>

### 정렬

툴팁 컨테이너는 페이지 밖으로 넘치거나 중요한 정보를 가리지 않도록 **시작**, **가운데**, **끝**에 맞출 수 있다. 툴팁과 트리거를 연결하도록 UI 트리거 버튼과 꺾쇠 꼬리의 가운데를 맞춘다. 여러 요소가 서로 가까이 있을 때 특히 도움이 된다.

![시작, 가운데, 끝에 맞춘 툴팁 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-usage-7.png)

_툴팁 컨테이너는 시작, 가운데, 끝에 자동이나 수동으로 배치할 수 있다_

<a id="placement"></a>

### 배치

툴팁 방향은 기본적으로 자동이다. 툴팁은 열릴 때 브라우저 가장자리를 감지하여 컨테이너가 잘리지 않도록 화면 안에 배치된다. 또는 툴팁에 특정 방향을 지정하여 트리거 항목의 **오른쪽**, **왼쪽**, **아래**, **위**에 둘 수 있다. 사용자 작업에 꼭 필요한 관련 콘텐츠를 가리지 않는다. 툴팁은 페이지 밖으로 넘치거나 다른 콘텐츠 뒤에 가려지지 않아야 한다.

![오른쪽, 왼쪽, 아래, 위에 둔 툴팁 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-usage-8.png)

_툴팁 컨테이너는 오른쪽, 왼쪽, 아래, 위에 자동이나 수동으로 배치할 수 있다_

정의 툴팁은 트리거 단어의 왼쪽과 오른쪽 단어를 가리지 않는다. 툴팁이 열리면 다른 콘텐츠 위에 겹치고, 주변 컴포넌트에 잘리거나 페이지 밖으로 넘쳐 일부 콘텐츠가 보이지 않게 되지 않도록 한다.

![팝오버가 글 위에 겹치는 정의 툴팁 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-usage-14.png)

_팝오버가 글 위에 겹치는 정의 툴팁 예시_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="text"></a>

#### 글

- 관련 있고 구체적인 콘텐츠를 담아야 한다.
- 툴팁은 계속 남아 있지 않으므로 꼭 필요한 작업 안내를 담지 않는다.
- 아이콘 버튼 같은 아이콘 전용 컴포넌트의 툴팁은 버튼 기능을 한두 단어로 간결하게 설명해야 한다.
- 정의 툴팁과 안내 툴팁은 문장형 대소문자를 쓰고, 공간이 부족하지 않으면 문장 부호가 있는 완전한 문장으로 쓴다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

툴팁 컴포넌트에는 두 가지 상태가 있다. 켜짐(마우스 올림과 포커스)과 닫힘이다. 기본적으로 툴팁은 숨겨져 있고 비활성이다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

툴팁은 마우스를 UI 트리거 위에 올리면 열린다. 마우스가 열린 컨테이너나 UI 트리거 위에 있으면 툴팁이 계속 남아 있다. 마우스를 다른 요소로 옮기면 툴팁이 닫힌다.

정의 툴팁은 상황에 따라 마우스 올림이나 클릭 상호작용을 쓸 수 있다. 정보를 빠르게 훑어보려면 마우스를 올리고, 시간이 더 필요하거나 툴팁이 의도치 않게 열릴 수 있으면 클릭한다.

<a id="keyboard"></a>

#### 키보드

사용자는 `Tab`을 눌러 UI 트리거로 이동하고 툴팁을 보여 줄 수 있다. `Esc` 키를 눌러 툴팁을 닫을 수 있다. 포커스 때 컨테이너를 보여 주는 툴팁은 포커스가 벗어나면 컨테이너가 사라진다.

<a id="related"></a>

## 관련 컴포넌트

<a id="popover"></a>

### 팝오버

팝오버는 툴팁, 넘침 메뉴, 드롭다운 메뉴 같은 일부 컴포넌트의 바탕 층으로 쓴다. 자세한 안내는 Carbon의 [팝오버](../popover/guidelines.md) 컴포넌트를 참고한다.

<a id="disclosure"></a>

### 펼침

펼침은 팝오버를 바탕 층으로 쓴다. 펼침은 컨테이너, 글, 대화형 요소로 구성된다. 대화형 요소는 페이지의 탭 순서에 유지된다. 자세한 안내는 Carbon의 [펼침](../../patterns/disclosures.md) 패턴을 참고한다.

<a id="toggletip"></a>

### 토글팁

토글팁은 펼침 패턴으로 팝오버 표시를 켜고 끄며, 설명 글부터 대화형 요소까지 다양한 정보를 담을 수 있다. 자세한 안내는 Carbon의 [토글팁](../toggletip/guidelines.md) 컴포넌트를 참고한다.

<a id="chart-tooltip"></a>

### 차트 툴팁

차트 툴팁은 Carbon 데이터 시각화 차트에서 데이터 점, 아이콘 버튼, 잘린 글 같은 요소 위에 커서를 두면 나타난다. 차트 컴포넌트에 내장된 고유 동작이다. 차트에서 툴팁을 쓰는 방법은 [차트 구성 요소](../../data-visualization/chart-anatomy.md#rectangular-charts)를 참고한다.

![선 그래프의 차트 툴팁 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-usage-11.png)

_선 그래프의 차트 툴팁 이미지_
