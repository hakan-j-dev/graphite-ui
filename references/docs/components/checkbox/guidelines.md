# Checkbox — 체크박스 / 사용 지침 (guidelines)

- 원문: [checkbox / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

체크박스는 목록에서 선택할 항목이 여러 개일 때 쓴다. 사용자는 항목을 0개, 1개, 또는 몇 개든 선택할 수 있다.

> [AI 라벨이 있는](https://react.carbondesignsystem.com/?path=/story/components-checkbox--with-ai-label) 체크박스가 이제 안정 단계다. 이 추가 기능은 컴포넌트의 시각적 모양을 바꾸며, 컴포넌트에 AI가 있으면 AI 설명 가능성 기능을 넣는다. 자세한 내용은 [AI 존재 표시](#ai-presence) 절을 참고한다.

<a id="overview"></a>

## 개요

체크박스는 서로 배타적인 선택이 아니라 여러 개를 고르는 선택에 쓴다. 각 체크박스는 목록의 다른 체크박스와 독립적으로 작동한다. 그래서 상자를 하나 더 선택해도 다른 선택에는 영향이 없다.

<a id="when-to-use"></a>

### 사용할 때

<a id="forms"></a>

#### 폼

전체 페이지 폼, 모달, 사이드 패널에서 쓸 수 있다.

<a id="filtering-and-batch-action"></a>

#### 필터링과 일괄 작업

페이지, 메뉴, 컴포넌트 안에서 데이터를 거를 때 쓴다. [데이터 표](../data-table/guidelines.md)에서는 일괄 편집 용도로 체크박스를 쓴다.

<a id="terms-and-conditions"></a>

#### 약관 동의

체크박스 입력을 켜고 끄는 것으로 약관 동의 여부를 나타낼 수 있다.

<a id="lists-with-sub-selections"></a>

#### 하위 선택이 있는 목록

상위·하위 관계가 있을 때 쓴다. 상위 체크박스로 모든 목록 항목을 한 번에 선택할 수 있다. 상위 체크박스를 해제하면 모든 목록 항목이 해제된다. 상위가 선택되지 않았을 때 하위 항목을 따로 선택할 수도 있으며, 이때 미확정(indeterminate) 상태가 쓰인다.

![전체 페이지 필터 목록 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-7.png)

_전체 페이지 필터 목록 예시_

<a id="when-not-to-use"></a>

### 사용하지 않을 때

사용자가 목록에서 한 가지만 고를 수 있으면 체크박스 대신 라디오 버튼을 쓴다. 체크박스는 묶음에서 여러 항목을 고르게 하고, 라디오 버튼은 한 가지만 고르게 한다.

![권장: 한 항목만 선택할 수 있으면 라디오 버튼을 쓴다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-1.png)

권장: 권장: 한 항목만 선택할 수 있으면 라디오 버튼을 쓴다.

![비권장: 한 항목만 선택할 수 있으면 체크박스를 쓰지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-2-dont.png)

비권장: 비권장: 한 항목만 선택할 수 있으면 체크박스를 쓰지 않는다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

체크박스 컴포넌트는 체크박스 라벨과 체크박스 입력으로 구성된다. 체크박스 그룹이면 그룹 라벨을 더할 수 있다.

![체크박스 그룹의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-15.png)

_체크박스 그룹의 구조_

1. **그룹 라벨(선택):** 아래에서 무엇을 선택해야 하는지 알린다.
2. **체크박스 입력:** 해당 상태를 나타내는 체크박스 입력이다. 기본값은 선택 안 됨이다.
3. **체크박스 라벨:** 선택하거나 해제할 정보를 설명한다.

<a id="alignment"></a>

### 정렬

체크박스 라벨은 입력 오른쪽에 둔다. 체크박스 그룹은 사용 사례와 UI 구조에 따라 세로나 가로로 배치할 수 있다. 가능하면 읽기 쉽도록 체크박스와 라디오 버튼 그룹을 세로로 배치한다.

![세로로 쌓기와 가로 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-16.png)

_체크박스 그룹 정렬: 세로(위)와 가로(아래)_

<a id="placement"></a>

### 배치

체크박스 컴포넌트는 흔히 폼에서 쓴다. 폼은 전체 페이지, 모달, 사이드 패널에 둘 수 있다. 체크박스는 약관 동의나 정보 필터링에도 쓸 수 있다.

![여러 UI 상황의 체크박스 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-17.png)

_여러 UI 상황에 넣은 체크박스 그룹 예시_

폼 안의 체크박스는 다음 컴포넌트와 최소 32px(`layout-03`) 떨어뜨려 둔다. 공간이 더 좁거나 폼이 더 복잡하면 24px(`layout-02`)나 16px(`layout-01`) 간격도 쓸 수 있다.

폼의 간격에 관한 자세한 내용은 [폼 사양 안내](../form/specifications.md)를 참고한다.

![폼에서 체크박스와 다른 컴포넌트 사이의 간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-18.png)

_폼에서 체크박스와 다른 컴포넌트 사이의 간격_

체크박스 컴포넌트 자체의 간격은 [사양 탭](specifications.md)을 참고한다.

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="group-labels-optional"></a>

#### 그룹 라벨(선택)

- 대부분 체크박스 묶음 앞에는 그룹 라벨을 두어 맥락을 더하거나 의미를 분명히 한다.
- 그룹 라벨은 묶음의 범주를 말하거나, 아래에서 할 행동을 설명할 수 있다.
- 그룹 라벨은 문장형 대소문자로 쓴다.
- 체크박스 그룹이 이미 그룹 라벨이 있는 더 큰 컴포넌트 그룹 안에 있을 때가 있다. 이때는 체크박스 컴포넌트 자체의 그룹 라벨을 추가할 필요가 없다.

<a id="checkbox-labels"></a>

#### 체크박스 라벨

- 체크박스에는 항상 명확하고 간결한 라벨을 쓴다.
- 라벨은 체크박스 입력의 오른쪽에 나타난다.
- 화면에 라벨이 보이든 보이지 않든 코드에는 항상 라벨이 필요하다. 체크박스가 하나든 여러 개의 그룹이든 같다. 자세한 내용은 [체크박스 코드 탭](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/code)을 참고한다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

- 체크박스 라벨은 세 단어 미만을 권장한다.
- 공간이 부족하면 라벨을 다시 쓰는 것을 고려한다. 체크박스 라벨 글을 줄임표로 잘라 내지 않는다.
- 긴 라벨은 둘째 줄로 줄바꿈할 수 있다. 잘라 내는 것보다 줄바꿈이 낫다.
- 글은 체크박스 아래로 줄바꿈하여 제어 요소와 라벨의 위쪽을 맞춘다.

![체크박스의 글 줄바꿈](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-19.png)

_체크박스의 글 줄바꿈_

![권장: 글을 체크박스 아래로 줄바꿈하여 제어 요소와 라벨의 위쪽을 맞춘다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-11-do-1.png)

권장: 권장: 글을 체크박스 아래로 줄바꿈하여 제어 요소와 라벨의 위쪽을 맞춘다.

![비권장: 줄바꿈한 글을 체크박스와 세로 가운데로 맞추지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-11-don't-1.png)

비권장: 비권장: 줄바꿈한 글을 체크박스와 세로 가운데로 맞추지 않는다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

체크박스 입력에는 **선택 안 됨**, **선택됨**, **미확정** 상태가 있다. 체크박스 묶음의 기본 화면은 아무것도 선택하지 않은 상태다.

![체크박스의 선택 안 됨, 선택됨, 미확정 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-20.png)

_체크박스 상태: 선택 안 됨(위), 선택됨(가운데), 미확정(아래)_

체크박스에 하위 선택 목록이 있고 그중 일부만 선택되었으면 미확정 상태를 쓴다. 선택 안 됨, 선택됨, 미확정 상태 외에도 체크박스에는 포커스, 비활성, 읽기 전용, 오류, 경고 상태가 있다. 체크박스에 비활성 상태와 읽기 전용 상태 중 무엇을 쓸지 정할 때는 [읽기 전용 상태 패턴](../../patterns/read-only-states.md) 안내를 참고한다.

![체크박스의 포커스, 비활성, 읽기 전용, 오류, 경고 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-style-11.png)

_포커스, 비활성, 읽기 전용, 오류, 경고 상태의 선택 안 됨·선택됨·미확정 체크박스_

<a id="group-states"></a>

#### 그룹 상태

체크박스 그룹에는 읽기 전용, 비활성, 오류, 경고 상태와 도움말 글을 적용할 수 있다.

![체크박스 그룹의 활성, 비활성, 읽기 전용, 오류, 경고, 도움말 글 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-21.png)

_포커스, 비활성, 읽기 전용, 오류, 경고 상태의 선택 안 됨·선택됨·미확정 체크박스 그룹_

<a id="nesting"></a>

### 중첩

상위·하위 관계가 필요하면 체크박스를 중첩할 수 있다. 사용자는 선택지 묶음 전체를 고르거나 일부만 고를 수 있다.

상위 체크박스를 선택하면 중첩된 모든 하위 체크박스가 자동으로 선택된다. 상위 체크박스를 해제하면 모든 하위 체크박스가 자동으로 해제된다.

![상위 체크박스 선택과 해제](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-9a-1.png)

_상위 체크박스 선택과 해제_

다른 하위 체크박스 중 하나 이상이 선택되지 않은 상태에서 하위 체크박스를 선택하면 상위 체크박스가 자동으로 미확정 상태가 된다. 다른 모든 하위 체크박스가 선택된 상태에서 하위 체크박스 하나를 해제하면 상위 체크박스는 기본 선택 상태에서 미확정 상태로 바뀐다.

![하위 체크박스 선택과 해제](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-9b.png)

_하위 체크박스 선택과 해제_

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 체크박스 입력을 직접 클릭하거나 체크박스 라벨을 클릭하여 항목을 실행할 수 있다. 두 영역을 모두 대화형으로 하면 클릭 대상이 더 접근하기 쉬워진다. 마우스를 대상 위에 올렸을 때의 마우스 올림 효과는 포인터 모양 변화뿐이다.

![체크박스의 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-22.png)

_체크박스의 클릭 대상_

<a id="keyboard"></a>

#### 키보드

사용자는 `Tab`이나 `Shift-Tab`을 눌러 체크박스 입력으로, 그리고 입력 사이를 이동할 수 있다. 체크박스 입력에 포커스가 있을 때 `Space`를 누르면 상태를 바꿀 수 있다. 추가 키보드 상호작용은 [접근성 탭](accessibility.md)을 참고한다.

<a id="ai-presence"></a>

## AI 존재 표시

체크박스에는 제어 요소에 AI가 있을 때 AI 라벨을 넣는 수정 옵션이 있다. AI 변형은 일반 버전과 똑같이 작동하며, AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다. AI 라벨은 체크박스 그룹 라벨이나 개별 체크박스 라벨에 둘 수 있다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

![체크박스의 글 줄바꿈](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-usage-10.png)

_AI 존재 표시가 있는 체크박스_

<a id="related"></a>

## 관련 컴포넌트

<a id="checkbox-versus-radio-button"></a>

### 체크박스와 라디오 버튼

라디오 버튼은 _서로 배타적인_ 선택지 그룹을 나타낸다. 체크박스는 그룹에서 하나 이상을 고르게 한다. 그룹에서 하나만 선택할 수 있는 사용 사례에서는 체크박스 대신 라디오 버튼 컴포넌트를 쓴다.

<a id="checkbox-versus-toggle-switch"></a>

### 체크박스와 토글 스위치

추가 확인 없이 결과 행동이 즉시 적용되면 토글 스위치가 낫다. 반면 체크박스는 보통 마지막 확인 단계가 필요한 더 큰 흐름의 입력 하나를 나타낸다.

<a id="tables"></a>

### 표

표 안에서 체크박스를 쓰는 방법은 [데이터 표 컴포넌트](../data-table/guidelines.md)를 참고한다.
