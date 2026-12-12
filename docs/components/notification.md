# 알림(Notification)

시스템 상태의 갱신과 작업 결과를 알릴 때 쓴다. 폼 안의 확인과 실패는 인라인, 화면 전체의 작업 결과는 토스트로 표시한다. 즉시 행동이 필요한 알림은 ActionableNotification, 페이지와 함께 유지되는 문맥 안내는 Callout을 검토한다. 모달 알림의 판단은 [패턴](../patterns.md)을 따른다.

## 원본과 이식 범위

2026-10-29에 Carbon 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/notification/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/notification/accessibility)을 확인했다. 고정 `carbon-components-svelte` 0.113.1의 InlineNotification, ToastNotification, NotificationActionButton, NotificationButton, NotificationIcon, NotificationQueue와 타입, `dismissible-notification`·`timeout-dismiss`·`pause-on-hover-focus`를 공용 부품에 이식했다. 외형은 `@carbon/styles` 1.118.0의 Inline·Toast·Actionable notification SCSS와 토큰을 따른다.

고정 Svelte에 없는 ActionableNotification과 Callout은 공식 `@carbon/react` 1.118.0을 기준으로 구현했다. npm 배포의 `gitHead`는 `44f90d8d6b24889af06cee1422ceb37f58e40bed`이며 [원본 사본과 출처](../../references/carbon-reference/upstream/README.md)를 보관한다. React 전용 feature flag를 앱에 추가하지 않고 Svelte 5의 snippet·콜백과 키보드 포커스 순환으로 계약을 제공한다. 원본 저작권과 Apache-2.0 라이선스는 코드에 표시한다.

공통 글자·색상·간격과 검증 기준은 [디자인 시스템](../README.md)과 [기초 규격](../foundations.md)을 따른다. 원본 전체 계약과 아래 서비스 조합의 선택을 구분한다.

## 공용 API와 동작

### Inline·Toast와 공개 부품

- InlineNotification과 ToastNotification의 기본값은 원본대로 `kind="error"`, `role="alert"`, `open=true`, `timeout=0`, `pauseOnHover=false`다. 여섯 상태 `error`·`info`·`info-square`·`success`·`warning`·`warning-alt`와 고·저대비를 제공한다. 네이티브 속성·이벤트와 사용자 class·style은 바깥 알림 요소로 전달한다.
- `open`은 바인딩할 수 있다. `onclose`에는 취소 가능한 `CustomEvent<{ timeout: boolean }>`를 전달하며 콜백 실행 시점에는 아직 열려 있다. `event.preventDefault()`로 닫기를 취소한다. 수동 닫기는 `timeout=false`, 시간 만료는 `true`다. 닫기 숨김과 재열기도 제공한다.
- 두 부품은 `titleChildren`, `subtitleChildren`와 기본 콘텐츠 snippet을 받는다. Inline에는 `actions`, Toast에는 `captionChildren`도 있다. 문자열을 자르거나 업무 문구를 덧붙이지 않는다. 인라인 제목에도 공백이 없는 긴 식별자를 줄바꿈한다. 제목은 `heading-compact-01`, 본문은 `body-compact-01`을 사용한다. 알림 자체로 포커스를 옮기지 않으며 닫기와 행동은 네이티브 탭 순서로 조작한다.
- 원본의 `pauseOnHover`는 포인터와 내부 포커스를 함께 다룬다. 남은 시간으로 정지·재개하고 내부 조작 사이의 포커스 이동에서는 재개하지 않는다. 포인터와 포커스가 모두 내부에 있던 경우에는 두 조건이 모두 해제될 때 재개한다. 문서가 보이지 않는 동안에도 일시 정지하며 닫기·속성 변경·제거 때 타이머와 관찰자를 정리한다. 취소한 만료 이벤트를 임의로 반복 실행하지 않는다.
- NotificationActionButton은 원본 Button의 전체 속성·바인딩·콘텐츠를 전달하고 기본 ghost·small을 사용한다. Inline의 줄바꿈과 여백, 고·저대비의 색·호버·포커스를 유지한다. 저대비 행동 호버는 `notification-action-hover`, 어두운 테마에서 SCSS가 직접 소비하는 `layer-hover`는 현재 `data-layer`의 값에 연결한다.
- NotificationButton은 `notificationType`, 사용자 `icon`, 아이콘 `title`, `iconDescription`과 네이티브 버튼 속성·이벤트를 제공한다. 고정 Svelte처럼 아이콘에 size 20을 전달한다. 화면의 닫기 아이콘은 [Carbon 규격](../../references/docs/components/notification/specifications.md)에 맞춰 CSS로 16px로 표시한다.
- NotificationIcon은 원본 여섯 종류의 상태 아이콘과 설명을 제공하며 독립적으로 사용할 수 있다. 오류·성공·경고의 20px 아이콘은 IBM v11의 크기별 도형을 쓴다. 고정 Svelte의 32×32 좌표계와 달리 이 세 아이콘의 `viewBox`는 `0 0 20 20`이다. 상태는 색만으로 구분하지 않는다. Inline·Toast의 구간별 너비와 최대 너비, 띠·닫기 위치·그림자와 상태 외형은 고정 SCSS를 따른다.

### 큐

NotificationQueue는 여섯 화면 위치, 네 방향 offset, `zIndex`와 `maxNotifications`를 제공한다. `add`는 ID를 반환하고 같은 ID의 중복 추가는 무시한다. `update`는 기존 항목을 병합하되 ID를 바꾸지 않는다. `add`와 `update`에서 `pauseOnFocus`로 개별 알림의 포커스 중 일시 정지를 지정할 수 있다. `remove`는 삭제 여부를 반환하며 `clear`는 모두 비운다.

원본 기본 최대 개수는 3개다. 상단 위치는 새 알림을 앞에, 하단 위치는 뒤에 넣으며 개수를 넘으면 오래된 항목을 제거한다. 위치나 최대 개수 속성을 바꾼 것만으로 기존 목록을 재정렬하거나 제거하지 않는다. 간격은 공식 Toast 지침을 따른다. 서비스의 자동 종료·배치·모션은 아래 토스트 정책을 따른다.

### Actionable과 Callout

- ActionableNotification은 `inline=false`인 Toast 형태와 Inline 형태, 여섯 상태와 대비를 제공한다. 제목·설명·캡션·기본 콘텐츠와 단일 행동 버튼을 받는다. Inline은 ghost, Toast는 tertiary 행동을 사용하며 고대비 Toast의 반전 색·호버·활성·포커스를 원본 토큰에 연결한다.
- 기본 `role="alertdialog"`와 `hasFocus=true`에서는 행동 버튼으로 포커스를 보내고 내부 조작의 첫·마지막 Tab을 순환한다. 다른 역할에서는 순환하지 않는다. `hasFocus=false`는 초기 이동을 생략하는 원본 호환 속성이다. 포커스 검색은 해당 알림 내부에 한정한다.
- `closeOnEscape=true`가 기본이며 포커스가 알림 안에 있을 때 Escape로 닫는다. `onclosebuttonclick` 뒤 `onclose`를 호출하며 `onclose`가 `false`를 반환하면 닫지 않는다. 닫기 버튼 숨김과 Escape 선택은 독립적이다. `aria-label`과 `ariaLabel`은 닫기 버튼 이름이며 알림의 이름은 제목, 제목이 없으면 설명 ID에 연결한다. 행동 실행만으로 자동으로 닫거나 시간을 정하지 않는다.
- Callout은 기본 낭독 역할·aria-live·닫기·자동 닫힘·포커스 이동을 추가하지 않는다. 공식 권장 종류는 info와 warning이며 고정 React가 호환하는 나머지 종류도 받을 수 있다. 제목은 선택이며 `titleId`를 행동의 `aria-describedby`에 연결한다. 호출자가 넣는 링크도 같은 제목 ID를 설명으로 지정할 수 있다.

제목은 가장 중요한 상황을 짧게 알리고 끝에 마침표를 찍지 않는다. 본문은 제목을 반복하지 않고 다음 행동을 설명하며 오류에는 해결 방법을 담는다. 행동 라벨은 짧게, 링크는 도착할 곳을 알 수 있게 쓴다. 긴 안내는 문맥에 맞는 별도 내용과 연결하며 글자 꾸밈에만 의미를 의존하지 않는다.

## 알림 동작

### 토스트

- 앱바 아래 오른쪽 위에 새 알림을 앞에 쌓는다. 한 번에 최대 3개를 유지하며 넘으면 오래된 알림부터 제거한다.
- 낮은 대비를 선택하며 최대 너비는 22rem이고 좁은 화면에서는 좌우 공통 여백을 남긴다. 제목은 작업 결과를 알리고 부제목은 필요할 때만 덧붙인다. 시간 캡션은 사용하지 않으며 한글 낱말 중간에서 줄이 끊기지 않게 한다.
- 성공·안내는 5초 뒤 닫고 경고·오류는 사용자가 닫을 때까지 남긴다. 닫기 이름은 `알림 닫기`다. 호버 정지는 끄고 내부 포커스에서는 남은 시간을 정지한다. 이 정책을 화면 너비로 바꾸지 않는다.
- 성공·안내는 `role="status"`, 경고·오류는 `role="alert"`다. 사라지는 알림이므로 결과는 목록이나 상태 등 화면에서도 확인할 수 있어야 한다. 진입·퇴장은 `disclosureTransition`을 사용하고 동작 줄이기에서는 즉시 바뀐다.

### 인라인과 Notice

계정의 폼·대화상자에 오류가 없으면 알림과 앞 간격을 만들지 않는다. `Notice`는 `active`, `kind`, `title`, `subtitle`과 자연 높이 전환을 묶는 서비스 조합이다.

## 검증

`npm run test:browser -- notification notification-variants`로 실제 Chromium을 조작했다. 기본 6개 부품은 390·768·1280px의 white·g100, 두 공식 변형은 같은 세 너비의 white·g10·g90·g100을 확인했다. 두 검증 모두 671/672·1055/1056·1583/1584px 경계를 white로 추가 확인했다. 각각 12개·18개 너비/테마 조합에서 브라우저 오류·경고와 페이지 가로 넘침이 없었다.

- 기본 알림은 여섯 종류·대비, 네이티브 속성·이벤트, 모든 콘텐츠 snippet과 행동, 기본·전체 너비, 닫기 숨김·재열기, 수동·시간 만료의 닫기 취소와 이벤트 순서, Space·Enter 닫기, 남은 시간의 호버·포커스 정지/재개와 서비스의 독립 포커스 정지를 확인했다.
- 큐는 순서·중복·수정·ID 유지·반환값·제거·비우기와 여섯 위치를 확인했다. 저대비 행동 호버의 토큰과 g100의 layer 1·2 색, Actionable Toast의 고대비 tertiary 호버·포커스와 이중 포커스 경계도 확인했다.
- 공식 변형은 초기 행동 포커스와 이동 생략, 제목·설명 이름과 상태 설명, Tab 순환과 다른 역할에서의 해제, Escape 선택과 취소·콜백 순서, Inline·Toast의 폭·닫기 위치, Callout의 기본 비라이브·무닫기와 행동 설명 ID, RTL을 확인했다. 넓은 화면의 Toast 너비와 Inline·Callout 최대 너비는 원본 전환점 양쪽에서 대조했다.

`notification-ssr.test.mjs`는 Inline·Toast의 종류·대비·닫기·open 96개 조합과 기본값·역할 등 6개 상태, 아이콘·닫기·행동 부품 13개 상태로 총 115개를 고정 Svelte 원본의 서버 의미 구조·네이티브 속성·이름과 대조한다. React 변형의 서버 렌더링 대조는 포함하지 않는다.
