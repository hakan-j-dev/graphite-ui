# Modal — 모달 / 접근성 (accessibility)

- 원문: [modal / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/modal/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

모달은 페이지 콘텐츠 위에 나타나는 창으로 사용자의 주의를 한 가지 작업이나 정보에만 집중시킨다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

모달 대화 상자는 나타날 때 포커스를 가져간다. 버튼 중 하나를 `Enter`나 `Space`로 골라 닫거나 `Esc`를 눌러 닫을 때까지 탭 순서는 모달의 제어 요소 안으로 제한된다.

![버튼 두 개가 있는 모달 안으로 탭 순환이 제한되는 그림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-accessibility-1.png)

_키보드 탐색은 대화 상자 안으로 제한된다. Tab은 포커스를 받는 컴포넌트를 차례로 돈다._

![Esc는 모달을 닫고, Space와 Enter 키는 버튼을 실행한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-accessibility-2.png)

_사용자가 Esc를 누르거나 버튼을 실행하면 대화 상자가 끝난다._

<a id="focus-handling"></a>

### 포커스 처리

대화 상자가 나타날 때 처음 포커스를 받는 항목은 대화 상자 유형에 따라 다르다. 수동형 대화 상자에는 닫기 버튼(X)만 있으므로 그 버튼이 포커스를 받는다. 확인이나 사용자 결정을 요청하는 대화 상자에서는 (버튼 수와 관계없이) Primary 버튼이 포커스를 받는다. 파괴적 상호작용에서는 빨간 danger/delete 버튼이 아니라 “cancel” 버튼이 포커스를 받는다. 탭 순서는 포커스가 있는 항목에서 왼쪽과 아래로 진행한 뒤 닫기 버튼(X)으로 돌아간다.

![네 가지 모달 유형마다 대화 상자의 첫 포커스가 다르다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-accessibility-3.png)

_처음 포커스를 받는 항목은 대화 상자 유형에 따라 다르다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

<a id="designate-the-input-that-takes-focus-in-a-transactional-modal"></a>

### 거래형 모달에서 포커스를 받을 입력을 지정한다

처음 포커스가 버튼이 아닌 유일한 경우는 대화 상자에 입력 필드가 있을 때다. 이런 거래형 대화 상자에서 디자이너는 첫 입력 필드가 포커스를 받아야 한다고 주석을 단다. 이 맥락에서 글 링크는 사용자 입력으로 보지 않는다.

![입력에 '모달이 열리면 포커스가 여기에 온다' 주석이 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-accessibility-4-do.png)

권장: 거래형 대화 상자에서 포커스를 받아야 할 시작 입력을 주석으로 단다.

![링크에 '모달이 열리면 포커스가 여기에 온다' 주석이 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-accessibility-4-dont.png)

비권장: 모달이 열릴 때 링크에 포커스를 주지 않는다.

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- Carbon은 컨테이너에 “dialog” 역할을 주고 `aria-modal`을 `"true"`로 설정한다.
- 대화 상자의 라벨은 모달 제목과 같은 문자열로 `aria-label`에서 정한다. `aria-labelledby`로 제목 문자열을 지정할 수도 있다.
- 추가 고려 사항은 [ARIA 작성 지침](https://w3c.github.io/aria-practices/#dialog_modal)의 모달 패턴을 참고한다.
