# Progress bar — 진행 막대 / 사용 지침 (guidelines)

- 원문: [progress-bar / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

진행 막대는 과정의 상태와 소요 시간에 관한 피드백을 주어, 사용자가 진행 상황과 예상 대기 시간을 이해하도록 돕는다.

<a id="overview"></a>

## 개요

진행 막대는 사용자의 요청을 받았고 애플리케이션이 요청한 행동을 마치려고 진행하고 있음을 나타낸다. 진행 막대는 진행 중인 과정의 상태, 과정에 걸릴 예상 시간, 요청이 실행 중인지를 사용자에게 알린다.

![진행 막대 대표 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-1.png)

<a id="when-to-use"></a>

### 사용할 때

- 상당하거나 알 수 없는 시간이 걸릴 수 있는 긴 작업이나 과정에
- 백분율처럼 과정을 정량 정보로 설명할 수 있을 때
- 다운로드, 업로드, 데이터 로딩, 폼 제출, 변경 저장 같은 시스템 작업의 진행을 시각적으로 보여 줄 때
- 데이터를 요청, 전송, 처리하고 있음을 전달할 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 로딩 시간 동안 펼친 정보를 보여 줄 것으로 예상되면 대신 [스켈레톤 상태](../../patterns/loading.md#skeleton-states)를 쓴다
- 진행하려면 사용자가 직접 행동해야 하면 대신 [진행 표시기](../progress-indicator/guidelines.md)를 쓴다
- 시스템 행동이 아니라 마친 튜토리얼이나 저장 공간처럼 사용자 행동으로 진행이 정해질 때
- 과정을 불러오는 데 5초 미만이 걸리면 대신 [로딩](../loading/guidelines.md)을 쓴다.

<a id="variants"></a>

### 변형

진행 막대는 확정형이나 미확정형일 수 있다. 확정형 변형은 트랙 위를 막대가 왼쪽에서 오른쪽으로 채우며 진행을 나타낸다. 미확정형 변형은 트랙 위를 막대가 일정한 속도로 움직이며 시간에 따라 반복한다.

| 변형                                    | 목적                                                                                                                                                            |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [확정형](#determinate-progress-bar)     | 진행에 관한 정보가 분명할 때 확정형 진행 막대를 쓴다. 진행에 관한 정확한 정보를 전달한다.                                                                       |
| [미확정형](#indeterminate-progress-bar) | 진행에 관한 정보가 분명하지 않을 때 미확정형 진행 막대를 쓴다. 활동이 얼마나 걸릴지 나타내지 않고, 사용자의 요청, 행동, 데이터가 지금 처리되고 있음을 전달한다. |

![확정형 진행 막대는 0에서 100%까지 채워진다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-2.gif)

![확정형 진행 막대는 0에서 100%까지 채워진다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-2-poster.png)

_확정형 진행 막대는 0에서 100%까지 채워진다._

![미확정형 진행 막대는 과정이 끝날 때까지 고정된 트랙을 따라 계속 움직인다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-3.gif)

![미확정형 진행 막대는 과정이 끝날 때까지 고정된 트랙을 따라 계속 움직인다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-3-poster.png)

_미확정형 진행 막대는 과정이 끝날 때까지 고정된 트랙을 따라 계속 움직인다._

<a id="determinate-progress-bar"></a>

## 확정형 진행 막대

확정형 진행 막대는 로딩 진행을 추적하여 막대 표시로 바꿀 수 있을 때 쓴다. 막대 표시는 트랙을 0%에서 100%까지 채우며 값이 줄거나 초기화되지 않는다.

특정 목표에 대해 진행을 계산할 수 있으면 확정형 진행 막대를 쓴다. 예를 들어 크기를 아는 파일을 내려받을 때다.

<a id="indeterminate-progress-bar"></a>

## 미확정형 진행 막대

미확정형 진행 막대는 로딩 진행을 알 수 없거나 대기 시간을 계산할 수 없을 때 쓴다.

실행되면 로딩 첫 단계에서 데이터를 모으는 동안 막대 표시가 왼쪽에서 오른쪽으로 빠르게 반복해 움직인다(Carbon은 앞뒤로 움직이는 동작을 [스켈레톤](../../patterns/loading.md#skeleton-states)에만 쓴다). 이 상황에서는 백분율 값이 없다. 로딩 완료를 계산할 정보가 충분히 모이면 이 막대가 확정형 표시로 바뀔 수 있다. 로딩의 마지막 확정 단계는 작업이 끝났음을 사용자에게 시각적으로 알리는 데 쓴다.

![제품 안의 미확정형 진행 막대 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-5.gif)

![제품 안의 미확정형 진행 막대 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-5-poster.jpg)

<a id="progress-status"></a>

### 진행 상태

과정을 사용자에게 투명하게 보여 주는 것이 가장 좋다. 그러면 보통 소프트웨어나 플랫폼에 대한 신뢰가 높아진다. 하지만 어떤 경우에는 진행을 추정할 수 없을 수 있다. 진행 데이터가 없으면 미확정형 진행 막대를 쓸 수 있다.

더 구체적인 예를 들면, 시스템 작업의 주요 진행은 보통 세 가지다. 다운로드, 업로드, 로컬 처리다.

<a id="downloading"></a>

#### 다운로드

다운로드 행동은 보통 진행 값을 얻어 확정형 진행 막대에 실시간으로 갱신할 수 있다. 데이터 출처가 보고하는 정보에 따라 지금까지 일정 시간 동안 내려받은 양을 바탕으로 남은 시간을 추정할 수 있다.

<a id="uploading"></a>

#### 업로드

업로드 행동은 데이터 출처와 API 구성에 따라 실시간 진행 상태를 보고하지 못할 수 있다. 하지만 가능하면 언제나 확정 값을 제공하여 사용자에게 과정을 알리도록 노력한다.

<a id="data-processing"></a>

#### 데이터 처리

데이터 처리는 의미 있는 정보를 만들려고 데이터를 다루는 것이다. 환율 계산, 파일 생성, 데이터 형식 변환 같은 작업이 있다. 작업에 따라 추정 시간이나 처리 완료까지의 주기로 확정형 진행 막대를 채울 수 있다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![진행 막대 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-6.png)

1. **라벨:** 진행 막대가 가리키는 과정을 설명하는 글이다. 라벨은 시각적으로 숨길 수 있지만, 접근성을 위해 반드시 정의해야 한다.
2. **도움말 글(선택, 오류 제외):** 진행 중인 과정에 관한 추가 정보를 보여 주는 보조 글이다. 확정형에서 이 글은 보통 진행을 보여 주는 백분율, 분수, 비율, 숫자 값이다. 진행 막대가 미확정형이면 이런 값은 해당하지 않는다. 오류 상태를 받은 진행 막대는 오류 도움말 글로 문제를 전달해야 한다.
3. **트랙:** 막대 표시가 그 위에서 움직이는 고정 영역이며, 과정의 전체 길이와 소요 시간을 보여 주는 고정 시각 기준이다.
4. **막대 표시:** 과정이 얼마나 진행되었는지 나타낸다.
5. **상태 아이콘:** 진행 막대의 오류나 성공 상태를 나타낸다.

<a id="sizing"></a>

### 크기 지정

<a id="height"></a>

#### 높이

진행 막대 크기는 두 가지다. big(8px)과 small(4px)이다. big 진행 막대 높이는 보통 페이지에 공간이 많을 때 쓴다. small 진행 막대 높이는 흔히 공간이 제한될 때 쓰며 카드, 데이터 표, 사이드 패널 안에 둘 수 있다.

![진행 막대 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-7.png)

<a id="width"></a>

#### 너비

진행 막대의 너비는 콘텐츠에 따라 다를 수 있다. 진행 막대의 최소 너비는 48px이며, 가능하면 최대 여섯 열 이내로 유지한다. 진행 막대가 너무 길면 읽기 어려워질 수 있다. 진행 막대 길이를 창이나 애플리케이션 전체 너비로 늘리지 않는다.

![권장: 너비를 여섯 열 이내로 유지한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-8.png)

권장: 권장: 너비를 여섯 열 이내로 유지한다.

![비권장: 너비가 여섯 열을 넘지 않게 한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-9.png)

비권장: 비권장: 너비가 여섯 열을 넘지 않게 한다.

<a id="text-alignment"></a>

### 글 정렬

글 정렬은 맥락과 주어진 영역에 따라 다르다. 진행 막대의 글 정렬은 세 가지다. 기본, 인라인, 들여쓰기다. 들여쓰기 정렬은 진행 막대가 가장자리까지 이어지는 컨테이너, 타일, 사이드 패널 안에서만 쓴다.

![진행 막대 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-10.png)

_진행 막대 글 정렬의 흔한 예시_

![맥락 속 진행 막대 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-22.png)

| 글 정렬  | 사용 사례                        |
| -------- | -------------------------------- |
| 기본     | 전체 페이지, 카드, 대화 상자     |
| 인라인   | 데이터 표                        |
| 들여쓰기 | 사이드 패널, 카드(보통 대시보드) |

<a id="text-placement"></a>

#### 글 배치

읽기 쉽도록 라벨은 항상 진행 막대 위에, 도움말 글은 아래나 옆에 둔다. 진행 막대 표시나 트랙 안에 글을 두지 않는다. 어수선해지고 글 정렬이 일관되지 않을 수 있다. 반면 글을 진행 막대에서 멀리 두면 맥락이 헷갈릴 수 있다.

![권장: 글을 진행 막대와 한 줄에 둔다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-12.png)

권장: 권장: 글을 진행 막대와 한 줄에 둔다.

![비권장: 진행 막대 안에 글을 넣지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-13.png)

비권장: 비권장: 진행 막대 안에 글을 넣지 않는다.

![권장: 글을 진행 막대 가까이에 둔다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-14.png)

권장: 권장: 글을 진행 막대 가까이에 둔다.

![비권장: 글을 진행 막대에서 멀리 두지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-15.png)

비권장: 비권장: 글을 진행 막대에서 멀리 두지 않는다.

<a id="internationalization-rtl"></a>

#### 국제화(RTL)

RTL(오른쪽에서 왼쪽으로 쓰는) 언어에서는 확정형과 미확정형 모두 진행 막대 레이아웃을 좌우로 뒤집는다. 라벨은 오른쪽 정렬, 값은 왼쪽 정렬이며, 채움은 오른쪽에서 왼쪽으로 진행한다. 지역에 따라 백분율 기호의 위치가 다르다는 점을 기억한다.

![오른쪽에서 왼쪽으로 쓰는 언어의 진행 막대 변형 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-11.gif)

![오른쪽에서 왼쪽으로 쓰는 언어의 진행 막대 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-11-poster.jpg)

<a id="content"></a>

## 콘텐츠

확정형과 미확정형 진행 막대 모두 라벨과 선택 사항인 도움말 글이 있다. 하지만 미확정형은 선택 도움말 글에 진행에 관한 정확한 정량 정보를 줄 수 없다

<a id="labels"></a>

### 라벨

- 라벨은 진행 막대가 어떤 정보를 처리하고 있는지 사용자에게 알린다.
- 라벨은 몇 단어나 한 줄로 제한하여 짧고 간결하게 유지한다.
- 진행 막대가 로딩되는 동안 라벨 글을 바꾸지 않는다. 과정이 끝날 때도 바꿀 필요가 없다. 성공이나 오류 정보는 막대 표시 색과 아이콘, 그리고 도움말 글로 제공되기 때문이다.

<a id="helper-text"></a>

### 도움말 글

- 도움말 글은 진행 중인 과정에 관한 추가 정보를 보여 주는 데 쓴다.
- 진행 막대의 흔한 도움말 글은 “Fetching assets…” 같은 일반적인 문구이거나, “42/256 items”처럼 마쳐야 할 것의 정확한 양을 나타낸다.
- 로딩 백분율을 나타낼 때는 막대가 진행할수록 백분율 숫자가 올라가야 한다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="universal-behaviors"></a>

## 공통 동작

<a id="statuses"></a>

### 상태

진행 막대에는 세 가지 상태가 있다. 진행, 성공, 오류다. 이 상태는 미확정형과 확정형 진행 막대 모두에 적용된다. 과정이 성공하거나 실패한 뒤 진행 막대는 확인이나 검증으로 계속 남아 있거나, 사용 사례에 가장 알맞게 자동으로 사라질 수 있다.

![진행 막대 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-16.png)

<a id="active"></a>

#### 누름

진행 상태는 움직이는 파란 막대 표시로 나타내며 행동이 아직 진행 중임을 전달한다.

<a id="success"></a>

#### 성공

성공 상태는 전체 너비의 초록 진행 막대와 체크 표시 아이콘으로 전달하며 행동이 성공적으로 끝났음을 나타낸다.

<a id="error"></a>

#### 오류

오류 상태는 행동이 성공적으로 끝나지 않았음을 나타낸다. 오류가 나면 인라인 알림이나 폼 안의 오류 처리가 나타나야 한다. 과정이 실패하면 즉시 막대 표시가 전체 너비로 이어지고 빨간색으로 바뀌며 계속 보인다. 실패 아이콘도 보인다.

![진행 막대의 오류 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-17.gif)

![진행 막대의 오류 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-17-poster.jpg)

_이미지 타일 안에서 오류가 난 진행 막대가 확인으로 계속 남아 있는 예시_

![완료 뒤 자동으로 사라지는 진행 막대](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-18.gif)

![완료 뒤 자동으로 사라지는 진행 막대](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-18-poster.jpg)

_업로드가 끝나면 진행 막대가 자동으로 사라지는 예시_

<a id="interactions"></a>

### 상호작용

<a id="part-of-a-page"></a>

#### 페이지의 일부

진행 막대가 페이지 일부의 정보를 처리하는 동안에도 페이지의 다른 요소와 상호작용할 수 있다. 진행 막대가 처리를 마치면 사용 사례에 따라 확인으로 페이지에 계속 남아 있거나 자동으로 사라질 수 있다.

![페이지 일부로서의 진행 막대](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-19.png)

_진행 중인 진행 막대가 다른 대화형 요소와 분리된 예시_

<a id="inside-a-container"></a>

#### 컨테이너 안

진행 막대가 카드 같은 컨테이너 안의 여러 콘텐츠에 영향을 줄 수 있는 정보를 처리하는 동안에는, 사용 사례에 따라 처리가 끝날 때까지 컨테이너 전체를 비활성화하거나 처리 중인 컨테이너 안의 특정 구역을 비활성화해야 한다. 사용자는 진행 막대의 영향을 받지 않는 컨테이너의 나머지 부분이나 페이지와 상호작용할 수 있어야 한다.

![컨테이너 안의 진행 막대](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-20.png)

_진행 막대가 진행 중인 동안 'Tasks' 컨테이너 안의 'View task' 행동 버튼이 비활성화된 예시_

<a id="modifiers"></a>

## 수정 옵션

<a id="transitions"></a>

### 전환

로딩 애니메이션을 끝낼 정보가 충분히 모이면 미확정형 막대가 확정형 표시로 바뀔 수 있다(왼쪽에서 오른쪽으로 채우며 끝난다).

![확정형 진행 막대로 바뀌는 미확정형 진행 막대](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-21.gif)

![확정형 진행 막대로 바뀌는 미확정형 진행 막대](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-usage-21-poster.jpg)

<a id="related"></a>

## 관련 컴포넌트

<a id="components"></a>

### 컴포넌트

- [로딩](../loading/guidelines.md)
- [인라인 로딩](../inline-loading/guidelines.md)
- [진행 표시기](../progress-indicator/guidelines.md)

<a id="patterns"></a>

### 패턴

- [로딩: 스켈레톤 상태](../../patterns/loading.md#skeleton-states)
