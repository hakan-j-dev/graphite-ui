# Radio button — 라디오 버튼 / 사용 지침 (guidelines)

- 원문: [radio-button / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

서로 배타적인 선택지 그룹에서 하나만 고를 수 있을 때 라디오 버튼을 쓴다.

> [AI 라벨이 있는](https://react.carbondesignsystem.com/?path=/story/components-radiobutton--with-ai-label) 라디오 버튼이 이제 안정 단계다. 이 추가 기능은 컴포넌트의 시각적 모양을 바꾸며, 컴포넌트에 AI가 있으면 AI 설명 가능성 기능을 넣는다. 자세한 내용은 [AI 존재 표시](#ai-presence) 절을 참고한다.

<a id="overview"></a>

## 개요

라디오 버튼은 여러 개를 고르는 선택이 아니라 서로 배타적인 선택에 쓴다. 한 번에 라디오 버튼 하나만 선택할 수 있다. 사용자가 새 항목을 고르면 이전 선택은 자동으로 해제된다.

<a id="when-to-use"></a>

### 사용할 때

<a id="form"></a>

#### 폼

타일, 데이터 표, 모달, 사이드 패널, 전체 페이지 폼에서 쓸 수 있다.

<a id="settings"></a>

#### 설정

메뉴, 페이지, 컴포넌트에서 한 설정을 다른 설정으로 바꾸는 데 쓴다. 흔히 필터 역할을 할 수 있다.

![폼 안의 라디오 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-1.png)

_폼 안의 라디오 버튼 예시_

<a id="when-not-to-use"></a>

### 사용하지 않을 때

사용자가 여러 선택지를 고를 수 있으면 라디오 버튼 대신 체크박스를 쓴다. 라디오 버튼은 묶음에서 한 항목만 고르게 하고, 체크박스는 여러 항목을 고르게 한다.

![권장: 여러 항목을 고를 수 있으면 체크박스를 쓴다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-2-do-1.png)

권장: 권장: 여러 항목을 고를 수 있으면 체크박스를 쓴다.

![비권장: 여러 항목을 고를 수 있으면 라디오 버튼을 쓰지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-2-dont-1.png)

비권장: 비권장: 여러 항목을 고를 수 있으면 라디오 버튼을 쓰지 않는다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

라디오 버튼 컴포넌트는 클릭할 수 있는 원(입력) 묶음과 그 오른쪽의 글 라벨로 구성된다. 라디오 버튼 그룹이면 그룹 라벨을 더할 수 있다.

![라디오 버튼의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-3.png)

1. **그룹 라벨(선택):** 선택지 그룹을 설명하거나 선택하는 방법을 안내한다.
2. **라디오 버튼 입력:** 라디오 버튼의 상태를 나타낸다. 기본적으로 미리 선택된 선택지는 없다.
3. **라디오 버튼 라벨:** 선택하거나 해제할 정보를 설명한다.

<a id="alignment"></a>

### 정렬

왼쪽에서 오른쪽으로 읽는 언어에서 라디오 버튼 라벨은 입력 오른쪽에 둔다. 라디오 버튼 그룹은 사용 사례와 UI 구조에 따라 세로나 가로로 배치할 수 있다. 가능하면 읽기 쉽도록 라디오 버튼과 체크박스 그룹을 세로로 배치한다.

![세로로 쌓기와 가로 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-4.png)

_라디오 버튼 그룹 정렬: 세로(위)와 가로(아래)_

오른쪽에서 왼쪽으로 읽는 언어에서는 라벨을 입력 왼쪽에 두어도 된다.

![왼쪽에서 오른쪽이 아니라 오른쪽에서 왼쪽으로 읽는 언어의 라디오 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-13.png)

_오른쪽에서 왼쪽으로 쓰는 언어의 라디오 버튼 정렬. 선택한 선택지와 선택하지 않은 선택지를 보여 준다._

<a id="placement"></a>

### 배치

라디오 버튼 컴포넌트는 흔히 폼에서 쓴다. 폼은 전체 페이지, 모달, 사이드 패널에 둘 수 있다. 라디오 버튼은 메뉴에서 설정을 바꾸거나 데이터 표에서 항목 하나를 고르는 데도 쓸 수 있다.

![라디오 버튼 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-5.png)

_여러 UI 상황에 넣은 라디오 버튼 그룹 예시_

폼 안의 라디오 버튼은 다음 컴포넌트와 최소 32px(`layout-03`) 떨어뜨려 둔다. 공간이 더 좁거나 폼이 더 복잡하면 24px(`layout-02`)나 16px(`layout-01`) 간격도 쓸 수 있다.

폼의 간격에 관한 자세한 내용은 [폼 사양 안내](../form/specifications.md)를 참고한다.

![폼에서 라디오 버튼과 다른 컴포넌트 사이의 간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-6.png)

_폼에서 라디오 버튼과 다른 컴포넌트 사이의 간격_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="group-labels-optional"></a>

#### 그룹 라벨(선택)

라디오 버튼 묶음에 제목을 함께 두어 맥락을 더하거나 의미를 분명히 할 수 있다. 라디오 버튼 그룹이 이미 그룹 라벨이 있는 더 큰 컴포넌트 그룹 안에 있을 때가 있다. 이때는 라디오 버튼 컴포넌트 자체의 그룹 라벨을 추가할 필요가 없다.

- 맥락에 따라 그룹 라벨은 묶음의 범주를 말하거나, 아래에서 할 행동을 간결하게 안내할 수 있다.
- 그룹 라벨은 문장형 대소문자로 쓴다.

<a id="radio-button-labels"></a>

#### 라디오 버튼 라벨

- 라디오 버튼에는 항상 명확하고 간결한 라벨을 쓴다.
- 라벨은 라디오 버튼 입력의 오른쪽에 나타난다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

- 라디오 버튼 라벨은 세 단어 미만을 권장한다.
- 공간이 부족하면 라벨을 다시 쓰는 것을 고려한다. 라디오 버튼 라벨 글을 줄임표로 잘라 내지 않는다.
- 긴 라벨은 둘째 줄로 줄바꿈할 수 있다. 잘라 내는 것보다 줄바꿈이 낫다.
- 글은 라디오 버튼 아래로 줄바꿈하여 제어 요소와 라벨의 위쪽을 맞춘다.

![AI 존재 표시가 있는 라디오 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-11.png)

_라디오 버튼의 글 줄바꿈_

![권장: 글을 라디오 버튼 아래로 줄바꿈하여 제어 요소와 라벨의 위쪽을 맞춘다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-12-do-1.png)

권장: 권장: 글을 라디오 버튼 아래로 줄바꿈하여 제어 요소와 라벨의 위쪽을 맞춘다.

![비권장: 줄바꿈한 글을 라디오 버튼과 세로 가운데로 맞추지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-12-dont-1.png)

비권장: 비권장: 줄바꿈한 글을 라디오 버튼과 세로 가운데로 맞추지 않는다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

라디오 버튼 입력에는 **선택 안 됨**과 **선택됨** 두 상태가 있다. 라디오 버튼의 기본 화면은 미리 선택된 라디오 버튼이 없는 상태다. 한 번에 라디오 버튼 하나만 선택되어야 한다. 사용자가 새 항목을 고르면 이전 선택은 자동으로 해제된다. 사용자가 이미 항목을 골랐는데 선택을 해제하고 싶어 하면 “other”나 “none” 같은 대안 선택지를 더하는 것을 고려한다.

![선택 안 된 라디오 버튼과 선택된 라디오 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-7.png)

_라디오 버튼 상태: 선택 안 됨(위)과 선택됨(아래)_

선택 안 됨과 선택됨 상태 외에도 라디오 버튼에는 포커스, 비활성, 읽기 전용, 오류, 경고 상태가 있다. 라디오 버튼에 비활성 상태와 읽기 전용 상태 중 무엇을 쓸지 정할 때는 [읽기 전용 상태 패턴](../../patterns/read-only-states.md) 안내를 참고한다.

![라디오 버튼의 상호작용 상태 예시: 포커스, 비활성, 읽기 전용, 오류, 경고](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-style-2.png)

_포커스, 비활성, 읽기 전용, 오류, 경고 상태의 선택된·선택 안 된 라디오 버튼_

<a id="group-states"></a>

#### 그룹 상태

라디오 버튼 그룹에는 읽기 전용, 비활성, 오류, 경고 상태와 도움말 글을 적용할 수 있다.

![라디오 버튼 그룹 상태 예시: 읽기 전용, 비활성, 오류, 경고](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-8.png)

_포커스, 비활성, 읽기 전용, 오류, 경고 상태의 선택된·선택 안 된 라디오 버튼 그룹_

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 라디오 버튼 입력을 직접 클릭하거나 라디오 버튼 라벨을 클릭하여 항목을 실행할 수 있다. 두 영역을 모두 대화형으로 하면 클릭 대상이 더 접근하기 쉬워진다.

![라디오 버튼의 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-10.png)

_라디오 버튼의 클릭 대상_

<a id="keyboard"></a>

#### 키보드

기본적으로 미리 선택된 선택지는 없다. 사용자는 `Up`이나 `Down` 화살표 키를 눌러 라디오 버튼 입력 사이를 이동할 수 있다. 기본 표시가 없는 라디오 버튼 묶음에 이르면 `Space`를 눌러 라디오 버튼을 선택하거나 화살표 키를 눌러 다음 라디오 버튼을 선택할 수 있다. 추가 키보드 상호작용은 [접근성 탭](accessibility.md)을 참고한다.

<a id="ai-presence"></a>

## AI 존재 표시

라디오 버튼에는 제어 요소에 AI가 있을 때 AI 라벨을 넣는 수정 옵션이 있다. AI 변형은 일반 버전과 똑같이 작동하며 AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다. AI 라벨은 라디오 버튼 그룹 라벨이나 개별 라디오 버튼 라벨에 둘 수 있다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

![AI 존재 표시가 있는 라디오 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-usage-11.png)

_AI 존재 표시가 있는 라디오 버튼_

<a id="related"></a>

## 관련 컴포넌트

<a id="radio-buttons-versus-checkboxes"></a>

### 라디오 버튼과 체크박스

라디오 버튼은 서로 배타적인 선택지 그룹에서 하나를 고르게 하고, 체크박스는 그룹에서 하나 이상을 고르게 한다. 여러 개를 고를 수 있는 사용 사례에서는 라디오 버튼 대신 [체크박스 컴포넌트](../checkbox/guidelines.md)를 쓴다.

<a id="radio-button-verses-selectable-tile"></a>

### 라디오 버튼과 선택 가능한 타일

라디오 버튼의 선택지는 간결하고 비교하기 쉬워야 한다. 요금제나 추가 링크처럼 선택하는 데 정보가 더 필요하면 [선택 가능한 타일](../tile/guidelines.md#selectable)을 고려한다.

<a id="radio-button-verses-toggle-switch"></a>

### 라디오 버튼과 토글 스위치

사용자 선택지가 켜기·끄기나 참·거짓 두 가지로 제한되면 [토글 스위치](../toggle/guidelines.md)가 낫다. 반면 라디오 버튼은 선택지가 훨씬 많을 수 있다.

<a id="structured-list"></a>

### 구조화 목록

단순한 데이터와 여러 열이 있는 목록에서 사용자가 항목 하나를 골라야 하면 선택 가능한 [구조화 목록](../structured-list/guidelines.md)을 쓸 수 있다.

<a id="tables"></a>

### 표

표 안에서 라디오 버튼을 쓰는 방법은 [데이터 표 컴포넌트](../data-table/guidelines.md)를 참고한다.
