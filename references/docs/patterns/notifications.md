# Notifications — 알림

- 원문: [Notifications](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications)
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

알림은 정보를 전달하고 사용자에게 피드백을 제공한다. 사용자 행동에 대한 인라인 응답부터 시스템 전체 메시지까지 포함한다.

<a id="overview"></a>

## 개요

알아야 할 갱신이나 상태 변화가 있으면 사용자가 계속 상황을 파악하도록 알리는 것이 중요하다. 목표를 향해 진행 중인지 이해할 수 있도록 적절한 메시지를 제때 제공해야 한다. 알림은 관련성이 있고 시기적절하며 충분한 정보를 담아야 한다.

| 핵심 원칙  | 정의                                                                |
| ---------- | ------------------------------------------------------------------- |
| 관련성     | 사용자의 목표와 관련되어야 하며 현재 작업의 맥락에서 제공해야 한다. |
| 시기적절함 | 신속하게 갱신을 알리고 중요한 알림은 즉시 확인할 수 있게 한다.      |
| 정보 제공  | 알림을 이해하고 대응하는 데 필요한 맥락과 다음 단계를 제공한다.     |

알림을 보낼 때 사용자를 배려한다. 너무 잦거나 방해가 큰 알림은 부정적인 경험을 만들고 플랫폼을 떠나게 한다.

알림은 상태와 유형으로 구성한다. 상태는 전달할 정보의 목적을 나타낸다. 유형은 상황에 맞게 방해 수준을 조정하는 수단이다.

알림 상태

- 정보
- 성공
- 주의
- 오류

알림 유형

- Inline
- Toast
- Actionable
- Callout
- Banner
- 알림 패널
- Modal

<a id="designing-with-notifications"></a>

## 알림 설계

<a id="when-to-use"></a>

### 사용할 때

중요한 상태 변화와 갱신을 알릴 때 사용한다. 투명성은 신뢰 형성의 핵심이며 Jakob Nielsen의 [10가지 사용성 원칙](https://www.nngroup.com/articles/ten-usability-heuristics/) 중 첫 항목이다. 사용자와 관련되어야 하고 가능한 한 방해를 줄여야 한다. 발생 원인은 작업과 시스템의 두 종류로 나뉜다.

<a id="task-generated-notifications"></a>

#### 작업에서 발생한 알림

특정 과제를 수행하는 사용자 행동에 반응하여 발생한다. 직접적이고 즉각적인 피드백이다. 사용자가 작업하는 페이지 영역에 배치하고 해당 행동과 관련되어야 한다.

다음 상황에서 사용할 수 있다.

- 폼 제출 성공
- 파일 업로드 문제
- 자격 증명을 찾을 수 없음

<a id="system-generated-notifications"></a>

#### 시스템에서 발생한 알림

사용자 행동과 별개로 앱·시스템이 발생시킨다. 백그라운드 시스템 상태나 현재 맥락 밖에서 완료된 작업을 알린다.

다음 상황에서 사용할 수 있다.

- 네트워크 연결 끊김
- 예정된 시스템 점검이 다가옴
- 새 보고서가 준비됨
- 로그인 세션이 곧 만료됨

<a id="when-not-to-use"></a>

### 사용하지 않을 때

필요할 때만 제공한다. 관련된 인터페이스 영역과 작업 흐름에 한정한다. 작업 중단은 좌절감과 의욕 저하를 일으키므로 최소화한다. 반복적인 주의 분산은 [생산성을 낮추고](https://link.springer.com/chapter/10.1007/978-1-4842-4221-6_9#Sec22) [알림 피로](https://psnet.ahrq.gov/primer/alert-fatigue)를 유발할 수 있다.

<a id="notification-status"></a>

## 알림 상태

상태는 전달하는 정보의 정서적 성격을 나타낸다. 각 상태에 정해진 색상과 아이콘을 연결하여 일관되고 보편적인 경험을 만든다.

![알림 상태의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/1_notification_status_1120.png)

Inline 변형의 알림 상태다.

**상태 선택**

| 상태 | 용도                                                                     | 색   | 아이콘               |
| ---- | ------------------------------------------------------------------------ | ---- | -------------------- |
| 정보 | 현재 행동·과제와 직접 관련되지 않을 수도 있는 추가 정보를 제공한다.      | 파랑 | `information filled` |
| 성공 | 과제가 예상대로 완료되었음을 확인한다.                                   | 초록 | `checkmark filled`   |
| 주의 | 바람직하지 않거나 예상 밖의 결과가 생길 수 있는 행동임을 알린다.         | 노랑 | `warning filled`     |
| 오류 | 오류나 중요한 실패를 알린다. 필요하면 해결될 때까지 진행을 막을 수 있다. | 빨강 | `error filled`       |

<a id="notification-types"></a>

## 알림 유형

![기본 알림 유형의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification-pattern-types.png)

**유형 선택**

| 유형       | 용도                                                                         | 지속 시간과 조작                                                                                                       |
| ---------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Inline     | 큰 방해 없이 피드백이나 행동 상태를 제공한다.                                | 문제가 해결되거나 사용자가 닫을 때까지 유지한다. Ghost 행동 버튼을 포함할 수 있다.                                     |
| Toast      | 페이지에 잠깐 나타났다 사라지는 시간 기반 메시지로 비방해성 정보를 제공한다. | 행동이 없으면 자동으로 사라지거나 사용자가 닫을 수 있다. 행동이 있으면 사용자가 닫을 때까지 유지한다.                  |
| Actionable | Inline 또는 Toast 모양의 알림 안에 조작 요소를 넣는다.                       | 행동을 수행하거나 사용자가 닫을 때까지 유지한다.                                                                       |
| Callout    | 페이지 내용 안의 맥락에서 중요한 정보를 강조한다.                            | 다른 알림과 달리 사용자·시스템 이벤트로 발생하지 않는다. 페이지 내용과 함께 불러오며 계속 유지되고 닫을 수 없다.       |
| Banner     | 특정 과제가 아닌 시스템·제품 수준의 안내다.                                  | 사용자가 닫을 때까지 유지한다. Ghost 버튼이나 링크를 포함할 수 있다.                                                   |
| 알림 패널  | 시스템 알림을 모아 보여주는 알림 센터다.                                     | 사용자가 열고 닫는다.                                                                                                  |
| Modal      | 즉시 주의를 기울이거나 행동해야 하는 중요한 정보를 강하게 전달한다.          | 사용자가 닫을 때까지 과제를 막고 유지한다. 다른 알림보다 다양한 행동을 제공하고 다른 Carbon 컴포넌트를 포함할 수 있다. |

<a id="inline-notification"></a>

### Inline 알림

[Inline 알림](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines)은 방해가 적고 UI의 특정 영역에 한정된다. 작업·시스템 메시지를 모두 표시하며 사용자가 닫거나 문제가 해결될 때까지 유지한다. 폼과 입력 영역에서 필드별 오류 메시지와 함께 자주 사용한다.

Carbon은 낮은 대비와 높은 대비 스타일을 제공한다. 모든 Inline 알림은 메시지 목적에 맞는 색을 쓰며 같은 의미를 강화하는 아이콘도 사용할 수 있다.

**모범 사례:**

- 관련 항목 가까이에 둔다.
- 폼에서는 위나 아래에 둘 수 있다.
- 메시지는 두 줄 이내로 유지한다.
- 다른 콘텐츠를 덮지 않는다.
- 너비는 맥락과 페이지 구조에 맞춘다.
- 상황과 다음 단계를 명확하게 설명한다.

![낮은 대비의 Inline 알림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/3_Inline_736.png)

낮은 대비의 Inline 알림이다.

<a id="toast"></a>

### Toast

[Toast](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines)는 보통 페이지 오른쪽 위에서 나타났다 사라진다. Inline보다 방해가 크며 특정 UI 영역과 직접 연결되지 않는 시스템 메시지에 가장 적합하다.

낮은 대비와 높은 대비 스타일을 제공한다. 색은 메시지 목적에 맞춰 정하고 의미를 전달하는 아이콘도 사용할 수 있다.

![왼쪽은 행동이 없는 Toast, 오른쪽은 행동이 있는 Toast](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/4_toast_static_736.png)

왼쪽은 행동이 없는 Toast, 오른쪽은 행동이 있는 Toast다.

**긴 메시지**

시간 표시를 제거하면 긴 메시지에 세 번째 줄을 확보할 수 있다. 작은 영역에서 한눈에 읽는 메시지이므로 세 줄을 넘기지 않는다.

**모범 사례:**

- 여러 개이면 세로로 쌓고 가장 최근 알림을 맨 위에 둔다.
- 명확하고 간결하게 쓴다.
- 시간 표시는 선택 사항이며 제거할 수 있다.
- 너비는 고정하며 콘텐츠 영역을 채우려고 늘리지 않는다.

![Toast 배치의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification.gif)

![왼쪽은 행동이 없는 Toast, 오른쪽은 행동이 있는 Toast](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/4_toast_static_736.png)

<a id="actionable"></a>

### Actionable

[Actionable 알림](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines)은 Inline·Toast 모양에 조작 요소를 넣는다. 사용자 행동이 필요하므로 발생할 때 초점을 가져오며, 화면 읽기 프로그램·키보드 사용자에게 큰 방해가 될 수 있다.

Inline 모양은 Ghost 버튼 하나만 포함한다. 오른쪽 위의 작은 x로 닫을 수 있다. 닫기 버튼은 선택 사항이며 사용자가 반드시 읽거나 조작해야 하는 중요한 경우에는 넣지 않는다.

Toast 모양은 Tertiary 버튼 하나만 포함할 수 있다. 행동 버튼이 있으면 사용자가 닫을 때까지 화면에 유지한다. 너무 빨리 닫히지 않아 충분한 조작 시간을 확보할 수 있다.

**모범 사례:**

- 사용자가 닫을 때까지 유지하여 조작 시간을 제공한다.
- 알림당 행동은 하나만 둔다.
- 행동 레이블은 두 단어 이하로 제한한다.

![Toast 모양의 Actionable 알림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/8_actionable_toast.png)

Toast 모양의 Actionable 알림이다.

<a id="callout"></a>

### Callout

페이지 내용 안에서 중요한 정보를 강조하며 닫을 수 없다. 사용자·시스템 이벤트로 발생하지 않고 페이지와 함께 불러온다. 피드백 수단이 아니라 필요한 정보를 계속 표시하는 구성이다. 작업이나 행동을 시작하기 전 안내이므로 성공·오류 상태를 포함하지 않는다.

**모범 사례:**

- 좋은 결정을 돕거나 나쁜 경험을 피할 정보를 강조한다.
- 행동 버튼, 입력, 데이터 가까이에 놓아 과제 완료 방식에 영향을 줄 정보를 제공한다.
- 한 페이지에 너무 많이 넣지 않는다.
- 놓쳐서는 안 되는 정보에만 제한적으로 사용한다.
- 제목이 불필요하게 반복되거나 읽기 흐름을 끊으면 생략한다.

![사용자 경로에 영향을 주는 Callout 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification-pattern-callout.png)

사용자 경로에 영향을 주는 Callout 예시다.

<a id="banner"></a>

### Banner

특정 과제가 아닌 제품·시스템 전체 안내를 위해 인터페이스 위쪽에 표시한다. 사용자가 닫을 때까지 유지한다. 메시지에 따라 필요한 계정 정보를 갱신하는 등 문제 해결로 해제될 수도 있다. 여러 세션에 걸쳐 유지할 수도 있다.

**모범 사례:**

- 관련된 콘텐츠 영역의 맨 위에 둔다.
- 다른 내용을 덮지 않는다.
- 시스템 전체 메시지는 주 헤더·탐색 바로 아래에 둔다.
- 고정하지 않고 페이지의 다른 내용과 함께 스크롤한다.
- 한 번에 하나만 표시한다.

Banner 지침을 확정하고 컴포넌트를 만들려면 더 많은 설계 반복과 사용자 테스트가 필요하다. 향후 구체적인 사용 예시를 확인한다. 팀에서 만들었다면 다른 사람도 사용할 수 있도록 Carbon에 기여하는 방식을 검토한다.

![낮은 대비의 Banner](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/5_Banner_736.png)

낮은 대비의 Banner다.

<a id="notification-panel"></a>

### 알림 패널

시스템 알림을 많이 받거나 나중에 다시 참고해야 하는 사용자에게 도움이 된다. 새 알림은 Toast로 알리고 패널과 함께 사용한다.

여러 알림을 계속 화면에 펼쳐 놓지 않고 모두 확인할 수 있게 한다. 읽는 데 시간이 필요하거나 화면 읽기 프로그램을 쓰거나 알림 수를 제한하려는 사용자에게도 일관된 경험을 제공한다.

알림 패널 지침을 확정하고 컴포넌트를 만들려면 더 많은 설계 반복과 사용자 테스트가 필요하다. 향후 구체적인 예시를 확인한다. 팀에서 구현했다면 다른 사람도 쓰도록 Carbon에 기여하는 방식을 검토한다.

**모범 사례:**

- 사용자가 알림 환경설정을 관리할 수 있게 한다.
- 사용자가 반응하지 않는다고 같은 알림을 반복하지 않는다.
- 시간순으로 나열한다.
- 출처나 긴급도로 묶을 수 있다.

![Gray 100 테마의 알림 패널](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/6_Panel_736.png)

Gray 100 테마의 알림 패널이다.

<a id="modal"></a>

### Modal

사용자를 중단시키고 현재 과제를 멈추게 한다. 방해가 크므로 제한적으로 사용한다. 메시지가 중요하고 즉각적인 주의나 행동이 필요할 때만 사용한다. 사용자가 대응하여 닫을 때까지 유지한다.

**모범 사례:**

- 한 번에 하나의 모달 알림만 표시한다.
- 사용자의 과제를 즉시 중단시켜야 할 때 사용한다.
- 해결하고 닫는 방법을 명확하게 안내한다.

![위험 모달 알림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/7_Modal_736.png)

위험 모달 알림이다.

<a id="considerations-when-designing"></a>

## 설계 시 고려사항

<a id="notification-priority"></a>

### 알림 우선순위

우선순위에 따라 방해 수준을 달리해야 한다. 정보의 긴급도·중요도를 시각 스타일과 동작에 맞추는 것이 중요하다.

Inline·Toast에는 두 대비 스타일이 있다. 높은 대비는 시각적 방해가 크므로 긴급·중요 알림에 사용한다. 낮은 대비는 보충 정보나 낮은 우선순위에 적합하다. Toast와 Inline이 서로 다른 스타일을 사용할 수는 있지만 같은 변형 내부에서 섞어서는 안 된다.

<a id="general-user-action"></a>

### 일반적인 사용자 행동

<a id="optional-action"></a>

#### 선택적 행동

Ghost·Tertiary 버튼으로 관련 행동을 제공할 수 있다. 실행은 선택 사항이어야 하고 현재 과제의 진행을 막지 않아야 한다. 보통 관련 흐름이나 페이지로 이동하여 문제를 해결하게 한다.

<a id="required-action"></a>

#### 필수 행동

일부 패턴은 사용자가 대응할 때까지 알림 닫기나 과제 진행을 막아야 한다. 폼의 오류나 빈 필수 입력에서 흔하다. 진행을 막는 알림은 현재 과제와 관련되어야 하며 해결하거나 계속하는 데 필요한 단계를 제공해야 한다.

진행 차단은 방해가 크고 전체 경험을 해친다. 반드시 메시지를 보거나 즉시 행동해야 할 때만 사용한다.

<a id="notification-message"></a>

### 알림 메시지

작성할 때 사용자 맥락을 고려한다. 접근하기 쉽고 이해할 수 있는 말을 쓰며 상황과 알림에 맞는 어조를 사용한다.

작업 알림은 사용자 행동에 대한 응답이므로 긴 배경 설명이 필요하지 않다. 시스템 알림은 현재 과제 밖의 일인 경우가 많으므로 이해에 충분한 맥락을 제공한다.

![권장: 명확하고 간결하게 쓴다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notifications-usage-1.png)

권장: 명확하고 간결하게 쓴다.

![비권장: 사용자에게 낯선 기술 용어나 표현을 쓰지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notifications-usage-2.png)

비권장: 사용자에게 낯선 기술 용어나 표현을 쓰지 않는다.

![권장: 필요할 때 어떻게 행동할지 알게 한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notifications-usage-3.png)

권장: 필요할 때 어떻게 행동할지 알게 한다.

![비권장: 다음 단계를 알 수 없는 상태로 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notifications-usage-4.png)

비권장: 다음 단계를 알 수 없는 상태로 두지 않는다.

<a id="accessibility"></a>

## 접근성

**중요하거나 긴급한 메시지를 시간에 따라 자동으로 닫지 않는다.** 일부 장애 사용자는 읽거나 조작할 시간이 더 필요하다. 자동으로 사라지는 Actionable Toast는 충분한 시간을 주지 못할 수 있다. [WCAG 2.1 성공 기준 2.2.4 — AAA](https://www.w3.org/WAI/WCAG21/Understanding/no-timing.html)를 확인한다.

**사용자가 중요하지 않은 알림을 관리하거나 제한할 수 있어야 한다.** 방해·주의 분산을 줄일 통제권을 제공한다. 인지적 어려움이 있는 사용자에게 특히 유용하다. [WCAG 2.1 성공 기준 2.2.3 — AAA](https://www.w3.org/WAI/WCAG21/Understanding/interruptions.html)를 확인한다.

<a id="related-components-and-patterns"></a>

## 관련 컴포넌트와 패턴

컴포넌트

- [Modal — 모달](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)
- [Notification — 알림](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines)
- [UI Shell](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/guidelines)

패턴

- [Dialogs — 대화상자](dialogs.md)
- 오류 상태 — 향후 제공
- [Forms — 폼](forms.md)

오류 상태 패턴은 현재 계획 중이다. 기여하려면 [기여 지침](https://www.carbondesignsystem.com/getting-started/contributing/overview)을 확인한다.

<a id="references"></a>

## 참고 자료

- [알림 피로](https://psnet.ahrq.gov/primer/alert-fatigue), Patient Safety Network, 2019년
- [ARIA Live 영역](https://www.w3.org/TR/wai-aria-1.1/#aria-live), W3C, 2017년
- Duncan P. Brumby·Christian P. Janssen·Gloria Mark, [작업 중단이 생산성에 미치는 영향](https://link.springer.com/chapter/10.1007/978-1-4842-4221-6_9), Rethinking Productivity in Software Engineering, 2019년
- Kim Flaherty, [표시·검증·알림](https://www.nngroup.com/articles/indicators-validations-notifications/), Nielsen Norman Group, 2015년
- Aurora Harley, [시스템 상태의 가시성](https://www.nngroup.com/articles/visibility-system-status/), Nielsen Norman Group, 2018년
- Jakob Nielsen, [사용자 인터페이스 설계의 10가지 사용성 원칙](https://www.nngroup.com/articles/ten-usability-heuristics/), Nielsen Norman Group, 1994년
- [웹 콘텐츠 접근성 지침](https://www.w3.org/WAI/standards-guidelines/wcag/), W3C, 2018년

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 의견이나 질문, 기능 요청, 그 밖의 제안을 남겨 이 지침의 개선에 참여할 수 있다.
