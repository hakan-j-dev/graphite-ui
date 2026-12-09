# Structured list — 구조화 목록 / 사용 지침 (guidelines)

- 원문: [structured-list / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

구조화 목록은 용어와 정의처럼 관련 콘텐츠를 명확한 형식으로 묶어 훑어보기와 이해를 돕는다.

<a id="overview"></a>

## 개요

구조화 목록은 여러 행에 꽤 많은 항목이 있는 단순한 목록을 보여 준다. 묶인 정보를 논리적이고 훑어보기 쉬운 패턴으로 정리해 보여 준다. 구조화 목록 안의 콘텐츠는 쌓아서 데이터 안에 계층을 만들 수 있다. 구조화 목록의 행은 읽기 전용이거나 선택 가능할 수 있다.

<a id="when-to-use"></a>

### 사용할 때

- 가장 단순한 형태로 정보를 둘러보거나 그룹 안의 특정 정보를 고를 때
- 설명과 세부 정보를 보거나, 기능을 소개하거나, 요금제를 비교할 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 구조화 목록은 단순한 데이터를 보여 주는 데 쓰므로 항목을 중첩하지 않기를 권장한다. 보여 줘야 할 복잡한 콘텐츠가 있으면 항목 중첩을 지원하고 더 많은 콘텐츠를 보여 주는 [데이터 표](../data-table/README.md)를 고려한다.
- 전체 페이지가 아니라 좁거나 제한된 공간에서 항목 목록을 써야 하면 대신 [포함 목록](../contained-list/README.md)을 고려한다.

<a id="variants"></a>

### 변형

| 변형                     | 목적                                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| [기본](#default)         | 사용자가 데이터 그룹 안의 정보를 빠르게 둘러보고 보게 한다.                                             |
| [선택 가능](#selectable) | 사용자가 데이터 그룹 안에서 원하는 선택지를 고르게 한다. 이 변형에는 사용할 수 있는 기능 플래그가 있다. |

<a id="feature-flags"></a>

### 기능 플래그

구조화 목록의 선택 가능 변형에 접근성을 높이는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags)가 추가되었다. 이 플래그는 기능이 아니라 시각적 모양을 바꾼다. 코드별 기능 플래그 정보는 [코드](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/code) 탭을 참고한다. 현재 선택 가능 구조화 목록은 지원 중단되지 않지만, 앞으로 제품에는 기능 플래그 구조화 목록을 쓰기를 권장한다. 다음 주요 릴리스(v12)가 나오면 이 기능 플래그가 컴포넌트의 기본 버전이 된다.

다음은 구조화 목록에 적용한 기능 플래그 변경 사항이다.

- 아이콘이 체크 표시 아이콘에서 라디오 버튼 아이콘으로 바뀌었고, 선택하기 전 마우스 올림 때만이 아니라 활성 상태에서도 나타난다.
- 아이콘 위치가 컴포넌트 오른쪽이 아니라 왼쪽에 나타난다.

**플래그 켬**

![기능 플래그를 켠 선택 가능 구조화 목록](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-feature-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 선택 가능 구조화 목록](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-feature-flag-disabled.png)

<a id="formatting"></a>

## 형식

<a id="sizing"></a>

### 크기 지정

구조화 목록의 높이 크기는 두 가지다. **기본**과 **압축**이다. 구조화 목록의 너비는 콘텐츠와 레이아웃에 따라 다르다.

![구조화 목록의 기본·압축 높이 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-sizing.png)

_구조화 목록의 기본·압축 높이 크기_

<a id="alignment"></a>

### 정렬

구조화 목록의 정렬 스타일은 두 가지다. **걸침**과 **맞붙임**이다. 맞붙임 정렬은 선택 기능과 함께 제공되지 않는다.

![구조화 목록의 걸침·맞붙임 정렬](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-alignment.png)

_구조화 목록의 걸침·맞붙임 정렬_

<a id="content"></a>

## 콘텐츠

<a id="row-text"></a>

### 행 글

- 행마다 글은 최대 세 문단을 권장한다.
- 행 글에는 문장형 대소문자를 쓴다.

<a id="column-header-titles"></a>

### 열 헤더 제목

- 열 헤더 제목은 짧고 명확해야 하며, 그 열의 데이터를 설명하는 한두 단어로 한다.
- 열 헤더 제목이 너무 길면 글을 두 줄로 줄바꿈하고 나머지 글은 잘라 낸다. 전체 글은 마우스 올림 때 보여 준다.
- 열 헤더 제목에는 문장형 대소문자를 쓴다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="default"></a>

## 기본

기본 구조화 목록은 사용자에게 단순한 정보를 보여 주는 데 쓴다. 이 목록은 보통 읽기 전용 정보로 구성되며 행을 선택할 수 없다.

![UI 안의 기본 구조화 목록 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-default.png)

_UI 안의 기본 구조화 목록 예시_

<a id="anatomy"></a>

### 구조

![기본 구조화 목록의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-default-anatomy.png)

_기본 구조화 목록의 구조_

1. **열 헤더**: 각 열 헤더에 제목 글을 보여 준다
2. **데이터 행**: 각 행에 여러 유형의 데이터가 있다. 행에 선택 사항인 배경색을 주도록 수정할 수 있다

<a id="states"></a>

### 상태

기본 구조화 목록에는 **활성**과 **스켈레톤** 상태가 있으며, 마우스나 키보드로 조작할 수 없으므로 상호작용 상태가 없다. 기본 구조화 목록 상태에 관한 자세한 내용은 [사양](specifications.md) 탭을 참고한다.

<a id="selectable"></a>

## 선택형

선택 가능 구조화 목록은 요금제 묶음처럼 사용자가 고를 선택지를 순서대로 보여 주는 데 잘 맞는다.

선택 가능 구조화 목록에는 사용할 수 있는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags)가 있다.

**플래그 켬**

![기능 플래그를 켠 선택 가능 구조화 목록](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-selectable-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 선택 가능 구조화 목록](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-selectable-flag-disabled.png)

<a id="anatomy"></a>

### 구조

![기능 플래그가 있는 선택 가능 구조화 목록의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-selectable-anatomy.png)

_기능 플래그가 있는 선택 가능 구조화 목록의 구조_

1. **열 헤더**: 각 열 헤더에 제목 글을 보여 준다
2. **데이터 행**: 각 행에 여러 유형의 데이터가 있다. 행에 배경색을 주도록 수정할 수 있다
3. **아이콘**: 행을 선택할 수 있음을 나타내는 아이콘이다

<a id="states"></a>

### 상태

선택 가능 구조화 목록에는 **활성**, **마우스 올림**, **포커스**, **선택됨**, **비활성**, **스켈레톤** 상태가 있다. 선택 가능 구조화 목록 상태에 관한 자세한 내용은 [사양](specifications.md) 탭을 참고한다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

- 선택 가능 구조화 목록은 마우스로 개별 행을 클릭하여 선택하거나 선택 해제할 수 있다.
- 행은 기본적으로 선택되지 않으며 한 번에 한 행만 선택할 수 있다.
- 제품 팀은 사용 사례에 따라 행을 미리 선택하는 논리를 넣을 수 있다. 여러 행을 선택해야 하면 대신 [데이터 표](../data-table/README.md)를 쓴다.

<a id="keyboard"></a>

#### 키보드

- `Tab` moves focus forward to the next following row.
- `Space` selects a row.
- `Up` and `Down` arrow keys move focus to previous and next rows.

<a id="clickable-areas"></a>

### 클릭 영역

선택 가능 구조화 목록의 행은 클릭할 수 있다. 행 어디를 클릭해도 선택할 수 있다.

![기능 플래그가 있는 선택 가능 구조화 목록의 클릭 영역](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-selectable-clickable-areas.png)

_기능 플래그가 있는 선택 가능 구조화 목록의 클릭 영역_

<a id="modifiers"></a>

## 수정 옵션

<a id="background"></a>

### 배경

구조화 목록에는 배경색 옵션이 있을 수 있다. 배경색 옵션은 걸침 정렬에서만 쓸 수 있다.

![구조화 목록에 배경색 수정자를 적용한 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-usage-modifiers.png)

_구조화 목록에 배경색 수정자를 적용한 예시_
