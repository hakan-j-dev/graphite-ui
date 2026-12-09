# Content switcher — 콘텐츠 전환기 / 사용 지침 (guidelines)

- 원문: [content-switcher / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher/guidelines)
- 원문 갱신일: 2026-09-11
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

콘텐츠 전환기로 사용자는 화면의 같은 공간에서 둘 이상의 콘텐츠 구역 사이를 전환할 수 있다.

<a id="overview"></a>

## 개요

콘텐츠 전환기로 사용자는 비슷하거나 관련된 콘텐츠의 다른 보기 사이를 전환할 수 있다. 한 번에 콘텐츠 구역 하나만 보여 준다.

![UI 안의 콘텐츠 전환기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-overview.png)

_UI 안의 콘텐츠 전환기 예시_

<a id="when-to-use"></a>

### 사용할 때

콘텐츠 전환기는 흔히 격자 보기와 표 보기처럼 다른 형식 사이를 전환하게 할 때 쓴다. 큰 콘텐츠 그룹을 좁히거나 관련 콘텐츠를 분류할 때도 자주 쓴다. 예를 들어 메시지 도구는 콘텐츠 전환기로 메시지를 "All", "Read", "Unread" 세 가지 보기로 나눌 수 있다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

<a id="distinct-content-areas"></a>

#### 별개의 콘텐츠 영역

하위 페이지처럼 별개의 콘텐츠 영역 사이를 이동할 때는 콘텐츠 전환기 대신 [탭](../tabs/guidelines.md)을 쓴다. 탭은 서류함의 칸막이를 은유한다. 두 칸에 같은 종이가 들어가지 않듯이, 정보 계층에서 탭의 역할은 콘텐츠를 나누는 것이다.

콘텐츠 전환기는 흔히 탭과 함께 쓰지만, 더 낮은 계층에서 그 탭 콘텐츠 안의 관련 콘텐츠를 분류한다.

<a id="binary-actions"></a>

#### 둘 중 하나를 고르는 행동

"yes/no"나 "on/off" 같은 둘 중 하나를 고르는 행동이나 선택에는 콘텐츠 전환기 대신 [토글](../toggle/guidelines.md)을 쓴다. 콘텐츠 전환기는 격자 보기와 목록 보기 전환처럼 두 가지 보기에는 쓸 수 있지만, 둘 중 하나를 고르는 입력 제어로는 쓰지 않는다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![콘텐츠 전환기의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-anatomy.png)

1. **선택된 콘텐츠 탭:** 한 번에 콘텐츠 탭 하나만 선택할 수 있으며, 항상 하나가 선택되어 있어야 한다.
2. **콘텐츠 탭:** 각 콘텐츠 보기의 선택 가능한 컨테이너다.
3. **라벨 글:** 콘텐츠 보기를 설명하는 글이나 아이콘이다.
4. **콘텐츠 보기:** 컴포넌트로 구성될 수 있는 영역이며 보통 콘텐츠 전환기 바로 아래에 있다. 선택에 따라 보기가 바뀐다.

<a id="sizing"></a>

### 크기 지정

<a id="height"></a>

#### 높이

콘텐츠 전환기의 높이 크기는 세 가지다. small(32px), medium(40px), large(48px)이다. 레이아웃의 밀도나 전환기의 중요도에 가장 알맞은 크기를 고른다.

**기본**

![기본 콘텐츠 전환기의 높이 선택지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-sizing-text.png)

**아이콘**

![아이콘 콘텐츠 전환기의 높이 선택지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-sizing-icon.png)

<a id="text-width"></a>

#### 글 너비

그룹의 각 콘텐츠 탭은 너비가 같아야 한다. 라벨 글이 가장 긴 콘텐츠 탭은 라벨 오른쪽에 최소 16px 간격이 있어야 한다.

![권장: 콘텐츠 탭 너비는 가장 긴 라벨 글을 기준으로 정한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-sizing-do-1.png)

권장: 권장: 콘텐츠 탭 너비는 가장 긴 라벨 글을 기준으로 정한다.

![비권장: 콘텐츠 탭마다 다른 너비를 쓰지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-sizing-dont-1.png)

비권장: 비권장: 콘텐츠 탭마다 다른 너비를 쓰지 않는다.

<a id="icon-width"></a>

#### 아이콘 너비

그룹의 각 콘텐츠 탭은 같은 고정 너비여야 한다. 콘텐츠 탭 컨테이너를 다른 비율로 늘리지 않는다.

![권장: 높이와 너비가 항상 같도록 고정 너비 컨테이너를 유지한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-sizing-width-do-1.png)

권장: 권장: 높이와 너비가 항상 같도록 고정 너비 컨테이너를 유지한다.

![비권장: 컨테이너 크기를 서로 다르게 하거나 너비를 늘려 높이와 달라지게 하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-sizing-width-dont-1.png)

비권장: 비권장: 컨테이너 크기를 서로 다르게 하거나 너비를 늘려 높이와 달라지게 하지 않는다.

<a id="alignment"></a>

### 정렬

콘텐츠 전환기는 그리드 열에 맞추거나 거터에 걸쳐 글자 정렬을 만들 수 있다. 레이아웃과 계층 단서로 가장 알맞은 정렬을 정한다. 좁은 공간에서는 콘텐츠 전환기를 가장자리에 맞붙이지 않고 컨테이너 안의 다른 콘텐츠와 왼쪽 정렬한다.

![권장: 전환기를 페이지의 다른 콘텐츠와 세로로 정렬한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-alignment-do-1.png)

권장: 권장: 전환기를 페이지의 다른 콘텐츠와 세로로 정렬한다.

![비권장: 전환기를 컨테이너 가장자리에 맞붙이지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-alignment-dont-1.png)

비권장: 비권장: 전환기를 컨테이너 가장자리에 맞붙이지 않는다.

<a id="aligning-to-the-content"></a>

#### 콘텐츠에 맞춘 정렬

콘텐츠가 너비를 정할 때는 라벨 글이 가장 긴 콘텐츠 탭의 라벨 오른쪽에 16px 간격을 두고, 다른 모든 탭의 너비를 그 가장 넓은 탭에 맞춘다.

![콘텐츠가 너비를 정하는 콘텐츠 전환기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-alignment-content-1.png)

_콘텐츠가 너비를 정하는 전환기의 글이 그리드에 맞지 않는 예시_

<a id="aligning-to-the-grid"></a>

#### 그리드에 맞춘 정렬

그리드에 맞춘 너비에서는 콘텐츠 전환기가 정해진 열 수를 차지하며 각 탭의 크기가 같다. 배치에 따라 첫 탭이나 첫 탭의 라벨을 사용하는 첫 열에 맞추고, 그룹의 마지막 탭은 항상 열의 가장자리에서 끝난다. 사이의 탭은 그에 따라 배치되며 그리드에 맞을 수도 맞지 않을 수도 있지만 항상 같은 너비다.

![콘텐츠 전환기의 글이 그리드에 맞는 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-alignment-grid-1.png)

_그리드에 맞춘 전환기의 글이 그리드에 맞는 예시_

<a id="placement"></a>

### 배치

전환기가 제어하는 구역의 계층을 분명히 하도록 콘텐츠 전환기를 콘텐츠 영역 위에 둔다. 콘텐츠 영역의 왼쪽이나 오른쪽에 맞출 수 있지만 콘텐츠 공간의 가운데에 두지 않는다.

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="label-text"></a>

#### 라벨 글

- 간결하고 구체적으로 쓰며 라벨 글은 두세 단어로 제한한다.
- 라벨 글은 사용자가 볼 보기와 그 보기에 담긴 콘텐츠를 전달해야 한다.
- 라벨 글은 가능한 한 짧은 명사나 명사구여야 한다.
- 라벨 글을 행동이나 행동 버튼으로 오해할 수 있는 긴 문자열로 쓰지 않는다.

![권장: 라벨은 명사나 명사구로 쓴다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-content-do-1.png)

권장: 권장: 라벨은 명사나 명사구로 쓴다

![비권장: 라벨을 행동으로 쓰지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-content-dont-1.png)

비권장: 비권장: 라벨을 행동으로 쓰지 않는다

<a id="overflow-content"></a>

### 넘치는 콘텐츠

콘텐츠 탭의 라벨 글이 너무 길면 줄임표를 넣고 브라우저 기본 툴팁으로 전체 문자열을 보여 준다. 라벨이 너무 길어 제어 탭 안에 맞지 않으면 아이콘 수정 옵션을 고려한다.

![콘텐츠 전환기 라벨 글 줄임](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-content-overflow-1.png)

_콘텐츠 전환기 라벨 글 줄임_

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

콘텐츠 전환기에는 선택 안 됨과 선택됨의 두 가지 주 활성 상태가 있다. 다른 상호작용 상태는 마우스 올림, 포커스, 비활성이다. 상태는 [사양 탭](specifications.md)에서 자세히 알아본다.

| 상태          | 사용할 때                                                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| _선택 안 됨_  | 첫 콘텐츠 탭이 자동으로 선택될 때                                                                                                                 |
| _선택됨_      | 첫 탭 다음의 콘텐츠 탭이 선택되지 않았을 때                                                                                                       |
| _마우스 올림_ | 사용자가 선택되지 않은 콘텐츠 탭 위에 커서를 올렸을 때                                                                                            |
| _포커스_      | 사용자가 오른쪽·왼쪽 화살표를 누르거나 콘텐츠 탭을 클릭하면 포커스를 받는다. 사용자가 목표 콘텐츠 탭으로 이동했음을 나타낸다.                     |
| _비활성_      | 사용자가 콘텐츠 전환기 전체나 콘텐츠 탭과 상호작용할 수 없을 때. 콘텐츠 전환기 전체나 콘텐츠 탭이 일시적으로 비활성이거나 사용할 수 없을 수 있다. |

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 콘텐츠 탭을 클릭하여 콘텐츠 전환기 탭을 실행하고 탭 사이를 이동할 수 있다.

<a id="keyboard"></a>

#### 키보드

사용자는 `Tab`을 눌러 콘텐츠 전환기로 들어간 뒤 `Left`나 `Right` 화살표를 눌러 콘텐츠 전환기 탭 사이를 이동할 수 있다. 포커스를 받은 콘텐츠 탭이 자동으로 선택되게 하거나, 선택되지 않은 콘텐츠 탭의 포커스만 탭 사이에서 옮기게 할 수 있다. 추가 키보드 상호작용은 [접근성 탭](accessibility.md)을 참고한다.

<a id="responsive-behavior"></a>

### 반응형 동작

아이콘 콘텐츠 전환기는 작아서 화면 공간을 많이 차지하지 않으므로 여러 화면 크기에서 잘 작동한다. 필요하면 아이콘 콘텐츠 전환기를 콘텐츠 전환기의 반응형 대체물로 쓸 수도 있다.

![콘텐츠 전환기의 반응형 동작 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-responsive.gif)

_작은 화면 크기에서 글 콘텐츠 전환기가 아이콘 콘텐츠 전환기로 바뀌는 예시_

<a id="default-selection"></a>

### 기본 선택

기본 화면은 보통 탭 하나, 대개 첫 탭을 미리 선택한다. 한 번에 콘텐츠 탭 하나만 선택할 수 있고 그 콘텐츠를 보여 준다. 사용자가 새 항목을 고르면 이전 탭은 자동으로 선택 해제되고 새 항목이 선택된다. 전환기의 첫 콘텐츠 탭은 사용 방식에 따라 정하고 일관되게 기본 선택으로 둔다.

<a id="clickable-areas"></a>

### 클릭 영역

콘텐츠 탭은 컨테이너 안 어디든 클릭할 수 있다.

![클릭 영역을 표시한 글·아이콘 콘텐츠 전환기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-behaviors-clickable-areas-1.png)

_클릭 영역을 표시한 글·아이콘 콘텐츠 전환기_

<a id="modifiers"></a>

## 수정 옵션

<a id="high-and-low-contrast"></a>

### 고대비와 저대비

콘텐츠 전환기의 기본 스타일은 고대비다. Carbon은 저대비 스타일도 지원한다. 고대비 콘텐츠 전환기는 페이지 맨 위나 페이지 헤더처럼 페이지 계층의 높은 곳에 두기에 가장 알맞다. 확실하지 않으면 고대비 스타일을 쓴다.

![고대비 콘텐츠 전환기(위), 저대비 콘텐츠 전환기(아래)](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-modifiers-low-high-contrast-1.png)

_고대비 콘텐츠 전환기(위), 저대비 콘텐츠 전환기(아래)_

카드, 모달, Primary·Secondary 버튼 가까이처럼 시각적 방해를 줄여야 하는 곳에서는 저대비 콘텐츠 전환기를 쓸 수 있다.

![UI 안의 저대비 콘텐츠 전환기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-modifiers-low-high-contrast-ui-1.png)

_UI 안의 저대비 콘텐츠 전환기 예시_

<a id="content-switcher-with-icons"></a>

### 아이콘이 있는 콘텐츠 전환기

라벨 글 대신 아이콘으로 비슷하거나 관련된 콘텐츠의 다른 보기를 나타낸다. 아이콘 콘텐츠 전환기는 공간이 부족하거나 아이콘으로 구역을 충분히 설명할 수 있을 때 흔히 쓴다(예: 목록 보기와 카드 보기).

![아이콘이 있는 콘텐츠 전환기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-modifiers-with-icons-1.png)

![권장: 콘텐츠 전환기 구역은 아이콘이나 글 중 하나로 일관되게 쓴다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-modifiers-with-icons-do-1.png)

권장: 권장: 콘텐츠 전환기 구역은 아이콘이나 글 중 하나로 일관되게 쓴다

![비권장: 콘텐츠 전환기 구역에 아이콘과 글을 섞지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-usage-modifiers-with-icons-dont-1.png)

비권장: 비권장: 콘텐츠 전환기 구역에 아이콘과 글을 섞지 않는다

<a id="related"></a>

## 관련 컴포넌트

<a id="tabs"></a>

### 탭

탭은 관련 콘텐츠를 정리한다. 사용자가 같은 맥락에 나타나는 정보 그룹 사이를 이동하게 한다. 자세한 안내는 Carbon의 [탭](../tabs/guidelines.md)을 참고한다.

<a id="toggle"></a>

### 토글

토글은 가능한 두 상태 사이를 빠르게 전환할 때 쓴다. 흔히 "on/off" 스위치로 쓴다. 자세한 안내는 Carbon의 [토글](../toggle/guidelines.md)을 참고한다.
