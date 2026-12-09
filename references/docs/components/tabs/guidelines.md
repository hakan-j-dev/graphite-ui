# Tabs — 탭 / 사용 지침 (guidelines)

- 원문: [tabs / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/tabs/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

탭은 관련 콘텐츠를 정리하는 데 쓴다. 사용자가 같은 맥락에 나타나는 정보 그룹 사이를 이동하게 한다.

<a id="overview"></a>

## 개요

탭은 서로 다르지만 관련된 콘텐츠를 묶어, 사용자가 페이지를 떠나지 않고 화면 사이를 이동하게 한다. 탭은 전체 페이지 레이아웃이나 모달, 카드, 사이드 패널 같은 컴포넌트에서 쓸 수 있다.

![탭 사용 개요](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-6.png)

<a id="when-to-use"></a>

### 사용할 때

인지 부담을 줄이도록 탭으로 관련 정보를 여러 범주로 묶는다. 탭으로 폼, 설정, 대시보드 같은 콘텐츠를 정리하면 사용자가 작업을 마치려고 작업 흐름을 벗어나지 않아도 된다.

![탭을 쓸 때](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-2.png)

<a id="when-not-to-use"></a>

### 사용하지 않을 때

<a id="filtering-the-same-content"></a>

#### 같은 콘텐츠 거르기

같은 콘텐츠의 다른 형식 사이를 전환하거나 같은 콘텐츠를 거를 때는 대신 [콘텐츠 전환기](../content-switcher/guidelines.md)를 쓴다. 콘텐츠 전환기는 흔히 탭과 함께 쓰지만, 보통 더 낮은 계층에서 탭 콘텐츠 안의 관련 콘텐츠를 정리한다.

<a id="indicating-progress"></a>

#### 진행 나타내기

사용자가 단계별 선형 과정을 진행해야 하면 [진행 표시기](../progress-indicator/guidelines.md)를 쓴다. 탭은 정보를 계층적으로 정리하지만 콘텐츠를 설계하고 소비하는 방식은 유연하게 남긴다.

<a id="comparing-information"></a>

#### 정보 비교

사용자가 서로 다른 그룹의 정보를 비교해야 하면 탭을 쓰지 않는다. 작업을 마치려고 앞뒤로 계속 클릭해야 하기 때문이다.

<a id="variants"></a>

### 변형

| 변형                      | 목적                                                                                                                                                |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| [선형](#line-tabs)        | 컴포넌트 안에 중첩할 수도 있는 독립 탭이다. 흔히 컴포넌트 안에서, 또는 다른 컴포넌트와 연결되지 않고 전체 페이지를 레이아웃으로 쓰는 콘텐츠에 쓴다. |
| [포함형](#contained-tabs) | 강조된 탭이며 흔히 정해진 콘텐츠 영역에 쓴다.                                                                                                       |
| [세로형](#vertical-tabs)  | 콘텐츠를 둘러보도록 세로 방향으로 놓인 탭 목록이다.                                                                                                 |

![선형 탭(위), 포함형 탭(가운데), 세로형 탭(아래) 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-3.png)

_선형 탭(위), 포함형 탭(가운데), 세로형 탭(아래) 예시_

<a id="formatting"></a>

## 형식

탭 컴포넌트는 선택됨과 선택 안 됨의 두 영역으로 구성된다. 기본적으로 탭 하나는 항상 선택되어 있다. 닫을 수 없는 탭 그룹에는 항상 탭이 최소 두 개, 닫을 수 있는 탭 그룹에는 최소 한 개 있다. 아이콘은 선택 사항이다.

<a id="anatomy-of-line-tabs"></a>

### 선형 탭의 구조

![선형 탭의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-4.png)

1. **선형 탭** — A. 라벨 C. 표시 D. 스크롤 버튼
2. **아이콘 전용 선형 탭** — C. 표시 E. 아이콘
3. **아이콘이 있는 선형 탭** — A. 라벨 C. 표시 E. 아이콘 F. 탭 패널

<a id="anatomy-of-contained-tabs"></a>

### 포함형 탭의 구조

![포함형 탭의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-5.png)

1. **포함형 탭** — A. 라벨 C. 표시 D. 스크롤 버튼
2. **아이콘 전용 포함형 탭** — C. 표시 E. 아이콘
3. **아이콘과 보조 라벨이 있는 포함형 탭** — A. 라벨 B. 보조 라벨(선택) C. 표시 E. 아이콘(선택) F. 탭 패널

<a id="anatomy-of-vertical-tabs"></a>

### 세로형 탭의 구조

![세로형 탭의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-20.png)

**세로형 탭** — A. 라벨 C. 표시 F. 탭 패널 G. 탭 목록 확장 배경

<a id="sizing"></a>

### 크기 지정

<a id="line-tabs"></a>

#### 선형 탭

글이 있는 선형 탭의 높이 크기는 두 가지다. small과 medium이다. 아이콘 전용 선형 탭에는 large 크기가 하나 더 있다.

| 크기   | 높이(px/rem) | 사용 사례                                                                                                     |
| ------ | ------------ | ------------------------------------------------------------------------------------------------------------- |
| Small  | 32 / 2       | 사이드 패널, 대화 상자, 조밀한 화면 같은 압축된 레이아웃에서 쓴다.                                            |
| Medium | 40 / 2.5     | 대부분의 화면에 쓰는 기본 크기다. 읽기 쉬움과 터치 대상 크기 사이의 균형을 준다.                              |
| Large  | 48 / 3       | 아이콘 전용 탭에 접근 가능한 터치 대상을 주고 페이지의 다른 large 크기 컴포넌트와 시각적 균형을 맞출 때 쓴다. |

![글이 있는 선형 탭 크기: small과 medium](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-line-sizing-text.png)

_글이 있는 선형 탭 크기: small과 medium_

![아이콘 전용 선형 탭 크기: small, medium, large](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-line-sizing-icon.png)

_아이콘 전용 선형 탭 크기: small, medium, large_

<a id="contained-tabs"></a>

#### 포함형 탭

글이 있는 포함형 탭의 높이 크기는 세 가지다. small, medium, large이다. 아이콘 전용 포함형 탭도 크기가 같다.

| 크기   | 높이(px/rem) | 사용 사례                                                                        |
| ------ | ------------ | -------------------------------------------------------------------------------- |
| Small  | 32 / 2       | 사이드 패널, 대화 상자, 조밀한 화면 같은 압축된 레이아웃에서 쓴다.               |
| Medium | 40 / 2.5     | 대부분의 화면에 쓰는 기본 크기다. 읽기 쉬움과 터치 대상 크기 사이의 균형을 준다. |
| Large  | 48 / 3       | 페이지에서 강조가 더 높은 탐색을 만들 때 쓴다.                                   |

![글이 있는 포함형 탭 크기: small, medium, large](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-contained-sizing-text.png)

_글이 있는 포함형 탭 크기: small, medium, large_

![아이콘 전용 포함형 탭 크기: small, medium, large](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-contained-sizing-icon.png)

_아이콘 전용 포함형 탭 크기: small, medium, large_

<a id="vertical-tabs"></a>

#### 세로형 탭

세로형 탭의 높이 크기는 네 가지다. small, medium, large, extra large이다.

| 크기        | 높이(px/rem) | 사용 사례                                                                                  |
| ----------- | ------------ | ------------------------------------------------------------------------------------------ |
| Small       | 32 / 2       | 공간이 제한된 압축 레이아웃에서 쓴다.                                                      |
| Medium      | 40 / 2.5     | small과 large 사이의 크기가 필요할 때, 또는 다른 컴포넌트 크기에 주로 medium을 쓸 때 쓴다. |
| Large       | 48 / 3       | 읽기 쉬움과 터치 대상 크기 사이의 균형이 필요할 때 쓴다.                                   |
| Extra large | 64 / 4       | 대부분의 화면과 강조가 높은 탐색 상황에 쓰는 기본 크기다.                                  |

![세로형 탭 크기: small, medium, large, extra large](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-vertical-sizing-1.png)

_세로형 탭 크기: small, medium, large, extra large_

<a id="alignment"></a>

### 정렬

탭의 너비 정렬은 두 가지다. 자동 너비와 그리드에 맞춘 너비다. 포함형 탭은 둘 다 쓸 수 있지만, 선형 탭은 항상 자동 너비 정렬을 써야 한다.

<a id="auto-width-alignment"></a>

#### 자동 너비 정렬

자동 너비 정렬은 선형 탭과 포함형 탭 모두의 기본 동작이다. 각 탭은 라벨 글자 수에 따라 크기가 다르지만 라벨 양쪽의 안쪽 여백은 일정하다. 기본으로 선택된 첫 라벨은 그리드에 맞춰야 한다. 탭이 끝나는 위치는 다르며 그리드에서 끝나지 않을 수 있다.

![자동 너비 정렬을 쓴 선형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-12.png)

_자동 너비 정렬을 쓴 선형 탭 예시_

<a id="grid-aware-width-alignment"></a>

#### 그리드에 맞춘 너비 정렬

기본 자동 너비 정렬 대신 포함형 탭은 그리드에 맞춘 정렬을 쓸 수 있다. 탭은 그룹으로 정해진 열 수를 차지하며 각 탭의 너비가 같다. 첫 탭의 라벨은 사용하는 첫 열에 맞추고, 그룹의 마지막 탭은 항상 열의 가장자리에서 끝난다. 사이의 탭은 그에 따라 배치되며 그리드에 맞을 수도 맞지 않을 수도 있지만 항상 같은 너비다.

[2x 그리드](../../foundations/2x-grid/overview.md)로 콘텐츠를 두 열 단위로 배치해 시각적 리듬을 만들고, 가능하면 탭 요소의 시작과 끝을 탭 아래 콘텐츠와 맞춘다. 브레이크포인트에 따라 세로형 탭은 16열 그리드에서 4열이나 2열을 차지하는 그리드 열에 맞추고, 8열이나 12열 너비가 될 수 있는 탭 패널과 연결된다. 브레이크포인트와 반응형 동작에 관한 자세한 내용은 [세로형 탭](#vertical-tabs)을 참고한다.

다음 경우에 그리드에 맞춘 포함형 탭을 쓴다.

- 탭이 네 개 이하일 때
- 라벨이 비좁지 않게 탭 목록이 2x 그리드에 쉽게 맞을 때
- 라벨이 짧고 간결할 때
- 페이지의 다른 요소를 탭 목록에 맞출 수 있을 때

![그리드에 맞춘 정렬을 쓴 포함형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-19.png)

_그리드에 맞춘 정렬을 쓴 포함형 탭 예시_

<a id="alignment-with-tab-labels"></a>

#### 탭 라벨에 맞춘 정렬

[버튼](../button/guidelines.md)처럼 탭의 정렬도 나타나는 위치와 다른 컴포넌트 안에 있는지에 따라 다르다. 일반적으로 선형 탭과 포함형 탭 모두 첫 라벨을 그리드와 아래 글에 맞춘다. 탭이 카드 같은 다른 컴포넌트 안에 있으면 컴포넌트 안에서 쓰는 그리드를 따르고 라벨을 컴포넌트 안의 글에 맞춘다. 세로형 탭 라벨도 그리드에 맞추므로 탭 목록의 모든 라벨이 같은 그리드 열에 맞는다.

![권장: 탭 라벨을 그리드에 맞춘다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-6-do.png)

권장: 권장: 탭 라벨을 그리드에 맞춘다

![비권장: 탭 컨테이너를 그리드에 맞추지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-6-dont.png)

비권장: 비권장: 탭 컨테이너를 그리드에 맞추지 않는다

<a id="alignment-within-a-component"></a>

#### 컴포넌트 안의 정렬

모달 같은 컴포넌트 안에서 선형 탭을 쓰면 첫 라벨은 항상 그 공간의 다른 콘텐츠에 맞춰야 한다. 포함형 탭을 쓰지 않는다. 컨테이너의 바깥 여백에 따라 필요하면 선형 탭의 가장자리를 공간 가장자리까지 늘릴 수도 있다. 마지막 탭 끝에서 콘텐츠 영역 가장자리까지 이어지는 선을 더해 계층을 분명히 하고 탭과 다른 콘텐츠의 균형을 맞출 수 있다.

![컴포넌트 안의 탭 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-9.png)

_컴포넌트 안의 탭 정렬_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="labels"></a>

#### 라벨

- 명확하고 구체적인 짧은 탭 라벨을 쓴다. 라벨은 한두 단어여야 훑어보기 쉽다. 세로형 탭에는 글자를 더 넣을 수 있지만, 잘림을 피하고 여러 언어의 라벨을 위한 공간을 남기도록 최대한 간결하게 쓴다.
- 글 라벨은 사용자가 볼 화면과 그 화면에 담긴 콘텐츠를 분명히 전달해야 한다.

<a id="secondary-labels"></a>

#### 보조 라벨

- 포함형 탭에는 의미를 분명히 하거나 사용자가 알맞게 고르도록 돕는 보조 라벨을 둘 수 있다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

선형 탭과 포함형 탭의 라벨은 가로 스크롤이 가능하므로 잘라 낼 필요가 없다. 탭 자체가 그에 따라 늘어나고 줄어든다. 하지만 세로형 탭 안의 라벨이 너무 길면 두 줄로 넘친 뒤 줄임표로 잘린다. 마우스로는 마우스 올림 때 브라우저 툴팁으로 전체 제목을 보여 준다. 키보드로는 포커스 때 툴팁으로 전체 제목을 보여 준다.

![마우스 올림 때 브라우저 툴팁으로 전체 제목을 보여 주고(왼쪽), 포커스 때 Carbon 툴팁으로 전체 제목을 보여 준다(오른쪽)](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-10.png)

_마우스 올림 때 브라우저 툴팁으로 전체 제목을 보여 주고(왼쪽), 포커스 때 Carbon 툴팁으로 전체 제목을 보여 준다(오른쪽)_

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="universal-behaviors"></a>

## 공통 동작

<a id="states"></a>

### 상태

탭에는 두 가지 주 상태가 있다. **선택됨**과 **선택 안 됨**이다. 다른 상호작용 상태는 **마우스 올림**, **포커스**, **비활성**이다. 기본 화면에서는 탭 하나가 미리 선택되어 있으며 보통 첫 탭이다. 한 번에 탭 하나만 선택할 수 있다. 사용자가 새 항목을 고르면 이전 탭은 자동으로 선택 해제된다. 사용자가 탭에서 다른 곳으로 이동해도 사용자가 바꿀 때까지 그 탭은 선택된 채로 남는다.

이 컴포넌트의 여러 상태에 관한 자세한 시각 정보는 [사양](specifications.md) 탭을 참고한다.

| 상태        | 사용할 때                                                                                                                                                                |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 선택됨      | 사용자가 클릭하거나 화살표 키로 탭을 실행할 때                                                                                                                           |
| 선택 안 됨  | 사용자가 다른 탭으로 이동하여 그 탭이 비활성일 때                                                                                                                        |
| 마우스 올림 | 사용자가 마우스 커서를 탭 위에 올려 상호작용하려 할 때                                                                                                                   |
| 포커스      | 사용자가 탭을 클릭하거나 키보드의 왼쪽·오른쪽 화살표로 이동하면 포커스를 받아, 사용자가 컴포넌트로 이동했음을 나타낸다.                                                  |
| 비활성      | 권한, 의존 관계, 선행 조건 때문에 사용자가 탭과 상호작용할 수 없을 때. 비활성 상태는 컴포넌트에서 대화형 기능을 완전히 없앤다. 이 스타일은 WCAG 대비 준수 대상이 아니다. |

<a id="scrollable"></a>

### 스크롤 가능

페이지에 들어갈 수 있는 것보다 탭이 더 많이 필요하거나 새 브라우저 크기에 맞춰야 하면 선형 탭과 포함형 탭은 스크롤 가능해야 한다. 왼쪽·오른쪽 화살표가 나타나 페이지 밖에 있을 수 있는 탭으로 사용자가 이동하도록 돕는다.

![선형 탭(위)과 포함형 탭(아래)의 스크롤 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-22.png)

_선형 탭(위)과 포함형 탭(아래)의 스크롤 예시_

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 컨테이너 영역 어디를 클릭해도 상태를 바꿀 수 있다.

<a id="keyboard"></a>

#### 키보드

기본으로 탭 하나가 선택되어 있어야 한다. 사용자는 오른쪽·왼쪽 화살표 키를 눌러 탭 사이를 이동할 수 있다. 추가 키보드 상호작용은 접근성 탭을 참고한다.

<a id="automatic-and-manual"></a>

#### 자동형과 수동형

자동형과 수동형 탭 목록은 탭 항목을 실행하는 방식이 다르다.

자동형 탭 목록에서는 포커스와 선택이 같이 움직인다. 사용자가 화살표로 탭에 이동하면 그 탭이 선택되고 탭 아래의 탭 패널이 자동으로 갱신된다. 탭 패널 콘텐츠를 빠르게 불러올 수 있어 사용자가 지연 없이 정보를 빠르게 훑고 결정할 수 있을 때 자동형 탭을 쓴다.

수동형 탭 목록에서는 사용자가 아래 탭 패널을 갱신하지 않고 화살표로 탭 항목 사이를 이동할 수 있다. 사용자가 화살표로 이동하면 선택된 탭은 선택된 채로 남고 포커스만 다음 탭으로 옮겨 간다. 포커스가 있는 탭을 선택하려면(그리고 탭 아래의 탭 패널을 갱신하려면) `Enter`나 `Space`를 누른다. 탭 패널의 정보를 불러오는 데 시간이 더 걸리면 수동형 탭을 쓴다. 그러면 키보드나 화면 낭독기 사용자가 콘텐츠 로딩을 기다리지 않고 탭 목록을 이동할 수 있다. 자동형과 수동형 탭 목록에 관한 자세한 내용은 접근성 탭의 [키보드 상호작용](accessibility.md#keyboard-interactions) 절을 참고한다.

추가 정보는 [접근성 탭](accessibility.md)을 참고한다.

<a id="responsive-behavior"></a>

### 반응형 동작

반응형 상황에서 가로 탭은 여러 줄로 줄바꿈하거나 위아래로 쌓지 않고 가로로 스크롤해야 한다. 세로형 탭은 세로로 고정된 구조이므로 가로로 스크롤하지 않고 항상 쌓인다.

<a id="breakpoints"></a>

#### 브레이크포인트

그리드에 맞춘 너비 정렬의 탭은 다음 반응형 규칙을 따른다.

- **Max, XLG, LG 브레이크포인트:** 그리드에 맞춘 탭을 여덟 개 이하로 쓴다.
- **MD, SM 브레이크포인트:** 작은 화면의 남는 공간을 줄이도록 그리드에 맞춘 탭이 자동 너비 정렬로 자동으로 바뀐다.

<a id="line-tabs"></a>

## 선형 탭

선형 탭은 컴포넌트 안에 중첩할 수도 있는 독립 탭이다. 모달이나 헤더 같은 컴포넌트 안에서 흔히 쓰지만, 다른 컴포넌트와 연결되지 않고 전체 페이지를 레이아웃으로 쓰는 큰 콘텐츠 영역에도 쓸 수 있다. 선형 탭은 매우 유연하며 배경이나 층 토큰 위에 둘 수 있어 여러 상황에서 쓰기 쉽다. 선택한 탭 아래의 콘텐츠 영역인 탭 패널을 구분하도록 탭 목록에서 패널 끝까지 이어지는 선을 쓸 수 있다. 이 선은 현재 Carbon 선형 탭 컴포넌트에 없으므로 원하면 팀이 직접 더해야 한다.

![선형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-13.png)

_선형 탭 예시_

<a id="contained-tabs"></a>

## 포함형 탭

포함형 탭은 하위 페이지 같은 정해진 콘텐츠 영역에 흔히 쓰는 강조된 탭이다. 포함형 탭은 항상 선택한 탭과 같은 층 토큰을 쓰는 탭 패널(배경 컨테이너)에 붙어 있다. 포함형 탭은 층 위에 있으므로 탭 콘텐츠가 배경과 대비되어 높은 시각 계층을 유지하는 경향이 있다. 반면 선형 탭은 콘텐츠에 더 쉽게 녹아드는 경향이 있다. 층 구성 모델 때문에 탭 안에서 쓰는 층에 주의하여, 특히 좁은 영역에서 콘텐츠가 시각적으로 너무 복잡해지지 않게 한다.

![포함형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-23.png)

_포함형 탭 예시_

<a id="vertical-tabs"></a>

## 세로형 탭

세로형 탭은 왼쪽에 세로로 정렬한 탭이며, 사용자가 정보를 위에서 아래로 훑어보게 한다. 이 세로 방향은 시작하기 패턴처럼 정보를 빠르게 둘러보고 접근하는 데 좋다. 세로형 탭을 [탐색](../ui-shell-left-panel/guidelines.md) 대신 쓰지 않는다.

탭을 바꿔도 탭 패널의 높이는 같게 유지하여 탭 밖의 콘텐츠가 같은 자리에 머물게 한다. 세로형 탭 목록과 패널 높이는 콘텐츠가 가장 많은 탭으로 정한다. 탭 패널 안에서 스크롤이 지나치지 않도록 콘텐츠를 너무 많이 넣지 않는다. 탭 패널이 허용하는 것보다 공간이 더 필요하면 전체 페이지 레이아웃을 쓸 수 있는 선형 탭이나 포함형 탭을 고려한다. 탭 목록과 탭 패널은 항상 같은 층에 있다. extra large와 large 브레이크포인트에서 세로형 탭 목록은 16열 그리드의 4열을 차지한다. medium 브레이크포인트에서는 2열을 차지한다. small 브레이크포인트에서 세로형 탭 목록은 스크롤되는 포함형 탭을 쓴다.

![시작하기 패턴 안의 세로형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-21.png)

_시작하기 패턴 안의 세로형 탭 예시_

<a id="modifiers"></a>

## 수정 옵션

<a id="tabs-with-icons"></a>

### 아이콘이 있는 탭

선형 탭과 포함형 탭 모두에 아이콘을 쓸 수 있다. 아이콘은 항상 탭 오른쪽에 붙으며 라벨의 위, 아래, 왼쪽에는 나타나지 않는다.

![아이콘이 있는 포함형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-15.png)

_아이콘이 있는 포함형 탭 예시_

<a id="icon-only-tabs"></a>

### 아이콘 전용 탭

선형 탭과 포함형 탭 모두에 아이콘 전용 탭을 쓸 수 있다. 아이콘은 쉽게 알아볼 수 있고 세계적으로 통용되어야 한다. 좁고 정해진 공간과 컴포넌트 안에서 가장 잘 작동한다. 의미를 분명히 하도록 마우스 올림과 포커스 때 항상 툴팁으로 아이콘 설명을 보여 준다.

![사이드 패널 안의 아이콘 전용 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-16.png)

_사이드 패널 안의 아이콘 전용 탭 예시_

<a id="icon-only-tab-width"></a>

#### 아이콘 전용 탭 너비

그룹의 각 탭은 높이와 너비가 같아야 한다.

![권장: 너비를 높이와 같게 유지한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-icon-only-width-do.png)

권장: 권장: 너비를 높이와 같게 유지한다.

![비권장: 너비를 높이보다 넓게 하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-icon-only-width-dont.png)

비권장: 비권장: 너비를 높이보다 넓게 하지 않는다.

<a id="secondary-labels"></a>

### 보조 라벨

그리드에 맞춘 포함형 탭에는 보조 라벨을 둘 수 있다. 선형 탭, 자동 너비 포함형 탭, 세로형 탭에는 보조 라벨을 쓰지 않는다.

![보조 라벨과 아이콘이 있는 포함형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-24.png)

_보조 라벨과 아이콘이 있는 포함형 탭 예시_

<a id="dismissible-tabs"></a>

### 닫을 수 있는 탭

닫을 수 있는 탭으로 사용자는 탭을 닫아 집중되고 관련 있는 경험을 얻을 수 있다. 사용자는 필요에 따라 포함형 탭이나 선형 탭을 더하거나 없앨 수 있으며, 전체 레이아웃이나 구조를 크게 바꾸지 않고 앞으로의 콘텐츠 추가나 수정을 수용한다.

![버튼으로 탭을 더하는 UI 안의 닫을 수 있는 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-25.png)

_닫을 수 있는 선형 탭(위)과 닫을 수 있는 포함형 탭(아래) 예시_

<a id="when-to-use"></a>

#### 사용할 때

- 사용자가 여러 구역이나 모듈을 만들어야 하는 복잡한 화면에서 유연성과 확장성을 주려면 닫을 수 있는 탭을 쓴다.
- 사용자가 만들거나 고른 콘텐츠에 닫을 수 있는 탭을 쓴다.
- 특정 데이터 집합이나 검색 결과에 집중할 때 쓴다.

<a id="when-not-to-use"></a>

#### 사용하지 않을 때

- 탭에 자주 쓰거나 중요한 정보가 있으면 쓰지 않는다.
- 탐색으로 쓰지 않는다.

<a id="dismissible-tabs-with-icons"></a>

#### 아이콘이 있는 닫을 수 있는 탭

Carbon은 닫을 수 있는 탭 안에 아이콘을 넣는 옵션을 제공한다. 모든 탭에 아이콘이 있을 때만 닫을 수 있는 탭 안에 아이콘을 쓴다. 아이콘이 없는 닫을 수 있는 탭과 아이콘이 있는 닫을 수 있는 탭을 섞지 않는다.

<a id="dismissing-a-tab"></a>

#### 탭 닫기

탭을 닫을 때 탭 안의 정보에 더 이상 접근할 수 없거나 되찾기 어려워지면 인라인 경고나 모달을 쓸 수 있다. 경고, 특히 모달은 방해가 매우 크므로 닫기가 오류, 의도하지 않은 삭제, 저장하지 않은 변경을 일으킬 때만 쓴다.

<a id="triggering-a-new-tab"></a>

#### 새 탭 열기

새 탭을 여는 방법은 여러 가지다. 트리거 버튼은 사용 사례에 따라 모양과 크기를 시각적으로 바꿀 수 있다. 추가 행동이 새 탭 항목과 연결되도록 트리거를 새 탭 가까이에 둔다. 탭 순서는 사용 사례에 따라 오름차순이나 내림차순일 수 있지만 순차적이고 논리적인 순서를 유지한다.

모든 탭을 닫을 수 있으면, 탭이 모두 사라진 뒤에도 사용자가 새 탭을 여는 방법을 알게 한다. 컨테이너나 자리 표시 탭 같은 시각 단서를 주어, 트리거 버튼이 사용자가 기대하는 자리에 새 탭을 만든다는 것을 분명히 알게 한다.

![버튼으로 탭을 더하는 UI 안의 닫을 수 있는 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-usage-25.png)

_버튼으로 탭을 더하는 UI 안의 닫을 수 있는 탭 예시_

<a id="related"></a>

## 관련 컴포넌트

<a id="content-switcher-versus-tabs"></a>

### 콘텐츠 전환기와 탭

[콘텐츠 전환기](../content-switcher/guidelines.md)로 사용자는 비슷하거나 관련된 콘텐츠의 다른 보기를 비교하고 전환할 수 있다. 탭으로 묶은 콘텐츠는 같은 큰 맥락의 일부이지만 콘텐츠가 겹치지 않는다.

<a id="progress-indicator-versus-tabs"></a>

### 진행 표시기와 탭

[진행 표시기](../progress-indicator/guidelines.md)의 콘텐츠는 논리적인 순서로 진행하며, 다음 단계를 보여 주어 사용자가 작업을 마치도록 안내한다. 탭은 사용자가 이동할 수 있는 그룹으로 콘텐츠를 정리하며 단계형 작업을 지원하지 않는다.
