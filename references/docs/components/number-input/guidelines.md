# Number input — 숫자 입력 / 사용 지침 (guidelines)

- 원문: [number-input / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

숫자 입력으로 사용자는 숫자 값을 입력하고, 두 칸짜리 제어로 값을 조금씩 늘리거나 줄일 수 있다.

> [AI 라벨이 있는](https://react.carbondesignsystem.com/?path=/story/components-numberinput--with-ai-label) 숫자 입력이 이제 안정 단계다. 이 추가 기능은 컴포넌트의 시각적 모양을 바꾸며, 컴포넌트에 AI가 있으면 AI 설명 가능성 기능을 넣는다. 자세한 내용은 [AI 존재 표시](guidelines.md#ai-presence) 절을 참고한다.

<a id="overview"></a>

## 개요

숫자 입력은 텍스트 입력과 비슷하지만 숫자 값만 지정하는 데 쓴다. 숫자 입력은 두 칸짜리 제어로 값을 조금씩 늘리거나 줄인다. 숫자 입력은 작은 값을 조정하는 입력 수고를 줄인다.

![더하기·빼기 버튼으로 편집자와 열람자 수를 조정하는 제어가 있는 “Manage permissions” 설정 메뉴](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-1.png)

<a id="when-to-use"></a>

### 사용할 때

- 사용자가 숫자 값을 입력해야 할 때
- 작은 값을 늘리거나 줄이는 데 클릭 몇 번이면 될 때
- 사용자가 정확한 값을 모를 수 있고 현재 상태를 기준으로 값을 바꾸고 싶을 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 값이 크게 바뀔 것으로 예상되면 숫자 입력을 쓰지 않는 것이 모범 사례다. 예를 들어 값을 1에서 30으로 정할 때는 30에 이르기까지 클릭이 많이 필요하므로 숫자 입력이 좋은 선택이 아니다. 이 경우처럼 숫자 값이 크거나 숫자 선택 범위가 넓으면 [슬라이더](../slider/guidelines.md)를 쓴다.
- 가격, 거리, 길이, 사람 키 같은 연속 변수에도 숫자 입력을 쓰지 않는 것이 좋다. 넓은 범위 안에서 정확한 값을 지정하는 것이 중요하면 [텍스트 입력](../text-input/guidelines.md)을 대신 쓴다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

**기본**

![기본 숫자 입력 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-2.png)

**유동형**

![유동형 숫자 입력 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-2-fluid.png)

1. **라벨:** 필드에 입력해야 할 콘텐츠를 사용자에게 알리는 글이다. 접근성 예외 승인을 받지 않으면 필수다.
2. **숫자 값:** 사용자가 필드에 값을 입력하거나 빼기·더하기 제어를 쓰면 값이 바뀐다.
3. **도움말 글:** 사용자에게 추가 도움이나 맥락을 주는 보조 글이다. 흔히 올바른 데이터 형식을 설명하는 데 쓴다.
4. **필드:** 사용자가 데이터를 입력하는 컨테이너다.
5. **빼기 아이콘:** 값을 줄인다.
6. **더하기 아이콘:** 값을 늘린다.
7. **상태 아이콘:** 숫자 입력의 오류나 경고 상태를 나타낸다.
8. **오류나 경고 글:** 오류나 경고 상태가 나타나면 도움말 글을 대신한다.

<a id="styling"></a>

### 스타일

숫자 입력의 스타일은 기본형과 유동형 두 가지다. 기능은 같지만 생김새가 달라 쓰는 곳이 달라진다.

| 스타일 | 생김새                                                                       | 사용 사례                                                                                                  |
| ------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 기본   | 라벨이 입력 필드 바깥 위에 있는 전통적인 스타일이다.                         | 입력 컴포넌트 사이에 여백이 필요할 때, 또는 공간이 귀하고 작은 컴포넌트가 필요한 productive 상황에서 쓴다. |
| 유동형 | 라벨이 입력 필드 안에 있고 사용자 입력 글과 위아래로 쌓이는 대안 스타일이다. | expressive 상황, 유동형 폼, 둘러싸인 공간, 도구 막대 같은 복잡한 컴포넌트에 붙여 쓸 때 쓴다.               |

![왼쪽은 기본 스타일 입력, 오른쪽은 유동형 스타일 입력이다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-11.png)

_왼쪽은 기본 스타일 입력, 오른쪽은 유동형 스타일 입력이다._

<a id="sizing"></a>

### 크기 지정

<a id="default-input-heights"></a>

#### 기본 입력 높이

숫자 입력의 기본 입력 높이는 세 가지다. small, medium, large이다. 너비는 콘텐츠, 레이아웃, 디자인에 따라 다르다.

| 크기        | 높이(px/rem) | 사용 사례                                                                                                           |
| ----------- | ------------ | ------------------------------------------------------------------------------------------------------------------- |
| Small (sm)  | 32 / 2       | 공간이 좁거나 길고 복잡한 폼에 숫자 입력을 둘 때 쓴다.                                                              |
| Medium (md) | 40 / 2.5     | 기본 크기이며 가장 흔히 쓰는 크기다. 확실하지 않으면 medium 크기를 쓴다.                                            |
| Large (lg)  | 48 / 3       | 쓸 수 있는 공간이 넉넉할 때 쓴다. large 크기는 보통 단순한 폼에서, 또는 숫자 입력이 페이지에 단독으로 있을 때 쓴다. |

![기본 숫자 입력 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-3.png)

<a id="fluid-input-heights"></a>

#### 유동형 입력 높이

유동형 입력 높이는 하나뿐이며 기본 높이보다 커 보인다. 입력 높이는 64px로 고정이며, 아래에 경고나 오류 메시지가 더해질 때만 달라진다.

![유동형 숫자 입력 높이](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-3-fluid.png)

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="label"></a>

#### 라벨

- 사용자가 필드를 채우는 방법을 알 수 있도록 항상 라벨을 넣는다
- 라벨은 짧고 간결하게 유지한다
- 라벨에는 문장형 대소문자를 쓴다

![권장: 라벨을 넣는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-4.png)

권장: 권장: 라벨을 넣는다

![비권장: 사용자가 숫자 입력의 맥락을 이해하는 데 도움이 되는 라벨을 숨기지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-5.png)

비권장: 비권장: 사용자가 숫자 입력의 맥락을 이해하는 데 도움이 되는 라벨을 숨기지 않는다

<a id="helper-text"></a>

#### 도움말 글

- 입력 값에 최댓값이나 최솟값이 있으면 나타낸다
- 도움말 글은 선택 사항이지만, 있으면 필요할 때 경고와 오류 메시지로 바뀐다

<a id="overflow-content"></a>

#### 넘치는 콘텐츠

라벨, 숫자 값, 도움말 글은 짧아야 하며 두 줄을 넘지 않는다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

숫자 입력의 필드와 제어 요소에는 **활성**, **마우스 올림**, **포커스**, **오류**, **경고**, **비활성**, **읽기 전용** 상태가 있다.

| 상태          | 사용할 때                                                                                                                                                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _활성_        | 숫자 입력이 작동 중이지만 사용자가 직접 상호작용하지 않을 때. 흔히 컴포넌트의 기본 또는 일반 상태라고 한다. 활성 숫자 입력 필드에는 기본값이 있어야 한다.                                                                                         |
| _마우스 올림_ | 사용자의 마우스 커서가 필드나 버튼 제어 위에 있을 때                                                                                                                                                                                              |
| _포커스_      | 사용자가 숫자 입력으로 탭 이동하거나 클릭하면 필드나 제어가 포커스를 받아, 사용자가 컴포넌트로 이동했음을 나타낸다.                                                                                                                               |
| _오류_        | 필수 숫자 입력을 채우지 않았을 때. 시스템 오류로 나타날 수도 있다. 데이터를 제출하거나 저장하기 전에 사용자의 대응이 필요하다.                                                                                                                    |
| _경고_        | 예외 상황에 사용자의 주의를 끌어야 할 때. 그 상황이 오류는 아닐 수 있지만 해결하지 않으면 문제가 생길 수 있다.                                                                                                                                    |
| _비활성_      | 사용자가 컴포넌트와 상호작용할 수 없고 모든 대화형 기능이 제거되었을 때. 읽기 전용 상태와 달리 비활성 상태는 포커스를 받지 않고, 화면 낭독기가 읽지 않으며, 시각 대비 기준을 통과할 필요가 없다. 그래서 내용을 해석해야 하는 경우 접근할 수 없다. |
| _스켈레톤_    | 첫 페이지 로딩 때 숫자 입력이 아직 다 불러와지지 않았음을 나타내는 데 쓴다.                                                                                                                                                                       |
| _읽기 전용_   | 사용자가 컴포넌트를 검토할 수 있지만 수정할 수 없을 때. 이 상태는 비활성 상태처럼 모든 대화형 기능을 제거하지만, 여전히 포커스를 받을 수 있고, 화면 낭독기로 접근할 수 있으며, 읽기 쉽도록 시각 대비 기준을 통과한다.                             |

**기본**

![기본 숫자 입력 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-6.png)

**유동형**

![유동형 숫자 입력 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-6-fluid.png)

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 입력 필드를 클릭하고 안에 입력하여 값을 바꿀 수 있다. 더하기·빼기 아이콘 제어를 눌러 값을 늘리거나 줄일 수도 있다.

**기본**

![기본 숫자 입력 마우스 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-7.png)

**유동형**

![유동형 숫자 입력 마우스 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-7-fluid.png)

<a id="keyboard"></a>

#### 키보드

사용자는 `Tab`을 눌러 숫자 입력 필드로 이동할 수 있다. 그다음 `Up arrow`를 눌러 값을 늘리거나 `Down arrow`를 눌러 값을 줄일 수 있다.

<a id="validation"></a>

### 유효성 검사

<a id="invalid"></a>

#### 유효하지 않음

데이터가 유효하지 않거나 필수 필드가 비어 있으면 오류 상태가 나타난다. 오류 상태에는 유효하지 않은 콘텐츠를 나타내는 시각 표시가 세 가지 있다. 빨간 테두리, 오류 아이콘 표시, 오류 메시지다.

![숫자 입력 유효성 검사 오류 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-8.png)

<a id="default-values"></a>

### 기본값

숫자 입력에는 항상 기본값이 있어야 한다. 기본값은 보통 ‘1’이다. 입력 값의 기본값이 ‘0’일 때도 있다. 예를 들어 호텔 방을 예약할 때 성인 수의 기본값을 ‘1’, 어린이 수의 기본값을 ‘0’으로 정할 수 있다.

![권장: 대부분의 사용자가 고를 가능성이 높은 분명한 기본값을 정한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-9.png)

권장: 권장: 대부분의 사용자가 고를 가능성이 높은 분명한 기본값을 정한다

![비권장: 값 입력을 비워 두지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-10.png)

비권장: 비권장: 값 입력을 비워 두지 않는다

<a id="ai-presence"></a>

## AI 존재 표시

숫자 입력에는 입력에 AI 라벨이 있을 때 AI 시각 스타일을 적용하는 수정 옵션이 있다. 숫자 입력의 AI 변형은 일반 버전과 똑같이 작동하며 AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

**기본**

![기본 숫자 입력의 AI 존재 표시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-style-ai-default.png)

**유동형**

![유동형 숫자 입력의 AI 존재 표시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-style-ai-fluid.png)

<a id="revert-to-ai"></a>

### AI 값으로 되돌리기

숫자 입력은 사용자의 상호작용에 따라 AI 변형과 AI가 아닌 변형 사이를 오갈 수 있다. 사용자가 AI가 제안한 콘텐츠를 직접 바꾸면 입력이 AI 변형에서 AI가 아닌 변형으로 바뀐다. 편집한 뒤에도 사용자는 AI 값으로 되돌리기 버튼으로 처음 AI가 생성한 콘텐츠로 돌아갈 수 있어야 한다.

**기본**

![기본 숫자 입력의 AI 되돌리기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-13.png)

**유동형**

![유동형 숫자 입력의 AI 되돌리기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-15.png)

<a id="related"></a>

## 관련 컴포넌트

- 숫자 값이 크거나 숫자 선택 범위가 넓으면 [슬라이더](../slider/guidelines.md)를 쓴다.
- 넓은 범위 안에서 정확한 값을 지정하는 것이 중요하면 [텍스트 입력](../text-input/guidelines.md)을 대신 쓴다.
