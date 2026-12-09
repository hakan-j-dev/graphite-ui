# Dropdown — 드롭다운 / 접근성 (accessibility)

- 원문: [dropdown / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

드롭다운에는 사용자가 고를 수 있는 선택지 목록이 있다. 이 선택으로 폼을 채우거나 콘텐츠를 거르거나 정렬할 수 있다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

드롭다운 컴포넌트와 그 변형인 다중 선택(multiselect)과 콤보 상자(combo box)는 `Tab`으로 이동하고, 선택지는 `Up`과 `Down` 화살표 키로 이동한다. 하지만 컴포넌트를 열고 선택지를 고르는 키는 변형마다 다르다.

![드롭다운으로 탭 이동한 뒤 화살표 키로 조작한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-accessibility-1.png)

_드롭다운은 탭 순서에 있고, 열면 Up과 Down 화살표 키로 조작할 수 있다._

<a id="dropdown"></a>

#### 드롭다운

기본 드롭다운은 `Enter`, `Space`, `Down arrow`로 연다. 선택지가 이미 선택되어 있거나 `Down arrow`로 컴포넌트를 열면 포커스가 첫 선택지나 현재 선택된 선택지로 옮겨 간다. 화살표 키로 선택지를 바꾸고, 포커스가 있는 선택지는 `Space`나 `Enter`로 선택하며 이때 드롭다운도 닫힌다. `Esc`나 `Tab`을 누르면 선택된 선택지를 바꾸지 않고 드롭다운을 닫는다.

![드롭다운은 Space나 Enter 키로 열고 선택지를 고른다. Esc는 선택지를 바꾸지 않고 닫는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-accessibility-2.png)

_Space와 Enter 키로 드롭다운을 열고 포커스가 있는 선택지를 고를 수 있다. Esc는 상호작용을 취소하고 닫는다._

<a id="multiselect"></a>

#### 다중 선택

다중 선택은 `Down arrow`나 `Enter`, `Space` 키로 연다. `Enter`와 `Space`는 선택지의 선택을 켜고 끄는 데도 쓴다. 포커스 처리는 기본 드롭다운과 같다. 항목이 이미 선택되어 있거나 `Down arrow`로 다중 선택을 열 때만 포커스가 선택지 목록으로 옮겨 간다. 항목을 선택하면 필드에 태그가 나타나 선택한 항목 수를 숫자로 보여 주고 ‘x’가 함께 있다. `Esc`를 누르면 다중 선택이 닫힌다. 접힌 필드에 포커스가 있을 때 `Delete`를 누르면 선택한 선택지가 모두 지워진다.

![Space와 Enter 키로 다중 선택을 열고 체크박스 선택지의 선택을 켜고 끈다. Esc는 닫는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-accessibility-3.png)

_Space와 Enter 키로 다중 선택을 열고 목록의 체크박스 상태를 바꾼다. Esc는 목록을 닫는다._

<a id="combo-box"></a>

#### 콤보 상자

콤보 상자(와 필터 가능한 다중 선택)의 조작은 꽤 다르다. 텍스트 입력과 드롭다운을 결합했기 때문이다. `Enter`나 `Up`, `Down arrow` 키로 선택지 목록을 열며, 일치하는 글자나 문자열을 입력해도 열린다(이때 목록은 입력한 문자열과 일치하는 항목만 보이도록 걸러진다). 선택지 목록의 포커스 처리는 기본 드롭다운과 비슷하다. 항목이 이미 선택되어 있거나, 일치하는 문자열을 입력했거나, 화살표 키로 열 때만 포커스가 선택지 목록으로 옮겨 간다. `Esc`를 누르면 목록이 접히거나 입력한 문자열이 지워진다. `Enter`를 누르면 강조된 선택지를 고르고 목록이 접힌다(목록에 강조된 것이 없으면 `Enter`로 콤보 상자를 열고 닫는다). `Space`는 선택에 쓸 수 없다. 누르면 필터 문자열에 공백 문자가 들어가기 때문이다.

![Enter 키로 콤보 상자를 열고 항목을 고른다. 화살표 키로 선택지를 열고 이동할 수 있다. Esc는 입력을 지우고 닫는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-accessibility-4.png)

_콤보 상자는 Enter나 Up, Down 화살표 키로 열 수 있다. Enter는 목록에서 강조된 선택지를 고른다. Esc는 입력을 지우고 콤보 상자를 닫는다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 드롭다운과 다중 선택 변형은 `aria-haspopup="listbox"`가 있는 `button`을 쓴다.
- 페이지에 드롭다운 컴포넌트가 여러 개 있으면 코드 예시의 “Access role”처럼 참조하는 라벨의 ID가 고유한지 확인한다
- 콤보 상자는 `role="combo box"`, `aria-autocomplete="list"`, `aria-haspopup="listbox"`, `autocomplete="off"`가 있는 입력을 쓴다.
- 콤보 상자는 `role="listbox"`인 div에 대해 `aria-controls`를 쓴다.
- 모든 변형은 `aria-expanded`로 목록 상자의 상태를 추적한다.
- 추가 고려 사항은 [콤보 상자에 관한 ARIA 작성 지침](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)을 참고한다.
