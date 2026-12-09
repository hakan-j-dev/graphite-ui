# Loading — 로딩 / 사용 지침 (guidelines)

- 원문: [loading / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/loading/guidelines)
- 원문 갱신일: 2026-09-28
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

로딩 표시는 데이터를 가져오거나 느린 계산을 할 때 쓰며, 과정이 진행 중임을 사용자에게 알린다.

<a id="overview"></a>

## 개요

로딩 컴포넌트는 과정이나 행동이 진행 중임을 시각적 피드백으로 알린다. 시스템이 뒤에서 작동하고 있다는 신호를 주어 기다리는 동안 사용자의 기대를 맞춘다. 맥락에 따라 전체 페이지를 덮는 층으로 쓰거나 특정 구역이나 UI 요소 안에 둘 수 있다. 예상 대기 시간이 3초를 넘으면 로딩 표시를 쓴다.

![UI 안의 로딩 컴포넌트 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/png)

_UI 안의 로딩 컴포넌트 예시_

<a id="when-to-use"></a>

### 사용할 때

- 데이터를 가져오거나 느린 계산을 할 때 요청을 처리하고 있음을 나타내는 데 쓴다.
- 사용자가 데이터를 제출하거나 저장한 뒤처럼 전체 페이지나 주요 구역을 처리할 때 쓴다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 콘텐츠를 점진적으로 보여 줄 때는 로딩 표시를 쓰지 않는다. 더 나은 경험을 위해 스켈레톤 상태를 쓴다.
- 진행하려면 사용자 상호작용이 필요하면 로딩 표시를 쓰지 않는다. [툴팁](../tooltip/guidelines.md), [진행 표시기](../progress-indicator/guidelines.md), [알림](../notification/guidelines.md) 같은 대안을 쓴다.
- 전체 화면 로딩에는 더 매끄러운 경험을 위해 로딩 표시보다 스켈레톤 상태가 낫다.
- 여러 로딩 표시를 동시에 쓰지 않는다. 사용자가 압도될 수 있다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

**Large**

![large 로딩 컴포넌트 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-usage-anatomy-large-1.png)

**Small**

![small 로딩 컴포넌트 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-usage-anatomy-small.png)

1. **로딩 표시:** 과정이 진행 중임을 나타내는 원형 애니메이션 아이콘이다. 로딩 상태의 주된 시각 단서다.

<a id="sizing"></a>

### 크기 지정

로딩 컴포넌트 크기는 **large**와 **small** 두 가지다. 기본 크기는 large다.

![로딩 컴포넌트의 large·small 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-usage-sizing-1.png)

_로딩 컴포넌트의 large·small 크기_

<a id="large-size"></a>

#### Large 크기

large 로딩 표시는 전체 화면을 덮는 상황에서 로딩을 보여 주는 데 가장 흔히 쓴다. 페이지 안의 구역, [모달](../modal/guidelines.md#loading), 개별 [타일](../tile/guidelines.md)에도 나타날 수 있다. 보통 large 로딩 표시 뒤에 배경 덮개를 두어 사용자가 로딩 중인 요소와 상호작용하지 못하게 한다.

![UI 안의 large 로딩 컴포넌트 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-usage-size-large.gif)

_UI 안의 large 로딩 컴포넌트 예시_

<a id="small-size"></a>

#### Small 크기

small 로딩 표시는 특정 UI 요소 안의 맥락적·국소적 로딩, 특히 인라인 로딩 상황에 가장 알맞다. 빠르게 끝나는 작업에 잘 맞으며, [버튼](../button/guidelines.md#loading) 같은 실행 요소 안이나 가까이에 두어 과정이 진행 중임을 나타낼 수 있다. 흔한 예로 버튼 클릭 뒤 저장, 파일 업로드, 라벨 글 옆에 표시를 두어 로딩 상태를 알리는 경우가 있다. 자세한 안내는 인라인 로딩 컴포넌트의 [사용법](../inline-loading/guidelines.md) 탭을 참고한다.

![UI 안의 small 로딩 컴포넌트 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-error.gif)

_UI 안의 small 로딩 컴포넌트 예시_

<a id="placement"></a>

### 배치

<a id="large-loading-placement"></a>

#### Large 로딩 배치

large 로딩 표시는 흔히 전체 화면과 컴포넌트 수준의 로딩 상황에 쓴다. 전체 화면 로딩에서는 표시를 화면 가운데에 두고 반투명 덮개를 적용하여 전체 화면이 비활성 상태임을 알린다.

![덮개가 있는 전체 화면 로딩에서 large 로딩 표시의 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-usage-placement-large-full-screen.png)

모달, 타일, 사이드 패널 같은 컴포넌트 안에서 쓸 때는 그 공간의 가운데에 표시를 두고, 덮개로 로딩 중인 콘텐츠와의 상호작용을 막는다.

![덮개가 있는 컴포넌트 수준 로딩에서 large 로딩 표시의 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-usage-placement-large-component-level.png)

<a id="small-loading-placement"></a>

#### Small 로딩 배치

small 로딩 표시는 버튼이나 좁은 콘텐츠 영역 같은 요소 안의 인라인·국소 로딩에 알맞다. 덮개 없이 관련 행동과 한 줄에 또는 바로 옆에 나타나야 한다. 로딩 상태 동안 “Cancel” 같은 관련 행동 버튼은 일시적으로 비활성화한다. 인라인 로딩에 관한 자세한 내용은 인라인 로딩 컴포넌트의 [사용법](../inline-loading/guidelines.md) 탭을 참고한다.

![인라인 로딩에서 small 로딩 표시의 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-usage-placement-small-inline.png)

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

로딩 표시에 선택 사항인 라벨을 짝지어 로딩 상태 동안 맥락을 더할 수 있다.

large 로딩 표시에서는 표시 아래에 “Loading data…” 같은 짧은 상태 메시지를 더하면 사용자의 기대를 맞추는 데 도움이 된다. 라벨 글은 컴포넌트에 기본으로 포함되지 않지만 필요하면 넣도록 맞춤 설정할 수 있다.

![라벨 글이 있는 large 로딩 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-usage-content-large.png)

_라벨 글이 있는 large 로딩 표시 예시_

small 로딩 표시, 특히 인라인으로 쓸 때는 콘텐츠를 간결하게 하고 관련 행동 가까이에 둔다. 자세한 안내는 인라인 로딩 컴포넌트의 [콘텐츠](../inline-loading/guidelines.md#content) 절을 참고한다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

로딩 컴포넌트에는 **비진행**과 **진행** 두 상태가 있다. 이 컴포넌트의 여러 상태에 관한 자세한 시각 정보는 [사양](specifications.md) 탭을 참고한다.

| 상태             | 사용할 때                                                            |
| ---------------- | -------------------------------------------------------------------- |
| 비진행(inactive) | 비진행 로딩 상태는 불러오는 데이터가 없을 때이며 시각적 표시가 없다. |
| 누름             | 진행(active) 로딩 상태는 행동이 아직 진행 중임을 나타낸다.           |

<a id="interactions"></a>

### 상호작용

large 로딩 표시에서는 페이지나 컴포넌트 위에 반투명 덮개를 적용하여 모든 상호작용을 막는다. 이 상태에서 사용자는 어떤 요소와도 상호작용할 수 없어야 한다. 덮개는 화면을 일시적으로 쓸 수 없음을 나타낸다.

인라인 로딩 상황의 small 로딩 표시에서는 로딩이 진행되는 동안 버튼 같은 대화형 요소를 일시적으로 비활성화한다. 그러면 행동이 되풀이되지 않고 사용자 경험이 매끄럽다. 자세한 안내는 인라인 로딩 컴포넌트의 [상호작용](../inline-loading/guidelines.md#interactions) 절을 참고한다.

<a id="related"></a>

## 관련 컴포넌트

컴포넌트

- [버튼](../button/guidelines.md)
- [파일 업로더](../file-uploader/guidelines.md)
- [인라인 로딩](../inline-loading/guidelines.md)
- [Modal](../modal/guidelines.md)
- [알림](../notification/guidelines.md)
- [진행 표시기](../progress-indicator/guidelines.md)
- [Tile](../tile/guidelines.md)

패턴

- [폼](../../patterns/forms.md)
- [로딩](../../patterns/loading.md)
