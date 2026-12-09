# Tabs — 탭 / 접근성 (accessibility)

- 원문: [tabs / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/tabs/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

탭은 관련 콘텐츠를 정리하는 데 쓴다. 사용자가 같은 맥락에 나타나는 정보 그룹 사이를 이동하게 한다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

탭은 탭 정지 위치를 최소 두 개 차지한다. 하나는 탭 목록(tablist), 하나는 탭 패널(tabpanel)이다. 탭 목록에서 탭으로 벗어나면 포커스는 탭 패널의 첫 조작 가능한 요소로 가거나, 조작 가능한 요소가 없으면 콘텐츠 스크롤을 지원하도록 탭 패널 전체가 포커스를 받는다.

![탭 목록은 탭 정지 위치 하나를 차지하고, 그다음 포커스는 탭 패널의 첫 항목으로 옮겨 간다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-accessibility-1a-do.png)

_탭 목록은 탭 정지 위치 하나를 차지하고, 그다음 포커스는 탭 패널의 첫 항목으로 옮겨 간다._

![탭 패널에 대화형 항목이 없으면 포커스는 탭 목록에서 탭 패널 전체로 옮겨 간다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-accessibility-1b-do.png)

_탭 패널에 대화형 항목이 없으면 포커스는 탭 목록에서 탭 패널 전체로 옮겨 간다._

화살표 키로 탭 목록의 개별 탭 항목 사이를 이동한다. 탭 목록 끝에 이르면 포커스는 목록의 반대쪽 끝으로 돌아간다. 탭 수가 가로 공간을 넘는 스크롤 가능한 탭 목록에서도 키보드 탐색은 바뀌지 않는다. 사용자가 `Left`나 `Right` 화살표 키를 누르면 포커스가 다음 탭 항목으로 옮겨 가고, 필요하면 선택된 항목이 보이도록 탭 목록이 스크롤된다. 마우스 사용자에게는 같은 스크롤을 제공하는 클릭 가능한 화살표가 탭 목록 끝에 나타나지만, 키보드 사용자에게는 필요 없으므로 포커스 순서에 없다.

![탭 목록은 탭 정지 위치 하나를 차지하고, 그다음 포커스는 탭 패널의 첫 항목으로 옮겨 간다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-accessibility-4.png)

_화살표 키로 탭 목록의 탭 사이를 이동하며(마지막에서 처음으로 돌아간다), 포커스가 있는 탭이 보이도록 자동으로 스크롤된다._

자동형과 수동형 탭 목록은 탭 항목을 실행하는 방식이 다르다. 다음 그림은 Overview 탭이 선택되고 포커스가 있을 때 오른쪽 화살표 키를 누르면 변형마다 어떻게 되는지 보여 준다.

자동형 탭 목록에서는 포커스와 선택이 같이 움직인다. 사용자가 화살표로 탭에 이동하면 그 탭이 선택되고, 탭 아래의 탭 패널이 실시간으로 갱신된다.

수동형 탭 목록에서는 사용자가 아래 탭 패널을 갱신하지 않고 화살표로 탭 항목 사이를 이동할 수 있다. 사용자가 오른쪽 화살표를 누르면 Overview 탭은 선택된 채로 남고 포커스만 Details 탭으로 옮겨 간다. Details 탭을 선택하려면(그리고 탭 아래의 탭 패널을 갱신하려면) `Enter`나 `Space`를 누른다.

![오른쪽 화살표 키를 누른 뒤, 자동형 탭 목록에서는 두 번째 탭이 선택된다. 수동형 탭 목록에서는 Details에 포커스가 있지만 Overview가 여전히 선택되어 있다. Space나 Enter 키를 누르면 Details가 선택된다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-accessibility-2.png)

_오른쪽 화살표 키를 누른 뒤, 자동형 탭 목록에서는 두 번째 탭이 선택된다. 수동형 탭 목록에서는 Details에 포커스가 있지만 Overview가 여전히 선택되어 있다. Space나 Enter 키를 누르면 Details가 선택된다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

<a id="indicate-which-variant-to-implement"></a>

### 구현할 변형을 표시한다

자동형과 수동형 탭 목록은 와이어프레임에서 눈으로 구분할 수 없다. 그래서 디자이너는 팀이 구현하기로 정한 변형을 주석으로 단다. 이 선택은 주로 탭 패널의 정보를 갱신할 때 생길 수 있는 지연에 관한 기술적 고려 사항이므로, 아키텍트나 개발자가 논의에 참여해야 한다.

![탭을 자동형으로 구현할지 수동형으로 구현할지 주석을 단다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-accessibility-3.png)

_탭을 자동형으로 구현할지 수동형으로 구현할지 주석을 단다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 탭은 `tablist`로 구현하고, 각 탭 항목은 `tab` 역할을 가진 `<button>`으로 구현한다.
- 선택된 탭에는 `aria-selected="true"`와 `tabindex="0"` 속성이 있다. 다른 모든 탭에서는 이 속성 값이 `"false"`와 `"-1"`이다.
- 각 탭은 `aria-controls`로 탭 패널과 연결한다.
- 추가 고려 사항은 [탭에 관한 ARIA 작성 지침](https://www.w3.org/WAI/ARIA/apd/patterns/tabs/)을 참고한다.
- 수동형 탭의 접근성 고려 사항은 [선택이 포커스를 자동으로 따르게 할지 정하기](https://www.w3.org/WAI/ARIA/apd/practices/keyboard-interface/#kbd_selection_follows_focus)를 참고한다.
