# Progress indicator — 진행 표시기 / 사용 지침 (guidelines)

- 원문: [progress-indicator / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

진행 표시기는 완료한 단계, 현재 단계, 앞으로의 단계를 보여 주어 선형 다단계 작업을 안내한다.

<a id="overview"></a>

## 개요

진행 표시기는 다단계 과정을 마치는 동안 사용자의 기대를 관리하도록 돕는다. 사용자가 지금 어느 단계에 있는지, 전체 단계 수, 작업을 마치는 전체 진행을 보여 준다.

![결제 UI에 쓴 진행 표시기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-indicator-usage-1.png)

_결제 UI에 쓴 진행 표시기 예시_

<a id="when-to-use"></a>

### 사용할 때

- 사용자가 세 단계 이상으로 정리할 수 있는 선형 과정을 진행할 때
- 전자상거래 결제, 온보딩, 비자 신청처럼 긴 폼에서 사용자가 진행 상황을 아는 것이 도움이 될 때
- 다음 단계로 진행하기 전에 사용자 입력을 검사해야 할 때
- 선형 순서에서 표준 뒤로/다음 탐색을 보완할 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 과정이나 폼의 단계가 세 개 미만일 때
- 과정을 어떤 순서로든 마칠 수 있을 때
- 조건 논리에 따라 단계 수가 바뀔 수 있을 때

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![단계별 진행 표시기 사용 구성](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-indicator-usage-2.png)

1. **상태 표시:** 단계가 완료, 현재, 시작 안 함, 비활성, 오류인지 전달한다. 안내는 [상태 표시 패턴](../../patterns/status-indicators.md)을 참고한다.
2. **진행 단계 선:** 완료한 단계와 사용자가 지금 있는 단계를 나타낸다.
3. **라벨:** 각 단계에서 사용자가 해낼 일을 전달한다. 각 단계에 번호를 매기면 진행이 더 분명해진다.
4. **비진행 단계 선:** 시작하지 않은 단계와 오류, 비활성, 스켈레톤 상태인 단계를 나타낸다.
5. **도움말 글:** 단계가 선택 사항이거나 오류 상태임을 표시한다.

<a id="alignment"></a>

### 정렬

진행 표시기는 사용 사례와 UI 구조에 따라 세로나 가로로 둘 수 있다. 가능하면 읽기 쉽도록 진행 표시기를 세로로 배치한다.

![세로 정렬을 쓴 진행 표시기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-indicator-usage-3.png)

<a id="placement"></a>

### 배치

진행 표시기 컴포넌트는 전체 페이지, 모달, 사이드 패널에 둘 수 있다. Carbon for IBM Products가 제공하는 컴포넌트인 [tearsheet](#)에서도 진행 표시기를 흔히 쓴다.

![전체 페이지, tearsheet, 사이드 패널의 진행 표시기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-indicator-usage-4.png)

_세로 정렬을 쓴 진행 표시기 예시_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="label"></a>

#### 라벨

라벨은 각 단계에서 사용자가 해낼 일을 한두 단어로 전달해야 한다. 한 가지 방법은 {동사} + {명사} 문구 공식으로 단계의 행동을 분명히 나타내는 것이다. 예를 들어 “Configure IdP”나 “Define endpoints”다. “Cart”, “Shipping”, “Payment”처럼 누구나 이해하는 단어이면 한 단어 라벨도 쓸 수 있다. “Processing” 같은 모호한 용어를 피한다. 진행을 더 분명하게 하도록 각 단계에 번호를 매길 수도 있다.

<a id="helper-text"></a>

#### 도움말 글

도움말 글로 단계가 선택 사항이거나 오류 상태임을 나타낸다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

<a id="label"></a>

#### 라벨

공간이 부족하면 라벨을 다시 쓰는 것을 고려하거나, 라벨 글을 줄임표로 잘라 내고 툴팁으로 추가 정보를 전달한다.

<a id="helper-text"></a>

#### 도움말 글

긴 도움말 글은 둘째 줄로 줄바꿈할 수 있다. 잘라 내는 것보다 줄바꿈이 낫다. 도움말 글을 라벨 아래로 줄바꿈하여 둘 다 왼쪽 정렬을 유지한다.

![둘째 줄로 줄바꿈하면서 라벨과 왼쪽 정렬을 유지하는 도움말 글 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-indicator-usage-5.png)

_둘째 줄로 줄바꿈하면서 라벨과 왼쪽 정렬을 유지하는 도움말 글 예시_

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

진행 표시기에는 일곱 가지 상태가 있다. **완료, 현재, 시작 안 함, 오류, 비활성, 마우스 올림, 포커스**다. 각 상태의 시각 사양은 [사양](specifications.md) 탭을, 추가 안내는 [상태 표시 패턴](../../patterns/status-indicators.md)을 참고한다.

| 상태        | 설명                                                                                                                                                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 완료        | 사용자가 단계 안의 필수 정보를 채우고 다음 단계로 진행하면 그 단계는 완료다. 가능하면 사용자가 계속하기 전에 검사로 단계가 완료되었는지 확인한다. 완료한 모든 단계는 체크 표시가 있는 테두리 원과 파란 진행 선으로 나타낸다. |
| 현재        | 사용자가 단계 안의 정보와 상호작용하고 있으면 그 단계는 현재 단계다. 사용자가 있는 현재 단계는 반쯤 채운 원과 파란 진행 선으로 나타낸다.                                                                                     |
| 시작 안 함  | 사용자가 아직 단계와 상호작용하지 않았으면 그 단계는 시작 안 함이다. 사용자가 아직 만나지 않은 단계, 즉 앞으로의 단계는 테두리 원과 회색 진행 선으로 나타낸다.                                                               |
| 오류        | 사용자가 유효하지 않거나 불완전한 정보를 입력하면 단계가 오류일 수 있다. 서버 쪽 오류일 수도 있다. 오류에 관한 명확한 정보와 문제를 해결하는 방법을 안내한다.                                                                |
| 비활성      | 모든 대화형 기능이 제거되면 단계는 비활성이다. 읽기 전용 상태와 달리 비활성 상태는 포커스를 받지 않고, 화면 낭독기가 읽지 않으며, 시각 대비 기준을 통과할 필요가 없다. 그래서 내용을 해석해야 하는 경우 접근할 수 없다.      |
| 마우스 올림 | 사용자의 마우스 커서가 진행 표시기의 단계 위에 있으면 마우스 올림 상태를 쓴다.                                                                                                                                               |
| 포커스      | 사용자가 진행 표시기의 단계로 탭 이동하거나 클릭하면 그 단계가 포커스를 받아, 사용자가 컴포넌트로 이동했음을 나타낸다.                                                                                                       |

<a id="interactions"></a>

### 상호작용

기본적으로 진행 표시기는 대화형이 아니며 사용자의 진행을 시각적으로만 갱신한다. 사용자가 각 단계로 이동할 수 있는 대화형 진행 표시기 옵션도 있다.

<a id="mouse"></a>

#### 마우스

진행 표시기가 대화형이면 사용자는 단계 라벨 컨테이너 안 어디든 클릭하여 그 단계로 이동할 수 있다.

![진행 표시기의 첫 단계에 마우스를 올려 클릭할 수 있음을 보여 주는 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-indicator-usage-6.png)

_진행 표시기의 첫 단계에 마우스를 올려 클릭할 수 있음을 보여 주는 예시_

<a id="keyboard"></a>

#### 키보드

기본적으로 첫 단계가 선택되어 있어야 한다. 사용자는 `Right`나 `Left` 화살표 키를 눌러 단계 사이를 이동할 수 있다. 추가 키보드 상호작용은 [접근성](accessibility.md) 탭을 참고한다.

<a id="validation"></a>

### 유효성 검사

가능하면 사용자가 계속하기 전에 검사로 단계가 완료되었는지 확인한다. 유효하지 않은 입력이 있으면 진행 표시기는 오류 상태를 보여 줘야 한다. 또한 유효하지 않은 입력을 오류 상태로 표시하고, 사용자가 문제와 해결 방법을 이해하도록 돕는 인라인 오류 메시지를 넣는다. 이런 인라인 검사(클라이언트 쪽 검사)는 필드가 포커스를 잃자마자 일어나야 한다.

서버 쪽 문제로 사용자가 진행할 수 없으면 [인라인 알림](../notification/guidelines.md#inline)이 나타나야 한다.

![검사를 쓰는 진행 표시기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-indicator-usage-7.png)

<a id="related"></a>

## 관련 컴포넌트

- 진행 표시기 컴포넌트는 흔히 [대화 상자](../../patterns/dialogs.md)나 [폼](../../patterns/forms.md)에서 쓴다.
- Carbon for IBM Products가 제공하는 컴포넌트인 [tearsheet](#)에서도 진행 표시기를 흔히 쓴다.
