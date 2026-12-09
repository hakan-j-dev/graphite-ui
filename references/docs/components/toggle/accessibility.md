# Toggle — 토글 / 접근성 (accessibility)

- 원문: [toggle / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/toggle/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

토글로 사용자는 두 상태 사이를 빠르게 전환할 수 있으며, 흔히 켜기·끄기 설정과 제어에 쓴다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

토글에는 접근성 주석이 필요 없다. 하지만 Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖의 접근성 고려 사항도 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

각 토글은 탭 순서에 있다. `Enter`나 `Space`를 누르면 토글 상태가 꺼짐과 켜짐 사이에서 바뀐다.

![토글은 Tab으로 이동하고 Space나 Enter 키로 실행한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-accessibility-1.png)

_토글의 탭 이동과 그 밖의 키보드 조작을 보여 주는 그림_

<a id="redundant-state-information"></a>

### 중복된 상태 정보

Carbon의 기본 토글은 색과 글을 모두 써서 켜짐과 꺼짐을 나타낸다. 공간 제약으로 더 작은 토글이 필요하면 Carbon은 토글의 “켜짐” 상태에 체크 표시를 더한다. 그래서 글이 없어도 색에 의존하지 않고 컴포넌트의 켜짐·꺼짐 상태를 구분할 수 있다. 시각 표시를 보거나 이해할 수 없는 사용자를 위해 상태는 프로그램상으로도 전달된다.

![권장: 공간이 허락하면 언제나 토글 상태의 켜짐·꺼짐 글을 넣는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-accessibility-2-do.png)

권장: 권장: 공간이 허락하면 언제나 토글 상태의 켜짐·꺼짐 글을 넣는다.

![공간이 좁으면 켜짐·꺼짐 글 대신 체크 표시 변형을 쓴다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-accessibility-3-do.png)

권장: 공간이 좁으면 켜짐·꺼짐 글 대신 체크 표시 변형을 쓴다.

<a id="design-recommendations"></a>

## 디자인 권장 사항

디자인 주석은 필요 없지만 다음 사항을 기억한다.

<a id="do-not-change-the-toggles-label-based-on-its-state"></a>

### 상태에 따라 토글의 라벨을 바꾸지 않는다

디자이너는 토글의 켜짐·꺼짐 상태를 나타내는 글과 토글의 라벨인 글을 반드시 구분해야 한다. 라벨 글은 켜짐·꺼짐 상태에 따라 바뀌면 안 된다.

![권장: 라벨은 일관되게 유지한다. 상태 글만 On과 Off 사이에서 바꾼다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-accessibility-4-do.png)

권장: 권장: 라벨은 일관되게 유지한다. 상태 글만 On과 Off 사이에서 바꾼다.

![비권장: 토글의 켜짐·꺼짐 상태를 나타내려고 라벨 글을 바꾸지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-accessibility-4-dont.png)

비권장: 비권장: 토글의 켜짐·꺼짐 상태를 나타내려고 라벨 글을 바꾸지 않는다.

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 이 점을 기억한다.

- 토글은 `switch` 역할을 가진 버튼으로 구현한다.
- “On”과 “off” 글은 `aria-hidden`이며, 토글의 상태는 `aria-checked`를 “true”나 “false”로 설정하여 전달한다.
- 토글의 `label`은 `for`로 설정한다.
- 추가 고려 사항은 [switch에 관한 ARIA 작성 지침](https://www.w3.org/WAI/ARIA/apg/patterns/switch/)을 참고한다.
