# Modal — 모달 / 사용 지침 (guidelines)

- 원문: [modal / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

모달은 페이지 콘텐츠 위에 나타나는 창으로 사용자의 주의를 한 가지 작업이나 정보에만 집중시킨다.

<a id="overview"></a>

## 개요

모달은 사용자와 시스템 사이의 대화이므로 [대화 상자](../../patterns/dialogs.md)의 한 종류다. 사용자의 작업 흐름을 마치는 데 필요한 중요한 정보를 보여 주거나 사용자 입력을 요청할 때 모달을 쓴다. 모달은 편집이나 관리 작업처럼 짧고 자주 하지 않는 작업을 위해 사용자의 작업 흐름을 끊는다. 모달이 열리면 사용자는 페이지 콘텐츠에 접근할 수 없고, 모달 작업을 마치거나 모달을 닫을 때까지 이전 작업 흐름으로 돌아갈 수 없다. 올바르게 쓰면 효과적이지만, 사용자 방해를 줄이도록 모달은 아껴 쓴다. 그래서 사용자가 작업을 되풀이해야 하면 주 페이지에서 작업을 마칠 수 있게 하는 것을 고려한다.

<a id="when-to-use"></a>

### 사용할 때

<a id="require-an-immediate-response-from-the-user"></a>

#### 사용자의 즉각적인 응답이 필요할 때

사용자가 시작한 과정을 시스템이 계속하지 못하게 막고 있는 정보를 요청할 때 대화 상자를 쓴다.

<a id="notify-the-user-of-urgent-information"></a>

#### 사용자에게 긴급한 정보를 알릴 때

사용자의 현재 작업에 관한 긴급한 정보를 알릴 때 모달을 쓴다. 모달은 흔히 시스템 오류를 알리거나 사용자 행동의 결과를 전달하는 데 쓴다.

<a id="confirm-a-user-decision"></a>

#### 사용자 결정을 확인할 때

사용자 결정을 확인할 때 모달을 쓴다. 확인하는 행동을 분명히 설명하고 그 행동이 일으킬 수 있는 결과를 설명한다. 제목과 버튼 모두 일어날 행동을 반영해야 한다. 행동이 파괴적이거나 되돌릴 수 없으면 거래형 위험 모달을 쓴다.

<a id="variants"></a>

### 변형

| 변형                            | 사용법                                                                                                       |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| [수동형](#passive-modal)        | 현재 작업 흐름과 관련해 사용자가 알아야 할 정보를 보여 준다. 사용자가 할 행동이 없다.                        |
| [거래형](#transactional-modal)  | 모달을 마치고 닫으려면 행동이 필요하다. 취소 버튼과 주 행동 버튼이 있다.                                     |
| [Danger](#danger-modal)         | 파괴적이거나 되돌릴 수 없는 행동에 쓰는 거래형 모달의 특정 변형이다.                                         |
| [확인형](#acknowledgment-modal) | 시스템이 사용자에게 정보를 확인했다는 응답을 요구한다. 버튼이 하나만 있으며 흔히 **OK**다.                   |
| [진행형](#progress-modal)       | 닫기 전에 여러 단계를 마쳐야 한다. 취소, 이전, 그리고 다음이나 **Complete**, **Done** 같은 완료 버튼이 있다. |

<a id="feature-flags"></a>

### 기능 플래그

모달 컴포넌트에 접근성을 높이는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags)가 추가되었다. 이 플래그는 시각적 모양이 아니라 기능 일부를 바꾼다. 코드별 기능 플래그 정보는 [코드](https://www.carbondesignsystem.com/building-blocks/core/components/modal/code) 탭을 참고한다. 현재 모달은 지원 중단되지 않지만, 앞으로 제품에는 기능 플래그 모달을 쓰기를 권장한다. 다음 주요 릴리스(v12)가 나오면 이 기능 플래그가 컴포넌트의 기본 버전이 된다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![모달 구조도](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-anatomy.png)

모달에는 헤더, 본문, 바닥글의 세 영역이 있다. 데이터 표, 폼, 진행 표시기 같은 컴포넌트는 모달 전체 너비를 차지할 수 있다.

1. **헤더**: 제목, 선택 사항인 라벨, 닫기 아이콘이 있다.
2. **본문**: 모달 작업을 마치는 데 필요한 정보나 제어 요소, 또는 둘 다 있다. 메시지 글과 컴포넌트를 넣을 수 있다.
3. **바닥글**: 모달 작업을 마치거나 취소하는 데 필요한 주 행동이 있다. 버튼 묶음은 모달 변형에 따라 바뀐다.
4. **x**: 닫기 **x** 아이콘은 데이터를 제출하지 않고 모달을 닫는다.
5. **덮개**: 페이지 콘텐츠를 가리는 화면 덮개다.

<a id="sizing"></a>

### 크기 지정

반응형 [모달 크기](specifications.md#sizes)는 네 가지다. extra small, small, medium, large이다. 모달 콘텐츠 양에 가장 알맞은 크기를 고른다. 글이 짧은 모달은 한 줄이 너무 길어지지 않도록 extra small이나 small로 한다. 데이터 표 같은 복잡한 컴포넌트에는 기본이나 large 모달이 더 알맞다.

![모달 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-sizes-1.png)

<a id="max-heights"></a>

#### 최대 높이

알맞은 창 비율을 유지하도록 각 모달 크기에는 [최대 높이](specifications.md#max-sizes)가 있다. 최대 높이 제한 때문에 모달에 스크롤이 너무 많으면 한 단계 큰 모달 크기를 고려한다. large 모달 높이로도 공간이 부족하면 전체 페이지가 필요할 수 있다.

![모달 최대 높이](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-max-heights-1.png)

<a id="alignment"></a>

### 정렬

[큰 브레이크포인트](specifications.md#margin-right)의 모달에서 제목을 포함한 본문은 오른쪽 바깥 여백 20%를 쓴다. 하지만 폼 입력과 다른 컴포넌트는 모달 전체 너비로 넓어진다.

![모달 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-alignment.png)

<a id="full-width-content"></a>

#### 전체 너비 콘텐츠

구조화 목록이나 표 같은 특정 컴포넌트는 모달의 바깥 여백까지 넓어져 컨테이너 가장자리에 맞붙을 수 있다. 이런 컴포넌트에는 보통 글이나 아이콘보다 넓게 이어지는 테두리 구분선이나 컨테이너가 있다. 어떤 종류든 라벨이나 글을 모달 바깥 여백에 두지 않는다.

![모달 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-alignment-2.png)

<a id="content"></a>

## 콘텐츠

IBM Style에서는 모달을 대화 상자(dialog)라고 한다.

<a id="title"></a>

### 제목

- 모달의 작업이나 목적을 설명하는 짧은 동사구를 쓴다.
- 버튼을 클릭하여 모달에 들어가면 버튼 라벨을 모달 제목으로 쓴다.
  - 예를 들어 사용자가 **Create access group** 버튼을 클릭하여 모달을 열면 _Create access group_이 모달 제목이다. 메뉴 항목이나 아이콘을 클릭하여 모달에 들어갈 수도 있다.
  - 버튼·아이콘 라벨과 모달 제목을 섞어 쓰는 경향이 있는 상황에 주의한다. 예를 들어 아이콘 이름이 **New user**이면 모달 제목은 _Create user_가 아니라 _New user_로 한다.
- 제품의 어조가 더 대화체이면 버튼 라벨에 관사가 없어도 모달 제목에는 관사(a, an, the)를 쓴다. 예를 들어 _Create an access group_이다.
- 모달에 맥락 정보를 줘야 할 때가 있다. 예를 들어 모달로 하는 행동이 특정 항목에 적용되고 어느 항목인지 분명히 하고 싶을 때다.
  - 이 경우 제목 위에 표시되는 선택 사항인 라벨을 쓸 수 있다.
  - 예를 들어 사용자가 편집하는 객체의 경로를 알아야 하면 선택 라벨에 경로를 넣을 수 있다.

<a id="modal-description"></a>

### 모달 설명

모달의 목적이나 목표가 바로 드러나지 않으면 한두 문장의 안내를 넣어 사용자가 모달을 이해하게 하거나 사용법을 예시로 설명한다. 모달의 목적이 객체 편집이고 제목이 _Edit object_인 것처럼 제목과 목적이 분명하면 설명이 필요 없다.

<a id="body-content"></a>

### 본문 콘텐츠

- 현재 작업을 마치는 데 관련된 필드, 컴포넌트, 안내만 넣는다.
- 글은 모달 너비의 80%로 한다. 컴포넌트는 너비의 100%를 차지할 수 있다.
- IBM Documentation 링크를 더하려면 모달 본문에 링크로 넣는다.
  - _Learn more about topic_이나 _IBM Docs_처럼 명확한 라벨을 쓴다.
  - URL을 쉽게 고칠 수 있게 한다

<a id="buttons"></a>

### 버튼

- 행동 버튼 라벨에는 **Add**, **Delete**, **Save**처럼 모달의 목적을 설명하는 능동적인 단어를 쓴다.
- **Done**이나 **OK** 같은 모호하거나 수동적인 단어를 피한다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

모달 콘텐츠가 모달 높이보다 길면 본문 구역이 세로로 스크롤되고 헤더와 바닥글은 제자리에 고정된다. 보이지 않는 콘텐츠가 더 있음을 나타내도록 모달 본문 영역 끝에서 콘텐츠가 눈에 띄게 흐려져야 한다.

모달 콘텐츠는 가로로 스크롤되지 않아야 한다. 대신 더 큰 크기의 모달을 쓴다.

![넘치는 콘텐츠 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-scrolling.png)

<a id="title-as-message"></a>

### 메시지로 쓰는 제목

짧고 직접적인 메시지에서는 제목에 메시지 전체를 넣어, 제목과 본문 메시지가 되풀이되는 것을 피하고 시각적으로 분명하게 할 수 있다. 이 스타일을 쓰면 다른 본문은 넣을 수 없다.

![메시지로 쓰는 제목 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-title.png)

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="universal-behaviors"></a>

## 공통 동작

<a id="trigger"></a>

### 트리거

모달은 사용자 행동의 결과로 열리며 시스템이 스스로 띄우지 않는다. 모달을 여는 흔한 컴포넌트는 버튼, 링크, 아이콘이다. 키보드에서는 `Enter`나 `Space`를 고르면 모달이 열려야 한다.

<a id="focus"></a>

### 포커스

모달이 열리면 처음 포커스를 사용자 입력을 받는 첫 위치에 둔다. 예를 들어 모달에 폼이 있으면 열 때 포커스가 자동으로 첫 필드에 있어야 한다. 본문에 폼 입력이 없는 거래형 모달이면 첫 포커스는 Primary 버튼에 있어야 한다.

그다음 포커스는 대화 상자가 닫힐 때까지 그 안에 갇혀 있어야 한다. 키보드로 이동할 때 `Tab`과 `Shift-Tab`은 포커스를 모달 밖으로 옮기지 않는다.

![모달 포커스 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-focus.png)

<a id="loading"></a>

### 로딩

작업 완료 행동은 즉시 일어나야 한다. 로딩 시간이 더 필요하면 모달 본문 영역 위에 [로딩 스피너](../loading/README.md)와 덮개를 띄우고 콘텐츠를 비활성화한다. 로딩이 진행되는 동안 주 행동 버튼을 비활성화한다.

로딩이 짧게 필요하면 Primary 버튼에 [인라인 로딩](../inline-loading/README.md) 동작을 써서 데이터를 처리하고 있음을 나타낸다.

![모달 로딩 선택지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-loading.png)

<a id="validation"></a>

### 유효성 검사

모달을 닫기 전에 사용자 입력을 검사한다. 유효하지 않은 입력이 있으면 모달을 열어 둔 채 그 입력을 오류 상태로 표시하고 인라인 오류 메시지를 넣는다. 메시지는 무슨 일이 있었는지 사용자에게 알리고 다음 단계나 가능한 해결 방법을 안내해야 한다. 효과적이고 즉각적인 오류 메시지는 사용자가 문제와 해결 방법을 이해하도록 도울 수 있다.

가능하면 제출하기 전에 사용자 데이터를 검사한다. 이런 인라인 검사(클라이언트 쪽 검사)는 필드가 포커스를 잃자마자 일어나야 한다. 그러면 고쳐야 할 요소를 쉽게 알아볼 수 있다. 필드 안 오류 메시지는 폼 조건을 충족하면 사라져야 한다. 서버 쪽 문제로 데이터를 제출하지 못했으면 인라인 알림이 나타나야 한다.

![유효성 검사 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-invalid.png)

<a id="modal-variants"></a>

## 모달 변형

<a id="passive-modal"></a>

### 수동형 모달

수동형 모달은 현재 작업 흐름과 관련해 사용자가 알아야 할 정보를 보여 준다. 사용자가 할 행동이 없고 제출해야 할 데이터를 넣지 않는다. 시스템 오류 보고나 사용자 행동의 결과 전달처럼 긴급한 정보를 알리는 일종의 알림 역할을 한다.

<a id="dismissing-a-passive-modal"></a>

#### 수동형 모달 닫기

수동형 모달은 다음 방법 중 하나로 닫을 때까지 계속 남아 있다.

- **x**: 오른쪽 위의 닫기 **x** 아이콘을 클릭하면 데이터를 제출하지 않고 모달을 닫아 사용자를 이전 맥락으로 돌려보낸다.
- **다른 곳 클릭**: 수동형 모달 영역 밖을 클릭하면 모달이 자동으로 닫힌다.
- **Esc**: 키보드에서 `ESC`를 누른다.

![수동형 모달 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-passive.png)

<a id="transactional-modal"></a>

### 거래형 모달

거래형 모달은 사용자 결정을 확인하거나 사용자에게 한 번 더 확인을 받는 데 쓴다. 거래형 모달을 마치고 닫으려면 행동이 필요하다. 취소 버튼과 주 행동 버튼이 있다.

<a id="dismissing-a-transactional-modal"></a>

#### 거래형 모달 닫기

거래형 모달은 다음 방법 중 하나로 닫을 때까지 계속 남아 있다.

- **작업 완료**: 주 행동을 클릭하면 작업이 끝나고 모달이 자동으로 닫힌다.
- **취소 버튼**: 취소 버튼을 클릭하면 모달이 닫히고 사용자를 이전 맥락으로 돌려보낸다. 취소는 적용한 모든 변경을 되돌린다.
- **x**: 오른쪽 위의 닫기 **x** 아이콘을 클릭하면 데이터를 제출하지 않고 모달을 닫아 사용자를 이전 맥락으로 돌려보낸다.
- **Esc**: 키보드에서 ESC를 누른다.

<a id="two-buttons"></a>

#### 버튼 두 개

버튼을 두 개 쓰면 Secondary 버튼은 왼쪽, Primary 버튼은 오른쪽에 둔다. 각 버튼은 모달의 50%를 차지하며 가장자리까지 닿는다.

![버튼 두 개 모달 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-two-buttons.png)

<a id="three-buttons"></a>

#### 버튼 세 개

드물게 버튼이 세 개 필요하면 각 버튼은 모달 너비의 25%이며 모달 오른쪽에 맞춘다. 맨 오른쪽 버튼만 Primary 버튼일 수 있고 나머지 두 개는 Secondary 버튼이다. 세 행동의 무게가 같으면 세 개 모두 Secondary 버튼이어야 한다.

![버튼 세 개 모달 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-three-buttons.png)

<a id="danger-modal"></a>

### 위험 모달

위험 모달은 파괴적이거나 되돌릴 수 없는 행동에 쓰는 특정 종류의 [거래형 모달](#transactional-modal)이다. 위험 모달에서는 Primary 버튼을 Danger 버튼으로 바꾼다. 실수로 하면 큰 데이터 손실이 생길 행동을 확인하는, 영향이 큰 순간에 흔히 쓴다.

![위험 모달](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-danger-1.png)

<a id="acknowledgment-modal"></a>

### 확인형 모달

확인형 모달은 시스템이 사용자에게 제시한 정보를 확인받아야 할 때 쓴다. 버튼이 하나만 있으며 흔히 **OK**다. 사용자가 Primary 버튼을 클릭하면 확인한 것으로 본다.

<a id="dismissing-an-acknowledgment-modal"></a>

#### 확인형 모달 닫기

확인형 모달은 다음 방법 중 하나로 닫을 때까지 계속 남아 있다.

- **작업 완료**: 주 행동을 클릭하면 작업이 끝나고 모달이 자동으로 닫힌다.
- **x**: 오른쪽 위의 닫기 **x** 아이콘을 클릭하면 사용자의 확인을 제출하지 않고 모달을 닫아 이전 맥락으로 돌려보낸다.
- **Esc**: 키보드에서 `ESC`를 누른다.

<a id="single-button"></a>

#### 버튼 하나

버튼 하나는 오른쪽에 두고, 모달의 50%를 차지하며 가장자리까지 닿는다. 대부분 버튼이 하나 필요하면 Primary 버튼을 쓴다.

![버튼 하나 모달 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-one-button.png)

<a id="progress-modal"></a>

### 진행형 모달

긴 작업에는 진행형 모달을 써서 집중된 흐름 안에서 사용자에게 진척감과 방향을 준다. 선택이 복잡한 복잡한 흐름에는 모달 대신 전체 페이지를 고려한다. 진행형 모달은 넘치는 모달 콘텐츠의 해결책이 아니다. 정보를 더 소화하기 쉽고 집중된 덩어리로 보여 줄 때만 쓴다.

<a id="dismissing-a-progress-modal"></a>

#### 진행형 모달 닫기

거래형 모달은 다음 방법 중 하나로 닫을 때까지 계속 남아 있다.

- **작업 완료**: 주 행동을 클릭하면 작업이 끝나고 모달이 자동으로 닫힌다.
- **취소 버튼**: **Cancel** 버튼을 클릭하면 모달이 닫히고 사용자를 이전 맥락으로 돌려보낸다. 취소는 적용한 모든 변경을 되돌린다.
- **x**: 오른쪽 위의 닫기 **x** 아이콘을 클릭하면 데이터를 제출하지 않고 모달을 닫아 사용자를 이전 맥락으로 돌려보낸다.
- **Esc**: 키보드에서 `ESC`를 누른다.

<a id="button-group"></a>

#### 버튼 그룹

진행형 모달 바닥글에는 버튼이 세 개 있다. **Cancel**, **Previous**, **Next**이다. 각 버튼의 너비는 모달 창의 25%이며 가장자리까지 닿는다. **Previous**와 **Next**는 함께 묶어 대화 상자 오른쪽 절반에 두며, **Previous**는 Secondary 버튼, **Next**는 Primary 버튼이다. 순서의 마지막 단계에서는 **Next** 버튼 라벨을 마지막 행동에 맞게 바꾼다. **Cancel** 버튼은 모달 왼쪽에 맞추고 Ghost 버튼을 쓴다.

![진행형 모달 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-progress.png)

<a id="ai-presence"></a>

## AI 존재 표시

모달 컴포넌트에는 컨테이너 전체에 AI가 있을 때 AI 시각 스타일을 적용하는 수정 옵션이 있다. 모달의 AI 변형은 다른 모달 변형과 똑같이 작동하며 AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다.

모달의 AI는 두 가지로 나타날 수 있다. 모달 전체에 넓게 나타나거나, 모달의 특정 부분에 집중해 나타난다. 모달 전체에 AI 스타일을 적용하면 모달의 모든 부분에 AI가 있음을 사용자에게 알린다. 모달 콘텐츠의 일부만 AI가 생성했으면 모달 전체가 아니라 그 컴포넌트에만 AI 존재 스타일을 적용한다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

**라이트 모드**

![모달의 라이트 모드 AI 존재 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-ai-presence-w.png)

**다크 모드**

![모달의 다크 모드 AI 존재 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-ai-presence-g100.png)

<a id="related"></a>

## 관련 컴포넌트

<a id="modal-versus-notification"></a>

### 모달과 알림

모달은 방해가 매우 크고 사용자가 닫을 때까지 작업을 막는다. 모달은 사용자 작업과 직접 관련된 중요한 정보를 즉시 줄 때만 알림 형태로 쓴다. 중요하지 않은 메시지에는 모달 대신 토스트나 인라인 알림을 고려한다. 토스트와 인라인 알림은 작업 흐름을 끊지 않고 방해 없는 피드백이나 행동 상태를 사용자에게 준다.

<a id="components"></a>

### 컴포넌트

- [알림](../notification/README.md)

<a id="patterns"></a>

### 패턴

- [대화 상자](../../patterns/dialogs.md)
- [알림](../../patterns/notifications.md)
