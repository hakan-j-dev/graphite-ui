# UI shell header — UI 셸 헤더 / 접근성 (accessibility)

- 원문: [ui-shell-header / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/accessibility)
- 원문 갱신일: 2026-10-02
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

UI 셸 헤더는 Carbon UI 셸의 일부이며, 여러 제품에서 일관된 경험을 만드는 공유 상호작용 패턴을 제공한다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon 헤더에는 본문 바로 가기 기능을 포함한 키보드 상호작용이 내장되어 있다. Carbon은 라벨과 페이지 구조를 설정하여 화면 낭독기 같은 보조 기술도 지원한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

헤더의 각 요소는 `Tab` 키로 이동할 수 있다. 키보드 사용자가 페이지에 처음 탭으로 들어오면 “Skip to main content” 링크가 나타난다. 링크와 아이콘은 `Enter`로 실행한다. 아이콘은 `Space`로도 실행할 수 있다.

![헤더 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-accessibility-1.png)

_Tab 키를 누르면 ‘Skip to main’ 링크가 나타나고, 그다음 다른 헤더 요소 사이를 이동한다._

<a id="regions"></a>

### 영역

![헤더 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-accessibility-2.png)

_Carbon은 UI 셸 헤더 전체에 헤더 영역을 적용한다._

<a id="labeling"></a>

### 라벨 지정

Carbon은 헤더의 각 아이콘 전용 버튼에 기본 이름을 제공하며, 이 이름은 마우스 올림이나 포커스 때 드러난다. 일부 헤더 컴포넌트의 상호작용은 [검색](../search/README.md), [알림](../../patterns/notifications.md), [UI 셸 오른쪽 패널 전환기](../ui-shell-right-panel/README.md) 같은 다른 컴포넌트 항목에서 다룬다.

![검색, 도움말, 알림, 앱 전환기 아이콘을 보여 주는 주석](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-accessibility-3.png)

_Carbon은 아이콘 전용 컴포넌트에 기본 이름을 제공하고 마우스 올림이나 포커스 때 드러낸다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

제품마다 UI 셸 키보드 상호작용을 주석으로 다는 디자인 작업을 한 번 해야 한다. 헤더 기능과 컴포넌트 이름은 상호작용하기 전에는 비슷해 보여도 제품마다 크게 다르므로 중요한 단계다. 예상 동작을 주석으로 달면 구현이 더 일관된다. 제품이 표준 Carbon 구현과 다르지 않으면 동작이 ‘How Carbon works’ 절의 내용과 같다고만 주석을 달면 된다.

!['Header functionality, roles and names match Carbon defaults'라는 주석이 있는 헤더 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-accessibility-4.png)

_디자인이 기본 Carbon UI 셸 헤더 동작과 같더라도 헤더에 주석을 단다._

제품별 헤더 주석이 있으면 개별 제품 페이지에서는 무언가 다를 때만 헤더에 주석을 달면 된다.

헤더가 기본 Carbon 동작이나 라벨과 다르면 주석을 단다. 이런 주석은 아이콘의 다른 라벨을 알리거나 키보드 탐색 같은 상호작용 변화를 나타낼 수 있다.

![검색 막대가 항상 펼쳐져 있다는 주석](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-accessibility-5.png)

_디자인이 기본 키보드나 컴포넌트 상호작용을 바꾸면 주석을 단다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- Carbon은 영역을 설정하는 데 ARIA 랜드마크 대신 HTML 5 `header` 요소를 쓴다.
- Carbon은 “Skip to main content” 링크를 `tabindex="0"`로 페이지의 첫 항목에 넣되, 포커스를 받을 때까지 CSS로 숨긴다.
