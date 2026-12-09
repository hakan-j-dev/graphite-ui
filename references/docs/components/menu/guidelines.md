# Menu — 메뉴 / 사용 지침 (guidelines)

- 원문: [menu / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/menu/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

메뉴는 사용자가 요소와 상호작용하거나 특정 행동을 할 때 나타나는 대화형 선택지 목록이다.

<a id="overview"></a>

## 개요

메뉴는 특정 제어 요소, 화면 영역, 데이터 요소, 애플리케이션 보기와 관련된 행동 묶음과 함께 나타나는 펼침 컴포넌트다. 이 맥락은 보통 메뉴를 열기 전 사용자의 현재 선택으로 정해진다. 메뉴는 메뉴 버튼 같은 컴포넌트에서 열거나 오른쪽 클릭으로 열 수 있다.

이 안내는 메뉴 컴포넌트의 형식, 구조, 효과적인 사용법을 이해하도록 돕는다.

![usage-menu-overview](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-overview.png)

<a id="when-to-use"></a>

### 사용할 때

<a id="declutter-interface"></a>

#### 화면 정리

일반적으로 덜 자주 쓰거나 고급인 옵션은 사용자가 실제로 필요할 때까지 메뉴로 숨긴다. 그러면 화면이 깔끔하고 꼭 필요한 요소에 집중된다.

<a id="context-menu"></a>

#### 문맥 메뉴

문맥 메뉴는 오른쪽 클릭으로 연다. 문맥 메뉴는 페이지의 다른 모든 콘텐츠 위에 나타나는 정해진 선택지 목록이며, 메뉴를 연 선택한 콘텐츠나 요소와 관련된다.

<a id="customizable-actions"></a>

#### 맞춤 설정할 수 있는 행동

메뉴는 애플리케이션에 이미 익숙한 고급 사용자의 상호작용을 빠르게 할 수 있다. 이런 사용자는 흔히 단축키와 맥락별 행동에 의존하여 더 효율적으로 작업한다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

<a id="form-submission"></a>

#### 폼 제출

사용자가 고를 정해진 선택지 목록이 있는 폼을 제출하거나 필터링할 때는 메뉴 대신 [드롭다운](../dropdown/guidelines.md)을 쓴다.

<a id="complex-inputs"></a>

#### 복잡한 입력

많거나 복잡한 입력을 함께 쓸 때는 메뉴 대신 [팝오버](../popover/guidelines.md)를 쓴다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![메뉴 사용 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-anatomy.png)

1. **트리거**: 실행하면 사용 가능한 행동 목록을 보여 주는 요소다. 메뉴 트리거에는 메뉴 버튼, 콤보 버튼, 메뉴 버튼 안의 넘침 메뉴가 있다. 페이지나 열, 행 같은 특정 요소에서 오른쪽 클릭하여 메뉴를 열 수도 있다.
2. **행동 항목**: 실행하면 특정 요소에 그 행동을 적용하는 메뉴 항목이다. 하위 메뉴 표시나 단축키가 함께 있을 수 있다.
3. **구분선**: 메뉴 안의 다른 구역을 나타내는 선이다.
4. **하위 메뉴 표시**: 하위 메뉴가 있음을 나타내는 꺾쇠 아이콘이다.
5. **단축키**: 일부 행동 항목에는 단축키가 있을 수 있다.
6. **메뉴**: 열림 상태를 보여 주며 선택할 수 있는 행동 목록을 담는 컨테이너다.
7. **선택한 항목**: 선택할 수 있는 항목이다. 하나만 선택하거나 여러 개를 선택할 수 있다.
8. **하위 메뉴**: 주 수준에서 갈라져 나온 중첩 수준이다.

<a id="sizing"></a>

### 크기 지정

<a id="height"></a>

#### 높이

메뉴 항목 크기는 네 가지다. extra small, small, medium, large이다. 크기 사양은 [스타일](specifications.md) 탭에서 자세히 본다. 메뉴 버튼 트리거를 쓸 때 메뉴 항목 하나의 높이는 사용하는 버튼의 크기를 따른다.

> **참고** 현재 Carbon은 [버튼](../button/guidelines.md)에서 extra-small 크기를 지원하지 않고, 행이나 메뉴 항목에서만 지원한다. 그래서 이 메뉴 크기는 메뉴 버튼 트리거와 함께 쓸 수 없다. 하지만 필요하면 다른 맥락에서 extra-small 메뉴 크기를 구현할 수 있다.

| 크기        | 높이(px / rem) |
| ----------- | -------------- |
| Extra small | 24 / 1.5       |
| Small       | 32 / 2         |
| Medium      | 40 / 2.5       |
| Large       | 48 / 3         |

![메뉴 높이 사용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-height.png)

![크기 높이 권장](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-sizing-height-do.png)

권장: 권장: 메뉴 버튼과 메뉴의 높이를 맞춘다

![크기 높이 비권장](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-sizing-height-dont.png)

비권장: 비권장: 메뉴 버튼과 메뉴의 높이를 섞지 않는다

<a id="width"></a>

#### 너비

기본적으로 [메뉴 버튼](../menu-buttons/guidelines.md#menu-button)과 [콤보 버튼](../menu-buttons/guidelines.md#combo-button)은 [버튼 구조 스타일](../button/specifications.md#button-structure)을 따르며, 메뉴는 좁아 보이지 않도록 최소 너비 160px를 유지한다.

![메뉴 기본 너비 사용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-width-menu-button-default.png)

_버튼 라벨과 메뉴 선택지 라벨이 모두 짧을 때의 메뉴 기본 너비_

메뉴 항목 라벨이 길어지면 메뉴 버튼과 콤보 버튼은 크기를 유지하고, 메뉴 컴포넌트는 최대 288px까지 넓어질 수 있다. 반대로 버튼 라벨이 길어지면 메뉴 컴포넌트가 더 좁아 보이면 안 되며, 메뉴 버튼 너비에 맞게 늘어나야 한다.

[유동 너비 기본 버튼](../button/guidelines.md#fluid-width-button)을 고르면 메뉴 버튼(또는 콤보 버튼)과 메뉴는 너비가 같아야 한다.

![권장: 메뉴의 최소 너비를 쓴다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-width-do-1.png)

권장: 권장: 최소 너비를 쓴다

![비권장: 다른 요소에 맞추려고 메뉴를 좁히지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-width-dont-1.png)

비권장: 비권장: 다른 요소에 맞추려고 메뉴를 좁히지 않는다

![권장: 메뉴 버튼이나 콤보 버튼 라벨이 길어지면 너비를 맞춘다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-width-do-2.png)

권장: 권장: 메뉴 버튼이나 콤보 버튼 라벨이 길어지면 너비를 맞춘다

![비권장: 메뉴가 메뉴 버튼이나 콤보 버튼보다 짧아 보이게 하지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-width-dont-2.png)

비권장: 비권장: 메뉴가 메뉴 버튼이나 콤보 버튼보다 짧아 보이게 하지 않는다

Ghost 버튼은 [버튼](../button/specifications.md) 스타일만 따른다. Ghost 버튼 너비를 메뉴 너비에 맞게 넓히면, 특히 메뉴 버튼이 닫혀 있을 때 꺾쇠가 연결된 버튼과 떨어져 보이기 때문이다.

![usage-menu-ghost-button-width-do](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-ghost-button-width-do-1.png)

권장: 권장: 모든 경우에 기본 Ghost 버튼을 쓴다

![usage-menu-ghost-button-width-dont](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-ghost-button-width-dont-1.png)

비권장: 비권장: 어떤 경우에도 유동형 Ghost 버튼을 쓰지 않는다

<a id="alignment"></a>

### 정렬

<a id="default"></a>

#### 기본

기본적으로 메뉴가 열리면 콤보 버튼, 메뉴 버튼, 넘침 버튼은 사용 가능한 공간과 레이아웃에 따라 메뉴의 위쪽, 왼쪽이나 오른쪽에 놓인다.

![usage-menu-alignment-menu-button-default](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-alignment-menu-button-default-1.png)

_버튼 라벨과 메뉴 항목 라벨이 모두 짧을 때의 메뉴 기본 너비_

<a id="alternatives"></a>

#### 대안

또는 사용 가능한 공간과 레이아웃에 따라 열린 메뉴를 연결된 메뉴 버튼 트리거의 아래쪽, 왼쪽이나 오른쪽에 둘 수 있다.

![usage-menu-alignment-menu-button-alternatives](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-alignment-menu-button-alternatives-1.png)

<a id="action-items"></a>

#### 행동 항목

단일·다중 선택 항목과 선택하지 않는 항목을 함께 쓸 때 정렬을 일관되게 하면 메뉴가 읽기 쉬워진다.

![usage-menu-alignment-item-do](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-alignment-item-do.png)

권장: 권장: 선택 안 된 항목과 선택된 항목의 정렬을 일관되게 한다

![usage-menu-alignment-item-dont](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-alignment-item-dont.png)

비권장: 비권장: 선택 안 된 항목과 선택된 항목의 정렬을 섞지 않는다

<a id="right-to-left-rtl"></a>

#### 오른쪽에서 왼쪽(RTL)

RTL(오른쪽에서 왼쪽으로 쓰는) 언어에서는 꺾쇠 방향과 단축키를 포함해 메뉴 전체를 가로로 뒤집는다.

![메뉴 RTL 사용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-RTL.png)

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="overflow"></a>

#### 넘침

메뉴 항목에는 짧고 정확한 라벨을 쓰는 것을 고려한다. 긴 메뉴 항목을 잘라 내기로 했다면 마우스 올림 때 브라우저가 그리는 title 툴팁이 전체 글을 보여 준다.

![usage-menu-overflow-truncate](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-overflow-truncate.png)

_툴팁으로 잘린 글을 분명히 한다_

<a id="ordering-and-grouping"></a>

#### 순서와 묶기

찾기 쉽도록 메뉴 항목을 작업 순서에 맞는 의미 있는 순서로 배열한다. 사용자가 가장 관련 있는 선택지에 집중하도록 가장 자주 쓰는 것을 맨 위에 둔다.

메뉴 항목이 많으면 구분선으로 나눈 구역으로 묶기를 권장한다.

![usage-menu-ordering](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-ordering.png)

_메뉴 항목을 의미 있는 구역으로 묶은 예시_

<a id="number-of-items-within-a-menu"></a>

#### 메뉴 안의 항목 수

메뉴의 선택지 목록이 길면 사용자가 압도될 수 있다. 문맥 메뉴와 넘침 메뉴는 항목을 12개 이하로 두어, 사용자가 스크롤 없이 쉽게 훑어보도록 목록 길이를 관리할 수 있게 한다. [메뉴 버튼](../menu-buttons/guidelines.md)은 메뉴 목록을 5개 미만으로 더 작게 유지한다.

![usage-menu-number-items-do](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-number-items-do.png)

_권장: 항목을 최대한 적게 넣는 것을 고려한다_

![usage-menu-number-items-dont](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-number-items-dont.png)

_비권장: 선택지를 너무 많이 넣지 않는다_

<a id="submenus"></a>

### 하위 메뉴

하위 메뉴는 오른쪽에 꺾쇠 아이콘이 있는 메뉴 항목이며 관련 명령을 더 제공한다. 하위 메뉴는 문맥 메뉴를 정리하고 선택지를 분명히 하는 데 도움이 될 수 있지만, 하위 메뉴 수준이 여러 개이면 사용자 경험이 더 복잡해지고 탐색하기 어려워진다. 하위 메뉴를 여러 수준으로 중첩하지 않는다.

<a id="actions-associated-with-a-shared-label"></a>

#### 공통 라벨과 관련된 행동

같은 그룹의 메뉴 항목 두 개보다 많은 곳에 같은 용어가 나오면, 그 용어를 하위 메뉴 라벨로 빼고 반복을 없애는 것을 고려한다. 그러면 사용자가 내용을 예측하고 쉽게 훑어볼 수 있다.

![usage-image-submenus-title-do](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-image-submenus-title-do.png)

권장: 권장: 반복되는 용어를 뺀다

![usage-image-submenus-title-dont](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-image-submenus-title-dont.png)

비권장: 비권장: 하위 메뉴 트리거의 용어를 되풀이하지 않는다

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

메뉴 항목에는 일곱 가지 상태가 있다. **활성**, **마우스 올림**, **포커스**, **포커스와 마우스 올림**, **위험 마우스 올림**, **위험 마우스 올림과 포커스**, **비활성**이다. 상태는 [사양](specifications.md) 탭에서 자세히 알아본다.

| 상태                        | 사용할 때                                                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| _활성_                      | 목록의 행동이 작동 중이지만 사용자가 직접 상호작용하지 않을 때. 흔히 컴포넌트의 기본 또는 일반 상태라고 한다.                   |
| _마우스 올림_               | 사용자의 마우스 커서가 메뉴나 하위 메뉴의 메뉴 항목 위에 있을 때                                                                |
| _포커스_                    | 사용자가 메뉴 트리거로 탭 이동하거나 클릭할 때. 메뉴 목록이 열린다. 기본적으로 메뉴 목록의 첫 항목이 포커스 상태다.             |
| _포커스와 마우스 올림_      | 항목이 포커스 상태이고 사용자의 마우스 커서가 그 항목 행 위에 있을 때                                                           |
| _위험 마우스 올림_          | 행동이 사용자 데이터에 파괴적인 영향을 줄 수 있을 때(예: 삭제, 제거)                                                            |
| _위험 마우스 올림과 포커스_ | 사용자가 위험 마우스 올림 상태가 있는 파괴적 메뉴 항목으로 탭 이동할 때                                                         |
| _비활성_                    | 행동을 지금은 할 수 없지만 그 사용자가 다른 때에는 할 수 있을 때. 권한에 따른 행동이 그 사용자에게 절대 가능하지 않으면 숨긴다. |

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

메뉴 버튼 트리거를 클릭하거나 영역에서 오른쪽 클릭하여 메뉴가 열리면 사용자는 다음을 할 수 있다.

- 항목을 클릭하여 선택하거나 선택 해제한다
- 꺾쇠 아이콘이 있는 항목에 마우스를 올려 그 항목의 추가 선택지나 행동을 보여 준다
- 메뉴 영역 밖을 클릭하여 메뉴를 닫는다

![usage-interactions-mouse](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-interactions-mouse.png)

_메뉴의 마우스 상호작용_

<a id="keyboard"></a>

#### 키보드

메뉴 트리거에서 `Return`이나 `Enter`를 눌러 메뉴가 열리면 사용자는 다음을 할 수 있다.

- `Up`과 `Down` 화살표를 눌러 메뉴 선택지 사이를 이동한다
- 꺾쇠 아이콘이 있는 항목에서 `Return`, `Enter`, `Right` 화살표를 눌러 추가 선택지를 보여 준다
- 항목에서 `Return`이나 `Enter`를 눌러 선택하거나 선택 해제한다
- `Escape`를 눌러 메뉴를 닫는다

<a id="responsive-behaviors"></a>

### 반응 동작

메뉴가 열리면 첫 선택지가 강조된다. 사용자는 선택지 목록을 이동하며 한 번에 항목 하나를 실행하거나 선택할 수 있다. 메뉴 항목을 실행하거나 선택하면 메뉴가 닫힌다.

메뉴 항목을 실행하면 다음이 일어날 수 있다.

- 대화 상자를 연다
- 값을 설정한다(행동을 수행하거나 메뉴의 선택·선택 해제 선택지 역할을 할 수 있다)
- 새 페이지를 연다(보통 새 창이나 탭)
- 새 사용자 작업을 시작한다(여러 단계가 따를 수 있다)
- 무언가를 저장하거나 닫는다
- 하위 메뉴를 펼친다(실행 없이도 일어날 수 있다)
- 사용자 행동을 실행 취소하거나 다시 실행한다
- 여러 행동을 수행한다(예: 잘라내기, 붙여넣기, 복사, 서식 같은 편집 행동, 업데이트 확인 같은 애플리케이션 행동)
- 사이드바나 도구 막대를 연다
- 기존 페이지에 들어간다
- 현재 창을 조정한다(예: 최소화, 분할, 정렬, 바꾸기)
- 메뉴를 닫는 것 외에는 아무 행동도 하지 않는다

<a id="modifiers"></a>

## 수정 옵션

<a id="dividers"></a>

### 구분선

구분선은 관련 행동을 알맞은 구역으로 분류하고, 앱이나 서비스 삭제처럼 사용자 데이터에 큰 영향을 줄 수 있는 행동을 구분한다.

![usage-menu-divider](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-divider.png)

<a id="keyboard-shortcuts"></a>

### 단축키

메뉴 항목은 하위 메뉴로 가는 꺾쇠 표시나 행동에 연결된 단축키 같은 관련 값을 보여 줄 수 있다.

![usage-menu-shortcut](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-shortcut.png)

<a id="single-select-and-multi-select"></a>

### 단일 선택과 다중 선택

단일 선택과 다중 선택의 생김새는 같으며 메뉴 항목 앞에 체크 표시가 있다.

![usage-menu-single-select](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-single-select.png)

![usage-menu-multi-select](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-multi-select.png)

<a id="danger-state"></a>

### 위험 상태

삭제처럼 큰 변화를 일으킬 수 있는 행동에는 위험 마우스 올림 상태를 적용할 수 있다.

![usage-menu-danger-state](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-menu-danger-state.png)

<a id="related"></a>

## 관련 컴포넌트

**메뉴 버튼**<br>메뉴를 다른 특정 메뉴 버튼 트리거와 함께 쓰는 방법은 [메뉴 버튼](../menu-buttons/guidelines.md)을 참고한다.

**드롭다운**<br>메뉴 컴포넌트를 드롭다운 컴포넌트와 어떻게 다르게 쓰는지는 [드롭다운](../dropdown/guidelines.md)을 참고한다.

**팝오버**<br>팝오버 컴포넌트는 메뉴와 생김새가 비슷하지만 다른 목적에 쓴다. 자세한 내용은 [팝오버](../popover/guidelines.md)를 참고한다.
