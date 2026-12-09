# Breadcrumb — 브레드크럼 / 사용 지침 (guidelines)

- 원문: [breadcrumb / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

브레드크럼은 보조 탐색 패턴이다. 사용자가 수준 사이의 계층을 이해하고 상위 수준으로 되돌아가도록 돕는다.

<a id="overview"></a>

## 개요

브레드크럼은 정보 구조에서 사용자의 현재 위치를 보여 주고, 상위 수준이나 이전 단계로 빠르게 이동하게 한다.

<a id="when-to-use"></a>

### 사용할 때

브레드크럼은 콘텐츠가 많고 두 수준보다 깊은 계층으로 정리된 제품과 경험에서 효과적이다. 공간은 적게 차지하면서도 탐색 계층에서 사용자의 위치에 대한 맥락을 준다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

브레드크럼은 항상 보조 탐색으로 다루며 주 탐색을 완전히 대신하지 않는다. 탐색이 한 수준뿐인 제품에는 불필요하게 복잡해지므로 쓰지 않는다.

사용자를 여러 단계의 과정으로 안내한다면 [진행 표시기](../progress-indicator/guidelines.md)를 대신 쓴다.

<a id="variants"></a>

### 변형

Carbon은 두 가지 브레드크럼 변형을 지원한다. 두 유형의 스타일은 같지만 브레드크럼 경로를 채우는 방법이 다르다. 제품 전체에서 같은 브레드크럼 변형을 사용한다.

| 변형      | 목적                                                                                                                                     |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 위치 기반 | 사이트의 계층 구조를 보여 주고 그 계층에서 사용자가 어디에 있는지 보여 준다.                                                             |
| 경로 기반 | 사이트의 정보 구조가 아니라 사용자가 현재 페이지에 오기까지 실제로 거친 단계를 보여 준다. 경로 기반 브레드크럼은 항상 동적으로 생성된다. |

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![브레드크럼의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-anatomy-2.png)

_브레드크럼의 구조_

1. **페이지 링크:** 사용자를 상위 수준 페이지로 안내한다.
2. **구분자:** 각 페이지를 분명하게 구분한다.

<a id="sizing"></a>

### 크기 지정

브레드크럼 크기는 **small**과 **medium** 두 가지다. small 브레드크럼은 `$label-01` 글자 토큰을, medium 브레드크럼은 `$body-compact-01` 글자 토큰을 쓴다.

![og:image:alt](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-sizing-1.png)

_small과 medium 크기의 브레드크럼_

<a id="small-size"></a>

#### Small 크기

small 브레드크럼은 흔히 페이지 헤더에서 쓴다. 좁은 공간과 작은 브레이크포인트에서도 쓸 수 있다. 균형 잡힌 콘텐츠 계층을 만들려고 더 작은 브레드크럼을 짝지어야 할 때도 small 브레드크럼을 고를 수 있다.

![브레드크럼 크기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-sizing-small-size-1.png)

_small 브레드크럼 사용 예시_

<a id="medium-size"></a>

#### Medium 크기

medium 브레드크럼은 보통 페이지 헤더가 없을 때 페이지 맨 위에 둔다. 브레드크럼의 기본 크기는 medium이다.

![브레드크럼 크기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-sizing-medium-size-1.png)

_기본 medium 브레드크럼 사용 예시_

<a id="placement"></a>

### 배치

브레드크럼은 페이지의 왼쪽 위에 둔다. 헤더와 탐색 아래, 페이지 제목 위에 놓인다.

![UI 안의 브레드크럼 배치](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-placement-2.png)

_UI 안의 브레드크럼 배치_

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="page-link"></a>

#### 페이지 링크

- 각 페이지 링크는 짧아야 하며 연결하는 위치나 대상을 분명히 나타내야 한다.
- 가장 높은 수준의 상위 페이지에서 시작하여, 브레드크럼 경로가 진행될수록 정보 구조의 더 깊은 곳으로 내려간다.
- 기본적으로 현재 페이지는 브레드크럼 경로에 나오지 않는다. 하지만 페이지에 제목이 없거나 현재 페이지가 분명하지 않으면, 제품의 사용 사례에 더 알맞을 경우 현재 페이지를 경로에 넣을 수 있다. 현재 페이지를 넣으면 항상 마지막 글이며 대화형 링크가 아니다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

공간이 부족해지면 [넘침 메뉴](../../patterns/overflow-content.md)로 브레드크럼을 줄인다. 첫 페이지 링크와 마지막 두 페이지 링크는 보여 주고, 그 사이의 나머지 브레드크럼은 넘침 메뉴로 접는다. 브레드크럼은 둘째 줄로 줄바꿈하지 않는다.

![넘침 브레드크럼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-truncation-2.png)

_넘침 브레드크럼_

<a id="truncation"></a>

### 줄임

큰 브레이크포인트의 대부분 사용 사례에서는 넘침이 있더라도 첫 번째 홈 브레드크럼 링크를 최대한 오래 유지한다. 모바일이나 작은 화면에서는 넘침을 먼저 두고 그 뒤에 브레드크럼 하나를 둔다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="interactions"></a>

### 상호작용

브레드크럼 컴포넌트의 모든 페이지는(현재 페이지 제외) 대화형이어야 하며 해당 페이지로 연결되어야 한다.

<a id="mouse"></a>

#### 마우스

사용자는 브레드크럼 페이지 링크를 클릭하여 항목을 실행할 수 있다. 페이지 링크 사이의 구분자는 대화형이 아니다.

<a id="keyboard"></a>

#### 키보드

사용자는 `Tab`과 `Shift-Tab`을 눌러 브레드크럼 링크 사이를 이동할 수 있다. 링크에 포커스가 있을 때 `Enter`를 누르면 브레드크럼 링크를 실행할 수 있다. 추가 키보드 상호작용은 [접근성 탭](accessibility.md)을 참고한다.

<a id="modifiers"></a>

## 수정 옵션

기본적으로 Carbon 브레드크럼 경로에는 현재 페이지가 없어야 한다. 페이지에 제목이 없거나 현재 페이지가 분명하지 않으면 경로에 넣을 수 있다. 현재 페이지를 넣으면 항상 마지막 글이며 대화형 링크가 아니다.

![현재 페이지를 보여 주는 브레드크럼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-modifiers-2.png)
