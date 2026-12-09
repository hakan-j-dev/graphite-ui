# Tag — 태그 / 사용 지침 (guidelines)

- 원문: [tag / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/tag/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

태그는 설명하는 키워드로 항목에 라벨을 달고, 분류하고, 정리하도록 돕는다. 콘텐츠를 더 쉽게 찾고, 거르고, 관리하게 한다.

<a id="overview"></a>

## 개요

태그는 여러 항목에 라벨을 달고, 분류를 만들고, 데이터를 거르고, 선택지를 선택·해제하고, 관련 태그 여러 개를 다른 화면에 보여 주는 기능을 넣는 데 흔히 쓰는 컴포넌트다. 이 여러 사용 사례를 지원하도록 태그 변형은 네 가지다. 읽기 전용, 닫을 수 있는, 선택 가능한, 조작형이다.

![제품 UI 맥락 속 태그](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-overview.png)

_제품 UI 맥락 속 태그_

<a id="when-to-use"></a>

### 사용할 때

콘텐츠가 여러 범주에 대응하고 사용자가 그 범주를 구분할 방법이 필요하면 태그를 쓴다.

<a id="when-to-use"></a>

### 사용할 때

- 분류, 라벨 달기, 읽기 전용 상황에 쓴다
- 페이지나 컴포넌트 안에서, 또는 검색 기능과 함께 데이터를 거르는 방법으로 쓴다
- 대화 흐름에서 결정을 내리고 대화를 진행하는 데 쓴다
- 사용자가 만드는 맞춤 라벨에 쓰고, 만든 라벨을 없애야 할 때 쓴다
- 팝오버, 모달, 세부 화면처럼 넘치는 여러 태그를 볼 때 쓴다

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 완전히 다른 페이지로 보내거나 현재 경험에서 별도 탭을 여는 링크로 태그를 쓰지 않는다
- 혼란을 막고 실수 클릭을 줄이도록 기능이 여러 개인 태그를 쓰지 않는다

<a id="variants"></a>

### 변형

| 변형                                               | 목적                                                                                                                                                    |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [읽기 전용 태그](guidelines.md#read-only-tag)      | 대화형 기능이 없는 태그이며 흔히 분류와 라벨 달기에 쓴다.                                                                                               |
| [닫을 수 있는 태그](guidelines.md#dismissible-tag) | 닫거나 없앨 수 있는 태그다. 보통 필터링과 사용자가 만드는 콘텐츠에 쓴다.                                                                                |
| [선택 가능한 태그](guidelines.md#selectable-tag)   | 선택하거나 선택 해제할 수 있는 태그이며, 페이지 맥락에서 데이터를 거르는 선택으로 자주 쓴다. 대화 흐름에서 결정을 내려 대화를 진행하는 데도 쓸 수 있다. |
| [조작형 태그](guidelines.md#operational-tag)       | 상호작용하면 팝오버, 모달, 브레드크럼 세부 화면처럼 추가 태그나 넘치는 태그를 보여 줄 수 있다.                                                          |

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

읽기 전용, 닫을 수 있는, 선택 가능한, 조작형 태그는 모두 컨테이너, 글 제목, 장식 아이콘 옵션으로 구성된다. 닫을 수 있는 태그에는 태그를 거르거나 닫는 닫기 아이콘이 더 있다. 선택 가능한 태그와 조작형 태그에는 컨테이너 테두리가 있어, 이 변형들이 상호작용이 더 많고 다르게 작동한다는 것을 한눈에 나타낸다.

![읽기 전용, 닫을 수 있는, 선택 가능한, 조작형 태그의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-anatomy.png)

_읽기 전용, 닫을 수 있는, 선택 가능한, 조작형 태그의 구조_

**1. 읽기 전용 태그**

A. 장식 아이콘(선택)<br>B. 제목<br>C. 컨테이너

**2. 닫을 수 있는 태그**

A. 장식 아이콘(선택)<br>B. 제목<br>C. 컨테이너<br>D. 닫기 아이콘

**3. 선택 가능한 태그**

A. 장식 아이콘(선택)<br>B. 제목<br>C. 컨테이너<br>E. 테두리

**4. 조작형 태그**

A. 장식 아이콘(선택)<br>B. 제목<br>C. 컨테이너<br>E. 테두리

<a id="sizing"></a>

### 크기 지정

태그 크기는 세 가지다. small, medium, large이다. 압축되거나 인라인인 공간에는 small 태그를 쓴다. medium 태그 크기가 기본이며 가장 흔히 쓴다. 태그가 페이지의 주 작업이나 초점일 때, 화면 공간이 넉넉할 때, 또는 높이가 32px인 다른 컴포넌트 가까이에 있을 때 large 태그를 쓴다.

![small, medium, large 크기의 태그](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-sizing.png)

_small, medium, large 크기의 태그_

<a id="placement"></a>

### 배치

태그 컨테이너를 가까이 있는 다른 컴포넌트나 글과 세로로 정렬한다. 태그 제목을 페이지의 다른 글과 세로로 맞추려고 태그 컨테이너를 그리드 거터에 걸치지 않는다. 태그를 그룹으로 둘 때는 위, 아래, 왼쪽, 오른쪽 사이에 8px 공간을 두기를 권장한다.

![태그 그룹을 다른 컴포넌트·글과 세로로 정렬한 모습](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-placement.png)

_태그 그룹을 다른 컴포넌트·글과 세로로 정렬한 모습_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="title"></a>

#### 제목

- 태그 제목은 간결하고 유익해야 한다.
- 태그 제목은 몇 단어로 태그를 설명하거나, 가능하면 20자 미만이어야 한다.
- 제어할 수 없는 사용자 정의 이름이 있을 때처럼 필요할 때만 태그에 긴 제목을 넣는다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

태그 제목이 너무 길어 태그 컨테이너의 사용 가능한 공간에 맞지 않으면 제목을 줄임표로 잘라 낼 수 있다. 마우스로는 마우스 올림 때 브라우저 툴팁으로 전체 제목을 보여 준다. 키보드로는 포커스 때 툴팁으로 전체 제목을 보여 준다. 사용 사례에 가장 알맞게 제목의 시작, 가운데, 끝 중 한 곳을 잘라 낸다.

![잘린 태그 제목을 마우스는 마우스 올림 때, 키보드는 포커스 때 툴팁으로 보여 준다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-overflow.png)

_잘린 태그 제목을 마우스는 마우스 올림 때, 키보드는 포커스 때 툴팁으로 보여 준다._

![권장: 브라우저 툴팁으로 넘치는 태그 제목 글 전체를 보여 준다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-overflow-do.png)

권장: 권장: 브라우저 툴팁으로 넘치는 태그 제목 글 전체를 보여 준다.

![비권장: 넘치는 태그 제목 글을 여러 줄로 줄바꿈하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-overflow-dont.png)

비권장: 비권장: 넘치는 태그 제목 글을 여러 줄로 줄바꿈하지 않는다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

네 가지 태그 변형의 상태는 서로 다르다.

- **읽기 전용 태그:** 활성, 비활성, 스켈레톤
- **닫을 수 있는 태그**와 **조작형 태그:** 활성, 마우스 올림, 포커스, 클릭, 비활성, 스켈레톤
- **선택 가능한 태그:** 활성, 마우스 올림, 포커스, 선택됨, 비활성, 스켈레톤

태그 상태에 관한 자세한 내용은 [사양 탭](specifications.md)을 참고한다.

| 상태          | 사용할 때                                                                                                                                                                  |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _활성_        | 태그가 작동 중이지만 사용자가 직접 상호작용하지 않을 때. 흔히 컴포넌트의 기본 또는 일반 상태라고 한다.                                                                     |
| _마우스 올림_ | 사용자가 마우스 커서를 태그 위에 올려 상호작용하려 할 때(읽기 전용 태그 제외)                                                                                              |
| _포커스_      | 사용자가 탭을 누르거나 태그를 클릭하면 포커스를 받아, 사용자가 컴포넌트로 이동했음을 나타낸다(읽기 전용 태그 제외).                                                        |
| _클릭_        | 사용자가 Enter나 Space를 누르거나 태그를 클릭하여 태그를 닫거나 추가 태그 목록을 보여 줄 때                                                                                |
| _선택됨_      | 사용자가 Enter나 Space를 누르거나 태그를 클릭하여 선택하거나 선택 해제할 때                                                                                                |
| _비활성_      | 권한, 의존 관계, 선행 조건 때문에 사용자가 태그와 상호작용할 수 없을 때. 비활성 상태는 컴포넌트에서 대화형 기능을 완전히 없앤다. 이 스타일은 WCAG 대비 준수 대상이 아니다. |

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

읽기 전용 태그: 마우스 올림 때의 마우스 커서 외에는 마우스 기능이 없으며 대화형 기능이 없다.

닫을 수 있는 태그: 태그의 제목 영역에 마우스를 올리면 마우스 커서가 나타난다. 닫기 아이콘에 마우스를 올리면 아이콘의 배경색이 바뀌고 마우스 포인터가 나타난다. 닫기 아이콘 영역을 클릭하면 태그가 닫히거나 없어진다.

선택 가능한 태그: 마우스를 올리면 배경 전체의 색이 바뀌고 마우스 포인터가 나타난다. 태그 어디든 클릭하면 선택 상태가 된다. 선택 상태에서 태그 어디든 다시 클릭하면 선택이 해제된다.

조작형 태그: 마우스를 올리면 배경색이 바뀌고 마우스 포인터가 나타난다. 태그 어디든 클릭하면 팝오버, 모달, 브레드크럼 화면으로 관련 태그를 더 보는 방법이 나타난다.

<a id="keyboard"></a>

#### 키보드

읽기 전용 태그: 키보드로 조작할 수 없으며 대화형 기능이 없다.

닫을 수 있는 태그: `Tab` 키를 누르면 닫기 아이콘 영역이 포커스를 받는다. `Enter`나 `Space` 키를 누르면 태그가 닫히거나 없어진다.

선택 가능한 태그: `Tab` 키를 누르면 컨테이너가 포커스를 받는다. `Enter`나 `Space` 키를 누르면 태그가 선택되거나 선택 해제된다. 태그 그룹 안에서 이동할 때는 `Tab` 키로 그룹의 다른 태그로 포커스를 옮긴다.

조작형 태그: `Tab` 키를 누르면 컨테이너가 포커스를 받는다. `Enter`나 `Space` 키를 누르면 팝오버, 모달, 브레드크럼 화면으로 관련 태그가 더 나타난다.

<a id="clickable-areas"></a>

### 클릭 영역

읽기 전용 태그는 클릭할 수 없고 상호작용할 수 없다. 닫을 수 있는 태그는 닫기 아이콘 주변에 태그를 닫는 클릭 영역이 있다. 선택 가능한 태그와 조작형 태그는 컨테이너를 클릭하여 태그를 선택하거나 태그를 더 볼 수 있다.

![클릭 영역을 표시한 읽기 전용, 닫을 수 있는, 선택 가능한, 조작형 태그](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-clickable-areas.png)

_클릭 영역을 표시한 읽기 전용, 닫을 수 있는, 선택 가능한, 조작형 태그_

<a id="read-only-tag"></a>

## 읽기 전용 태그

읽기 전용 태그는 분류와 라벨 달기에 쓰며 대화형 기능이 없다. 읽기 전용 태그에는 여러 색 선택지가 있으며, 선택 사항인 장식 아이콘으로 여러 범주를 구분할 수 있다.

![제품 UI 맥락 속 읽기 전용 태그](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-read-only.png)

_제품 UI 맥락 속 읽기 전용 태그_

![권장: 쉽게 훑어보도록 색으로 서로 다른 태그 라벨이나 범주를 구분한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-read-only-colors-do.png)

권장: 권장: 쉽게 훑어보도록 색으로 서로 다른 태그 라벨이나 범주를 구분한다.

![비권장: 라벨이나 범주로 쓰는 태그라면 모든 태그에 같은 색을 쓰지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-read-only-colors-dont.png)

비권장: 비권장: 라벨이나 범주로 쓰는 태그라면 모든 태그에 같은 색을 쓰지 않는다.

<a id="dismissible-tag"></a>

## 닫을 수 있는 태그

닫을 수 있는 태그로 사용자는 태그를 닫거나 없앨 수 있다. 닫을 수 있는 태그는 흔히 검색 컴포넌트와 함께 써서 페이지나 페이지 구역 안의 키워드를 검색하거나 거른다.

닫을 수 있는 태그는 항목에 적용하고 나중에 필요하면 없앨 수 있는 사용자 생성 라벨로도 쓸 수 있다. 사용자가 닫거나 없앨 수 있으므로, 항상 계속 남아 있어야 하는 목적이면 닫을 수 있는 태그를 쓰지 않는다.

![제품 UI 맥락 속 닫을 수 있는 태그](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-dismissable.png)

_제품 UI 맥락 속 닫을 수 있는 태그_

<a id="selectable-tag"></a>

## 선택 가능한 태그

선택 가능한 태그로 사용자는 태그를 선택하거나 선택 해제할 수 있다. 태그만을 선택 방법으로 쓰는 폼, 결정을 내려 대화를 진행하는 대화, 페이지나 컴포넌트 안의 콘텐츠를 거르는 선택으로 쓸 수 있다.

폼 전체가 일관되게 태그를 선택 스타일로 쓰면, 선택 가능한 태그가 전통적인 폼 컴포넌트의 대안이 될 수 있는 경우가 있다. 선택 가능한 태그는 다중 선택이나 단일 선택 사용 사례에 쓸 수 있다. 선택된 태그와 선택 안 된 태그의 차이가 눈에 띄도록 이 태그는 항상 고대비를 유지해야 한다.

![제품 UI 맥락 속 선택 가능한 태그](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-selectable.png)

_제품 UI 맥락 속 선택 가능한 태그_

![권장: 그룹의 태그는 몇 줄로 줄바꿈한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-selectable-wrap-do.png)

권장: 권장: 그룹의 태그는 몇 줄로 줄바꿈한다.

![비권장: 그룹의 태그를 다섯 줄보다 많이 줄바꿈하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-selectable-wrap-dont.png)

비권장: 비권장: 그룹의 태그를 다섯 줄보다 많이 줄바꿈하지 않는다.

<a id="operational-tag"></a>

## 조작형 태그

조작형 태그로 사용자는 팝오버나 브레드크럼 세부 화면에 펼친 모든 태그를 더 포괄적으로 볼 수 있다. 완전히 다른 페이지로 보내거나 현재 경험에서 별도 탭을 여는 링크로 태그를 쓰지 않는다.

![제품 UI 맥락 속 조작형 태그](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-operational.png)

_제품 UI 맥락 속 조작형 태그_

<a id="modifiers"></a>

## 수정 옵션

<a id="decorative-icons"></a>

### 장식 아이콘

장식 아이콘은 태그 제목 앞에 온다. 장식 아이콘은 선택 사항이며 흔히 태그 제목을 시각적으로 보완하는 데 쓴다. 간격이 좁은 small 태그 크기에는 장식 아이콘을 쓰지 않기를 권장한다. 일부 아이콘 모양과 테두리 있는 태그 사이에 시각적 긴장이 생길 수 있기 때문이다.

![장식 아이콘이 있는 태그](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-decorative-icons.png)

_장식 아이콘이 있는 태그_

<a id="tag-colors"></a>

### 태그 색상

읽기 전용, 닫을 수 있는, 조작형 태그에는 여러 색이 있으며, [컴포넌트 토큰](../../foundations/color/tokens.md#component-tokens)으로 IBM Design Language [색상 팔레트](../../foundations/color/overview.md)의 값을 쓴다. 서로 다른 범주나 라벨을 나타내도록 여러 색을 쓰기를 권장한다. 선택 가능한 태그는 이 색을 쓸 수 없고 대신 [핵심 토큰](../../foundations/color/tokens.md#core-tokens)을 쓴다.

![컴포넌트 색상 토큰을 쓰는 읽기 전용 태그와 핵심 색상 토큰을 쓰는 선택 가능한 태그](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-colors.png)

_컴포넌트 색상 토큰을 쓰는 읽기 전용 태그와 핵심 색상 토큰을 쓰는 선택 가능한 태그_

<a id="ai-presence"></a>

## AI 존재 표시

태그에는 컴포넌트에 AI가 있을 때 AI 라벨을 넣는 수정 옵션이 있다. AI 변형은 일반 버전과 똑같이 작동하며 인라인 AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다. 대화형 AI 라벨을 쓸 수 있는 태그 변형은 읽기 전용 태그와 닫을 수 있는 태그뿐이다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

![읽기 전용 AI 태그(위), 닫을 수 있는 태그(아래)](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-ai-presence.png)

_읽기 전용 AI 태그(위), 닫을 수 있는 태그(아래)_
