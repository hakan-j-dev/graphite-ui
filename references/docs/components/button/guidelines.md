# Button — 버튼 / 사용 지침 (guidelines)

- 원문: [button / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- 원문 갱신일: 2026-10-15
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

버튼은 행동을 시작할 때 사용한다. 버튼 라벨은 사용자가 버튼과 상호작용하면 어떤 행동이 일어나는지 나타낸다.

> **참고:** 여기서 다루는 예시 일부에는 유동형(전체 너비) 버튼과 걸침 버튼이 있다. 이 버튼들은 제품에 사용할 수 없다. 이 지침은 해당 주제에 대한 현재의 이해를 반영하며, 향후 Carbon 버전에서 공개하려고 작업 중이다.

<a id="overview"></a>

## 개요

버튼은 행동을 실행하는 클릭 가능한 요소다. 버튼은 사용자에게 행동 유도를 전달하고, 사용자가 여러 방식으로 페이지와 상호작용하게 한다. 버튼 라벨은 사용자가 버튼과 상호작용하면 어떤 행동이 일어나는지 나타낸다.

<a id="when-to-use"></a>

### 사용할 때

사용자가 할 수 있는 행동을 전달하고 사용자가 페이지와 상호작용하게 할 때 버튼을 사용한다. 각 페이지에는 주 버튼이 하나만 있어야 한다. 나머지 행동 유도는 강조가 더 낮은 버튼으로 나타낸다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

버튼을 탐색 요소로 사용하지 않는다. 사용자를 새 페이지로 이동시키는 행동이면 [링크](../link/guidelines.md)를 사용한다.

<a id="variants"></a>

### 변형

각 버튼 변형에는 고유한 기능이 있고, 그 디자인은 사용자에게 기능을 알린다. 그래서 올바른 행동을 전달하려면 여러 제품에서 변형을 일관되게 구현하는 것이 매우 중요하다.

| 변형                           | 목적                                                                                                                                                                                                                                                |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Primary](#primary-button)     | 페이지의 주된 행동 유도에 사용한다. Primary 버튼은 화면마다 한 번만 나타나야 한다(애플리케이션 헤더, 모달 대화 상자, 사이드 패널은 제외한다).                                                                                                       |
| [Secondary](#secondary-button) | 각 페이지의 보조 행동에 사용한다. Secondary 버튼은 Primary 버튼과 함께일 때만 사용할 수 있다. 짝을 이룰 때 Secondary 버튼은 “Cancel”이나 “Back” 같은 부정적 행동을 맡는다. Secondary 버튼을 단독으로 쓰거나 긍정적 행동에 쓰지 않는다.              |
| [Tertiary](#tertiary-button)   | 덜 눈에 띄고 때로 독립적인 행동에 사용한다. Tertiary 버튼은 단독으로 쓰거나, 행동 유도가 여러 개일 때 Primary 버튼과 짝지어 쓸 수 있다. 주된 최종 행동을 맡는 Primary 버튼이 있는 페이지에서 하위 작업에도 쓸 수 있다.                              |
| [Ghost](#ghost-button)         | 가장 덜 두드러지는 행동에 사용한다. 흔히 Primary 버튼과 함께 쓴다. 진행 흐름 같은 상황에서는 Ghost 버튼을 Primary·Secondary 버튼 묶음과 짝지을 수 있다. 이때 Primary 버튼은 다음으로 진행, Secondary 버튼은 “Back”, Ghost 버튼은 “Cancel”을 맡는다. |
| [Danger](#danger-button)       | 사용자 데이터에 파괴적인 영향을 줄 수 있는 행동(예: 삭제, 제거)에 사용한다. Danger 버튼에는 primary, tertiary, ghost 세 가지 스타일이 있다.                                                                                                         |

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

버튼 라벨은 사용자가 상호작용할 때 수행되는 행동을 전달한다. 라벨이 없는 아이콘 전용 버튼에서는 아이콘이 버튼의 기능을 정확하게 나타내야 한다.

Carbon 버튼에서 라벨은 항상 왼쪽 정렬이며 가운데 정렬이 아니다. 라벨이 있는 버튼의 아이콘은 오른쪽 정렬이다. 아이콘 전용 버튼에서는 아이콘이 가운데에 있다.

![버튼 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_2-1.png)

_버튼의 구조_

1. 버튼
   A. 라벨<br>B. 컨테이너<br>C. 아이콘(선택)

2. Tertiary 버튼
   A. 라벨<br>B. 컨테이너<br>C. 아이콘(선택)

3. Ghost 버튼
   A. 라벨<br>B. 아이콘(선택)

4. 아이콘 버튼
   A. 컨테이너<br>B. 아이콘

<a id="button-sizes"></a>

### 버튼 크기

버튼 크기는 일곱 가지다. **extra small, small, medium, large(productive), large(expressive), extra large, 2XL**이다. 아래 표는 크기별 사용 사례를 설명한다. 버튼 높이는 사양 탭의 [크기](specifications.md#size)를 참고한다.

버튼 그룹에서 서로 다른 버튼 크기를 섞지 않기를 권장한다.

| 버튼 크기          | 사용 사례                                                                                                             |
| ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Extra small        | 세로 공간이 부족하거나 레이아웃이 좁은 영역에서 사용한다.                                                             |
| Small              | 32px small 크기 입력 필드와 짝지을 때 사용한다.                                                                       |
| Medium             | 40px medium 크기 입력 필드와 짝지을 때 사용한다.                                                                      |
| Large (productive) | 소프트웨어 제품에서 가장 흔한 버튼 크기다. 14px 본문과 짝을 이룬다.                                                   |
| Large (expressive) | 이 버튼 안의 더 큰 expressive 글자 크기는 16px 본문과 짝지을 때 균형을 준다. IBM.com 팀이 웹사이트 배너에서 사용한다. |
| Extra large        | 모달, 사이드 패널, 좁은 tearsheet처럼 큰 컴포넌트의 가장자리까지 버튼이 닿을 때 사용한다.                             |
| 2XL                | 큰 tearsheet처럼 전체 화면 컴포넌트의 가장자리까지 버튼이 닿을 때 사용한다.                                           |

![버튼 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_3-1.png)

_사용 사례에 따른 버튼 크기_

<a id="emphasis"></a>

### 강조

버튼을 반드시 이름이 뜻하는 순서대로 쓸 필요는 없다. Secondary 버튼은 Primary 버튼보다 채도가 낮아 시각적으로 덜 두드러지지만 여전히 색조가 무겁다. 일부 도구 막대, 데이터 목록, 대시보드처럼 레이아웃에 행동이 여러 개 필요하면 강조가 낮은 버튼(tertiary나 ghost)이 더 나을 수 있다.

가장 중요한 것은 UI의 버튼 사이에 시각적 계층을 만드는 것이다. 아래 모범 사례를 기억한다.

<a id="a-single-high-emphasis-button"></a>

#### 강조가 높은 버튼 하나

일반적으로 레이아웃에는 강조가 높은 버튼이 하나만 있어야 한다. 그래야 다른 버튼이 계층에서 덜 중요하다는 것이 분명해진다. 강조가 높은 버튼이 가장 많은 주의를 끈다.

<a id="multiple-button-emphasis"></a>

#### 여러 버튼의 강조

강조가 높은 버튼에 덜 중요한 행동을 하는 중간·낮은 강조 버튼을 함께 둘 수 있다. 서로 관련된 행동 유도만 한 그룹으로 묶는다.

![버튼 그룹에 강조가 높은 버튼과 중간인 버튼을 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_8-1.png)

권장: 버튼 그룹에 강조가 높은 버튼과 중간인 버튼을 사용한다.

![버튼 그룹에 강조가 높은 버튼 두 개를 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_9-1.png)

비권장: 버튼 그룹에 강조가 높은 버튼 두 개를 사용하지 않는다.

<a id="alignment"></a>

### 정렬

정렬은 버튼이 창, 컨테이너, 레이아웃의 오른쪽에 붙는지 왼쪽에 붙는지를 말한다. 버튼은 다른 어떤 컴포넌트보다 특이하다. 정렬이 버튼이 나타나는 위치와 다른 컴포넌트 안에 있는지에 따라 달라진다.

일반적으로 전체 페이지 디자인에서는 Primary 버튼이 페이지 왼쪽에 있다. 브라우저 창이 크고 사용자가 스크롤하며 읽을 때는 사용자의 주의가 계속 머물던 곳에 Primary 버튼이 있는 것이 가장 좋다. 반면 사용자가 여러 단계나 대화 상자를 거쳐 진행하는 마법사에서는 주 행동이 전통적으로 오른쪽 아래에 있다. 알림, 검색 필드, 데이터 표 같은 컴포넌트 안의 버튼도 오른쪽 정렬이다.

어떤 경우에는 버튼 그룹이, 사이드 패널이나 작은 타일에서는 버튼 하나가 창이나 컨테이너의 전체 너비를 차지할 수 있다. 버튼이 다른 요소 안에 들어가는 대표적인 위치는 다음과 같다.

- 배너 행동 유도
- 대화 상자
- 마법사
- 폼
- 카드
- 도구 막대

![Primary 버튼의 맥락](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_10.png)

_여러 레이아웃에서 버튼의 정렬_

| 정렬        | 사용 사례                                                                                                                                                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 왼쪽 맞춤   | 배너 행동 유도, 페이지 안 폼, 타일 같은 컴포넌트 안의 버튼                                                                                                                                                                                                                                                            |
| 오른쪽 맞춤 | 인라인 알림, 인라인 필드 버튼과 데이터 표, 단계형 폼, 마법사, 버튼이 하나인 대화 상자                                                                                                                                                                                                                                 |
| 전체 너비   | 대화 상자, 사이드 패널, 작은 타일. 현재 Carbon은 [여기](https://github.com/carbon-design-system/carbon/blob/66c14c2d2631a868703073a6cfabf1fd03a0b9e7/packages/styles/scss/components/button/_mixins.scss#L56)에서 말한 재정의 없이 전체 너비 버튼을 코드로 구현하는 방법을 제공하지 않는다. 버튼 너비는 최대 320px다. |

<a id="fixed-width-button"></a>

#### 고정 너비 버튼

버튼 정렬은 버튼을 레이아웃에서 고정 요소로 다루는지 유동 요소로 다루는지와도 밀접하다. “고정”은 버튼 라벨 왼쪽에 16px, 오른쪽에 64px의 고정 안쪽 여백이 있다는 뜻이다. 버튼 라벨이 버튼 너비를 정한다. 자세한 내용은 [사양 탭](specifications.md)을 참고한다.

![레이아웃 안의 고정 너비 Primary 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_1-1.png)

_레이아웃 안의 고정 너비 Primary 버튼 예시_

<a id="hanging-versus-non-hanging-button-alignment"></a>

#### 걸침 정렬과 비걸침 정렬

걸침(hanging) 버튼 정렬은 버튼 라벨을 컨테이너가 아니라 그리드에 맞추는 것이다. 서로 직접 영향을 주는 컴포넌트와 버튼 사이의 구역을 묶을 때 이 정렬을 사용한다.

비걸침(non-hanging) 버튼 정렬은 버튼 컨테이너를 그리드에 맞추는 것이다. 이 규칙은 컨테이너가 보이는 버튼에 적용된다. Ghost 버튼과 Danger ghost 버튼처럼 기본 상태에서 컨테이너가 보이지 않는 버튼은 [Ghost 버튼](#ghost-button) 정렬을 참고한다.

![고정 너비 버튼의 걸침 정렬 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_2-1.png)

권장: 고정 너비 버튼의 걸침 정렬 예시

![고정 너비 버튼의 비걸침 정렬 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_3-1.png)

권장: 고정 너비 버튼의 비걸침 정렬 예시

<a id="fluid-width-button"></a>

#### 유동 너비 버튼

떠 있는 Primary, Secondary, Tertiary 버튼이 반응형 열 그리드에서 정한 열 수만큼 차지하여 유동 너비를 갖는 혼합 상황이 있다. 이를 “유동 너비 버튼”이라고 한다.

레이아웃에서는 고정 너비 기본 버튼보다 유동 너비 버튼이 언제나 낫다. 가능하면 버튼 컨테이너의 상대 위치를 반응형 레이아웃 그리드에 맞추고, 버튼 너비를 페이지의 다른 요소 너비와 맞춘다. 관련 버튼을 그룹으로 쓸 때는(tearsheet나 모달이 아니면 Ghost 버튼은 제외) 모두 같은 너비인 것이 이상적이다. 자세한 내용은 아래 버튼 그룹을 참고한다.

![레이아웃에서 카드 너비와 맞춘 유동 너비 Primary 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_4-1.png)

_레이아웃에서 카드 너비와 맞춘 유동 너비 Primary 버튼 예시_

<a id="button-groups"></a>

### 버튼 그룹

버튼 그룹은 관련 있는 버튼을 정렬하는 유용한 방법이다. 사용 방식과 중요도에 따라 버튼을 논리적으로 묶는다. 행동 유도가 너무 많으면 사용자가 압도되고 혼란스러우므로 피한다.

[강조 절](#emphasis)에서 말했듯이 버튼을 반드시 이름이 뜻하는 순서대로 쓸 필요는 없다. Primary 버튼과 함께 Secondary 버튼이나 Tertiary 버튼을 쓸 수 있다. 실제로 Secondary 버튼은 시각적 무게가 있으므로 행동 유도가 세 개보다 많은 레이아웃에서는 Tertiary나 Ghost 버튼을 권장한다.

![UI의 버튼 그룹 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_5-1.png)

_UI의 버튼 그룹 예시_

<a id="button-groups-versus-menu-buttons"></a>

#### 버튼 그룹과 메뉴 버튼

사용자가 고려해야 할 행동이 두세 개이면 버튼 그룹을 사용한다. 행동이 세 개보다 많으면 [메뉴 버튼](../menu-buttons/guidelines.md)으로 의미 있게 묶어 페이지에서 차지하는 공간을 줄인다. 또는 공통 행동이나 기능이 많이 필요한 화면이면 [도구 막대](#)를 고려한다.

![같은 데이터에 적용하는 의미 있는 행동은 메뉴 버튼으로 묶는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_6-1.png)

권장: 같은 데이터에 적용하는 의미 있는 행동은 메뉴 버튼으로 묶는다.

![같은 데이터에 적용하는 개별 버튼을 많이 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_7-1.png)

비권장: 같은 데이터에 적용하는 개별 버튼을 많이 사용하지 않는다.

<a id="button-width-in-button-groups"></a>

#### 버튼 그룹의 버튼 너비

관련 버튼을 그룹으로 쓸 때는(Ghost 버튼 제외) 모두 같은 너비여야 한다. 모든 버튼의 너비는 보통 가장 긴 버튼 라벨로 정한다.

_참고: 도구 막대와 일괄 작업 도구 막대에도 이 지침을 따르기를 권장한다._

![버튼 그룹의 버튼 너비 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_8-1.png)

_버튼 그룹의 버튼 너비 예시_

![버튼이 가장자리까지 닿지 않더라도 그룹의 모든 버튼에 같은 너비를 적용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_9-1.png)

권장: 버튼이 가장자리까지 닿지 않더라도 그룹의 모든 버튼에 같은 너비를 적용한다.

![그룹 안의 버튼 너비를 서로 다르게 하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_10-1.png)

비권장: 그룹 안의 버튼 너비를 서로 다르게 하지 않는다.

<a id="hanging-versus-non-hanging-fluid-width-button-group-alignment"></a>

#### 유동 너비 버튼 그룹의 걸침 정렬과 비걸침 정렬

두 가지 방법 중 하나로 할 수 있으며 둘 다 허용된다. 첫 번째 방법은 [좁은 거터 모드](../../foundations/2x-grid/guidelines.md#narrow-gutter-mode)를 사용하는 것이다. 이때 각 버튼을 열 그리드에 따로 배치한다.

_참고: Carbon 개발자가 좁은 거터 모드를 작업 중이다. 현재 왼쪽 걸침 버튼은 재정의로만 구현할 수 있다._

어떤 제품은 버튼을 거터에 걸치고 싶지 않지만 버튼 사이에 16px 거리를 두고 싶어 한다. 버튼 그룹을 그리드에서 두 개의 개별 요소가 아니라 하나의 객체로 다루면 같은 너비 버튼을 유지하면서 이를 구현할 수 있다. 각 버튼은 컨테이너의 50%를 차지하고, 버튼 사이에는 코드로 만든 16px 거터가 있다.

![버튼 그룹의 걸침 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_11-1.png)

권장: 버튼 그룹의 걸침 버튼 예시

![버튼 그룹을 그리드에서 하나의 요소로 다루어 거터 걸침 없이 두 버튼 사이에 16px 거터를 만든다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_12-1.png)

권장: 버튼 그룹을 그리드에서 하나의 요소로 다루어 거터 걸침 없이 두 버튼 사이에 16px 거터를 만든다.

<a id="fluid-button-groups"></a>

#### 유동 버튼 그룹

“유동”은 버튼이 컨테이너의 두 가장자리 이상에 닿아 더 큰 복합 컴포넌트의 일부가 된다는 뜻이다. 유동 버튼의 너비는 열이나 미니 단위가 아니라 컨테이너 너비의 백분율(흔히 50%)로 정한다.

페이지 레이아웃 안에서는 Primary, Secondary, Tertiary 변형이 유동 너비를 가질 수 있다. tearsheet나 모달처럼 더 좁은 공간에서는 Ghost 버튼도 그룹의 다른 버튼과 짝지을 때 유동 너비를 가질 수 있다. 또한 일반적으로 유동 버튼은 레이아웃이나 컨테이너에서 왼쪽 정렬하지 않는다. 오른쪽 정렬하거나 컨테이너 전체 너비를 차지한다.

![유동 입력 필드와 유동 버튼을 사용한 로그인 화면](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_11.png)

_유동 입력 필드와 유동 버튼을 사용한 로그인 화면_

![Ghost 버튼을 다른 유동 버튼과 짝지으면 마우스 올림 영역을 가장자리까지 넓힌다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_12.png)

권장: Ghost 버튼을 다른 유동 버튼과 짝지으면 마우스 올림 영역을 가장자리까지 넓힌다.

![유동 배치에 Tertiary 버튼을 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_13.png)

비권장: 유동 배치에 Tertiary 버튼을 사용하지 않는다.

<a id="fluid-button-border"></a>

#### 유동 버튼 테두리

모든 유동 버튼 사이에는 `$button-separator` 토큰을 쓰는 1px 테두리가 있다. 이 테두리는 두 대화형 UI 요소 사이에 3:1 구분을 더한다. 접근성을 높이기 위해 권장하는 기능이다. 자세한 내용은 [사양 탭](specifications.md)을 참고한다.

![유동 버튼 사이의 $button-separator 토큰 테두리 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_14.png)

_유동 버튼 사이의 $button-separator 토큰 테두리 예시_

<a id="horizontally-arranged-groups"></a>

#### 가로로 배치한 그룹

버튼을 여러 개 쓸 때 Primary 버튼의 위치는 위의 [정렬 지침](#alignment)을 따른다. 요약하면 전체 페이지 디자인에서 Primary 버튼은 왼쪽 정렬이며 Secondary·Tertiary 버튼의 왼쪽에 있다. 마법사와 대화 상자에서 Primary 버튼은 오른쪽 정렬이며 Secondary·Tertiary 버튼의 오른쪽에 있다.

> **참고:** 이 지침은 바뀌었다. 이전에는 버튼 그룹이 왼쪽 정렬일 때도 Primary 버튼을 Secondary 버튼 오른쪽에 두도록 권했다. 여러 팀과 이야기하고 추가 연구를 한 뒤 입장을 수정했다.

![맥락 속 버튼 그룹](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_23-1.png)

<a id="vertically-stacked-button-groups"></a>

#### 세로로 쌓은 버튼 그룹

일반적인 제품 첫 페이지에는 버튼이 나란히 있다. 하지만 좁은 열이나 때로 사이드 패널에서 공간을 아끼려고 세로 버튼 그룹도 제품에서 흔히 쓴다.

쌓은 버튼은 사이드 패널 가장자리까지 닿는 유동 버튼이 될 수도 있고, 사이드 패널 안에서 사방에 16px 간격을 둘 수도 있다. 16px 간격을 두면 세로로 쌓은 버튼 그룹에 Tertiary 버튼을 쓸 수 있다. 이 경우 Primary 버튼이 항상 위에 있고 Secondary나 Tertiary 버튼이 아래에 있다.

_참고: 쌓은 유동 버튼을 시험하려면 기존 코드를 재정의해야 한다._

![유동형과 기본형 쌓은 버튼 그룹 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_24-1.png)

<a id="button-group-combinations"></a>

#### 버튼 그룹 조합

제품의 사용 사례에 따라 버튼 그룹은 서로 다른 버튼 변형으로 구성될 수 있다. 다음 버튼 그룹 조합을 권장한다.

**Primary 버튼이 있는 버튼 그룹**

| 버튼 수 | 권장 조합                                                                                                                                                                       |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2       | Primary와 Secondary 버튼<br>Primary와 Tertiary 버튼<br>Primary와 Ghost 버튼<br>Primary와 Danger tertiary 버튼<br>Danger primary와 Secondary 버튼<br>Danger primary와 Ghost 버튼 |
| 3       | Primary, Secondary, Tertiary 버튼<br>Primary, Secondary, Ghost 버튼<br>Primary와 Secondary 버튼 2개<br>Primary와 Tertiary 버튼 2개<br>Primary, Tertiary, Danger tertiary        |

**Primary 버튼이 없는 버튼 그룹**

| 버튼 수 | 권장 조합                                                         |
| ------- | ----------------------------------------------------------------- |
| 2       | Tertiary 버튼 2개<br>Tertiary와 Ghost 버튼<br>Ghost 버튼 2개      |
| 3       | Tertiary 버튼 3개<br>Tertiary 버튼 2개와 Danger tertiary 버튼 1개 |

**피해야 할 버튼 그룹 조합**

제품의 사용 사례에 따라 버튼 그룹은 서로 다른 버튼 변형으로 구성될 수 있다. 다음 버튼 그룹 조합은 피하기를 권장한다.

![버튼 그룹에 강조가 높은 버튼 두 개를 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_9-1.png)

비권장: 버튼 그룹에 강조가 높은 버튼 두 개를 사용하지 않는다.

![버튼 그룹에 강조가 높은 버튼 두 개를 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_13-1.png)

비권장: 버튼 그룹에 강조가 높은 버튼 두 개를 사용하지 않는다.

![Primary가 아닌 버튼과 Secondary 버튼을 함께 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_16-1.png)

비권장: Primary가 아닌 버튼과 Secondary 버튼을 함께 사용하지 않는다.

![Tertiary 버튼과 Danger tertiary 버튼을 함께 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_18-1.png)

비권장: Tertiary 버튼과 Danger tertiary 버튼을 함께 사용하지 않는다.

![Primary 버튼과 Danger ghost 버튼을 함께 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_15-1.png)

비권장: Primary 버튼과 Danger ghost 버튼을 함께 사용하지 않는다.

![Tertiary 버튼과 Danger ghost 버튼을 함께 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_bg_17-1.png)

비권장: Tertiary 버튼과 Danger ghost 버튼을 함께 사용하지 않는다.

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="button-label"></a>

#### 버튼 라벨

버튼 라벨은 버튼에서 가장 중요한 요소다. 사용자가 상호작용할 때 수행될 행동을 전달하기 때문이다. 버튼은 명확하고 예측할 수 있어야 한다.

버튼 라벨은 버튼의 행동을 분명하게 나타내야 한다. 충분한 맥락을 주려면 버튼에 {동사} + {명사} 문구 공식을 사용한다. 단, “Done”, “Close”, “Cancel”, “Add”, “Delete” 같은 공통 행동은 예외다.

좁은 UI에서 버튼 길이가 문제가 되거나 번역에 나쁜 영향을 주는 상황에서는 이 규칙에 예외가 있다. 그래도 {동사} + {명사} 공식이 모범 사례다.

Carbon은 기본적으로 모든 버튼 라벨에 문장형 대소문자(sentence case)를 사용한다.

일관성을 위해 권장 행동 라벨 목록은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

![가능하면 버튼에 {동사} + {명사} 문구 공식을 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_26-1.png)

권장: 가능하면 버튼에 {동사} + {명사} 문구 공식을 사용한다.

![명사만으로 버튼 라벨을 만들지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_27-1.png)

비권장: 명사만으로 버튼 라벨을 만들지 않는다.

<a id="label-alignment"></a>

#### 라벨 정렬

![버튼이 넓어도 버튼 안의 라벨은 왼쪽 정렬한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_5-1.png)

권장: 버튼이 넓어도 버튼 안의 라벨은 왼쪽 정렬한다.

![버튼이 넓어도 버튼 안의 라벨을 가운데 정렬하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_6-1.png)

비권장: 버튼이 넓어도 버튼 안의 라벨을 가운데 정렬하지 않는다.

<a id="internationalization-rtl"></a>

#### 국제화(RTL)

오른쪽에서 왼쪽으로 쓰는(RTL) 언어에서는 버튼 전체를 가로로 뒤집는다. 라벨은 오른쪽 정렬, 아이콘은 왼쪽 정렬이 된다.

![RTL 적용 전후의 Primary 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-usage-RTL-1.png)

_RTL 적용 전후의 Primary 버튼_

<a id="overflow-content"></a>

### 넘치는 콘텐츠

버튼 라벨이 너무 길어 버튼의 사용 가능한 공간에 맞지 않으면 라벨을 둘째 줄로 줄바꿈한다. 버튼 라벨을 잘라 내지 않기를 권장한다.

위에서 말했듯이 버튼 라벨은 간결하게 유지하고 {동사} + {명사} 문구 공식을 따르는 것이 모범 사례다.

![콘텐츠가 넘치면 버튼 라벨을 둘째 줄로 줄바꿈한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_overflow_1-1.png)

권장: 콘텐츠가 넘치면 버튼 라벨을 둘째 줄로 줄바꿈한다.

![버튼 안 공간이 부족해도 버튼 라벨을 잘라 내지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_overflow_2-1.png)

비권장: 버튼 안 공간이 부족해도 버튼 라벨을 잘라 내지 않는다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="universal-behaviors"></a>

## 공통 동작

<a id="primary-button-focus"></a>

### Primary 버튼 포커스

Primary 버튼은 기본 행동이다. 대화 상자가 나타나면 보통 Primary 버튼이 포커스를 받는다. 폼에서 `Enter` 키로 실행할 수 없는 컴포넌트에 포커스가 있을 때 `Enter`를 누르면 Primary 버튼이 실행된다.

![대화 상자에 다른 실행 가능한 컴포넌트가 없으면 Primary 버튼이 기본 포커스를 받는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ub_focus-1.png)

_대화 상자에 다른 실행 가능한 컴포넌트가 없으면 Primary 버튼이 기본 포커스를 받는다._

<a id="states"></a>

### 상태

버튼의 기본 상태와 상호작용 상태는 버튼 [사양](specifications.md) 탭의 지침을 따른다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 버튼 컨테이너 안 어디를 클릭해도 버튼을 실행할 수 있다.

![버튼의 마우스 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ub_interaction-1.png)

_버튼의 마우스 상호작용_

<a id="keyboard"></a>

#### 키보드

버튼에 포커스가 있을 때 `Enter`나 `Space`를 누르면 버튼을 실행할 수 있다. 추가 키보드 상호작용은 [접근성 탭](accessibility.md)을 참고한다.

<a id="loading"></a>

### 로딩

버튼에는 행동이 진행 중이라는 시각적 피드백을 주는 [인라인 로딩](../inline-loading/guidelines.md)을 넣을 수 있다. 인라인 로딩이 진행되는 동안 버튼은 비활성화된다.

![버튼 안의 인라인 로딩](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-usage-ub-inline-loading.gif)

![버튼 안의 인라인 로딩](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ub_loading_2.png)

_버튼 안의 인라인 로딩_

<a id="primary-button"></a>

## Primary 버튼

Primary 버튼은 페이지의 주된 행동 유도에 사용한다. Primary 버튼은 화면마다 한 번만 나타나야 한다(유일한 예외는 주 행동이 있는 임시 흐름이다). Primary 버튼은 사용자가 집중하도록 돕고, 예상되는 다음 단계의 맥락을 준다.

![제품 UI 안의 Primary 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_primary_1-1.png)

_제품 UI 안의 Primary 버튼_

<a id="temporary-flows-with-primary-action"></a>

### 주 행동이 있는 임시 흐름

페이지에 Primary 버튼이 있는데, 페이지 콘텐츠와 상호작용하여 자체 Primary 버튼이 있는 다른 흐름이 시작될 때가 있다. 이때 일시적으로 페이지에 Primary 버튼이 두 개 있을 수 있다.

이 경우 사용자는 다른 흐름에 집중하려는 의도로 무언가를 실행한 것이다. 그래서 일시적으로 페이지에 Primary 버튼이 두 개 있어도 된다. 페이지에 주 행동이 두 개 있어도 되는 상황은 이것뿐이다.

![주 행동이 있는 데이터 표에서 자체 주 행동이 있는 사이드 패널을 연 임시 사용자 흐름](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_primary_2-1.png)

_주 행동이 있는 데이터 표에서 자체 주 행동이 있는 사이드 패널을 연 임시 사용자 흐름_

<a id="best-practices"></a>

### 모범 사례

<a id="not-every-page-needs-a-primary-button"></a>

#### 모든 페이지에 Primary 버튼이 필요하지는 않다

페이지의 주목적이 행동 실행이 아니라 다른 컴포넌트와 상호작용하거나 콘텐츠를 읽는 것일 때가 있다. 이 경우 보조 행동이나 경험에는 Tertiary와 Ghost 버튼을 사용한다.

![이 페이지의 주목적은 콘텐츠를 보여 주는 것이다. 필터링과 편집 같은 행동은 Tertiary와 Ghost 버튼으로 나타낸다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_primary_3-1.png)

_이 페이지의 주목적은 콘텐츠를 보여 주는 것이다. 필터링과 편집 같은 행동은 Tertiary와 Ghost 버튼으로 나타낸다._

<a id="secondary-button"></a>

## Secondary 버튼

[강조 절](#emphasis)에서 말했듯이 Secondary 버튼은 색조가 무겁지만 채도가 낮아 Primary 버튼보다 덜 두드러진다. 그래서 Secondary 버튼은 Primary 버튼과 함께 쓰도록 만들었다. 짝을 이룰 때 Secondary 버튼은 “Cancel”이나 “Back” 같은 부정적 행동을 실행한다.

![제품 UI 안의 Secondary 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_secondary_1.png)

_제품 UI 안의 Secondary 버튼_

Secondary 버튼은 단독으로 쓰거나 긍정적·주 행동에 쓰지 않는다. Secondary 버튼 사용법은 [버튼 그룹](#button-groups)을 참고한다.

![버튼 그룹에 강조가 높은 버튼과 중간인 버튼을 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_8-1.png)

권장: Secondary 버튼은 Primary 버튼과 함께 사용한다.

![Secondary 버튼을 단독으로 쓰거나 긍정적·주 행동에 쓰지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_secondary_3-1.png)

비권장: Secondary 버튼을 단독으로 쓰거나 긍정적·주 행동에 쓰지 않는다.

<a id="tertiary-button"></a>

## Tertiary 버튼

Tertiary 버튼은 Primary 버튼보다 덜 두드러지고 Ghost 버튼보다 조금 더 두드러진다. Tertiary 버튼은 단독으로도, 버튼 그룹의 일부로도 잘 작동한다.

![제품 UI 안의 Tertiary 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_tertiary_1.png)

_제품 UI 안의 Tertiary 버튼_

Tertiary 버튼은 페이지 콘텐츠와 정렬을 맞춘다. Tertiary 버튼의 사방에 항상 충분한 여백을 둔다. [유동 버튼 지침](#alignment)에서 말했듯이 Tertiary 버튼은 유동 배치에 쓰지 않는다.

![Tertiary 버튼을 나머지 콘텐츠와 정렬한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_tertiary_2-1.png)

권장: Tertiary 버튼을 나머지 콘텐츠와 정렬한다.

![유동 배치에 Tertiary 버튼을 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_tertiary_3-1.png)

비권장: 유동 배치에 Tertiary 버튼을 사용하지 않는다.

<a id="best-practices"></a>

### 모범 사례

<a id="tertiary-buttons-for-page-headers"></a>

#### 페이지 헤더의 Tertiary 버튼

페이지 헤더에 Primary 버튼을 쓰기는 어렵다. 헤더 아래 콘텐츠에 주 행동이 있거나 향후 릴리스에서 생길 가능성이 높기 때문이다. 페이지 헤더의 버튼은 Primary 스타일이 아니어도 맨 위라는 계층적 위치 때문에 매우 두드러진다. 그래서 페이지 헤더에는 Tertiary 버튼을 권장한다.

모든 탭에서 페이지 헤더의 버튼이 Primary여야 한다고 판단했다면, 헤더 아래 콘텐츠에 다른 주 행동이 없도록 한다.

![콘텐츠 구역에 Primary 버튼이 있으면 페이지 헤더에는 Tertiary 버튼을 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_tertiary_4-1.png)

권장: 콘텐츠 구역에 Primary 버튼이 있으면 페이지 헤더에는 Tertiary 버튼을 사용한다.

![페이지 헤더와 콘텐츠 구역 모두에 Primary 버튼을 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_tertiary_5-1.png)

비권장: 페이지 헤더와 콘텐츠 구역 모두에 Primary 버튼을 사용하지 않는다.

<a id="tertiary-buttons-in-button-groups"></a>

#### 버튼 그룹의 Tertiary 버튼

[버튼 그룹](#button-groups)에 Primary 하나와 중요도가 같은 다른 행동 두 개가 있으면 Tertiary 버튼을 고려한다.

![버튼 그룹에 사용한 Tertiary 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_tertiary_6.png)

_버튼 그룹에 사용한 Tertiary 버튼 예시_

<a id="tertiary-buttons-in-empty-states"></a>

#### 빈 상태의 Tertiary 버튼

주 행동이 이미 정해진 페이지에 나타나는 빈 상태에서는 새 작업 흐름을 시작하는 데 Tertiary 버튼이 가장 알맞다.

![빈 상태 콘텐츠와 함께 쓴 Tertiary 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_tertiary_7-1.png)

_빈 상태 콘텐츠와 함께 쓴 Tertiary 버튼 예시_

<a id="ghost-button"></a>

## Ghost 버튼

Ghost 버튼은 버튼 변형 가운데 가장 덜 두드러진다. Ghost 버튼은 더 은은하므로 보조 행동에 알맞다. 컨테이너에 딱 붙어 있거나 다른 요소와 가로로 묶일 때 가장 잘 작동한다.

![제품 UI 안의 Ghost 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ghost_1-1.png)

_제품 UI 안의 Ghost 버튼_

<a id="aligning-ghost-buttons"></a>

### Ghost 버튼 정렬

Ghost 버튼은 컨테이너의 모서리에 맞출 때 잘 작동한다. Ghost 버튼을 다른 콘텐츠와 세로로 정렬할 때 일반 규칙은 버튼 라벨을 페이지의 다른 글과 맞추는 것이다.

![Ghost 버튼 라벨을 나머지 콘텐츠와 정렬한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ghost_2-1.png)

권장: Ghost 버튼 라벨을 나머지 콘텐츠와 정렬한다.

![일부 정렬된 것처럼 보여도 Ghost 버튼의 가장자리를 나머지 콘텐츠와 정렬하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ghost_3-1.png)

비권장: 일부 정렬된 것처럼 보여도 Ghost 버튼의 가장자리를 나머지 콘텐츠와 정렬하지 않는다.

Ghost 버튼은 사이드 패널의 작은 보조 행동에 유용하다. 이때 Ghost 버튼 너비를 컨테이너 전체 너비로 늘리면 의도한 처리로 보인다. 컨테이너 전체 너비 정렬은 480px(medium) 이하 사이드 패널처럼 작은 컨테이너에서만 권장한다.

![Ghost 버튼을 사이드 패널 전체 너비로 늘린다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ghost_4-1.png)

권장: Ghost 버튼을 사이드 패널 전체 너비로 늘린다.

![Ghost 버튼을 사이드 패널 안에서 중간까지만 걸쳐 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ghost_5-1.png)

비권장: Ghost 버튼을 사이드 패널 안에서 중간까지만 걸쳐 두지 않는다.

Ghost 버튼은 페이지의 다른 컴포넌트와 가로로, 한 줄에 정렬할 수도 있다.

![컴포넌트와 가로로 한 줄에 정렬한 Ghost 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ghost_6-1.png)

_컴포넌트와 가로로 한 줄에 정렬한 Ghost 버튼 예시_

<a id="best-practices"></a>

### 모범 사례

<a id="ghost-buttons-for-data-table-actions"></a>

#### 데이터 표 행동의 Ghost 버튼

표 도구 막대의 버튼은 흔히 Primary 버튼으로 표시하지만 항상 그렇지는 않다. 페이지에 Primary 스타일이 필요한 다른 버튼이 있으면 Ghost 버튼을 대신 사용한다.

![페이지 헤더의 Primary 버튼과 충돌하지 않도록 Ghost 버튼으로 데이터 표의 주 행동을 나타낸다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ghost_7-1.png)

_페이지 헤더의 Primary 버튼과 충돌하지 않도록 Ghost 버튼으로 데이터 표의 주 행동을 나타낸다._

<a id="ghost-buttons-in-productive-cards"></a>

#### productive 카드의 Ghost 버튼

productive 카드가 여러 개인 대시보드에서는 Ghost 버튼이 Tertiary 버튼보다 주의를 덜 끌어 잘 작동한다. 컨테이너 안의 세로 배치에서 Ghost 버튼이 정렬되어 보이려면 컨테이너의 가장자리 두 곳 이상에 닿게 하기를 권장한다.

자세한 내용은 [카드 컴포넌트](#)를 참고한다.

![카드에 사용한 Ghost 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ghost_8-1.png)

_카드에 사용한 Ghost 버튼 예시_

<a id="ghost-button-used-as-a-cancel-action"></a>

#### 취소 행동으로 쓰는 Ghost 버튼

Ghost 버튼은 주의를 덜 끌므로 단계형 흐름의 취소 버튼으로 잘 작동한다. 사용자는 취소하려면 일부러 버튼을 찾아 클릭해야 한다. tearsheet에서는 버튼이 유동형이므로 Tertiary 버튼을 쓰기에 알맞지 않다.

![모달에 사용한 Ghost 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_ghost_9-1.png)

_모달에 사용한 Ghost 버튼 예시_

<a id="danger-button"></a>

## Danger 버튼

Danger 버튼은 “Delete”, “Remove”, “Stop”처럼 파괴적인 영향을 줄 수 있는 행동에 사용한다.

Danger 버튼에는 [primary](specifications.md#danger-primary-button-color), [tertiary](specifications.md#danger-tertiary-button-color), [ghost](specifications.md#danger-ghost-button-color) 세 가지 스타일이 있다. 어떤 Danger 버튼 스타일을 쓸지는 파괴적 행동에 얼마나 강조를 줄지에 달려 있다. 작업 흐름에서 필수이거나 주된 단계인 파괴적 행동에는 primary danger 버튼 스타일을 사용한다. 하지만 파괴적 행동이 사용자가 고를 수 있는 여러 행동 중 하나일 뿐이면 tertiary danger 버튼이나 ghost danger 버튼처럼 강조가 낮은 스타일이 더 알맞을 수 있다.

![제품 UI 안의 Danger 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_danger_primary-1.png)

_제품 UI 안의 Danger 버튼_

![강조가 낮은 파괴적 행동에는 tertiary danger 버튼을 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_danger_tertiary-1.png)

권장: 강조가 낮은 파괴적 행동에는 tertiary danger 버튼을 사용한다.

![강조가 낮은 파괴적 행동에는 ghost danger 버튼을 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_danger_ghost-1.png)

권장: 강조가 낮은 파괴적 행동에는 ghost danger 버튼을 사용한다.

<a id="modifiers"></a>

## 수정 옵션

<a id="button-with-icon"></a>

### 아이콘이 있는 버튼

라벨 옆에 아이콘을 두어 행동을 분명히 하고 버튼에 주의를 끌 수 있다. 하지만 아이콘은 아껴 쓴다. 너무 많이 쓰면 시각적 소음이 생기고 사용성이 떨어진다. UI의 한 부분에 아이콘이 있는 버튼을 썼다고 해서 다른 모든 버튼에 아이콘을 넣어야 하는 것은 아니다.

- 버튼 안에는 16px 아이콘을 쓴다. large expressive 버튼 안에는 20px 아이콘을 쓴다.
- 아이콘은 꽉 찬 모양과 비워 낸 세부로 구분한다.
- 아이콘은 항상 라벨 오른쪽에 둔다.
- 버튼에 쓰는 아이콘은 사용자가 하는 행동과 직접 관련되어야 한다.
- 아이콘은 버튼 안 라벨과 같은 색 값이어야 한다.

![아이콘은 버튼의 라벨 뒤 오른쪽에 둔다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_1-1.png)

권장: 아이콘은 버튼의 라벨 뒤 오른쪽에 둔다.

![아이콘을 버튼 라벨 왼쪽에 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_2-1.png)

비권장: 아이콘을 버튼 라벨 왼쪽에 두지 않는다.

![Ghost 버튼에서 라벨과 아이콘 사이에 8px 간격을 둔다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_3-1.png)

권장: Ghost 버튼에서 라벨과 아이콘 사이에 8px 간격을 둔다.

![Ghost 버튼에서 라벨과 아이콘 사이를 너무 넓게 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_4-1.png)

비권장: Ghost 버튼에서 라벨과 아이콘 사이를 너무 넓게 두지 않는다.

<a id="launch-icon"></a>

#### 실행(launch) 아이콘

사용자를 다른 탭으로 이동시키는 모든 행동 유도에는 launch 아이콘을 쓴다(새 탭의 콘텐츠가 같은 제품의 일부이든 완전히 별개의 웹 자원이든 같다). launch 아이콘이 필요한 버튼과 링크는 흔히 UI 왼쪽 탐색 영역, 사이드 패널, 카드, 모달에 있다. 버튼이나 링크 라벨과 주변 맥락으로 이동할 대상을 사용자에게 분명히 알린다.

콘텐츠 안내는 [콘텐츠](../../foundations/content/README.md)를 참고한다.

![버튼을 클릭하면 새 페이지가 열린다는 것을 아이콘으로 나타낸 Tertiary 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_7-1.png)

_버튼을 클릭하면 새 페이지가 열린다는 것을 아이콘으로 나타낸 Tertiary 버튼 예시_

<a id="be-consistent-with-icon-usage-for-buttons-in-a-button-group"></a>

#### 버튼 그룹 안에서 아이콘 사용을 일관되게 한다

버튼 그룹에 아이콘을 쓰는 것은 선택 사항이다. 일관성을 위해 버튼 그룹의 모든 버튼에 아이콘을 넣거나 모두 넣지 않기를 권장한다. 버튼 라벨에 아이콘을 짝지으면 행동을 시각적으로 설명하고 더 많은 주의를 끄는 장점이 있다. 하지만 그룹에 아이콘이 있는 버튼이 너무 많으면 UI에 원치 않는 소음이 생기고 단순한 경험이 지나치게 복잡해질 수 있다.

버튼 그룹에는 위 표에 나온 공통 행동이나, 특정 아이콘과 흔히 짝지어 연상되는 행동에만 아이콘을 쓴다.

![아이콘을 넣을 때 여러 버튼 그룹에서 일관된 방식을 따른다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_8-1.png)

권장: 아이콘을 넣을 때 여러 버튼 그룹에서 일관된 방식을 따른다.

![아이콘을 넣을 때 여러 버튼 그룹에서 일관된 방식을 따른다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_9-1.png)

권장: 아이콘을 넣을 때 여러 버튼 그룹에서 일관된 방식을 따른다.

![버튼 그룹의 일부 버튼에만 아이콘을 넣지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_10-1.png)

비권장: 버튼 그룹의 일부 버튼에만 아이콘을 넣지 않는다.

![버튼 그룹의 일부 버튼에만 아이콘을 넣지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_11-1.png)

비권장: 버튼 그룹의 일부 버튼에만 아이콘을 넣지 않는다.

<a id="use-the-default-variation-for-all-icons"></a>

#### 모든 아이콘에 기본 변형을 사용한다

Carbon 라이브러리에는 일부 아이콘의 채운(filled) 변형이 있다. 모든 아이콘에 이 변형이 있지는 않으므로 모든 아이콘에 기본 옵션을 쓰기를 권한다(유일한 예외는 상태 아이콘이며, 상태 아이콘에는 정해진 아이콘이 있다). 기본 아이콘의 이름은 행동을 따른다.

![“Play”라는 기본 아이콘을 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_12-1.png)

권장: “Play”라는 기본 아이콘을 사용한다.

![채운 아이콘 변형을 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_button_with_icon_13-1.png)

비권장: 채운 아이콘 변형을 사용하지 않는다.

<a id="icon-only-buttons"></a>

### 아이콘 전용 버튼

아이콘 전용 버튼으로 사용자는 한 번의 탭으로 행동하고 선택할 수 있다. 아이콘 버튼은 primary, secondary, tertiary, ghost 변형 중 어느 것이든 될 수 있지만 대부분 primary나 ghost 버튼 스타일이다.

아이콘 전용 버튼은 아껴 쓴다. “대부분의 상황에서 사용자는 아이콘만 있을 때보다 글만 있을 때 올바른 해석을 더 잘 배운다.” — Wiedenbeck, S (1999). 그래서 아이콘 전용 버튼은 다음 사용 사례에만 권장한다.

- 아이콘이 표준화되어 라벨 없이도 알아볼 수 있거나, 고정 행동의 핀 아이콘처럼 시각적 속성이 강한 행동을 나타내야 한다.
- 공간이 부족하고 행동이 여러 개라서 아이콘 버튼을 쓰는 도구 막대가 필요하다. 자세한 내용은 [도구 막대 컴포넌트](#)를 참고한다.

![도구 막대에서 마우스를 올리면 툴팁을 보여 주는 아이콘 전용 Ghost 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_icon_only_button_1-1.png)

_도구 막대에서 마우스를 올리면 툴팁을 보여 주는 아이콘 전용 Ghost 버튼 예시_

<a id="tooltips-for-icon-only-buttons"></a>

#### 아이콘 전용 버튼의 툴팁

아이콘을 얼마나 알아보기 쉬운지, 그 행동이 공통 행동 목록에 있는지와 관계없이 툴팁은 항상 필요하다. 툴팁에는 아이콘 버튼을 클릭하면 무엇을 하는지 설명하는 글이 있어야 한다.

![마우스를 올리면 툴팁을 보여 주는 아이콘 전용 Ghost 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_icon_only_button_2-1.png)

_마우스를 올리면 툴팁을 보여 주는 아이콘 전용 Ghost 버튼 예시_

<a id="colors-of-icon-only-ghost-buttons"></a>

#### 아이콘 전용 Ghost 버튼의 색

Carbon은 글자, 색상, 간격 토큰을 컴포넌트에 내장하여 컴포넌트를 쉽게 쓰게 한다. 아이콘 전용 Ghost 버튼의 색상 토큰을 바꾸지 않는다. 다른 컴포넌트의 사양에도 같은 원칙이 적용된다. 아이콘 전용 Ghost 버튼의 색은 [사양](specifications.md) 탭을 참고한다.

![아이콘 전용 Ghost 버튼에는 시스템이 정한 색을 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_icon_only_button_3-1.png)

권장: 아이콘 전용 Ghost 버튼에는 시스템이 정한 색을 사용한다.

![아이콘 전용 Ghost 버튼의 색을 바꾸지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_icon_only_button_4-1.png)

비권장: 아이콘 전용 Ghost 버튼의 색을 바꾸지 않는다.

<a id="danger-buttons-cannot-be-used-in-an-icon-only-form"></a>

#### Danger 버튼은 아이콘 전용 형태로 쓸 수 없다

Danger는 중대한 행동일 수 있으므로 보이는 라벨이 있는, 강조가 더 높은 버튼에 적용한다. [Danger 버튼 지침](#danger-button)에서 말했듯이 Danger 버튼은 primary, tertiary, ghost 버튼 형태로 쓰는 것이 가장 좋다.

![파괴적 행동의 Danger 버튼에는 보이는 라벨을 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_icon_only_button_5-1.png)

권장: 파괴적 행동의 Danger 버튼에는 보이는 라벨을 사용한다.

![파괴적 행동에 아이콘 전용 형태의 Danger 버튼을 사용하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button_usage_icon_only_button_6-1.png)

비권장: 파괴적 행동에 아이콘 전용 형태의 Danger 버튼을 사용하지 않는다.
