# Menu — 메뉴 / 접근성 (accessibility)

- 원문: [menu / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/menu/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

메뉴는 사용자가 요소와 상호작용하거나 특정 행동을 할 때 나타나는 대화형 선택지 목록이다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

메뉴는 `Tab`으로 이동한다. 메뉴가 열리면 첫 항목이 포커스를 받는다. `Up`과 `Down` 화살표 키로 메뉴 항목 사이를 이동한다.

![accessibility-menu-1](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accessibility-menu-1.png)

_메뉴는 Tab으로 이동하며, 열면 첫 메뉴 항목이 포커스를 받는다. 화살표 키로 포커스를 옮긴다._

포커스가 있는 메뉴 항목에서 `Space`나 `Enter`를 누르면 항목이 실행되고 메뉴가 접힌다. 하위 메뉴에서 `Space`나 `Enter`를 누르면 하위 메뉴가 열린다. 하위 메뉴는 오른쪽·왼쪽 화살표 키로 각각 열고 닫을 수도 있다. 메뉴나 하위 메뉴가 열리면 첫 항목이 포커스를 받는다. 실행한 메뉴 항목의 결과는 그 기능에 따라 다르다. 항목이 링크이면 선택한 곳을 연다. 항목이 선택 가능하면 항목을 선택하거나 선택 해제한다. 메뉴를 다시 열어도 메뉴 항목은 선택·선택 해제 상태를 유지한다.

![accessibility-menu-2](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accessibility-menu-2.png)

_Space와 Enter 키로 포커스가 있는 메뉴 항목을 실행, 선택, 선택 해제한다. 하위 메뉴는 오른쪽·왼쪽 화살표 키로 각각 열고 닫는다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 중첩 메뉴를 포함한 각 메뉴는 `role="menu"`인 `ul` 요소다.
- 메뉴 항목은 `role="menuitem"`인 `li` 요소다.
- 메뉴 항목에 하위 메뉴가 있으면 `aria-haspopup="true"`를 주고, 하위 메뉴가 열려 보이는지에 따라 `aria-expanded`를 true나 false로 준다.
- 선택 가능한 메뉴 항목에는 `role="menuitemcheckbox"`를 준다.
- 메뉴 항목 그룹은 `role="group"`인 `li` 요소다.
- 메뉴 항목 라디오 그룹에는 `role="menuitemradio"`를 준다.
- 라벨이 아주 긴 메뉴 항목은 화면 크기에 따라 잘릴 수 있다. 이 라벨은 마우스 올림이나 포커스 때 브라우저가 그리는 툴팁으로 드러난다.
- 메뉴는 ARIA Authoring Practices Guide(APG)에 정의된 [메뉴 디자인 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/)을 구현한다.
