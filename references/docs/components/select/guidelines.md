# Select — 선택 입력 / 사용 지침 (guidelines)

- 원문: [select / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/select/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

선택 입력(select)으로 사용자는 값 목록에서 선택지 하나를 고를 수 있으며, 정확한 입력과 일관된 데이터 선택을 돕는다.

> [AI 라벨이 있는](https://react.carbondesignsystem.com/?path=/story/components-select--with-ai-label) 선택 입력이 이제 안정 단계다. 이 추가 기능은 컴포넌트의 시각적 모양을 바꾸며, 컴포넌트에 AI가 있으면 AI 설명 가능성 기능을 넣는다. 자세한 내용은 [AI 존재 표시](guidelines.md#ai-presence) 절을 참고한다.

<a id="overview"></a>

## 개요

선택 입력 컴포넌트는 선택지 목록에서 사용자가 제공한 정보를 모은다. 선택 입력은 보통 사용자가 데이터를 제출하고 목록에서 선택지 하나를 고르는 폼에서 쓴다.

![선택 입력 컴포넌트](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-usage-1.png)

<a id="when-to-use"></a>

### 사용할 때

- 사용자가 선택지 목록에서 고르고 데이터를 제출하는 폼 안에서 선택 입력 컴포넌트를 쓴다.
- 경험이 대부분 폼 중심일 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

선택지가 세 개 미만이면 선택 입력을 쓰지 않는 것이 모범 사례다. 이때는 [라디오 버튼](../radio-button/guidelines.md) 그룹을 쓴다.

<a id="select-versus-dropdown"></a>

### 선택 입력과 드롭다운

선택 입력과 [드롭다운](../dropdown/guidelines.md) 컴포넌트는 비슷해 보이지만 기능이 다르다.

- 선택 입력은 선택지 목록을 보여 주고 사용자는 그 목록에서 항목 하나만 고를 수 있다. 사용자가 선택 목록에서 선택지를 골라 데이터를 제출하는 폼에서 가장 잘 작동한다.
- 드롭다운은 선택지 목록을 보여 주고 사용자는 그 목록에서 선택지를 하나 또는 여러 개 고를 수 있다. 드롭다운 선택지는 행동을 하거나 기존 콘텐츠를 거르거나 정렬하는 데 쓴다.

두 컴포넌트의 또 다른 중요한 차이는 바탕 코드다. 선택 목록의 생김새는 사용하는 브라우저가 정하지만, 드롭다운 목록은 필요에 따라 스타일을 입힐 수 있다.

![드롭다운과 선택 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-usage-2.png)

_왼쪽은 데이터 제출용 선택 입력 선택지 목록, 오른쪽은 행동 선택지가 있는 드롭다운 목록 예시_

<a id="variants"></a>

### 변형

| 변형               | 목적                                           |
| ------------------ | ---------------------------------------------- |
| _기본_             | 보통 다른 여러 컴포넌트와 함께 폼에서 쓴다.    |
| _인라인 선택 입력_ | 폼 안에 선택 입력 필드가 여러 개 있을 때 쓴다. |

<a id="default-select"></a>

#### 기본 선택 입력

기본 선택 입력은 다른 컴포넌트와 함께 폼에서 쓴다.

![기본 선택 입력 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-usage-3.png)

<a id="inline-select"></a>

#### 인라인 선택 입력

인라인 선택 입력은 폼 안에 선택 입력 필드가 여러 개 있을 때 유용하다. 인라인 선택 입력은 테두리가 없어 페이지에서 시각적 무게가 덜하다.

![인라인 선택 입력 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-usage-4.png)

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

**기본**

![기본 선택 입력 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-anatomy-default.png)

**유동형**

![유동형 선택 입력 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-anatomy-fluid.png)

1. **라벨:** 드롭다운 선택지 목록에 무엇이 있을지 사용자에게 알리는 글이다.
2. **기본 선택지:** 기본으로 선택된 빈 선택지다. 사용자는 목록에서 다른 선택지를 고를지 정할 수 있다. 사용 사례에 따라 이 기본 동작을 바꾸어, 보통 가나다순으로 보여 주는 목록의 첫 선택지를 미리 선택하거나, 목록에서 자주 쓰거나 흔히 쓰는 선택지를 미리 선택할 수 있다.
3. **도움말 글**(선택, 오류·경고 제외): 사용자가 알맞은 선택을 하도록 돕는 보조 글이다. 유동형 스타일에서는 도움말 글을 툴팁으로 보여 준다.
4. **필드:** 드롭다운이 열려 있든 닫혀 있든 계속 보인다.
5. **선택지:** 사용자가 고를 수 있는 항목이며 목록 안에 다른 항목과 함께 보인다.
6. **목록:** 고를 수 있는 선택지 목록이며 열림 상태로 보인다.
7. **상태 아이콘:** 선택 입력의 오류나 경고 상태를 나타낸다.
8. **오류나 경고 글**: 오류나 경고 상태가 나타나면 도움말 글을 대신한다.

<a id="styling"></a>

### 스타일

선택 입력의 스타일은 기본형과 유동형 두 가지다. 기능은 같지만 생김새가 달라 쓰는 곳이 달라진다.

| 스타일 | 생김새                                                                       | 사용 사례                                                                                                  |
| ------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 기본   | 라벨이 입력 필드 바깥 위에 있는 전통적인 스타일이다.                         | 입력 컴포넌트 사이에 여백이 필요할 때, 또는 공간이 귀하고 작은 컴포넌트가 필요한 productive 상황에서 쓴다. |
| 유동형 | 라벨이 입력 필드 안에 있고 사용자 입력 글과 위아래로 쌓이는 대안 스타일이다. | expressive 상황, 유동형 폼, 둘러싸인 공간, 도구 막대 같은 복잡한 컴포넌트에 붙여 쓸 때 쓴다.               |

![기본형과 유동형 선택 입력 스타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-usage-styling.png)

<a id="sizing"></a>

### 크기 지정

<a id="default-input-heights"></a>

#### 기본 입력 높이

검색 크기는 네 가지다. extra small, small, medium, large이다. 정렬과 시각적 조화를 유지하도록 레이아웃 전체에서 컴포넌트 크기를 일관되게 쓴다.

| 기본 크기        | 높이(px/rem) | 사용 사례                                                                             |
| ---------------- | ------------ | ------------------------------------------------------------------------------------- |
| Extra small (xs) | 24 / 1.5     | 좁은 공간에 정보를 최대한 담는 것이 우선인 매우 조밀한 레이아웃에 쓴다.               |
| Small (sm)       | 32 / 2       | 읽기와 상호작용의 편안함을 유지하면서 컴포넌트 높이를 줄여야 하는 압축된 화면에 쓴다. |
| Medium (md)      | 40 / 2.5     | 기본값이며 가장 흔히 쓰는 크기다. 특정 밀도나 간격 요구가 없을 때 쓴다.               |
| Large (lg)       | 48 / 3       | 강조를 키우고 상호작용을 쉽게 하는 것이 중요한 넓은 레이아웃에 쓴다.                  |

![선택 입력 기본 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-sizes-fixed.png)

_선택 입력 크기: extra small, small, medium, large_

<a id="fluid-input-height"></a>

#### 유동형 입력 높이

입력 높이는 64px 하나뿐이며 기본 입력 높이보다 커 보인다. 목록 높이는 브라우저가 정한다.

![선택 입력 유동형 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-sizes-fluid.png)

_선택 입력의 유동형 입력 높이 크기_

<a id="width"></a>

#### 너비

선택 입력에는 최소·최대 너비가 없다. 맥락에 알맞게 너비를 맞춤 설정할 수 있다.

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="label"></a>

#### 라벨

글·데이터 입력의 간결한 라벨은 사용자가 어떤 정보를 요청받는지 이해하도록 돕는다.

- 라벨은 선택 입력 선택지 목록에 무엇이 있을지 사용자에게 알린다.
- 라벨은 도움말 글이 아니다. 간결하게 한 단어에서 세 단어만 쓴다.

<a id="helper-text"></a>

#### 도움말 글

- 도움말 글은 사용자가 선택 목록에서 알맞은 선택을 하도록 돕는 관련 정보다.
- 도움말 글은 선택 사항이지만 경고나 오류 상태가 나타나면 경고나 오류 글로 바뀐다.

<a id="list-order"></a>

#### 목록 순서

해당하면 목록은 가나다순이나 콘텐츠에 따른 오름차순이어야 한다. 그렇지 않으면 선택 목록의 순서는 사용 빈도를 기준으로 정한다.

![선택 입력 목록 순서](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-list-order.png)

<a id="universal-behaviors"></a>

## 공통 동작

<a id="states"></a>

### 상태

선택 입력에는 기본 변형과 인라인 변형 모두 여러 상호작용 상태가 있다. **활성**, **마우스 올림**, **선택됨**, **포커스**, **열림**, **오류**, **경고**, **비활성**, 스켈레톤, **읽기 전용**이다.

| 상태          | 사용할 때                                                                                                                                                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _활성_        | 선택 입력이 작동 중이지만 사용자가 직접 상호작용하지 않을 때. 흔히 컴포넌트의 기본 또는 일반 상태라고 한다. 활성 선택 입력 필드에는 기본값이 있어야 한다.                                                                                         |
| _마우스 올림_ | 사용자의 마우스 커서가 필드 위에 있을 때                                                                                                                                                                                                          |
| _선택됨_      | 사용자가 목록을 열고 목록 안의 선택지를 고를 때                                                                                                                                                                                                   |
| _포커스_      | 사용자가 선택 입력 필드로 탭 이동하거나 클릭하면 필드가 포커스를 받아, 사용자가 컴포넌트로 이동했음을 나타낸다.                                                                                                                                   |
| _열림_        | 사용자가 목록을 열 때                                                                                                                                                                                                                             |
| _오류_        | “필수”로 표시한 선택 입력 컴포넌트에서 선택지를 고르지 않았을 때. 시스템 오류로 나타날 수도 있다. 데이터를 제출하거나 저장하기 전에 사용자의 대응이 필요하다.                                                                                     |
| _경고_        | 예외 상황에 사용자의 주의를 끌어야 할 때. 그 상황이 오류는 아닐 수 있지만 해결하지 않으면 문제가 생길 수 있다.                                                                                                                                    |
| _비활성_      | 사용자가 컴포넌트와 상호작용할 수 없고 모든 대화형 기능이 제거되었을 때. 읽기 전용 상태와 달리 비활성 상태는 포커스를 받지 않고, 화면 낭독기가 읽지 않으며, 시각 대비 기준을 통과할 필요가 없다. 그래서 내용을 해석해야 하는 경우 접근할 수 없다. |
| _스켈레톤_    | 첫 페이지 로딩 때 선택 입력이 아직 다 불러와지지 않았음을 나타내는 데 쓴다.                                                                                                                                                                       |
| _읽기 전용_   | 사용자가 컴포넌트를 검토할 수 있지만 수정할 수 없을 때. 이 상태는 비활성 상태처럼 모든 대화형 기능을 제거하지만, 여전히 포커스를 받을 수 있고, 화면 낭독기로 접근할 수 있으며, 읽기 쉽도록 시각 대비 기준을 통과한다.                             |

**기본**

![기본 선택 입력 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-states-default.png)

**유동형**

![유동형 선택 입력 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-states-fluid.png)

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 갈매기형 아이콘을 클릭하거나 필드 안 어디를 클릭해도 목록을 열고 닫을 수 있다. 선택지를 고르려면 선택지 목록 안 어디든 클릭한다.

**기본**

![기본 선택 입력 마우스 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-usage-interaction-default.png)

**유동형**

![유동형 선택 입력 마우스 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-usage-interaction-fluid.png)

<a id="keyboard"></a>

### 키보드

- 드롭다운 필드가 포커스를 받는 요소다. 모든 키보드 상호작용은 이 요소에서 일어난다.
- 사용자는 `Space`, `Enter`, `Down arrow`, `Up arrow`를 눌러 목록을 열 수 있다.
- 사용자는 `Down arrow`를 눌러 강조된 선택지를 다음 선택지로 옮길 수 있다.
- 사용자는 `Up arrow`를 눌러 강조된 선택지를 이전 선택지로 옮길 수 있다.
- 사용자는 `Escape`, `Space`, `Enter`를 눌러 목록을 닫을 수 있다.

**기본**

![기본 선택 입력 키보드 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-usage-keyboard-interaction-default.png)

**유동형**

![유동형 선택 입력 키보드 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-usage-keyboard-interaction-fluid.png)

<a id="validation"></a>

### 유효성 검사

<a id="invalid"></a>

#### 유효하지 않음

실시간 검사는 폼 작성 과정을 간소화하도록 돕는다. 데이터가 유효하지 않거나 필수 필드가 비어 있으면 오류 상태가 나타난다. 오류 상태에는 유효하지 않은 콘텐츠를 나타내는 시각 표시가 세 가지 있다. 빨간 테두리, 오류 아이콘 표시, 오류 메시지다.

**기본**

![기본 선택 입력 유효하지 않음 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-invalid-state-fixed.png)

**유동형**

![유동형 선택 입력 유효하지 않음 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-invalid-state-fluid.png)

<a id="ai-presence"></a>

## AI 존재 표시

선택 입력에는 입력에 AI 라벨이 있을 때 AI 시각 스타일을 적용하는 수정 옵션이 있다. AI 변형은 일반 버전과 똑같이 작동하며 AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

**기본**

![AI 존재 표시가 있는 기본 선택 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-AI-presence-default-usage.png)

**유동형**

![AI 존재 표시가 있는 유동형 선택 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-AI-presence-fluid-usage.png)

<a id="revert-to-ai"></a>

### AI 값으로 되돌리기

선택 입력은 사용자의 상호작용에 따라 AI 변형과 AI가 아닌 변형 사이를 오갈 수 있다. 사용자가 AI가 제안한 콘텐츠를 직접 바꾸면 입력이 AI 변형에서 AI가 아닌 변형으로 바뀐다. 편집한 뒤에도 사용자는 AI 값으로 되돌리기 버튼으로 처음 AI가 생성한 콘텐츠로 돌아갈 수 있어야 한다.

**기본**

![AI 되돌리기가 있는 기본 선택 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-revert-to-AI-default-usage.png)

**유동형**

![AI 되돌리기가 있는 유동형 선택 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-revert-to-AI-fluid-usage.png)

<a id="related"></a>

### 관련 컴포넌트

- 고를 선택지가 세 개 미만이면 대신 라디오 버튼 그룹을 쓴다.
- 다중 선택이 필요하면 대신 [드롭다운](../dropdown/guidelines.md)을 쓴다. 드롭다운 선택지는 행동을 하거나, 현재 맥락 밖으로 이동하거나, 기존 콘텐츠를 거르거나 정렬하는 데 쓴다.
