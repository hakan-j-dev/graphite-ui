# Toggle — 토글 / 사용 지침 (guidelines)

- 원문: [toggle / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/toggle/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

토글로 사용자는 두 상태 사이를 빠르게 전환할 수 있으며, 흔히 켜기·끄기 설정과 제어에 쓴다.

<a id="overview"></a>

## 개요

토글은 가능한 두 상태 사이를 빠르게 전환하는 데 쓰는 제어 요소다. 토글은 사용자가 “스위치를 켜는” 즉시 일어나는 둘 중 하나를 고르는 행동에만 쓴다. 흔히 “on/off” 스위치로 쓴다.

![UI 안의 토글 컴포넌트 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle_usage_overview.png)

_UI 안의 토글 컴포넌트 예시_

<a id="when-to-use"></a>

### 사용할 때

- 시스템이나 페이지 설정에 영향을 주는 단일 옵션을 켜고 끌 때
- 바로 적용할 수 있는 설정이나 기본 설정에 알맞다.
- 추가 확인 없이 변경을 되돌릴 수 있는 행동에 권장한다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 파일 삭제처럼 즉각적인 피드백이나 확인이 필요한 행동에는 토글을 쓰지 않는다.
- 선택지가 둘보다 많으면 토글을 쓰지 않는다. 대신 [드롭다운](../dropdown/guidelines.md#overview), [라디오 버튼](../radio-button/guidelines.md#overview), [체크박스](../checkbox/guidelines.md#overview)를 쓴다.
- 본질적으로 둘 중 하나가 아니거나 즉시 적용되지 않는 설정에는 토글을 쓰지 않는다. 대신 체크박스 같은 다른 UI 컴포넌트를 [버튼](../button/guidelines.md#overview)과 함께 쓴다.

<a id="variants"></a>

### 변형

| 변형                         | 목적                                                                                                                 |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [기본 토글](#default-toggle) | 토글 상태 글 외에 라벨 글도 지정해야 하면 기본 토글을 쓴다. 기본 토글은 폼이나 전체 정보 페이지 안에 나타난다.       |
| [작은 토글](#small-toggle)   | 라벨이나 상태 글을 지정할 필요가 없으면 작은 토글을 쓴다. 작은 토글은 크기가 더 작으며 다른 컴포넌트와 한 줄에 쓴다. |

<a id="feature-flags"></a>

### 기능 플래그

토글에 라벨 간격을 조정하는 [기능 플래그](https://carbondesignsystem.com/components/overview/feature-flags/)가 추가되었다. 이 플래그는 기능이 아니라 시각적 모양을 바꾼다. 코드별 기능 플래그 정보는 [코드](https://www.carbondesignsystem.com/building-blocks/core/components/toggle/code#documentation) 탭을 참고한다. 현재 토글은 지원 중단되지 않지만, 앞으로 제품에는 기능 플래그 토글을 쓰기를 권장한다. 다음 주요 릴리스(v12)가 나오면 이 기능 플래그가 컴포넌트의 기본 버전이 된다.

다음은 토글에 적용한 기능 플래그 변경 사항이다.

- 다른 컴포넌트의 라벨 간격과 일관되도록 토글 라벨과 컨테이너 사이의 간격이 16px에서 8px로 바뀌었다.
- 이 변경은 기본 토글과 작은 토글 모두에 적용된다.

**플래그 켬**

![기능 플래그를 켠 토글](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-usage-feature-flag-enabled.png)

**플래그 끔**

![플래그를 끈 토글](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-usage-feature-flag-disabled.png)

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

기본 토글과 작은 토글 모두 라벨 글, 토글 버튼, 상태 글로 구성된다. 기본 토글은 컴포넌트 라벨과 상태 글을 반드시 보여 줘야 하지만, 작은 토글에서는 두 요소가 모두 선택 사항이다. 작은 토글은 라벨과 상태 글이 없어도 접근성이 유지되도록 “켜짐” 상태에서 체크 표시를 보여 준다.

![기본 토글과 작은 토글 변형의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-usage-anatomy.png)

_기본 토글과 작은 토글 변형의 구조_

1. 기본 토글
   A. 라벨 글<br>B. 토글<br>C. 상태 글

2. 작은 토글
   A. 라벨 글(선택)<br>B. 토글<br>C. 상태 글(선택) <br>D. 체크 표시(켜짐 상태)

<a id="sizing"></a>

### 크기 지정

토글 컴포넌트 크기는 두 가지다. **기본**과 **작은**이다.

![토글 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-usage-sizes.png)

_토글 크기_

<a id="content"></a>

## 콘텐츠

<a id="label-text"></a>

### 라벨 글

토글에는 추가 맥락을 주고 상태를 분명히 하는 라벨 글이 함께 있어야 한다. 하지만 작은 토글에서 라벨 글은 선택 사항이다.

<a id="state-text"></a>

### 상태 글

상태 글로 토글의 둘 중 하나를 고르는 행동을 설명하여 행동을 분명히 한다. 세 단어 이하여야 하며 토글 옆에 보인다. 작은 토글에서 상태 글은 선택 사항이다.

<a id="language"></a>

### 언어

행동과 영향을 받는 대상의 상태를 설명할 때는 동사보다 형용사를 쓴다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

기본 토글과 작은 토글에는 두 가지 주 상태가 있다. **켜짐**과 **꺼짐**이다. 다른 상호작용 상태는 **포커스**, **비활성**, **읽기 전용**, **스켈레톤**이다. 토글 상태에 관한 자세한 내용은 [스타일](specifications.md) 탭을 참고한다.

| 상태      | 사용할 때                                                                                                                                                                                                             |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 켜짐      | 사용자가 클릭하거나 화살표 키로 컴포넌트를 켤 때                                                                                                                                                                      |
| 꺼짐      | 사용자가 클릭하거나 화살표 키로 컴포넌트를 끌 때                                                                                                                                                                      |
| 포커스    | 사용자가 탭을 누르거나 토글을 클릭하면 포커스를 받아, 사용자가 컴포넌트로 이동했음을 나타낸다.                                                                                                                        |
| 비활성    | 권한, 의존 관계, 선행 조건 때문에 사용자가 토글과 상호작용할 수 없을 때. 비활성 상태는 컴포넌트에서 대화형 기능을 완전히 없앤다. 이 스타일은 WCAG 대비 준수 대상이 아니다.                                            |
| 읽기 전용 | 사용자가 컴포넌트를 검토할 수 있지만 수정할 수 없을 때. 이 상태는 비활성 상태처럼 모든 대화형 기능을 제거하지만, 여전히 포커스를 받을 수 있고, 화면 낭독기로 접근할 수 있으며, 읽기 쉽도록 시각 대비 기준을 통과한다. |
| 스켈레톤  | 첫 페이지 로딩 때 토글이 아직 다 불러와지지 않았음을 나타내는 데 쓴다.                                                                                                                                                |

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

토글 컴포넌트는 `Click`으로 실행되며 “켜짐”과 “꺼짐” 상태 사이를 바꾼다. 선택되었을 때 보이는 포커스 상태도 있어 접근성을 보장한다.

<a id="keyboard"></a>

#### 키보드

키보드 탐색에서 사용자는 `Tab` 키로 토글에 포커스를 줄 수 있으며, 키보드 사용자에게 시각적 피드백을 준다. `Enter`나 `Space`를 누르면 토글 상태가 “켜짐”과 “꺼짐” 사이에서 바뀐다.

<a id="clickable-areas"></a>

### 클릭 영역

토글 컴포넌트에는 클릭 영역이 두 곳 있다. 토글 스위치 자체와 연결된 라벨이다. 사용자는 어느 영역을 클릭해도 토글 상태를 바꿀 수 있다.

![기본 토글과 작은 토글의 클릭 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-usage-clickable-areas.png)

_기본 토글과 작은 토글의 클릭 영역_

<a id="default-toggle"></a>

## 기본 토글

기본 토글은 작은 토글보다 크다. 흔히 폼에서 쓰며 공간 제약이 없는 전체 정보 페이지 안에 나타날 수 있다. 기본 토글은 보이는 라벨과 상태 글을 반드시 보여 줘야 한다.

기본 토글에는 사용할 수 있는 [기능 플래그](https://carbondesignsystem.com/components/overview/feature-flags/)가 있다.

**플래그 켬**

![기능 플래그를 켠 기본 토글을 쓰는 대시보드 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-usage-default-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 기본 토글을 쓰는 대시보드 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-usage-default-flag-disabled.png)

<a id="small-toggle"></a>

## 작은 토글

작은 토글은 흔히 좁은 공간에서 쓰며 다른 컴포넌트나 콘텐츠와 한 줄에 나타난다. 작은 토글에서 라벨과 상태 글은 선택 사항이다.

작은 토글에는 사용할 수 있는 [기능 플래그](https://carbondesignsystem.com/components/overview/feature-flags/)가 있다.

**플래그 켬**

![기능 플래그를 켠 UI 안의 작은 토글 컴포넌트 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-usage-small-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 UI 안의 작은 토글 컴포넌트 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-usage-small-flag-disabled.png)

기본 토글과 달리 작은 토글은 크기가 더 작고 켜짐 상태에서 체크 표시를 보여 준다. 그래서 보이는 라벨이나 상태 글 없이도 토글의 접근성이 유지된다. 예를 들어 [데이터 표](../data-table/guidelines.md) 행 안에서 쓴다.

![보이는 라벨이나 상태 글이 없는 맥락 속 작은 토글 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-usage-small.png)

_보이는 라벨이나 상태 글이 없는 맥락 속 작은 토글 예시_
