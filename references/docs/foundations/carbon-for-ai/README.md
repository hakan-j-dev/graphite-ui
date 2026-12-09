# Carbon for AI — AI를 위한 Carbon

- 원문: [carbon-for-ai](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/carbon-for-ai/README.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

Carbon for AI는 IBM 제품의 AI 경험에 고유한 시각적·행동적 정체성을 제공하도록 Carbon Design System을 확장한다.

<a id="introduction"></a>

## 소개

소프트웨어 전반에 AI 경험을 설계하면 특히 신뢰와 투명성에 관한 새로운 책임이 생긴다. Carbon for AI는 제품에서 AI가 생성한 콘텐츠를 식별하고 설명 가능성을 제공하는 체계다.

[**AI 라벨**](https://www.carbondesignsystem.com/components/ai-label/guidelines/)**과 스타일을 사용하여 AI가 사용된 모든 위치를 표시한다.**

AI의 사용 여부를 투명하게 알리는 것은 사용자 신뢰의 핵심이다. 일관된 정체성은 경험 전체에서 AI의 존재를 알아차리고 예상하도록 돕는다.

**경험의 각 수준에서 AI 사용을 투명하게 알린다.**

AI가 단어 하나에만 적용되든 페이지 전체에 적용되든, 사용자는 AI가 어느 범위까지 사용되었는지 명확히 이해할 수 있어야 한다.

**설명 가능성을 전체 사용자 작업 흐름과 경험에 통합한다.**

이렇게 통합하려면 주의를 분산시키는 요소를 줄이고, 설명이 필요하거나 사용자가 요청할 때만 설명을 표시해야 한다.

**Carbon for AI 스타일을 장식용으로 사용하지 않는다.**

새로운 스타일 요소가 매력적으로 보여도, 경험 안에서 AI가 사용되는 위치를 식별하는 목적으로만 사용해야 한다.

<a id="what-carbon-for-ai-provides"></a>

### Carbon for AI가 제공하는 것

- 제품에 AI를 통합하기 위한 지침과 고려사항
- AI 사용을 나타내는 시각 지침과 스타일 요소
- AI 스타일이 이미 적용된 재사용 가능한 핵심 컴포넌트
- AI 투명성과 설명 가능성을 위한 새로운 AI 전용 컴포넌트

<a id="assets"></a>

### 자료

| AI 자료                                       | 상태      | Figma 라이브러리                                                                                                              | 코드                                                                                                                                                                                              |
| --------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [AI 스타일 요소](README.md#style-elements)    | 안정 버전 | [(v11) All themes](<https://www.figma.com/design/YAnB1jKx0yCUL29j6uSLpg/(v11)-All-themes---Carbon-Design-System?m=auto>)      | [@carbon/themes](https://github.com/carbon-design-system/carbon/blob/cd57b295688aad843fc7d7b4585db4ee1987afe8/packages/themes/src/white.js#L209)                                                  |
| [AI Carbon 컴포넌트](README.md#ai-components) | 안정 버전 | [(v11) All themes](<https://www.figma.com/design/YAnB1jKx0yCUL29j6uSLpg/(v11)-All-themes---Carbon-Design-System?m=auto>)      | [React](https://react.carbondesignsystem.com/?path=/docs/components-ailabel--overview), [Web Components](https://web-components.carbondesignsystem.com/?path=/docs/components-ai-label--overview) |
| [AI 채팅](README.md#ai-chat)                  | 안정 버전 | [채팅 컴포넌트 라이브러리](https://www.figma.com/design/j6Wh5Ud6cDLwlx1i4pmQo7/Chat-Component-Library---Carbon-for-AI?m=auto) | [@carbon/ai-chat](https://github.com/carbon-design-system/carbon-ai-chat)                                                                                                                         |

<a id="style-elements"></a>

## 스타일 요소

Carbon for AI 스타일은 Carbon 핵심 라이브러리의 원칙을 바탕으로 빛을 비유로 사용하여 AI 생성 콘텐츠를 “밝힌다.” 이렇게 하면 AI가 생성하거나 추천한 콘텐츠를 구별할 수 있고 사용자의 눈에 잘 띈다. _IBM 직원 전용 추가 자료:_ [Design for AI: Style elements](https://w3.ibm.com/w3publisher/design-for-ai/carbon-for-ai/ai-style-elements).

**사용자에게 AI의 존재를 드러내도록 설계한다.**

Carbon for AI는 밝기, 광채, 그라데이션처럼 빛에서 얻은 효과를 사용하여 경험 전반에서 AI가 사용된 부분을 강조한다.

**IBM Design Language의 확장**

Carbon for AI는 Carbon 테마와 함께 사용할 수 있도록 설계되었다. IBM Design Language의 성격과 원칙을 따르면서도, AI임을 구별할 수 있는 고유한 시각적 특성을 갖는다.

**AI 경험을 만들기 위한 새로운 색상·스타일 토큰**

이 AI 스타일을 지원하기 위해 Carbon의 주요 테마에 새로운 색상·스타일 토큰 집합을 제공한다. AI 토큰을 사용하기 위해 다른 테마나 요소 패키지를 사용할 필요는 없다. UI에서 AI 컴포넌트의 사용자 정의 변형이나 개별 항목을 만들 때는 이 새 색상 토큰을 사용하여 AI 스타일의 일관성을 유지한다. 전체 목록은 [색상 토큰](../color/tokens.md)을 참고한다.

<a id="light-mode"></a>

### 라이트 모드

![라이트 모드 UI에 적용한 AI 스타일 요소의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-style-elements-light.png)

<a id="dark-mode"></a>

### 다크 모드

![다크 모드 UI에 적용한 AI 스타일 요소의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-style-elements-dark.png)

<a id="ai-explainability"></a>

## AI의 설명 가능성

설명 가능성은 AI의 판단을 사람이 더 잘 이해하도록 만드는 과정과 방법의 집합이다. _IBM 직원 전용 추가 자료:_ [Design for AI: Explainability](https://w3.ibm.com/w3publisher/design-for-ai/ai-ethics/explainability).

**설명 가능성을 잘 설계하면 다음 효과를 얻을 수 있다.**

- 사용자의 신뢰를 높인다.
- AI 시스템에 대한 이해를 높인다.
- 사용과 상호작용을 늘린다.
- 제품 팀이 AI 시스템을 개선할 추가 통찰을 얻도록 돕는다.

**AI 라벨을 설명 가능성에 접근하는 경로로 사용한다.**

AI 라벨은 AI의 사용을 알리는 주요 표시이며, 사용자가 설명 콘텐츠에 접근하는 경로다.

**요약한 설명에서 시작한다.**

설명 가능성의 첫 단계로 AI 라벨에 연결된 설명 팝오버를 사용한다. 특정 AI 결과에 대해 현재 맥락 안에서 빠르게 설명을 확인할 수 있게 한다.

<a id="light-mode-2"></a>

### 라이트 모드

![라이트 모드의 팝오버로 AI 설명을 제공하는 UI 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-explainability-light.png)

<a id="dark-mode-2"></a>

### 다크 모드

![다크 모드의 팝오버로 AI 설명을 제공하는 UI 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-explainability-dark.png)

<a id="explainability-resources"></a>

### 설명 가능성 참고 자료

#### [설명 가능한 AI 설계](https://ibm.ent.box.com/v/designingXAI)

#### [AI 설명 가능성 키트: 베타](https://www.figma.com/design/jLtMeH3RsHnDs7xF9xUS8f/Carbon-AI---AI-Details-Beta?m=auto&t=Fz8SUpQOgZSNH9Ab-6)

<a id="ai-label"></a>

## AI 라벨

> **이전 이름은 AI Slug다.** 사용 목적을 더 잘 나타내기 위해 이름을 AI label로 바꾸었다. 원문은 가까운 시일 안에 안정 단계로 전환되면 코드와 Figma에도 이 이름 변경을 반영할 예정이라고 설명한다.

AI 라벨은 UI에서 AI가 사용된 부분을 나타내는 컴포넌트다. AI가 콘텐츠를 생성하는 모든 상황에 사용하며, 인터페이스의 어느 수준에서든 AI의 투명성·책임성·설명 가능성을 강화한다. 어떤 IBM 제품에서도 같은 방식으로 식별할 수 있어 AI가 사용된 부분을 더 효과적으로 알아보고 기억하도록 돕는다.

AI 라벨은 설명 가능성의 첫 단계를 제공하는 설명 팝오버의 실행 요소이기도 하다. 설명을 바로 확인할 수 있는 일관된 경로를 제공하며, 필요하면 더 자세한 내용을 살펴볼 수 있다.

<a id="light-mode-3"></a>

### 라이트 모드

![라이트 모드의 AI 라벨과 설명 팝오버 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-light.png)

<a id="dark-mode-3"></a>

### 다크 모드

![다크 모드의 AI 라벨과 설명 팝오버 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-dark.png)

<a id="when-to-use-the-ai-label"></a>

### AI 라벨을 사용할 때

**AI 생성 콘텐츠에 AI 라벨을 표시한다.**

AI 투명성은 핵심이다. AI 라벨은 접근 가능한 상호작용 요소로서 인터페이스에 나타난 AI 생성 부분을 표시할 수 있다. 컴포넌트처럼 AI 생성 콘텐츠가 드러나는 여러 상황에서 사용할 수 있도록 설계되었다. 자세한 내용은 [컴포넌트 절](README.md#ai-components)을 참고한다.

**AI 라벨을 AI에 관한 일관된 시각적 기준점으로 사용한다.**

사용자가 AI가 어떻게 만들어졌는지 자세히 알아보려 할 때, 쉽게 알아보고 기억할 수 있는 일관된 시각적 기준점이 필요하다.

**AI 라벨을 설명 가능성으로 이어지는 경로로 사용한다.**

사용자는 AI가 어떻게 만들어졌는지 더 자세한 정보를 확인하는 방법을 명확히 이해해야 한다. AI 라벨과 설명 가능성을 연결하면 AI 모델에 관해 알아볼 수 있는 위치를 쉽게 인식할 수 있다.

AI 라벨 사용에 관한 자세한 내용은 [AI 라벨](https://www.carbondesignsystem.com/components/ai-label/guidelines/) 컴포넌트 페이지를 참고한다.

![입력 요소 안에 AI 라벨이 있는 폼의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-in-context.png)

<a id="ai-chat"></a>

## AI 채팅

AI 채팅은 사용자와 AI 사이의 대화 체계다. 작업 생성, 통찰 탐색, 문서 추적 등을 도울 수 있다. _IBM 직원 전용 추가 자료:_ [Design for AI: Chat pattern](https://w3.ibm.com/w3publisher/design-for-ai/carbon-for-ai/ai-chat-patterns).

<a id="light-mode-4"></a>

### 라이트 모드

![제품 UI 안에 있는 라이트 모드 AI 채팅의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-chat-light.png)

<a id="dark-mode-4"></a>

### 다크 모드

![제품 UI 안에 있는 다크 모드 AI 채팅의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-chat-dark.png)

### [Carbon AI Chat GitHub 저장소](https://github.com/carbon-design-system/carbon-ai-chat)

<a id="ai-components"></a>

## AI 컴포넌트

AI가 사용된 Carbon 컴포넌트에는 Carbon for AI 스타일을 적용한다. 각 AI 컴포넌트에는 AI 생성 콘텐츠를 알리는 AI 라벨과 설명 팝오버가 내장되어야 한다. AI 라벨을 켜면 컴포넌트가 AI 시각 스타일로 바뀌지만 기능은 일반 컴포넌트와 같다.

**개발 시작**

Carbon 컴포넌트에는 믹스인으로 사용할 수 있는 AI 스타일 속성이 이미 포함되어 있다. 코드에서 AI 라벨을 사용하는 자세한 방법은 [React](https://react.carbondesignsystem.com/?path=/docs/components-ailabel--overview) 및 [Web Components](https://web-components.carbondesignsystem.com/?path=/docs/components-ai-label--overview) Storybook을 참고한다.

<a id="light-mode-5"></a>

### 라이트 모드

![라이트 모드 AI Carbon 컴포넌트의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-components-light.png)

<a id="dark-mode-5"></a>

### 다크 모드

![다크 모드 AI Carbon 컴포넌트의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-components-dark.png)

<a id="revert-functionality"></a>

### 되돌리기 기능

이 컴포넌트는 사용자 상호작용에 따라 AI 변형과 기본 변형 사이를 전환할 수 있다. 사용자가 AI 추천 콘텐츠를 직접 수정하면 AI 변형에서 기본 변형으로 바뀐다. 수정한 뒤에도 AI로 되돌리기 버튼을 사용하여 처음 AI가 생성한 콘텐츠로 돌아갈 수 있어야 한다.

![AI로 되돌리기 상태를 보여 주는 텍스트 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-components-revert.png)

<a id="component-list"></a>

### 컴포넌트 목록

다음은 AI 변형을 제공하는 핵심 컴포넌트 목록이다. Carbon의 모든 AI 컴포넌트는 하나의 큰 체계를 구성하는 요소로서 서로 조화롭게 작동하도록 설계되었다.

#### [체크박스](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox)

![AI 체크박스](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-checkbox.png)

#### [데이터 테이블](https://www.carbondesignsystem.com/building-blocks/core/components/data-table)

![AI 데이터 테이블](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-data-table.png)

#### [날짜 선택](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker)

![AI 날짜 선택](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-date-picker.png)

#### [드롭다운](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown)

![AI 드롭다운](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-dropdown.png)

#### [폼](https://www.carbondesignsystem.com/building-blocks/core/components/form)

![AI 폼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-form.png)

#### [모달](https://www.carbondesignsystem.com/building-blocks/core/components/modal)

![AI 모달](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-modal.png)

#### [숫자 입력](https://www.carbondesignsystem.com/building-blocks/core/components/number-input)

![AI 숫자 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-number-input.png)

#### [라디오 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/usage#ai-presence)

![AI 라디오 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-radio-button.png)

#### [선택 상자](https://www.carbondesignsystem.com/building-blocks/core/components/select/usage#ai-presence)

![AI 선택 상자](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-select.png)

#### [태그](https://www.carbondesignsystem.com/building-blocks/core/components/tag/usage#ai-presence)

![AI 태그](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-tag.png)

#### [텍스트 입력](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/usage)

![AI 텍스트 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-text-input.png)

#### [타일](https://www.carbondesignsystem.com/building-blocks/core/components/tile)

![AI 타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/mini-tile.png)

<a id="accessibility"></a>

## 접근성

AI 경험을 설계할 때 사용자가 AI의 사용을 알고 있는지 확인한다. Carbon for AI의 기본 원칙은 AI가 사용된 위치를 표시하고, 제공할 수 있는 설명을 함께 제공하는 것이다. 이러한 투명성은 사용자와 시스템 사이의 신뢰를 형성한다. AI와 사람 사이의 경계가 점점 흐려지는 상황에서 특히 중요하다.

**색상 대비 검사**

Carbon for AI 스타일 요소와 컴포넌트는 색상, 글자, 대비가 Carbon의 기존 접근성 기준을 따르는지 검사한다.

**AI 라벨은 접근 가능한 방식으로 AI의 존재를 알린다.**

AI 라벨은 AI 사용을 알리는 주요 표시다. 라이트·다크 테마에서 접근성을 유지하려면 제공되는 컴포넌트를 사용한다.

**가독성을 위해 빛의 퍼짐을 제한한다.**

Carbon for AI는 기본 Carbon 컴포넌트와 구별하기 위해 빛 효과를 사용한다. 컨테이너 가장자리가 빛나지만, UI 콘텐츠와 접근 가능한 대비를 유지하도록 빛의 퍼짐을 제한하고 미묘하게 표현한다.

<a id="light-mode-6"></a>

### 라이트 모드

![라이트 모드에서 글자색 대비를 보여 주는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-accessibility-light.png)

<a id="dark-mode-6"></a>

### 다크 모드

![다크 모드에서 글자색 대비를 보여 주는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-accessibility-dark.png)
