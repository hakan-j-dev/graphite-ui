# Dialogs — 대화상자

- 원문: [Dialogs](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs)
- 원문 갱신일: 2026-08-11
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

대화상자는 현재 맥락을 벗어나지 않고 사용자 입력을 요청하거나 긴급한 정보를 전달하는 UI 패턴이다. 모달과 비모달 변형이 있다.

<a id="overview"></a>

## 개요

대화상자는 짧은 작업을 처리하거나 현재 과제와 관련된 정보를 알릴 때 가장 적합하다. 여러 상황에서 유용하며, 간단한 작업이나 정보 확인을 위해 새 페이지로 이동시키는 것보다 사용자의 맥락 혼란이 적다. 하지만 작업을 중단시키고 주의를 분산할 수 있으므로 제한적으로 사용한다.

대화상자는 사용자 행동으로 열리고 주 페이지 위에 표시되며 닫을 때까지 유지된다. 사용자가 목적을 즉시 이해할 수 있어야 하고, 완료까지의 경로가 명확해야 한다.

<a id="anatomy-of-a-dialog"></a>

### 대화상자의 구성

![대화상자의 구성 요소](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-4.png)

1. **헤더:** 제목, 선택적 레이블, 닫기 아이콘을 포함한다. 제목은 짧게 쓰고 작업이나 목적을 명확히 설명한다. 제목 위의 선택적 레이블로 대화상자 정보의 맥락을 설정한다.
2. **본문:** 과제 완료에 필요한 정보와 컨트롤을 담는다. 메시지 텍스트와 컴포넌트를 포함할 수 있다.
3. **행동:** 과제를 완료하거나 취소하는 주요 행동이다. [버튼 묶음](dialogs.md#button-groups)은 모달 변형에 따라 달라진다. 추가·삭제·저장처럼 행동을 설명하는 단어를 쓰고 완료·확인처럼 모호한 표현은 피한다.
4. **x:** 닫기 `x` 아이콘은 데이터를 제출하지 않고 대화상자를 닫는다.
5. **오버레이:** 모달 대화상자에만 사용하며 주 페이지의 내용을 가린다.

<a id="when-to-use-a-dialog"></a>

### 대화상자를 사용할 때

- 사용자의 주의를 집중시킬 때 사용한다.
- 짧은 과제를 완료할 때 사용한다.
- 사용자에게 입력을 받을 때 사용한다.
- 현재 과제와 관련된 정보를 표시할 때 사용한다.

<a id="when-not-to-use-a-dialog"></a>

### 대화상자를 사용하지 않을 때

- 현재 작업 흐름과 관련 없는 내용을 표시하지 않는다.
- 복잡하거나 양이 많은 데이터를 표시하지 않는다.
- 전체 앱이나 페이지를 대화상자 안에 다시 만들지 않는다.
- 사용자가 열기를 유발하지 않았다면 사용하지 않는다.

<a id="dialog-types"></a>

### 대화상자 유형

대화상자는 모달과 비모달 두 유형으로 나뉜다.

_모달_ 대화상자는 사용자의 주의를 하나의 과제나 관련 정보에만 집중시키는 상태 또는 모드로 전환한다. 모달이 활성화되면 아래쪽 페이지의 내용을 가리고, 과제를 마치거나 모달을 닫을 때까지 접근할 수 없게 한다.

_비모달_ 대화상자가 열려 있는 동안에는 주 페이지를 계속 보고 조작할 수 있다. 중요도가 낮은 정보나 선택적인 과제를 제공할 때 주로 사용한다.

| 유형   | 사용 목적                                                                   | 맥락                                                                                       |
| ------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 모달   | 중요한 정보를 제공하거나 작업 흐름 완료에 필수인 입력을 요청할 때 사용한다. | 하나의 과제나 정보에만 주의를 집중시킨다. 모달이 열려 있는 동안 주 페이지의 내용을 가린다. |
| 비모달 | 중요도가 낮은 정보나 선택적인 과제를 제공할 때 사용한다.                    | 대화상자가 열려 있어도 주 페이지에 접근하고 조작할 수 있다.                                |

![모달과 비모달 대화상자의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-1.png)

왼쪽은 모달, 오른쪽은 비모달 대화상자다.

<a id="best-practices"></a>

### 모범 사례

<a id="use-dialogs-sparingly"></a>

#### 대화상자는 제한적으로 사용한다

대화상자를 과도하게 사용하지 않는다. 잘못 사용하거나 너무 자주 표시하면 작업을 방해하고 불편을 줄 수 있다. 현재 작업과 무관한 과제에 사용하면 사용자가 내용을 충분히 이해하지 않은 채 무시하거나 닫기 쉽다. 그 결과 더 중요한 대화상자에서도 서두르거나 충동적으로 선택할 수 있다.

<a id="dialogs-should-be-user-initiated"></a>

#### 사용자가 대화상자 열기를 시작해야 한다

버튼 클릭 같은 사용자 행동을 계기로 연다. 사용자가 예상하지 못할 때 대화상자를 열어 작업을 방해하지 않는다. 순추천지수 설문처럼 시스템이 자동 생성하여 주의를 분산시키는 팝업은 피한다. 열기 계기는 사용자 행동의 직접적 또는 간접적 결과일 수 있다. 예를 들어 저장하지 않은 내용이 있는 탭을 닫을 때 변경사항을 저장할지 묻는 것은 간접적인 결과다. 사용자 행동 때문이 아니라 백그라운드 처리에 반응하여 시스템이 자동으로 안내해야 한다면 Toast 알림을 사용한다.

<a id="keep-dialog-tasks-simple-and-focused"></a>

#### 대화상자의 과제를 단순하고 집중되게 유지한다

과제는 직접적이고 쉽게 완료할 수 있어야 한다. 처음에는 단순했던 대화상자에 조작 기능이 계속 붙어 복잡해지는 상황을 피한다. 도입할 때는 과제가 앞으로 어떻게 확장될지, 대화상자가 추가 요구를 효과적으로 수용할 수 있을지 검토한다. 새 항목의 세부 정보를 입력하고 제출하여 목록에 추가하는 것은 단순한 과제의 예다.

<a id="modal-dialogs"></a>

## 모달 대화상자

작업 흐름에 필요한 사용자 입력을 요청하거나 중요한 정보를 제공할 때 모달을 사용한다. 작업을 중단시키므로 제한적으로 사용한다. 활성화되면 사용자는 주 페이지에 접근할 수 없고, 과제를 마치거나 모달을 닫을 때까지 이전 작업으로 돌아갈 수 없다. 요청하는 정보와 입력은 현재 과제에 직접 관련되어야 한다.

모달은 편집이나 관리처럼 짧고 자주 발생하지 않는 과제에 주로 사용한다. 같은 과제를 반복해야 한다면 주 페이지에서 수행할 수 있도록 구성하는 방식을 검토한다. 모달은 이전 맥락에서 벗어나게 하고 완료·닫기에 추가 조작을 요구하므로 상호작용 비용을 높인다. 현재 작업 흐름에 꼭 필요한지 판단한다.

![모달 대화상자 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-2.png)

<a id="when-to-use"></a>

### 사용할 때

<a id="an-immediate-response-is-required-from-the-user"></a>

#### 사용자의 즉각적인 응답이 필요할 때

사용자가 시작한 처리를 시스템이 계속하려면 필요한 정보를 요청하는 데 사용한다.

<a id="notify-the-user-of-urgent-information"></a>

#### 긴급한 정보를 알려야 할 때

현재 작업과 관련된 긴급 정보를 알릴 때 사용한다. 시스템 오류나 사용자 행동의 결과를 안내하는 경우가 대표적이다.

<a id="confirm-a-user-decision"></a>

#### 사용자의 결정을 확인할 때

결정을 확인하는 데 사용한다. 확인 대상 행동과 발생할 수 있는 결과를 명확히 설명한다. 제목과 버튼 모두 실제 실행할 행동을 나타내야 한다. 파괴적이거나 되돌릴 수 없는 행동에는 Transactional danger 모달을 사용한다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

<a id="modals-prevent-access-to-the-main-page"></a>

#### 주 페이지의 정보를 참조해야 할 때

모달 바깥의 추가 정보를 확인해야 한다면 사용하지 않는다. 모달이 활성화되면 주 페이지를 조작할 수 없어 모달에 있는 정보만으로 판단해야 한다. 모달의 과제는 그 안의 제한된 정보만으로 쉽게 완료할 수 있어야 한다. 다른 정보에도 접근해야 한다면 전용 페이지를 검토한다.

<a id="dont-nest-modals"></a>

#### 모달을 중첩하지 않는다

모달 하나가 다른 모달을 열어서는 안 된다. 첫 과제의 승인을 위해 별도의 확인 모달이 필요하다면 첫 과제를 모달에서 수행하지 않는다.

<a id="dont-make-modals-full-page"></a>

#### 모달을 전체 페이지로 만들지 않는다

큰 모달 컴포넌트가 제공하는 공간보다 더 넓은 영역이 필요하면 모달 대신 전용 페이지에 내용을 표시한다. 모달은 페이지의 대체물이 아니다.

<a id="modal-variants"></a>

### 모달 변형

![모달 대화상자의 변형](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-3.png)

| 변형                                                                                                                              | 사용 목적                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| [Passive — 정보 전달](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines#passive-modal)          | 현재 작업 흐름에서 알아야 할 정보를 제공한다. 사용자가 실행할 행동은 포함하지 않는다. |
| [Transactional — 실행](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines#transactional-modal)   | 행동을 수행해야 모달의 과제가 완료되고 닫힌다. 취소와 주요 행동 버튼을 포함한다.      |
| [Acknowledgment — 확인](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines#acknowledgment-modal) | 시스템이 사용자의 정보 확인을 요구한다. 보통 ‘확인’ 버튼 하나만 포함한다.             |
| [Progress — 단계 진행](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines#progress-modal)        | 여러 단계를 완료해야 닫을 수 있다. 취소, 이전, 다음·완료 버튼을 포함한다.             |

<a id="dismissing-variant-modals"></a>

### 변형별 모달 닫기

Passive 모달은 다음 방법으로 닫는다.

- **x:** 오른쪽 위의 닫기 `x` 아이콘을 클릭하면 데이터를 제출하지 않고 모달을 닫아 이전 맥락으로 돌아간다.
- **바깥 클릭:** Passive 모달 바깥을 클릭하면 자동으로 닫힌다.
- **Esc:** 키보드의 `ESC`를 누른다.

Transactional, Progress, Acknowledgment 모달은 다음 방법으로 닫는다.

- **과제 완료:** 주요 행동을 클릭하면 과제를 완료하고 자동으로 모달을 닫는다.
- **취소 버튼:** 취소를 클릭하면 모달을 닫고 이전 맥락으로 돌아간다. 적용한 변경사항을 모두 되돌린다.
- **x:** 오른쪽 위의 닫기 `x` 아이콘을 클릭하면 데이터를 제출하지 않고 모달을 닫아 이전 맥락으로 돌아간다.
- **Esc:** 키보드의 `ESC`를 누른다.

<a id="non-modal-dialogs"></a>

## 비모달 대화상자

‘찾기 및 바꾸기’처럼 현재 작업과 관련된 선택적 과제나 중요도가 낮은 정보를 제공할 때 비모달을 사용한다. 열려 있는 동안에도 주 페이지에 접근할 수 있으며 작업을 계속하기 위한 응답은 필수가 아니다. 다만 대화상자를 닫으려면 사용자 행동이 필요하다.

![비모달 대화상자 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-modeless.png)

<a id="when-to-use-2"></a>

### 사용할 때

<a id="when-access-to-the-page-is-needed"></a>

#### 페이지에 접근해야 할 때

주 페이지의 정보를 대화상자와 나란히 비교하거나 참조해야 할 때 사용한다. 사용자는 비모달 내용과 주 페이지를 동시에 조작할 수 있다.

비모달 창은 화면의 원래 위치에서 옮길 수 있다. 따라서 대화상자가 가렸을 수 있는 정보에도 접근할 수 있다.

<a id="aid-or-accelerate-a-users-work-flow"></a>

#### 작업 흐름을 돕거나 빠르게 할 때

주 페이지 옆에서 정보를 보여주거나 과제를 수행하여 작업 흐름을 돕고 빠르게 할 때 사용한다. 예를 들어 ‘찾기 및 바꾸기’는 편집을 빠르게 자동화하도록 돕는다. 사용자는 변경을 자동 적용하거나 ‘찾기’로 페이지를 탐색하면서 직접 수정할 수 있다.

<a id="display-additional-information"></a>

#### 추가 정보를 표시할 때

사용자의 판단이나 작업에 도움이 되는 추가 정보를 제공할 때 사용한다. 현재 맥락의 도움말, 지식 센터 같은 학습 안내가 예시다.

<a id="when-not-to-use-2"></a>

### 사용하지 않을 때

<a id="dont-use-if-the-users-response-is-required"></a>

#### 사용자 응답이 필수일 때 사용하지 않는다

선택적이거나 중요도가 낮은 과제에만 사용한다. 작업 진행에 사용자 응답이나 입력이 필수이면 모달을 사용한다.

<a id="non-modal-variants"></a>

### 비모달 변형

| 이름                 | 설명                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| Passive — 정보 전달  | 현재 작업과 관련된 추가 정보를 제공한다. 사용자가 실행할 행동은 없다.                            |
| Transactional — 실행 | 선택적인 행동을 제공한다. 대화상자를 닫지 않고 행동을 반복할 수 있다. 적어도 하나의 버튼이 있다. |

<a id="dismissing-non-modal-dialogs"></a>

### 비모달 닫기

비모달은 다음과 같은 방법으로 닫을 수 있다.

- **x:** 오른쪽 위 닫기 `x` 아이콘으로 데이터를 제출하지 않고 닫는다.
- **취소 버튼:** 취소 버튼이 있다면 클릭하여 닫는다. 적용한 변경사항을 모두 되돌린다.
- **Esc:** 키보드의 `ESC`를 누른다.

<a id="designing-with-dialogs"></a>

## 대화상자 설계

<a id="button-groups"></a>

### 버튼 묶음

취소는 항상 맨 왼쪽, 주요 행동은 항상 맨 오른쪽에 둔다. 대화상자마다 주요 행동은 하나만 있어야 한다. 버튼은 항상 대화상자 아래쪽 가장자리에 여백 없이 붙인다.

![버튼 묶음의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-5.png)

버튼 한 개, 두 개, 세 개, 단계 진행 버튼 묶음의 예시다.

<a id="one-button"></a>

#### 버튼 한 개

오른쪽에 놓고 대화상자 너비의 50%를 차지하게 하며 가장자리에 붙인다. 확인형 대화상자에서 주로 사용한다. 버튼이 하나일 때는 대부분 주요 버튼을 사용한다.

<a id="two-buttons"></a>

#### 버튼 두 개

보조 버튼은 왼쪽, 주요 버튼은 오른쪽에 둔다. 각각 너비의 50%를 차지하며 가장자리에 붙인다.

<a id="three-buttons"></a>

#### 버튼 세 개

각각 대화상자 너비의 25%를 차지하게 하고 오른쪽에 정렬한다. 맨 오른쪽만 주요 버튼을 사용할 수 있고 나머지 둘은 보조 버튼을 사용한다. 세 행동의 중요도가 같으면 모두 보조 버튼을 사용한다.

<a id="progress-indicator-buttons"></a>

#### 단계 진행 버튼

취소, 이전, 다음의 세 버튼을 사용한다. 각각 대화상자 너비의 25%이며 가장자리에 붙는다. 이전과 다음을 오른쪽 절반에 묶고 이전은 보조, 다음은 주요 버튼으로 둔다. 취소는 왼쪽에 Ghost 버튼으로 배치한다.

마지막 단계에서는 다음 버튼의 레이블을 최종 실행할 행동으로 바꾼다.

<a id="behaviors"></a>

### 동작

<a id="trigger"></a>

#### 열기 계기

대화상자는 시스템이 자동 생성하는 것이 아니라 사용자 행동의 결과로 열린다. 버튼, 링크, 아이콘이 대표적인 열기 요소다.

<a id="focus"></a>

#### 초점

열리면 사용자 입력을 받는 첫 위치에 초기 초점을 둔다. 닫힐 때까지 초점을 대화상자 안에 유지한다.

<a id="scrolling"></a>

#### 스크롤

모달은 정해진 네 크기가 있고 크기별 최대 높이가 있다. 내용이 높이를 넘으면 헤더와 푸터를 고정하고 본문 영역만 세로로 스크롤한다.

<a id="validation"></a>

#### 검증

닫기 전에 입력을 검증한다. 잘못된 값이 있으면 대화상자를 유지하고 해당 입력을 오류 상태로 표시하며 인라인 오류 메시지를 제공한다. 무슨 일이 생겼고 어떻게 계속하거나 해결할 수 있는지 설명한다. 효과적이고 즉각적인 안내는 문제와 수정 방법을 이해하는 데 도움이 된다.

가능하면 제출 전에 데이터를 검증한다. 이러한 인라인 검증, 즉 [클라이언트 검증](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms/forms#errors-and-validation)은 필드에서 초점이 나가자마자 수행한다. 수정할 요소를 쉽게 찾도록 돕는다. 조건을 충족하면 필드 오류 메시지를 없앤다. 서버 문제로 제출하지 못했다면 인라인 알림을 표시한다.

라디오 버튼이나 Dropdown처럼 선택지를 제한하는 선택 컨트롤과 범위 제한 입력 컨트롤을 사용하여 잘못된 데이터의 가능성을 줄인다.

![잘못된 입력의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-validate.png)

실시간 검증의 예시다. 사용자가 첫 필수 입력을 비워 두었다.

<a id="task-completion-and-loading"></a>

#### 과제 완료와 로딩

완료 행동은 즉시 처리해야 한다. 짧은 대기가 필요하면 본문 위에 로딩 표시와 오버레이를 띄우고 내용을 비활성화한다. 처리 중에는 주요 행동 버튼도 비활성화한다.

완료까지 몇 초 이상 걸리면 화면의 다른 영역에서 진행 정보를 제공하고 얼마나 걸릴지 알린다.

![로딩 표시의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-loading.png)

<a id="using-components"></a>

### 컴포넌트 사용

사용자 정보를 모으는 폼 입력과 컨트롤은 대화상자에 적합하다. Content switcher와 구조화된 목록으로 정보를 정리할 수도 있다. 가능하면 과제를 복잡하게 하거나 모달에 머무는 시간을 늘리는 복잡한 컴포넌트는 피한다. 대화상자 안의 사용자 경로는 직접적이고 짧아야 한다.

<a id="avoid-components-that-will-direct-the-user-away-from-the-dialog"></a>

#### 대화상자에서 벗어나게 하는 컴포넌트를 피한다

현재 맥락과 과제에서 벗어나게 하는 링크 같은 컴포넌트는 피한다. 대화상자의 목적은 특정 과제에 주의를 집중시키는 것이므로 그 과제의 완료와 무관한 행동을 유도하지 않는다.

<a id="avoid-components-that-hide-information"></a>

#### 정보를 숨기는 컴포넌트를 피한다

가능하면 Accordion과 Tabs처럼 정보나 선택지를 숨겨 사용자가 추가 조작으로 내용을 찾아야 하는 컴포넌트를 피한다. 모달에 머무는 시간은 짧아야 하고 과제 완료에 필요한 정보만 포함해야 한다. 대화상자 맥락에서 읽을 정보가 너무 많다면 전용 페이지를 검토한다.

<a id="avoid-complex-interactions-with-data-tables"></a>

#### 데이터 테이블의 복잡한 조작을 피한다

가능하면 모달 안에 데이터 테이블을 사용하지 않는다. 테이블은 자체 작업 흐름과 판단을 요구하는 복잡한 컴포넌트여서 선택과 과제 완료를 지나치게 복잡하게 할 수 있다. 꼭 필요하면 조작을 제한해 최대한 단순하게 유지한다. 모달의 행동이 적용될 대상을 테이블에서 선택할 수는 있지만, 모달 안에서 일괄 편집이나 일괄 행동 같은 테이블 기능은 피한다. 데이터나 선택지가 적으면 구조화된 목록, Dropdown, 타일 묶음을 검토한다.

![권장: 데이터 테이블의 조작을 단순하게 유지한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-table-do.png)

권장: 데이터 테이블의 조작을 단순하게 유지한다.

![비권장: 현재 과제에 필요하지 않은 복잡한 데이터 테이블 조작을 포함하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-table-dont.png)

비권장: 현재 과제에 필요하지 않은 복잡한 데이터 테이블 조작을 포함하지 않는다.

<a id="accessibility"></a>

## 접근성

<a id="focus-2"></a>

### 초점

1. 열기 행동이 실행되면 대화상자 안으로 초점을 옮긴다.
2. 열린 뒤 모달에서 초점을 받을 수 있는 첫 요소에 초기 초점을 둔다.
3. 모달은 초점을 내부에 유지해야 한다. 닫힐 때까지 밖으로 이동해서는 안 된다.
4. 모달을 닫으면 열기를 실행했던 요소로 초점을 돌려준다.

추가 지침은 [WCAG 2.4.3 초점 순서 성공 기준](https://www.w3.org/TR/UNDERSTANDING-WCAG20/navigation-mechanisms-focus-order.html)을 확인한다.

![권장: 초점을 받을 수 있는 첫 요소로 이동한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-focus-do-1.png)

권장: 대화상자가 열린 뒤 초점을 받을 수 있는 첫 요소로 초점을 이동한다.

![비권장: 입력하거나 선택할 요소가 있는데 대화상자 버튼에 먼저 초점을 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dialog-focus-dont-1.png)

비권장: 입력하거나 선택할 요소가 있는데 대화상자 버튼에 먼저 초점을 두지 않는다.

<a id="keyboard-navigation"></a>

### 키보드 탐색

- `ESC`: 대화상자를 닫는다.
- `Tab`: 서로 다른 조작 요소로 이동한다.
- `Space`: 선택된 요소를 실행한다.
- `Enter`: 선택된 요소를 실행한다.

<a id="tab-order"></a>

### 탭 순서

- 본문 영역에서 처음으로 조작할 수 있는 요소
- 본문의 나머지 요소를 왼쪽에서 오른쪽, 위에서 아래로 이동
- 주요 행동
- 보조 행동
- 닫기 아이콘

<a id="aria"></a>

### ARIA

모범 사례는 WAI-ARIA Authoring Practices의 [모달 대화상자 예제 — 접근성 기능](https://www.w3.org/TR/wai-aria-practices-1.1/examples/dialog-modal/dialog.html)을 확인한다.

<a id="related-components-and-patterns"></a>

## 관련 컴포넌트와 패턴

컴포넌트:

- [Buttons — 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- [Modal — 모달](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)
- [Notification — 알림](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines)

패턴:

- [Forms — 폼](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms/forms)
- [Notifications — 알림](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications/notifications)

<a id="references"></a>

## 참고 자료

- Apple Human Interface Guidelines, [모달성](https://developer.apple.com/design/human-interface-guidelines/ios/app-architecture/modality/), 2019년
- Apple Human Interface Guidelines, [대화상자](https://developer.apple.com/design/human-interface-guidelines/macos/windows-and-views/dialogs/), 2019년
- Therese Fessenden, [모달과 비모달 대화상자: 사용할 때와 사용하지 않을 때](https://www.nngroup.com/articles/modal-nonmodal-dialog/), Nielsen Norman Group, 2017년
- James Jacobs, [현대적 기업용 UI 설계 2부: 모달 대화상자](https://medium.com/pulsar/modern-enterprise-ui-design-part-2-modal-dialogs-2ccd3cc33c92), 2019년
- Microsoft Docs, [대화상자 개요](https://docs.microsoft.com/en-us/windows/win32/dlgbox/about-dialog-boxes), 2019년
- [웹 콘텐츠 접근성 지침](https://www.w3.org/WAI/standards-guidelines/wcag/), W3C, 2018년

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/carbon/issues/new/choose)에 의견이나 질문, 그 밖의 제안을 남겨 이 패턴의 개선에 참여할 수 있다.
