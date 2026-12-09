# AI label — AI 라벨 / 사용 지침 (guidelines)

- 원문: [ai-label / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

AI 라벨은 UI에서 AI를 식별한다. AI 아이콘을 시각적으로 알아보게 하여 투명성을 높이고, 설명 가능성 팝오버를 연다.

> **새 기능!** [AI 라벨](https://react.carbondesignsystem.com/?path=/docs/components-ailabel--overview)이 이제 안정 컴포넌트다. AI 라벨의 이전 이름은 “AI Slug”였으며, 사용 목적을 더 잘 반영하도록 이름을 바꾸었다.

<a id="overview"></a>

## 개요

AI 라벨은 UI의 AI 사례를 나타내는 표시 그 이상이다. AI 설명 가능성으로 가는 일관된 경로이기도 하다. 그 동작은 기존 제품의 동작·상호작용과 함께 작동할 만큼 유연하다.

AI 라벨은 무언가가 AI로, 또는 AI와 함께 생성되는 모든 상황을 위한 것이다. 모든 화면 수준에서 AI의 투명성, 책임성, 설명 가능성을 강화한다. 또한 모든 IBM 제품에서 알아볼 수 있는 방식으로 AI 사례를 더 효과적으로 인식하고 기억하게 한다.

![여러 AI 라벨 사례가 있는 UI 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-01.png)

<a id="variants"></a>

### 변형

![기본 AI 라벨과 인라인 AI 라벨](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-variants.png)

| 변형   | 목적                                                                                                                  |
| ------ | --------------------------------------------------------------------------------------------------------------------- |
| 기본   | 대부분의 컴포넌트와 컨테이너 유형 사용 사례에 쓰는 기본 AI 라벨이다. 넓은 AI 사례와 집중된 AI 사례 모두에 쓸 수 있다. |
| 인라인 | 작고 집중된 AI 사례에만 쓰는 특정 유형의 AI 라벨이다. 흔히 글 콘텐츠와 한 줄에 함께 둔다.                             |

| 변형   | 목적                                                                                                                  |
| ------ | --------------------------------------------------------------------------------------------------------------------- |
| 기본   | 대부분의 컴포넌트와 컨테이너 유형 사용 사례에 쓰는 기본 AI 라벨이다. 넓은 AI 사례와 집중된 AI 사례 모두에 쓸 수 있다. |
| 인라인 | 작고 집중된 AI 사례에만 쓰는 특정 유형의 AI 라벨이다. 흔히 글 콘텐츠와 한 줄에 함께 둔다.                             |

<a id="when-to-use"></a>

### 사용할 때

<a id="mark-ai-generated-content"></a>

#### AI 생성 콘텐츠 표시

AI 투명성이 핵심이다. AI 라벨은 화면에 보이는 모든 AI 사례를 표시하는 접근 가능한 대화형 요소다.

<a id="provides-a-consistent-visual-reference-point-for-ai"></a>

#### AI를 위한 일관된 시각적 기준점을 제공한다

사용자가 AI를 알아보고 기억하려면, AI가 어떻게 만들어졌는지 더 자세히 알고 싶을 때 찾아볼 일관되고 식별 가능한 시각적 기준이 필요하다.

<a id="a-pathway-to-explainability"></a>

#### 설명 가능성으로 가는 경로

사용자는 AI가 어떻게 만들어졌는지 자세히 알아보는 방법을 분명히 이해해야 한다. AI 라벨에서 설명 가능성으로 이어지는 연결을 제공하면, 사용자는 AI 모델을 더 알아볼 수 있는 알아보기 쉬운 위치를 얻는다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

<a id="dont-use-the-ai-label-as-decoration"></a>

#### AI 라벨을 장식으로 쓰지 않는다

AI 라벨은 오직 어떤 방식이나 컴포넌트가 AI를 쓰고 있음을 나타내는 용도다.

<a id="dont-use-the-ai-label-as-a-trigger-for-ai-actions"></a>

#### AI 라벨을 AI 행동의 트리거로 쓰지 않는다

AI 라벨은 UI 아이콘이 아니다. “regenerate” 같은 AI 행동을 실행하려고 버튼이나 다른 행동 유도와 함께 쓰지 않는다. 그런 AI 행동에는 고유한 UI 아이콘이 있다.

<a id="dont-modify-ai-label-behaviors"></a>

#### AI 라벨의 동작을 수정하지 않는다

AI 라벨은 설명 가능성으로 가는 경로로 만들었다. 다른 동작을 더하면 기대가 불분명하고 일관되지 않을 수 있다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![AI 라벨의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-anatomy.png)

1. **AI 표시 / 버튼**: AI가 있음을 나타내며 설명 가능성 팝오버를 여는 버튼이다. 기본 변형이나 인라인 변형일 수 있다.
2. **텍스트 라벨**: 인공지능을 나타내는 약어이며 필요하면 번역할 수 있다.
3. **설명 가능성 팝오버**: AI 설명 가능성 콘텐츠와 대화형 요소가 있는 영역이다.

4. **AI 표시 / 버튼**: AI가 있음을 나타내며 설명 가능성 팝오버를 여는 버튼이다. 기본 변형이나 인라인 변형일 수 있다.
5. **텍스트 라벨**: 인공지능을 나타내는 약어이며 필요하면 번역할 수 있다.
6. **설명 가능성 팝오버**: AI 설명 가능성 콘텐츠와 대화형 요소가 있는 영역이다.

7. **AI 표시 / 버튼**: AI가 있음을 나타내며 설명 가능성 팝오버를 여는 버튼이다. 기본 변형이나 인라인 변형일 수 있다.
8. **텍스트 라벨**: 인공지능을 나타내는 약어이며 필요하면 번역할 수 있다.
9. **설명 가능성 팝오버**: AI 설명 가능성 콘텐츠와 대화형 요소가 있는 영역이다.

10. **AI 표시 / 버튼**: AI가 있음을 나타내며 설명 가능성 팝오버를 여는 버튼이다. 기본 변형이나 인라인 변형일 수 있다.
11. **텍스트 라벨**: 인공지능을 나타내는 약어이며 필요하면 번역할 수 있다.
12. **설명 가능성 팝오버**: AI 설명 가능성 콘텐츠와 대화형 요소가 있는 영역이다.

<a id="sizing"></a>

### 크기 지정

<a id="default-sizes"></a>

#### 기본 크기

기본 AI 라벨은 UI 아이콘과 픽토그램 크기 범위에 걸친다. 어떤 크기를 쓸지는 AI 라벨이 있는 영역의 중요도와 계층, 또는 다른 버튼 같은 이웃 콘텐츠로 정한다. 다른 Ghost 아이콘 버튼 옆에 둘 때는 버튼 크기보다 한 단계 작게 하기를 권장한다. 그래야 시각적 무게가 같아 보인다.

![기본 AI 라벨 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-sizes-default.png)

| 기본 크기        | 높이(px/rem) |
| ---------------- | ------------ |
| Mini             | 16 / 1       |
| 2x small (2xs)   | 20 / 1.25    |
| Extra small (xs) | 24 / 1.5     |
| Small (sm)       | 32 / 2       |
| Medium (md)      | 40 / 2.5     |
| Large (lg)       | 48 / 3       |
| Extra large (xl) | 64 / 4       |

| 기본 크기        | 높이(px/rem) |
| ---------------- | ------------ |
| Mini             | 16 / 1       |
| 2x small (2xs)   | 20 / 1.25    |
| Extra small (xs) | 24 / 1.5     |
| Small (sm)       | 32 / 2       |
| Medium (md)      | 40 / 2.5     |
| Large (lg)       | 48 / 3       |
| Extra large (xl) | 64 / 4       |

| 기본 크기        | 높이(px/rem) |
| ---------------- | ------------ |
| Mini             | 16 / 1       |
| 2x small (2xs)   | 20 / 1.25    |
| Extra small (xs) | 24 / 1.5     |
| Small (sm)       | 32 / 2       |
| Medium (md)      | 40 / 2.5     |
| Large (lg)       | 48 / 3       |
| Extra large (xl) | 64 / 4       |

<a id="inline-sizes"></a>

#### 인라인 크기

인라인 AI 라벨의 글자 크기는 함께 한 줄에 놓이는 글의 크기와 같아야 한다. 예를 들어 글자 크기가 14px인 표 행에 인라인 AI 라벨을 넣으면, 역시 14px 글자인 medium 크기 인라인 AI 라벨을 쓴다.

| 인라인 크기 | 높이(px/rem) | 사용 사례               |
| ----------- | ------------ | ----------------------- |
| Small (sm)  | 16 / 1       | 12px 글자와 짝을 이룬다 |
| Medium (md) | 18 / 1.125   | 14px 글자와 짝을 이룬다 |
| Large (lg)  | 22 / 1.375   | 16px 글자와 짝을 이룬다 |

![인라인 AI 라벨 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-sizes-inline.png)

| 인라인 크기 | 높이(px/rem) | 사용 사례               |
| ----------- | ------------ | ----------------------- |
| Small (sm)  | 16 / 1       | 12px 글자와 짝을 이룬다 |
| Medium (md) | 18 / 1.125   | 14px 글자와 짝을 이룬다 |
| Large (lg)  | 22 / 1.375   | 16px 글자와 짝을 이룬다 |

| 인라인 크기 | 높이(px/rem) | 사용 사례               |
| ----------- | ------------ | ----------------------- |
| Small (sm)  | 16 / 1       | 12px 글자와 짝을 이룬다 |
| Medium (md) | 18 / 1.125   | 14px 글자와 짝을 이룬다 |
| Large (lg)  | 22 / 1.375   | 16px 글자와 짝을 이룬다 |

<a id="placement"></a>

### 배치

사용자가 화면에서 AI가 있음을 알아보도록 AI 라벨은 방식에 따라 일관된 위치에 둔다. 일관된 위치는 사용자가 알아보고 기억하기 쉽게 한다. 이 위치 안내는 왼쪽에서 오른쪽으로 읽는 순서를 전제로 한다. 오른쪽에서 왼쪽으로 읽으면 위치를 좌우로 뒤집는다.

<a id="in-containers"></a>

#### 컨테이너 안

AI 라벨은 컨테이너의 오른쪽 위에 알맞은 바깥 여백을 두고 배치한다. AI 라벨을 컨테이너 가장자리에 딱 붙여 두지 않는다.

![컨테이너 안의 AI 라벨 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-placement-containers.png)

<a id="in-inputs"></a>

#### 입력 안

AI 라벨은 모든 폼 입력(드롭다운, 텍스트 입력, 숫자 입력 등)의 오른쪽 가운데에 둔다.

![입력 안의 AI 라벨 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-placement-inputs.png)

<a id="with-other-icons"></a>

#### 다른 아이콘과 함께

AI 라벨 옆에 다른 아이콘이 있으면 AI 라벨을 아이콘 그룹의 맨 왼쪽에 둔다.

![다른 아이콘과 함께 있는 AI 라벨 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-placement-icons.png)

예외는 펼칠 수 있는 검색이나 켜고 끌 수 있는 정렬처럼 상호작용 상태에 따라 크기나 위치가 바뀌는 아이콘이다. 이때 AI 라벨은 이 예외 아이콘의 오른쪽, 그러나 다른 아이콘 유형의 왼쪽에 둔다.

![검색과 함께 있는 AI 라벨 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-placement-icons-exception.png)

<a id="in-data-tables"></a>

#### 데이터 표 안

데이터 표 안에서 AI 라벨의 위치는 데이터의 어느 부분을 AI가 생성했는지에 따라 다르다. 자세한 내용은 데이터 표 컴포넌트 페이지의 [AI 존재 표시](../data-table/guidelines.md#ai-presence) 절을 참고한다.

- 표 전체에 AI가 관여하면 AI 라벨을 표 헤더의 오른쪽 위에 둔다.
- 열 전체에 AI가 관여하면 AI 라벨을 열 헤더의 맨 오른쪽에 둔다. 이때 표 열의 정렬 아이콘은 AI 라벨 왼쪽에 나타난다.
- 행 전체에 AI가 관여하면 AI 라벨을 행의 맨 왼쪽, 선택이나 펼침 제어보다 왼쪽에 둔다.
- 셀 하나에 AI가 관여하면 AI 라벨을 셀 글의 왼쪽에 한 줄로 둔다.

![데이터 표 안의 AI 라벨 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-placement-data-table.png)

<a id="in-forms"></a>

#### 폼 안

폼 안에서 AI 라벨의 위치는 폼 전체에 AI가 관여하는지, 폼의 일부에만 관여하는지에 따라 다를 수 있다. 자세한 안내는 폼 컴포넌트 페이지의 [AI 존재 표시](../form/guidelines.md#ai-presence) 절을 참고한다.

![폼 안의 AI 라벨 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-placement-form.png)

<a id="levels-of-visibility"></a>

### 표시 수준

AI 라벨은 페이지의 여러 수준에 나타날 수도 있고 한 번만 나타날 수도 있다. AI 설명 가능성 팝오버의 콘텐츠는 AI 사례 하나에 집중할 수도 있고 여러 사례를 넓게 다룰 수도 있다. 모든 경우가 허용되고 가능하다. 다만 표시 수준은 설명 가능성의 필요, 그리고 AI 콘텐츠와 사람의 콘텐츠를 구분할 필요에 따라 정한다.

| 표시 수준 | 사용 사례                                      |
| --------- | ---------------------------------------------- |
| 집중형    | 한 구역 안의 개별 AI 사례에 사용한다           |
| 광역형    | 페이지 한 구역의 AI 사용을 요약할 때 사용한다. |

<a id="use-a-focused-ai-label"></a>

#### 집중형 AI 라벨을 쓰는 경우

- 사용자가 개별 AI 사례의 설명을 들어야 할 때
- 사용자가 AI 콘텐츠와 AI가 아닌 콘텐츠를 구분해야 할 때

![집중형 AI 라벨 사례 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-levels-focused.png)

<a id="use-a-broad-ai-label"></a>

#### 광역형 AI 라벨을 쓰는 경우

- 사용자에게 사례별 AI 설명이 필요 없을 때
- 사용자가 사례 수준에서 AI에 대해 행동할 필요가 없을 때

![광역형 AI 라벨 사례 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-levels-broad.png)

<a id="using-both-focused-and-broad-ai-label"></a>

#### 집중형과 광역형 AI 라벨을 함께 쓰는 경우

경험 전체에 AI가 나타나되 다음 조건에 해당하면 집중형과 광역형 AI 라벨을 함께 쓴다.

- 개별 AI 사례도 설명해야 한다.
- 사용자가 AI 콘텐츠와 AI가 아닌 콘텐츠를 구분해야 한다.
- 사용자가 사례 수준에서 AI에 대해 행동해야 한다.

![광역형 AI 라벨 사례 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-levels-both.png)

<a id="content"></a>

## 콘텐츠

<a id="localization"></a>

### 지역화

AI 라벨의 약어 `AI`는 영어 artificial intelligence를 뜻한다. 이 약어는 다른 언어로 지역화할 수 있다. 다른 언어의 약어 예는 다음과 같다.

- 중국어, 인도네시아어, 이탈리아어, 일본어, 한국어, 중남미 스페인어: `AI`
- 유럽 스페인어, 브라질 포르투갈어, 프랑스 프랑스어: `IA`
- 독일어: `KI`
- 러시아어, 불가리아어: `ИИ`

![여러 언어의 AI 라벨 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-localization.png)

<a id="explainability-template"></a>

### 설명 가능성 템플릿

설명 가능성 팝오버는 구성할 수 있는 콘텐츠 영역이다. Carbon for AI는 설명 가능성 콘텐츠를 만드는 권장 콘텐츠 템플릿을 제공한다. 템플릿은 네 가지 주요 콘텐츠 구역으로 나뉜다.

- 개요
- 보조 세부 정보
- 산출물과 자료
- 추가 행동

_IBM 직원 전용:_ 설명 가능성 팝오버의 콘텐츠 설계에 관한 자세한 정보와 안내는 Design for AI의 [AI 설명 가능성 팝오버](https://w3.ibm.com/w3publisher/design-for-ai/carbon-for-ai/ai-explainability-popover) 패턴을 참고한다.

![여러 언어의 AI 라벨 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-explainability-anatomy.png)

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

AI 라벨에는 **활성**, **마우스 올림**, **포커스**의 세 가지 상호작용 상태가 있다. AI 라벨은 비활성 상태나 읽기 전용 상태의 일부로 비활성화하지 않는다. 상태는 [스타일](specifications.md) 탭에서 자세히 알아본다.

![세 가지 상태의 AI 라벨](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-states.png)

<a id="clickable-areas"></a>

### 클릭 영역

기본 AI 라벨의 클릭 영역은 아이콘으로 한정되며, 아이콘 전용 Ghost 버튼처럼 바깥으로 추가 영역이 없다. 인라인 AI 라벨은 주변에 약간의 안쪽 여백이 있으며 이 여백도 클릭 대상 영역에 포함된다.

![AI 라벨 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-click-target.png)

<a id="explainability-popover"></a>

### 설명 가능성 팝오버

팝오버는 AI 라벨을 클릭하여 여는 설명 가능성의 첫 번째 층이다. 필요할 때 더 자세한 내용을 살펴볼 수 있으면서도 설명 가능성에 일관되게 바로 접근하는 방법을 준다. 경험에서 AI를 설명해야 할 때마다 이 팝오버를 사용한다.

![AI 설명 가능성 팝오버 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-explainability-01.png)

<a id="opening-and-dismissing-the-popover"></a>

#### 팝오버 열기와 닫기

AI 라벨은 설명 가능성 팝오버를 여는 트리거다. 상호작용은 토글팁처럼 작동한다. 사용자가 AI 라벨 밖을 클릭하거나 탭으로 벗어날 때까지 팝오버는 열려 있다. 설명 가능성 팝오버의 키보드 상호작용은 [접근성](accessibility.md#keyboard-interactions) 탭을 참고한다.

<a id="popover-orientation"></a>

#### 팝오버 방향

팝오버는 사용자의 화면 밖으로 나가지 않도록 화면에서 가장 알맞은 방향으로 자동 배치되어야 한다. 기본 요소인 꼬리 달린 [팝오버](../popover/guidelines.md#caret-tip)와 같은 정렬을 따른다.

![설명 가능성 팝오버의 여러 방향 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-explainability-orientation.png)

<a id="revert-function"></a>

### 되돌리기 기능

사용자는 AI가 제안한 콘텐츠를 직접 바꿀 수 있지만, 처음 제안된 AI 콘텐츠로 언제든 프로그램으로 되돌릴 수 있어야 한다. 사용자가 콘텐츠를 바꾸면 AI 존재 스타일이 사라지고 AI 라벨은 “revert” 행동의 아이콘 전용 버튼으로 바뀐다. 사용자가 되돌리기 행동을 실행하면 AI가 생성한 콘텐츠가 AI 존재 스타일, AI 라벨과 함께 다시 나타난다.

![사용자가 편집한 AI 컴포넌트 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-revert.png)

<a id="related"></a>

## 관련 컴포넌트

<a id="guidelines"></a>

### 지침

- [Carbon for AI](../../foundations/carbon-for-ai/README.md)

<a id="components"></a>

### 컴포넌트

- [Checkbox](../checkbox/guidelines.md#ai-presence)
- [Data table](../data-table/guidelines.md#ai-presence)
- [Date picker](../date-picker/guidelines.md#ai-presence)
- [Dropdown](../dropdown/guidelines.md#ai-presence)
- [Form](../form/guidelines.md#ai-presence)
- [Modal](../modal/guidelines.md#ai-presence)
- [Number input](../number-input/guidelines.md#ai-presence)
- [Popover](../popover/guidelines.md)
- [Radio button](../radio-button/guidelines.md#ai-presence)
- [Select](../select/guidelines.md#ai-presence)
- [Tag](../tag/guidelines.md#ai-presence)
- [Text input](../text-input/guidelines.md#ai-presence)
- [Tile](../tile/guidelines.md#ai-presence)

<a id="design-for-ai"></a>

### Design for AI

_IBM 직원 전용_

- [AI 라벨 배치](https://w3.ibm.com/w3publisher/design-for-ai/carbon-for-ai/ai-label-placement)
- [AI 설명 가능성 팝오버](https://w3.ibm.com/w3publisher/design-for-ai/carbon-for-ai/ai-explainability-popover)
