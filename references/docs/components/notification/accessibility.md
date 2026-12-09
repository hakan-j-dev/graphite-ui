# Notification — 알림 / 접근성 (accessibility)

- 원문: [notification / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/notification/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

알림은 사용자에게 정보를 전달하는 메시지다. 알림 변형은 네 가지다. 토스트, 인라인, 행동형, 안내형이다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

사용자는 `Tab` 키로 알림 안의 대화형 요소 사이를 이동할 수 있다. 닫기나 버튼 실행 같은 행동은 `Enter`나 `Space` 키로 한다. 또한 일부 알림은 선택적으로 `Escape` 키를 눌러 닫을 수 있다.

<a id="inline-and-toast"></a>

#### 인라인과 토스트

인라인 알림과 토스트 알림에는 대화형 요소가 없으며 포커스를 받지 않는다.

<a id="actionable"></a>

#### 행동형

행동형 알림에는 링크와 버튼 같은 대화형 요소가 있을 수 있다. 이 컴포넌트는 행동을 하거나 알림을 닫을 때까지 포커스를 가져와 가둔다. 사용자는 `Tab` 키로 대화형 요소 사이를 이동할 수 있고, 닫기나 버튼 실행 같은 행동은 `Enter`나 `Space` 키로 한다. 또한 알림은 선택적으로 `Escape` 키를 눌러 닫을 수 있다.

![행동을 하거나 알림을 닫을 때까지 포커스를 유지한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification-accessibility-actionable.png)

<a id="callout"></a>

#### 안내형

안내형 알림(callout)에는 링크 같은 대화형 요소를 넣을 수 있으며, 사용자는 `Tab` 키로 이동할 수 있다. 이 링크의 행동은 `Enter`나 `Space` 키로 한다.

![Tab 키로 대화형 요소 사이를 이동한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification-accessibility-callout.png)

_Tab 키로 대화형 요소 사이를 이동한다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 사용자 행동이 필요 없는 알림에는 `alert`, `log`, `status` 역할을 쓴다.
- 사용자 행동이 필요한 알림에는 `alertdialog` 역할을 쓴다.
- 안내형 알림에는 aria-live 속성이 없으며 화면 낭독기가 자동으로 읽지 않는다.

대화형 요소나 행동이 있는 알림은 포커스 관리에 특히 주의한다. 이벤트로 생기는 알림에 `alert`, `log`, `status`, `alertdialog` 역할 외의 방법을 쓰는 것은 권장하지 않는다. 고유한 어려움이 생길 수 있기 때문이다. 그래도 그렇게 하기로 했다면 더 조사해 볼 만한 알려진 방법이 두 가지 있다.

- 애플리케이션의 상시 영역에 알림을 모아, 사용자가 그곳으로 이동해 알림에 대해 행동할 수 있게 한다.
- 단축키로 들어갈 수 있는 기존 `region`에 알림을 그린다. 단축키를 누르면 포커스가 알림 영역으로 이동해야 한다. 사용자가 영역 끝에 이르면 포커스는 단축키를 누르기 전 문서에서 포커스가 있던 항목으로 돌아가야 한다.

어느 방법도 완벽하지 않다. 어느 경우든 알림이 제대로 읽히고, 사용자의 시간 제한 설정을 존중하며, 사용자가 키보드나 화면 낭독기로 쉽게 이동해 행동할 수 있게 한다.
