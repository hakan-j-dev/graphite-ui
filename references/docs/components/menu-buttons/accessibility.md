# Menu buttons — 메뉴 버튼 / 접근성 (accessibility)

- 원문: [menu-buttons / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/menu-buttons/accessibility)
- 원문 갱신일: 2026-09-28
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

메뉴 버튼, 콤보 버튼, 넘침 메뉴를 포함한 메뉴 버튼류는 대화형 선택지 목록이 있는 메뉴를 연다.

<a id="overview"></a>

## 개요

아래에 보인 특정 경우에는 디자인 주석이 필요하다. 하지만 표준 메뉴 버튼, 콤보 버튼, 넘침 메뉴에는 Carbon이 이미 접근성을 반영했다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖의 접근성 고려 사항도 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

<a id="menu-button"></a>

#### 메뉴 버튼

메뉴 버튼은 탭 순서에 있고 `Space`나 `Enter`로 실행한다. 메뉴가 열리면 첫 항목이 포커스를 받는다. `Up`과 `Down` 화살표 키로 메뉴 항목 사이의 포커스를 옮긴다. `Space`나 `Enter`는 포커스가 있는 항목을 실행하며, 그러면 포커스가 다른 곳으로 가고 메뉴가 닫힌다. `Esc`는 메뉴를 접고 포커스를 메뉴 버튼으로 되돌린다.

![메뉴 버튼 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/menu-button-accessibility-1.png)

_메뉴 버튼은 Tab으로 이동한다. Space와 Enter 키로 메뉴를 열고 포커스가 있는 메뉴 항목을 실행한다._

![첫 항목에 포커스가 있는 열린 메뉴와 화살표 키, Esc 키를 표시한 그림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/menu-button-accessibility-2.png)

_열면 메뉴의 첫 항목이 포커스를 받는다. 화살표 키로 포커스를 옮기고 Esc로 메뉴를 닫는다._

<a id="combo-button"></a>

#### 콤보 버튼

콤보 버튼은 탭 순서에 있다. 첫 번째 탭에서 Primary 버튼이, 두 번째 탭에서 메뉴가 있는 아이콘 버튼이 포커스를 받는다. 각 버튼은 `Space`나 `Enter`로 실행한다. 메뉴가 열리면 첫 항목이 포커스를 받는다. `Up`과 `Down` 화살표 키로 메뉴 항목 사이의 포커스를 옮긴다. `Space`나 `Enter`는 포커스가 있는 항목을 실행하며, 그러면 포커스가 다른 곳으로 가고 메뉴가 닫힌다. `Esc`는 메뉴를 접고 포커스를 아이콘 버튼으로 되돌린다.

![콤보 버튼 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/combo-button-accessibility-1.png)

_콤보 버튼 항목은 탭 정지 위치 두 개로 이동한다. Space와 Enter 키로 메뉴를 열고 포커스가 있는 메뉴 항목을 실행한다._

![첫 항목에 포커스가 있는 열린 메뉴와 화살표 키, Esc 키를 표시한 그림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/combo-button-accessibility-2.png)

_열면 메뉴의 첫 항목이 포커스를 받는다. 화살표 키로 포커스를 옮기고 Esc로 메뉴를 닫는다._

<a id="overflow-menu"></a>

#### 넘침 메뉴

각 넘침 메뉴는 탭 순서에 있고 `Space`나 `Enter`로 실행한다. 메뉴가 열리면 첫 항목이 포커스를 받는다. `Up`과 `Down` 화살표 키로 메뉴 항목 사이의 포커스를 옮긴다. `Space`나 `Enter`는 포커스가 있는 항목을 실행하며, 그러면 포커스가 다른 곳으로 가고 메뉴가 닫힌다. `Esc`는 메뉴를 접고 포커스를 메뉴 버튼으로 옮긴다.

![넘침 메뉴 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/overflow-menu-accessibility-1.png)

_넘침 메뉴는 Tab으로 이동한다. Space와 Enter 키로 메뉴를 열고 포커스가 있는 메뉴 항목을 실행한다._

![첫 항목에 포커스가 있는 열린 메뉴와 화살표 키, Esc 키를 표시한 그림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/overflow-menu-accessibility-2.png)

_열면 메뉴의 첫 항목이 포커스를 받는다. 화살표 키로 포커스를 옮기고 Esc로 메뉴를 닫는다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

다음 경우에는 디자인 주석이 필요하다.

<a id="labeling"></a>

### 라벨 지정

<a id="combo-button"></a>

#### 콤보 버튼

콤보 버튼에는 툴팁 라벨을 바꾸는 속성이 있으며, _“Additional actions”_를 다른 언어로 번역할 때만 바꾸도록 만들었다. 번역이 필요하면 마우스 올림이나 포커스 때 드러날 라벨로 번역을 주석으로 단다.

![번역된 페이지의 콤보 버튼에 'label=अतिरिक्त कार्रवाइयां' 주석이 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/combo-button-accessibility-3.png)

_알맞은 툴팁이 나타나도록 콤보 버튼의 라벨을 주석으로 단다. 번역 목적에만 쓴다._

<a id="overflow-menu"></a>

#### 넘침 메뉴

넘침 메뉴의 [맞춤 아이콘 변형](https://react.carbondesignsystem.com/?path=/story/components-overflowmenu--render-custom-icon)에는 툴팁 라벨을 바꾸는 속성이 있다. 툴팁 라벨을 바꾸면 마우스 올림이나 포커스 때 드러날 라벨을 주석으로 단다.

![공유 아이콘이 있는 맞춤 아이콘 넘침 메뉴에 'label=sharing options' 주석이 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/overflow-menu-accessibility-3.png)

_알맞은 툴팁이 나타나도록 넘침 메뉴 맞춤 아이콘 변형의 라벨을 주석으로 단다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 메뉴 버튼, 콤보 버튼, 넘침 메뉴는 `aria-haspopup`을 “true”로 설정한 버튼이다.
- 메뉴 버튼, 콤보 버튼, 넘침 메뉴의 이름은 `aria-label`로 정한다.
- 메뉴 버튼, 콤보 버튼, 넘침 메뉴의 각 메뉴 항목은 `ul` 안의 `li`다.
- 메뉴 버튼, 콤보 버튼, 넘침 메뉴의 각 목록 항목에는 `role="menuitem"`과 `tabindex="-1"`인 버튼이 있다. 추가 고려 사항은 [menubutton에 관한 ARIA 작성 지침](https://w3c.github.io/aria-practices/#menubutton)을 참고한다.
- 콤보 버튼과 넘침 메뉴에는 툴팁 라벨을 바꾸는 `iconDescription` 속성이 있다. 툴팁 라벨에 관한 추가 지침은 [디자인 권장 사항](accessibility.md)을 참고한다.
- 콤보 버튼에서 메뉴에는 `id`를 준다. 메뉴가 열리면 아이콘 버튼에 메뉴 `id` 값으로 `aria-controls`를 준다. 열림 상태에 따라 `aria-expanded`도 설정한다.
- 콤보 버튼 메뉴가 열리면 콤보 버튼 전체를 감싸는 요소(`div`)에 메뉴 `id` 값으로 `aria-owns`를 준다.
