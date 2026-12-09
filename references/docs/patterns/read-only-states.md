# Read-only states — 읽기 전용 상태

- 원문: [Read-only states](https://www.carbondesignsystem.com/building-blocks/core/patterns/read-only-states)
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

읽기 전용 상태는 컴포넌트의 모든 상호작용 기능을 제거한다. 사용자는 내용을 검토할 수 있지만 변경할 수 없다.

<a id="overview"></a>

## 개요

읽기 전용 상태는 활성 상태로 전환했을 때 사용자가 수정할 수 있는 컴포넌트에만 적용한다. 읽기 전용 상태는 활성 상태로 취급하며, 그 안의 데이터는 애플리케이션의 처리 과정에 사용할 수 있다. 이 상태로 바꾸면 컴포넌트의 목적은 상호작용에서 정보 제공으로 바뀐다.

![폼 안에서 사용하는 컴포넌트의 읽기 전용 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-full-image.png)

폼 안에서 사용하는 컴포넌트의 읽기 전용 상태.

<a id="when-to-use"></a>

### 사용할 때

읽기 전용 상태를 사용하는 주요 사례는 세 가지다.

| 사용 사례         | 설명                                                                            |
| ----------------- | ------------------------------------------------------------------------------- |
| 애플리케이션 처리 | 애플리케이션의 처리가 끝날 때까지 사용자의 컴포넌트 수정을 일시적으로 제한한다. |
| 잠금              | 컴포넌트를 동시에 수정할 수 있는 사용자 수를 애플리케이션이 제한한다.           |
| 권한              | 사용자의 자격 증명은 컴포넌트 조회를 허용하지만 수정은 허용하지 않는다.         |

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 컴포넌트에 활성 상태가 없다면 정적인 정보를 표시하려고 읽기 전용 상태를 사용하지 않는다.
- 비활성 상태를 대신하는 용도로 사용하지 않는다. 읽기 전용 상태와 비활성 상태는 목적이 다르다. 예를 들어 폼 작성이나 옵션 선택 같은 사용자의 행동 또는 결정을 기다리는 동안 컴포넌트를 잠시 사용할 수 없다면, 읽기 전용이 아니라 일시적인 비활성 상태로 설정해야 한다.
- 원래 비활성 상태여야 하는 컴포넌트에는 사용하지 않는다. 비활성 상태의 컴포넌트를 읽기 전용 상태로 바꾸면 안 된다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구성 요소

![읽기 전용 상태의 구성 요소.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-anatomy.png)

읽기 전용 상태의 구성 요소.

1. **배경색 변경:** 필드의 배경을 투명하게 한다.
2. **테두리 색상 변경:** 선택 및 클릭 가능성을 덜 강조하여 정보를 더 쉽게 읽을 수 있게 한다.
3. **텍스트 색상 유지:** 활성 상태와 같은 텍스트 색상을 유지한다. 색상 대비는 계속 4.5:1 기준을 충족해야 한다.
4. **아이콘 색상 변경:** 맥락을 제공하는 내장 아이콘은 컴포넌트 안에 유지한다. 다만 색상과 커서를 바꿔 아이콘과 상호작용할 수 없음을 나타낸다.

<a id="visual-guidance"></a>

## 시각 지침

읽기 전용 상태는 컴포넌트의 스타일을 조금 바꾼다. 이를 통해 핵심 정보를 강조하고, 기능을 나타내는 아이콘의 강조를 줄이거나 아이콘을 제거한다.

<a id="structure"></a>

### 구조

컴포넌트는 활성 상태와 같은 구조 및 간격을 유지해야 한다. 대부분의 경우 활성 상태의 요소는 읽기 전용 상태에도 그대로 있다.

<a id="selection-controls"></a>

#### 선택 컨트롤

선택 컨트롤은 미리 정한 옵션 중에서 사용자가 선택하도록 한다. 일반적인 선택 컨트롤에는 체크박스, 라디오 버튼, 토글, 드롭다운, 선택 필드, 콤보박스, 다중 선택이 있다.

![선택 컨트롤의 읽기 전용 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-selection-controls.png)

선택 컨트롤의 읽기 전용 상태.

<a id="bound-entry-controls"></a>

#### 범위가 정해진 입력 컨트롤

범위가 정해진 입력 컨트롤은 날짜, 시간, 수치 같은 숫자 데이터를 입력하도록 한다. 일반적인 예는 숫자 입력, 슬라이더, 날짜 선택기, 시간 선택기다.

![범위가 정해진 입력 컨트롤의 읽기 전용 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-bound-entry-controls.png)

범위가 정해진 입력 컨트롤의 읽기 전용 상태.

<a id="interactive-elements"></a>

### 상호작용 요소

활성 상태에 포함된 상호작용 요소는 읽기 전용 상태에서 제거하거나 수정해야 한다. 색상을 바꿔 상호작용 요소가 수정되었고, 그 목적이 상호작용에서 정보 제공으로 바뀌었음을 나타낸다. 필드 배경, 상호작용 요소, 기능을 나타내는 아이콘의 색상을 바꾸면 읽기 전용 상태에서 사용할 수 없는 기능의 시각적 단서를 덜 강조할 수 있다. 핵심 정보를 전달하는 요소인 텍스트, 아이콘, 시각화의 색상은 활성 상태와 같게 유지해야 한다. 다음은 여러 컴포넌트의 읽기 전용 상태와 활성 상태를 비교한 예다.

<a id="component-fields"></a>

#### 컴포넌트 필드

기본 스타일의 컴포넌트 필드 배경색은 읽기 전용 상태에서 전체 UI 또는 레이어 배경과 어우러진다. 유동형 컴포넌트의 필드 배경은 활성 상태의 배경색을 그대로 유지한다.

**읽기 전용**

![기본형 및 유동형 컴포넌트 텍스트 필드 배경의 읽기 전용 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-component-fields.png)

**활성**

![기본형 및 유동형 컴포넌트 텍스트 필드 배경의 활성 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-component-fields-enabled.png)

<a id="component-borders"></a>

#### 컴포넌트 테두리

일부 경우에는 컴포넌트 안의 컨트롤 테두리 색상이 바뀐다. 읽기 전용 상태에서 선택한 항목을 강조하고, 컨트롤의 상호작용 가능성은 덜 강조하기 위해서다.

**읽기 전용**

![컴포넌트 컨트롤의 읽기 전용 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-component-controls.png)

**활성**

![컴포넌트 컨트롤의 활성 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-component-controls-enabled.png)

<a id="component-icon-signifiers"></a>

#### 컴포넌트의 기능 표시 아이콘

활성 상태에 포함된 셰브런 화살표, 닫기, 달력 같은 기능 표시 아이콘에는 `$icon-disabled` 색상 토큰을 사용해야 한다.

**읽기 전용**

![기본형 및 유동형 시간 선택기의 기능 표시 아이콘에 적용한 읽기 전용 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-component-icon-signifiers.png)

**활성**

![기본형 및 유동형 시간 선택기의 기능 표시 아이콘에 적용한 활성 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-component-icon-signifiers-enabled.png)

<a id="best-practices"></a>

### 권장 사항

<a id="state-readability"></a>

#### 상태의 가독성

사용자가 읽어야 하는 컴포넌트에는 비활성 상태를 사용하지 않는다. 원문 지침에 따르면 비활성 상태는 읽기 전용 상태와 달리 스크린 리더가 읽지 않고 시각적 대비 기준도 충족하지 않는다. 따라서 사용자가 내용을 해석해야 하는 경우에는 접근할 수 없는 상태가 된다.

<a id="read-only-viewports"></a>

#### 읽기 전용 화면

읽기 전용 화면에서도 컴포넌트의 비활성 상태는 유지한다. 읽기 전용 화면이 활성화되었다는 이유로 비활성 상태를 읽기 전용으로 바꾸지 않는다. 사용 사례에 따라 일부 상태는 계속 비활성으로 남아야 한다.

<a id="disabled-versus-read-only-states"></a>

#### 비활성 상태와 읽기 전용 상태

사용자의 행동을 기다리는 동안 컴포넌트를 잠시 사용할 수 없다면 비활성 상태를 사용한다. 컴포넌트를 비활성 상태에서 읽기 전용 상태로 바꾸지 않는다. 읽기 전용 상태로 비활성 상태를 대체해서도 안 된다.

![상호작용할 수 없지만 사용자가 읽어야 하는 컴포넌트에는 읽기 전용 상태를 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-do-2.png)

상호작용할 수 없지만 사용자가 읽어야 하는 컴포넌트에는 읽기 전용 상태를 사용한다.

![읽기 전용 상태를 비활성 상태로 대체하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-dont-2.png)

읽기 전용 상태를 비활성 상태로 대체하지 않는다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

화살표 커서는 컴포넌트가 읽기 전용 상태이며 상호작용할 수 없음을 분명하게 한다. 커서 상태는 컴포넌트의 주된 목적이 상호작용에서 정보 제공으로 바뀌었음을 나타낸다.

![읽기 전용 상태의 화살표 커서.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-cursor.png)

읽기 전용 상태의 화살표 커서.

<a id="keyboard"></a>

#### 키보드

활성 상태에 포함된 상호작용 동작은 읽기 전용 상태에서 제거하거나 수정해야 한다. 컴포넌트는 계속 키보드로 탐색할 수 있어야 한다.

<a id="content"></a>

## 콘텐츠

컴포넌트에는 활성 상태와 같은 콘텐츠를 포함해야 한다. 다만 아직 선택한 값이 없는 드롭다운처럼 활성 상태의 콘텐츠가 행동을 안내한다면, 읽기 전용 상태에서는 정보를 전달하도록 내용을 바꿔야 할 수 있다.

**읽기 전용**

![선택한 값이 없는 드롭다운의 읽기 전용 콘텐츠.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-content.png)

**활성**

![선택한 값이 없는 드롭다운의 활성 상태 콘텐츠.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/read-only-content-enabled.png)

<a id="accessibility"></a>

## 접근성

키보드 접근성을 검토할 때는 탐색과 조작을 구분하면 도움이 된다. 키보드로 도달할 수 있는 컴포넌트는 탐색 가능하다. 읽기 전용 컴포넌트는 사용자가 안의 정보를 검토할 수 있도록 탐색 가능한 상태를 유지한다. 키보드로 도달할 수 없는 비활성 컴포넌트와 다른 점이다. 그러나 읽기 전용 컴포넌트는 조작할 수 없다. 사용자는 값을 조작하거나 변경할 수 없다.

<a id="related"></a>

## 관련 항목

<a id="components"></a>

### 컴포넌트

- [체크박스](https://www.carbondesignsystem.com/components/checkbox/guidelines)
- [날짜 선택기](https://www.carbondesignsystem.com/components/date-picker/guidelines/)
- [드롭다운](https://www.carbondesignsystem.com/components/dropdown/guidelines/)
- [숫자 입력](https://www.carbondesignsystem.com/components/number-input/guidelines/)
- [라디오 버튼](https://www.carbondesignsystem.com/components/radio-button/guidelines/)
- [슬라이더](https://www.carbondesignsystem.com/components/slider/guidelines/)
- [텍스트 영역](https://www.carbondesignsystem.com/components/text-input/guidelines/#text-area)
- [텍스트 입력](https://www.carbondesignsystem.com/components/text-input/guidelines/#text-input)
- [토글](https://www.carbondesignsystem.com/components/toggle/guidelines/)

<a id="patterns"></a>

### 패턴

[비활성 상태](https://www.carbondesignsystem.com/building-blocks/core/patterns/disabled-states/tab-1)

<a id="carbon-for-ibm-products"></a>

### Carbon for IBM Products

[읽기 전용 캔버스](https://pages.github.ibm.com/cdai-design/pal/patterns/canvas/read-only-canvas)

<a id="references"></a>

## 참고 자료

- MDN 기여자, [HTML 속성: read-only](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/readonly), (Mozilla Developer, 2022)
- Aaron Gustafson, [웹 폼의 난제: disabled인가, read-only인가?](https://www.aaron-gustafson.com/notebook/web-form-conundrum-disabled-or-read-only/), (2017)
- W3 Schools, [HTML 입력 속성](https://www.w3schools.com/html/html_form_attributes.asp), (2022)

<a id="feedback"></a>

## 피드백

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 피드백, 질문, 기능 요청 또는 그 밖의 의견을 남겨 개선에 참여할 수 있다.
