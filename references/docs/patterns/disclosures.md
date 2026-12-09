# Disclosures — 추가 내용 펼치기

- 원문: [Disclosures](https://www.carbondesignsystem.com/building-blocks/core/patterns/disclosures)
- 원문 갱신일: 2026-08-11
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

Disclosures는 사용자가 여는 Popover를 통해 추가 정보나 컨트롤을 공개하는 패턴이다. 메뉴, 설정, 관련 행동을 제공할 수 있다.

<a id="overview"></a>

## 개요

Disclosures는 제품 인터페이스의 여러 상황에 적용할 수 있다. 페이지의 요소나 콘텐츠에 관한 추가 정보와 세부 내용을 보여줄 때 흔히 사용한다. Tooltip과 달리 펼친 내용 안에 조작 가능한 요소를 포함할 수 있다.

핵심 구성은 두 부분이다. 사용자가 클릭하거나 키보드로 조작하는 트리거와, 열려서 내용을 보여주는 컨테이너다.

<a id="when-to-use"></a>

### 사용할 때

- UI 일부에 관한 추가 내용을 공개할 때 사용한다.
- Popover 안에 조작 요소가 필요할 때 사용한다.
- 데이터 테이블처럼 페이지의 일부 영역이나 페이지 전체에 영향을 주는 설정·필터·정렬 메뉴를 제공할 때 사용한다.
- 프로필 메뉴, Combo button, Menu button 같은 Dropdown 유형 안에 내용을 표시할 때 사용한다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 중요한 정보를 전달하거나 작업 완료에 필수인 입력을 요구하는 데 사용하지 않는다. 대신 [Modal 컴포넌트](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)를 사용한다.
- 사용자가 클릭하여 열기를 명시적으로 실행하지 않았다면 사용하지 않는다.
- Popover 너비가 6개 열보다 넓어야 한다면 사용하지 않는다.

<a id="best-practices"></a>

### 모범 사례

<a id="keep-disclosures-at-a-reasonable-size"></a>

#### 적절한 크기를 유지한다

펼친 영역이 화면의 큰 부분을 차지해서는 안 된다. 페이지의 여러 위치 위에서 잠깐 여는 작은 구성에 적합하다. 작업 흐름을 방해하거나 화면 전체를 차지하는 것처럼 보여서는 안 된다. 내용은 간결하게 유지하고 필요한 정보만 넣는다. 너비는 6개 열 이하를 권장한다.

<a id="disclosures-should-be-user-initiated"></a>

#### 사용자가 열기를 시작해야 한다

열기와 닫기는 항상 사용자 행동으로 시작해야 한다. 자동으로 열면 작업 흐름을 침범할 수 있으므로 자동으로 열어서는 안 된다.

<a id="one-disclosure-should-open-at-a-time"></a>

#### 한 번에 하나만 연다

페이지에 여러 Disclosure가 있어도 한 번에 하나만 연다. 화면이 복잡해지는 것을 막고 현재 공개된 정보에 집중하도록 돕는다.

![권장: 한 번에 하나만 연다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-one-at-a-time-do.png)

권장: 한 번에 하나만 연다.

![비권장: 여러 개를 동시에 열지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-one-at-a-time-dont.png)

비권장: 여러 개를 동시에 열지 않는다.

<a id="avoid-nesting-disclosures"></a>

#### 중첩을 피한다

Disclosure 안에 다른 Disclosure를 중첩하지 않는다. 겹쳐 쌓이면 어디에 주의를 두고 어느 영역을 조작해야 하는지 혼동할 수 있다. 문맥 메뉴의 하위 메뉴가 옆으로 펼쳐지는 방식은 내부의 추가 정보를 공개하는 허용된 방법이다.

<a id="do-not-hide-critical-information-within-a-disclosure"></a>

#### 중요한 정보를 내부에 숨기지 않는다

과제나 작업 흐름 완료에 필요한 중요한 정보를 Disclosure 안에 숨기지 않는다. 중요한 정보는 더 상위 수준에 두어 잘 보이게 한다.

<a id="behaviors"></a>

### 동작

<a id="opening-and-closing-a-disclosure"></a>

#### 열기와 닫기

관련 트리거 버튼을 클릭하여 내용을 펼친다. 키보드에서는 `Enter` 또는 `Space`를 누른다.

닫으려면 트리거를 다시 클릭하거나 열린 컨테이너 밖을 클릭한다. 내부에 닫기 `x` 아이콘이 있다면 그것을 클릭할 수도 있다. 키보드에서는 `Esc`를 누르거나 `Tab`으로 영역 밖으로 이동한다.

<a id="dismissible-action"></a>

#### 닫기 행동

내용에 따라 닫기 `x` 아이콘이 유용할 수 있다. 언제 어디에 둘지 신중히 정한다. 항상 Popover 오른쪽 위에 두고 인라인 조작 요소를 방해하거나 겹치지 않게 한다.

![권장: 오른쪽 위의 빈 공간에 닫기 아이콘을 둔다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-dismmisible-do.png)

권장: 오른쪽 위의 빈 공간에 닫기 아이콘을 둔다.

![비권장: 다른 조작 요소와 같은 줄에 닫기 아이콘을 끼워 넣지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-dismmisible-dont.png)

비권장: 다른 조작 요소와 같은 줄에 닫기 아이콘을 끼워 넣지 않는다.

<a id="visual-guidance"></a>

### 시각 지침

<a id="trigger-button-container"></a>

#### 트리거 버튼 컨테이너

Disclosure는 트리거 버튼으로 제어한다. 사용 상황에 따라 버튼의 모양과 크기를 바꿀 수 있다.

모든 버튼 유형을 트리거로 사용할 수 있다. 크기는 48px(lg), 40px(md), 32px(sm)의 세 가지를 사용할 수 있다.

![트리거 버튼 컨테이너 높이의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-button-container-size.png)

트리거 버튼 컨테이너 높이의 예시다.

<a id="trigger-button-icon"></a>

#### 트리거 버튼 아이콘

트리거에 아이콘이 있으면 크기는 20px 또는 16px이어야 한다.

![트리거 버튼 아이콘 크기의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-button-icon-size.png)

트리거 버튼 아이콘 크기의 예시다.

<a id="popover"></a>

#### Popover

Popover 컴포넌트를 바탕 레이어로 사용하여 내용을 펼친다. 자세한 내용은 [Popover 컴포넌트](https://www.carbondesignsystem.com/building-blocks/core/components/popover/guidelines) 지침을 확인한다.

![Popover 컨테이너의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-popover.png)

Popover 컨테이너의 예시다.

<a id="content"></a>

### 내용

내용은 사용 상황에 따라 달라진다. 정보 텍스트만 담은 단순한 형태일 수도 있고 여러 구역과 조작 요소를 조합한 복잡한 형태일 수도 있다. 다음은 본문, 제목, 푸터를 표시하는 일반적인 예와 모범 사례다.

<a id="heading-text"></a>

#### 제목 텍스트

제목을 본문 위에 배치할 수 있다. 제목과 본문 사이 여백을 0px로 두거나, 제목과 본문 사이에 구분선을 넣는 두 가지 방식이 흔히 사용된다.

![제목 텍스트가 있는 Disclosure의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-heading-text.png)

제목 텍스트가 있는 Disclosure의 예시다.

<a id="footer-content"></a>

#### 푸터 내용

관련 본문 아래에 푸터 내용을 배치할 수 있다. 본문 아래 16px 여백을 두거나 본문과 푸터 사이에 구분선을 넣는 두 가지 방식이 흔히 사용된다.

![푸터가 있는 Disclosure의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-footer-content.png)

푸터가 있는 Disclosure의 예시다.

<a id="multiple-sections-of-text"></a>

#### 여러 텍스트 구역

사용 상황에 따라 여러 구역의 내용을 보여줘야 할 수 있다. 여백이나 구분선으로 구역을 시각적으로 나눈다. 프로필 메뉴와 문맥 메뉴는 복잡도에 따라 여러 정보 구역을 표시하는 경우가 많다.

![여러 구역이 있는 Disclosure의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-multiple-sections.png)

여러 구역이 있는 Disclosure의 예시다.

<a id="interactive-elements"></a>

#### 조작 요소

Disclosures는 접근성을 유지하면서 Popover 안에 조작 요소를 배치할 수 있게 한다. 설정과 필터에는 라디오 버튼이나 Checkbox를 넣어 특정 내용을 조정하게 하는 경우가 많다. 메뉴 내부 검색도 Popover 안의 조작 요소를 사용하는 일반적인 예다.

![조작 요소가 있는 Disclosure의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosure-interactive-elements-1.png)

조작 요소가 있는 Disclosure의 예시다.

<a id="common-use-cases"></a>

## 일반적인 사용 사례

Disclosures는 다양한 상황에서 사용한다. 다음 변형은 제품 인터페이스에서 자주 접하는 대표적인 사례다.

| 예시           | 사용 상황                                                                                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 프로필 메뉴    | 보통 UI Shell 헤더의 일부이며 사용자 계정이나 현재 세션과 관련된 탐색 선택지를 제공할 수 있다.                                                        |
| 설정·필터 메뉴 | 데이터 테이블의 도구 모음에서 내용을 조정할 때 자주 사용한다. 필터와 정렬 메뉴는 페이지의 많은 콘텐츠나 페이지 전체를 필터링하는 데도 사용할 수 있다. |
| Combo button   | 기본 주요 행동과 여러 관련 행동을 묶는다. 추가 행동은 메뉴 안에 둔다.                                                                                 |

<a id="profile-menu"></a>

## 프로필 메뉴

프로필 메뉴는 아이콘 버튼을 클릭하면 Popover가 열리는 Disclosure 패턴을 따른다. 제품 UI의 핵심 요소이며 사용자는 계정, 제품, 현재 세션에 관한 전역 정보를 찾는 데 활용한다. 로그인·로그아웃과 설정 접근 방법을 제공한다. 상황에 따라 추가 링크와 아이콘을 넣을 수 있다.

<a id="anatomy"></a>

### 구성

![프로필 메뉴의 구성](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-profile-menu-anatomy.png)

프로필 메뉴의 구성이다.

1. **도구 모음 프로필 이미지:** 사용자 이미지, 이니셜 또는 사용자 아이콘이다.
2. **메뉴 프로필 이미지:** 이름이나 사용자명 같은 상위 수준의 사용자 정보와 함께 표시하는 이미지다.
3. **구역 구분선 — 선택:** 관련 내용을 묶고 시각적 구역을 만든다.
4. **맥락 정보 — 선택:** 계정이나 현재 세션에 관한 전역 정보다.
5. **링크 — 선택:** 주요 메뉴 항목 외의 추가 링크다. 편집이나 모달 열기 등에 사용할 수 있다.
6. **메뉴 항목:** 자주 사용하는 주요 탐색 항목이다.
7. **아이콘 — 선택:** 메뉴 항목과 같은 줄에 추가하는 아이콘이다.

<a id="structure"></a>

### 구조

프로필 메뉴는 아이콘 버튼과 Popover의 두 부분으로 이루어진다. 단순한 정보부터 여러 구역이 필요한 복잡한 정보까지 담을 수 있다. 복잡한 메뉴는 상황에 따라 조작 요소를 포함하면 도움이 될 수 있다.

![단순한 프로필 메뉴와 복잡한 프로필 메뉴의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-profile-menu-simple-complex.png)

단순한 프로필 메뉴와 복잡한 프로필 메뉴의 예시다.

<a id="functionality"></a>

### 기능

<a id="mouse"></a>

#### 마우스

아이콘 버튼을 클릭하면 메뉴가 열리면서 프로필과 계정 정보를 보여준다. 사용자는 메뉴 항목과 내부 조작 요소를 클릭할 수 있다. 트리거를 다시 클릭하거나 메뉴 밖의 페이지를 클릭하면 닫힌다.

![프로필 메뉴의 닫힌 상태와 열린 상태 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-profile-menu-structure.png)

<a id="keyboard"></a>

#### 키보드

- `Tab`으로 아이콘 버튼 트리거에 초점을 둔다.
- `Enter` 또는 `Space`로 프로필 메뉴를 연다.
- 열리면 첫 메뉴 항목으로 초점이 이동한다.
- `Up`·`Down` 방향키로 메뉴 항목 사이를 이동한다.
- `Enter`로 항목을 선택한다.
- `Esc`로 프로필 메뉴를 닫는다.

<a id="best-practices-2"></a>

### 모범 사례

<a id="use-with-a-global-toolbar-header"></a>

#### 전역 도구 모음 헤더와 함께 사용한다

제품에 전역 도구 모음 헤더와 로그인 기능이 있다면 프로필 메뉴를 사용한다. 로그아웃, 프로필 정보 변경, 설정 이동 방법을 제공한다.

<a id="show-information-that-is-pertinent-to-the-user-account-or-session"></a>

#### 계정이나 세션과 관련된 정보를 보여준다

프로필 메뉴에서 확인하면 유용한 전역 맥락 정보를 구역으로 포함한다. 예를 들어 현재 요금제나 위치와 함께 수정·변경 선택지를 제공하면 상황에 따라 유용하다.

<a id="add-icons-and-links-to-help-guide-the-user"></a>

#### 아이콘과 링크로 안내한다

적절한 경우 메뉴 항목이나 정보에 아이콘을 연결하여 클릭했을 때 실행되는 행동을 나타낸다. 요금제 업그레이드나 위치 변경처럼 빠른 추가 행동이 있음을 관련 정보 옆의 링크로 알린다. 사용자를 압도하지 않고 시각적 혼잡을 줄이도록 꼭 필요한 아이콘과 링크만 추가한다.

<a id="settings-and-filter-menus"></a>

## 설정·필터 메뉴

설정과 필터도 아이콘 버튼으로 Popover를 여는 Disclosure 패턴을 따른다. 특정 내용을 수정·조정하는 조작 요소를 포함하는 경우가 많다. 접근성을 유지하면서 Popover 안에 조작 요소를 담을 수 있다.

<a id="anatomy-2"></a>

### 구성

![설정 메뉴의 구성](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-settings-anatomy.png)

설정 메뉴의 구성이다.

1. **아이콘 버튼:** Popover를 열고 닫는 트리거다.
2. **Popover:** 바탕 레이어로 Popover 컴포넌트를 사용한다.
3. **콘텐츠 영역:** 텍스트와 조작 요소를 넣는 영역이다.
4. **버튼 묶음:** 페이지의 다른 내용에 영향을 주는 설정이나 필터의 변경사항을 취소하거나 적용한다.

<a id="structure-2"></a>

### 구조

설정·필터 메뉴는 아이콘 버튼과 Popover의 두 부분으로 이루어진다. 보통 조작 요소를 포함한다. 예를 들어 버튼으로 필터를 비우고, Checkbox·라디오 버튼·Dropdown으로 내용을 조정하며, 버튼 묶음으로 초기화하거나 변경사항을 적용한다. 필터링·정렬 대상과 설정할 내용에 따라 구성이 달라진다.

![필터 메뉴 구조의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-settings-structure.png)

필터 메뉴 구조의 예시다.

<a id="functionality-2"></a>

### 기능

<a id="mouse-2"></a>

#### 마우스

아이콘 버튼을 클릭하면 Popover가 열린다. 첫 조작 요소가 초점을 받는다. 아이콘 버튼을 다시 클릭하거나 메뉴 밖의 페이지를 클릭하면 닫힌다.

![필터 메뉴의 닫힌 상태와 열린 상태 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-settings-functionality.png)

필터 메뉴의 닫힌 상태와 열린 상태 예시다.

<a id="keyboard-2"></a>

#### 키보드

- `Tab`으로 아이콘 버튼 트리거에 초점을 둔다.
- `Enter` 또는 `Space`로 설정·필터 메뉴를 연다.
- 열리면 첫 조작 요소로 초점이 이동한다.
- `Tab` 또는 `Shift`+`Tab`으로 내부의 다른 조작 요소로 이동한다.
- `Esc`로 메뉴를 닫는다. 버튼에서 `Enter` 또는 `Space`를 눌러 닫을 수도 있다.

<a id="best-practices-3"></a>

### 모범 사례

<a id="use-a-set-of-buttons-to-apply-all-changes"></a>

#### 전체 변경사항 적용용 버튼 묶음을 사용한다

실시간 필터링이 불가능하거나 적합하지 않으면 선택한 변경사항을 모두 초기화하거나 적용하는 버튼 묶음을 사용한다. ‘적용’을 선택하면 메뉴를 닫고 결과를 갱신한다.

<a id="dont-overcrowd-menus-with-unnecessary-content"></a>

#### 불필요한 내용으로 메뉴를 채우지 않는다

필요한 내용과 조작 요소만 넣는다. 선택지나 추가 정보가 지나치게 많으면 사용자의 주의를 분산시킬 수 있다.

<a id="include-enough-space-between-elements"></a>

#### 요소 사이에 충분한 간격을 둔다

조작 요소와 다른 내용 사이 여백을 신중하게 정한다. 서로 다른 요소와 콘텐츠 사이에 최소 16px 여백을 두는 것이 일반적인 기준이다.

<a id="combo-button"></a>

## Combo button

Combo button은 기본 주요 행동을 표시하고 Popover 메뉴에서 추가 관련 행동을 고를 수 있게 하는 Disclosure 패턴이다.

<a id="anatomy-3"></a>

### 구성

![Combo button의 구성](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-combo-button-anatomy.png)

Combo button의 구성이다.

1. **주요 버튼:** 기본 행동이다.
2. **아이콘 버튼:** Popover를 열고 닫는 트리거다.
3. **콘텐츠 영역:** 추가 행동의 목록이다.
4. **메뉴:** 바탕 레이어로 Popover 컴포넌트를 사용한다.

<a id="structure-3"></a>

### 구조

주요 버튼, 아이콘 버튼, Popover의 세 부분으로 구성한다. 서로 관련된 다른 행동을 시각적으로 나누도록 구분선을 표시한다.

![Combo button 구조의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-combo-button-structure.png)

<a id="functionality-3"></a>

### 기능

<a id="mouse-3"></a>

#### 마우스

주요 기본 버튼을 클릭하면 기본 행동을 실행한다. 아이콘 버튼을 클릭하면 Popover가 열리고 추가 행동 메뉴를 보여준다. 메뉴의 행동을 클릭하면 해당 행동을 실행한다. 아이콘 버튼을 다시 클릭하거나 메뉴 밖을 클릭하면 닫힌다.

![Combo button 동작의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-combo-button-functionality.png)

<a id="keyboard-3"></a>

#### 키보드

기본 주요 버튼: `Tab`으로 초점을 이동한다. `Enter` 또는 `Space`로 기본 행동을 실행한다.

아이콘 버튼: `Tab`으로 초점을 이동한다. `Enter`, `Space`, `Down` 방향키로 메뉴를 연다.

메뉴: 열리면 첫 추가 행동으로 초점이 이동한다. `Up`·`Down` 방향키로 행동 사이를 이동한다. `Enter`나 `Space`로 현재 행동을 실행하며 닫거나, `Esc`로 취소하며 닫는다.

<a id="best-practices-4"></a>

### 모범 사례

<a id="choose-a-default-action"></a>

#### 기본 행동을 선택한다

추가 메뉴 안에 숨기지 않고 주요 버튼에 표시할 기본 행동을 정한다. 일반적으로 가장 자주 사용하는 행동이다.

<a id="use-to-reduce-visual-complexity-on-a-page"></a>

#### 페이지의 시각적 복잡도를 줄인다

비슷한 명령을 묶어 시각적 복잡도를 줄인다. 탐색 메뉴가 관련 선택지를 묶어 사이트 정보 구조를 이해하도록 돕는 것과 같은 방식이다.

<a id="avoid-using-extra-icons"></a>

#### 불필요한 아이콘을 피한다

요소 사이의 시각적 잡음을 줄이도록 기본 주요 버튼과 추가 행동 메뉴에 아이콘을 넣지 않는다. 버튼 레이블은 명확하고 간결하게 쓴다.

![권장: 기본 주요 버튼에는 텍스트만 둔다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-combo-button-do.png)

권장: 기본 주요 버튼에는 텍스트만 둔다.

![비권장: 기본 주요 버튼이나 추가 행동 옆에 아이콘을 넣지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/disclosures-combo-button-dont.png)

비권장: 기본 주요 버튼이나 추가 행동 옆에 아이콘을 넣지 않는다.

<a id="accessibility"></a>

## 접근성

<a id="screen-readers"></a>

### 화면 읽기 프로그램

VoiceOver: 트리거에 초점이 있을 때 `Enter` 또는 `Space`를 눌러 버튼을 실행하고 Popover를 열 수 있다.

JAWS: 트리거에 초점이 있을 때 `Enter` 또는 `Space`를 눌러 버튼을 실행하고 Popover를 열 수 있다.

NVDA: 트리거에 초점이 있을 때 `Enter` 또는 `Space`를 눌러 버튼을 실행하고 Popover를 열 수 있다.

<a id="related"></a>

## 관련 문서

<a id="button"></a>

### Button — 버튼

버튼은 클릭 가능한 조작 요소이며 Popover를 여는 트리거로 자주 사용된다. 사용 상황에 맞게 선택할 여러 변형이 있다. 자세한 내용은 Carbon의 [Button 컴포넌트](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines) 지침을 확인한다.

<a id="popover-2"></a>

### Popover

추가 내용을 표시하기 위해 Disclosures에서 자주 사용한다. Tooltip, Overflow 메뉴, Dropdown 메뉴 같은 컴포넌트에도 사용된다. 자세한 내용은 [Popover 컴포넌트](https://www.carbondesignsystem.com/building-blocks/core/components/popover/guidelines)를 확인한다.

<a id="toggletip"></a>

### Toggletip

Toggletip은 Disclosure 패턴으로 Popover의 표시 여부를 전환한다. 설명 텍스트부터 조작 요소까지 여러 정보를 담을 수 있다. 클릭하면 Popover 안의 정보를 공개한다. 자세한 내용은 [Toggletip 컴포넌트](https://www.carbondesignsystem.com/building-blocks/core/components/toggletip/guidelines) 지침을 확인한다.

<a id="references"></a>

## 참고 자료

Context menu, [과제에 적합한 도구 제공](https://www.nngroup.com/articles/contextual-menus/), Nielsen Norman Group

Split Buttons, [컴포넌트 정의](https://www.nngroup.com/articles/split-buttons/), Nielsen Norman Group

Popup, [컴포넌트 연구](https://open-ui.org/components/popup.research#popup), OpenUI

Enabling Popups, [초기 설명 문서](https://open-ui.org/components/popup.research.explainer), OpenUI

Disclosure, [W3C WAI-ARIA 사용 지침](https://www.w3.org/TR/wai-aria-practices-1.1/#disclosure), W3C Working Group Note

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/carbon/issues/new/choose)에 의견이나 질문, 그 밖의 제안을 남겨 이 패턴의 개선에 참여할 수 있다.
