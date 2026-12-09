# Color — 색상 / 개요 (overview)

- 원문: [color / overview](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/color/overview.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Carbon의 색상 지침은 디지털 제품과 경험 전반에서 일관되고 흥미로우며 접근 가능한 사용자 인터페이스를 만들도록 돕는다.

<a id="overview"></a>

## 개요

[![개요 설명 영상](https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/1_hmwoybv8)](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_hmwoybv8)

[원문 영상 재생](https://cdnapisec.kaltura.com/p/1773841/sp/177384100/embedIframeJs/uiconf_id/27941801/partner_id/1773841?iframeembed=true&playerId=kaltura_player&entry_id=1_hmwoybv8)

<a id="introduction"></a>

## 소개

색상 팔레트를 적용하면 IBM의 여러 디지털 제품과 인터페이스에 통일되고 쉽게 알아볼 수 있는 일관성이 생긴다. 이 일관성은 라이트·다크 테마에서 Carbon 컴포넌트 라이브러리를 사용하는 명확한 규칙을 기반으로 한다.

![다양한 색상 구성과 글자·데이터 시각화의 고려사항을 보여 주는 화면 6개](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/introduction.gif)

<a id="color-anatomy"></a>

## 색상의 구성

Carbon의 기본 테마는 IBM Design Language 색상 팔레트에서 가져왔다. 기본 테마에서는 중립 회색 계열이 중심을 이루며, 명도의 미묘한 변화로 콘텐츠를 서로 다른 영역으로 구분한다.

기본 파랑 계열은 모든 IBM 제품과 경험의 주요 행동색으로 사용한다. 다른 색상은 목적에 맞게 제한적으로 사용한다.

![색상 구성을 보여 주는 그리드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-anatomy-grid.png)

알림 색상

<a id="layering-model"></a>

### 층 구성 모델

중립 회색 팔레트의 색상을 겹쳐 깊이와 공간적 관계를 만든다. 층 구성 모델은 Carbon 테마를 사용할 때 UI의 색상이 어떤 방식으로 쌓이는지 정의한다. 이 모델의 일부는 테마, 색상 토큰, 컴포넌트에 직접 포함되어 있다.

층 구성 모델은 _라이트_ 테마와 _다크_ 테마에서 다르다.

- 라이트 테마에서는 층을 하나 추가할 때마다 White와 Gray 10을 번갈아 사용한다.
- 다크 테마에서는 층을 하나 추가할 때마다 한 단계씩 밝아진다.

![라이트 테마의 층 구성 모델](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-layering-model.png)

White 테마의 층 구성 모델(왼쪽)과 Gray 100 테마의 층 구성 모델(오른쪽)

<a id="implementing-color"></a>

## 색상 구현

Carbon은 토큰과 테마로 색상을 관리한다. 토큰은 역할을 기준으로 하며, 테마는 UI에서 그 역할에 사용할 색상 값을 지정한다.

| 용어   | 정의                                                                                                                                                      |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _테마_ | 테마는 특정한 시각적 느낌을 만들도록 설계한 색상 집합이다. 토큰에 할당되는 색상 값을 제어한다. Gray 100 테마가 그 예다.                                   |
| _토큰_ | 토큰은 색상을 할당하는 역할 기반 식별자다. 16진수 색상 코드와 달리 모든 테마에 공통으로 적용된다. `$layer`, `$border-subtle`, `$support-error`가 그 예다. |
| _역할_ | 역할은 토큰에 할당된 색상을 체계적으로 사용하는 용도다. 테마가 달라져도 역할은 바뀌면 안 된다.                                                            |
| _값_   | 값은 테마를 통해 토큰에 할당되는 고유한 시각적 속성이다. 16진수 색상 코드나 rgba 값이 해당한다.                                                           |

<a id="themes"></a>

## 테마

테마는 Carbon에서 색상을 체계적으로 구성하는 틀이다. 각 테마는 특정한 기본 배경색을 기준으로 하며, 이름도 해당 배경색에서 가져온다. 기본 _라이트_ 테마 2개와 기본 _다크_ 테마 2개가 있다.

라이트 테마는 White와 Gray 10 배경을, 다크 테마는 Gray 100과 Gray 90 배경을 사용한다. 각 테마의 공통 색상 토큰 값은 기본 배경색을 층 구성 모델의 기준으로 삼는다.

<a id="global-background-colors"></a>

### 전역 배경색

| 테마     | 기본 배경        | 토큰          | 16진수 값 |                                                                                                                                                |
| -------- | ---------------- | ------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| White    | 전역 라이트 배경 | `$background` | `#ffffff` | <span style="display:inline-block;width:1.5rem;height:1.5rem;background:#ffffff;border:1px solid #8d8d8d" aria-hidden="true"></span> `#ffffff` |
| Gray 10  | 전역 라이트 배경 | `$background` | `#f4f4f4` | <span style="display:inline-block;width:1.5rem;height:1.5rem;background:#f4f4f4;border:1px solid #8d8d8d" aria-hidden="true"></span> `#f4f4f4` |
| Gray 90  | 전역 다크 배경   | `$background` | `#262626` | <span style="display:inline-block;width:1.5rem;height:1.5rem;background:#262626;border:1px solid #8d8d8d" aria-hidden="true"></span> `#262626` |
| Gray 100 | 전역 다크 배경   | `$background` | `#161616` | <span style="display:inline-block;width:1.5rem;height:1.5rem;background:#161616;border:1px solid #8d8d8d" aria-hidden="true"></span> `#161616` |

<a id="light-themes"></a>

### 라이트 테마

Carbon의 라이트 테마는 White와 Gray 10 두 가지다. 활성화된 UI 요소의 색상은 주로 White부터 Gray 20까지 사용하며, 글자와 아이콘은 Gray 100부터 Gray 60까지 사용한다.

모든 테마는 (v11) [Carbon Design System 키트](https://www.carbondesignsystem.com/getting-started/designing/design-resources/tab-1#base-libraries)에 포함되어 있다.

<a id="layering-model-2"></a>

#### 층 구성 모델

라이트 테마에서는 White와 Gray 10을 번갈아 겹친다.

- **White 테마:** 전역 배경색으로 White를 사용하고, 첫 번째 층의 컴포넌트 배경에 Gray 10을 사용한다. 두 번째 층에는 White를, 세 번째 층에는 Gray 10을 사용한다.
- **Gray 10 테마:** 전역 배경색으로 Gray 10을 사용하고, 첫 번째 층의 컴포넌트 배경에 White를 사용한다. 두 번째 층에는 Gray 10을, 세 번째 층에는 White를 사용한다.

<a id="white"></a>

##### White

![White 테마의 대시보드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-overview-themes-white.png)

<a id="gray-10"></a>

##### Gray 10

![Gray 10 테마의 대시보드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-overview-themes-gray10.png)

##### 올바른 예

![White 배경 위의 Gray 10 드롭다운](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Light_theme_01.png)

White 배경 위의 Gray 10 드롭다운

##### 잘못된 예

![Gray 20 배경 위의 Gray 10 드롭다운](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Light_theme_04.png)

중간 명도 사용을 피한다.

<a id="dark-themes"></a>

### 다크 테마

Carbon의 다크 테마는 Gray 90과 Gray 100 두 가지다. 활성화된 UI 요소의 색상은 주로 Gray 100부터 Gray 70까지 사용하며, 글자와 아이콘은 White부터 Gray 50까지 사용한다.

모든 테마는 [디자인 키트](https://www.carbondesignsystem.com/designing/kits/figma/)에서 제공한다.

<a id="layering-model-3"></a>

#### 층 구성 모델

다크 테마에서는 층을 하나 추가할 때마다 한 단계씩 밝아진다.

- **Gray 90 테마:** 전역 배경색으로 Gray 90을 사용하고, 첫 번째 층의 컴포넌트 배경에 Gray 80을 사용한다. 두 번째 층에는 Gray 70을, 세 번째 층에는 Gray 60을 사용한다.
- **Gray 100 테마:** 전역 배경색으로 Gray 100을 사용하고, 첫 번째 층의 컴포넌트 배경에 Gray 90을 사용한다. 두 번째 층에는 Gray 80을, 세 번째 층에는 Gray 70을 사용한다.

<a id="gray-90"></a>

##### Gray 90

![Gray 90 테마의 대시보드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-overview-themes-gray90.png)

<a id="gray-100"></a>

##### Gray 100

![Gray 100 테마의 대시보드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-overview-themes-gray100.png)

##### 올바른 예

![Gray 100 배경 위의 Gray 90 드롭다운](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Dark_theme_01_new.png)

Gray 100 배경 위의 Gray 90 드롭다운

##### 잘못된 예

![Gray 90 배경 위의 Gray 100 드롭다운](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Dark_theme_04_new.png)

고대비 모드를 사용하는 경우가 아니면 배경보다 어두운 컴포넌트를 배치하지 않는다.

<a id="high-contrast-moments"></a>

### 고대비를 사용하는 경우

어두운 배경 위에 밝은 컴포넌트를, 밝은 배경 위에 어두운 컴포넌트를 배치하면 도움이 되는 경우가 있다. 이 방법은 주의를 집중시키거나 시각적 긴장감을 만드는 데 유용하다. 툴팁처럼 `inverse` 토큰을 통해 테마에 고대비가 이미 포함된 경우도 있다. 라이트 테마 페이지에 다크 UI 셸 헤더를 배치하는 것처럼 [영역별 테마](guidelines.md#inline-theming)를 적용하여 고대비를 만들 수도 있다.

#### 올바른 예

![라이트 테마의 고대비 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/High_contrast_01.png)

#### 올바른 예

![다크 테마의 고대비 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/High_contrast_02.png)

<a id="tokens"></a>

## 토큰

토큰은 색상을 일관되고 재사용 가능하며 확장 가능한 방식으로 적용하는 방법이다. 색상을 사용하는 방식을 실제 값과 분리한다. 16진수 코드처럼 직접 적은 값 대신 토큰을 사용한다. 토큰을 사용하면 값을 대규모로 바꿀 수 있어 디자인 언어의 변경을 쉽게 반영할 수 있으며, 영역별 테마와 라이트·다크 모드 같은 색상 기능도 구현할 수 있다.

각 토큰에는 역할과 값이 할당된다. 역할은 어느 요소에 토큰을 적용할지 정하고, 값은 선택한 테마에서 실제로 표시되는 색상 코드다. 색상 토큰의 이름과 역할은 테마가 달라도 같으며, 할당되는 값만 바뀐다. 예를 들어 `$text-secondary`는 내부적으로 테마에 따라 `Gray 70`이나 `Gray 30`에 동적으로 연결될 수 있다.

전체 색상 토큰 목록은 [토큰](tokens.md) 탭을 참고한다.

<a id="token-names"></a>

### 토큰 이름

토큰을 올바르게 적용할 수 있도록 이름 자체에 역할을 나타낸다. 이름의 첫 부분은 `background`, `text`, `border`처럼 색상을 적용할 일반 UI 요소를 가리킨다. 두 번째 부분은 `$border-subtle`, `$text-primary`처럼 해당 요소 그룹 안의 구체적인 역할을 나타낸다. 일부 토큰에는 `$background-hover`처럼 끝에 상호작용 상태도 포함된다.

![White와 Gray 100 테마에서 같은 토큰을 사용하는 일반 텍스트 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-overview-tokens.png)

이 텍스트 입력은 White 테마(왼쪽)와 Gray 100 테마(오른쪽)에서도 컴포넌트의 색상 토큰이 같음을 보여 준다.

<a id="core-tokens"></a>

### 핵심 토큰

여러 컴포넌트에 공통으로 적용할 수 있는 색상 토큰을 *핵심 토큰*이라고 한다. 핵심 색상 토큰은 적용 대상인 일반 UI 요소에 따라 크게 10개 그룹으로 나눈다. 토큰을 그룹으로 묶으면 찾고 적용하기 쉽다. 상호작용 상태 토큰도 기본 활성 상태 토큰과 같은 그룹에 포함한다. `$overlay`, `$highlight`, `$interactive`처럼 그룹에 속하지 않고 독립적으로 존재하는 핵심 토큰도 있다.

일부 핵심 토큰은 *층 토큰*이라는 추가 그룹에도 속한다. 이 토큰은 컴포넌트에 층 구성 모델을 구현하는 데 사용한다. 자세한 내용은 [사용 지침](guidelines.md) 탭을 참고한다.

| 토큰 그룹          | 적용 대상                                         |
| ------------------ | ------------------------------------------------- |
| 배경               | 페이지 또는 기본 배경                             |
| 층                 | 겹쳐지는 배경: 층 토큰 포함                       |
| 입력 배경          | 폼과 입력 요소의 배경: 층 토큰 포함               |
| 테두리             | 요소 사이와 주변의 구분선·선·테두리: 층 토큰 포함 |
| 글자               | 글자와 글자 스타일                                |
| 링크               | 독립 링크와 문장 안의 링크                        |
| 아이콘             | 아이콘과 픽토그램                                 |
| 상태 표시(Support) | 알림 요소와 상태 표시                             |
| 포커스             | 포커스 상태                                       |
| 스켈레톤           | 스켈레톤 상태                                     |

<a id="component-tokens"></a>

### 컴포넌트 토큰

일부 컴포넌트에는 *컴포넌트 토큰*이라는 전용 색상 토큰이 있다. 이 토큰은 특정 컴포넌트에 연결된 속성을 나타낸다. 핵심 토큰처럼 전역으로 사용하지 않으며, 해당 컴포넌트 이외의 용도로 사용해서는 안 된다. 전체 목록은 [토큰](tokens.md) 탭을 참고한다.

각 컴포넌트에 토큰이 어떻게 적용되는지는 해당 컴포넌트의 스타일 페이지를 참고한다.

- [버튼](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications#color)
- [태그](https://www.carbondesignsystem.com/building-blocks/core/components/tag/specifications#color)
- [알림](https://www.carbondesignsystem.com/building-blocks/core/components/notification/specifications#color)

<a id="interaction-states"></a>

## 상호작용 상태

각 테마에는 기본 활성 상태의 핵심 토큰 외에 5가지 상호작용 상태를 정의한 토큰이 있다. 상호작용 토큰은 기본 토큰 이름 끝에 상태 이름을 붙인다. 예를 들어 `$background`의 호버 상태 토큰은 `$background-hover`다.

상호작용 토큰의 색상 층 구성 원칙은 다음과 같다.

- Black부터 Gray 70까지의 값은 상호작용 상태에서 더 밝아진다.
- Gray 60부터 White까지의 값은 상호작용 상태에서 더 어두워진다.

![호버 상태 팔레트](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-overview-interactive.png)

<a id="hover"></a>

### 호버

호버는 마우스 커서가 상호작용 요소 위에 올라갔을 때 나타나는 미묘한 시각 변화다. 전용 토큰을 사용하며, `$background-hover`처럼 기본 토큰 이름 끝에 `-hover`를 붙여 구분한다.

IBM 테마의 호버 토큰 값은 기본 색상 팔레트에서 인접한 두 단계 사이의 “반 단계”다. 기본 팔레트 단계에는 포함되지 않으며 별도의 색상 범위를 갖는다. 호버 색상은 호버 상태 이외의 용도로 사용하면 안 된다.

- Black부터 70까지의 값은 호버 상태에서 반 단계 밝아진다.
- 60부터 White까지의 값은 호버 상태에서 반 단계 어두워진다.

기본 활성 상태에서 `secondary` 색상을 사용하는 글자나 아이콘은 호버 시 `primary` 색상으로 바뀌며 미묘하게 강조된다. 이때 대부분 글자·아이콘뿐 아니라 배경의 호버 색상도 함께 바뀐다. 예를 들어 넘침 메뉴는 기본 활성 상태에서 `$text-secondary`와 `$layer`를 사용하고, 호버 시 글자는 `$text-primary`, 배경은 `$layer-hover`로 바뀐다.

![호버 상태의 색상은 반 단계 차이가 난다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-overview-interactive-hover.png)

White 테마에서 `$layer`의 기본 활성 색상(1)은 값이 10이고, `$layer-hover`(2)는 값이 15다.

<a id="active"></a>

### 눌림

눌림 상태는 버튼의 `click`, `tap`, 누르고 있는 동작을 나타낼 수 있다. `$button-primary-active`처럼 기본 이름 뒤에 `-active`를 붙여 구분한다. 눌림 값은 IBM 색상 척도에서 두 단계 밝거나 어둡다. 예를 들어 Blue 60의 눌림 상태는 Blue 80이다.

- 100부터 70까지의 값은 눌림 상태에서 두 단계 밝아진다.
- 60부터 10까지의 값은 눌림 상태에서 두 단계 어두워진다.

예외로 White는 Gray 10과 같은 눌림 값을 사용하고, Black은 Gray 100과 같은 눌림 값을 사용한다.

![눌림 상태의 색상은 두 단계 차이가 난다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-overview-interactive-active.png)

White 테마에서 `$button-primary`의 기본 활성 색상(1)은 Blue 60이고, `$button-primary-active`의 눌림 색상(2)은 Blue 80이다.

<a id="selected"></a>

### 선택

선택 상태는 어떤 입력 방식으로든 사용자가 UI에서 고른 항목이나 옵션을 나타낸다. `$layer-selected-01`처럼 기본 이름 뒤에 `-selected`를 붙여 구분한다. 선택 상태의 색상은 IBM 색상 척도에서 한 단계 밝거나 어둡다. 예를 들어 Gray 100의 선택 상태는 Gray 90이다.

- 100부터 70까지의 값은 선택 상태에서 한 단계 밝아진다.
- 60부터 10까지의 값은 선택 상태에서 한 단계 어두워진다.

예외로 White는 Gray 10과 같은 선택 값을 사용하고, Black은 Gray 100과 같은 선택 값을 사용한다.

기본 활성 상태에서 `secondary` 색상을 사용하는 글자나 아이콘은 선택 시 `primary` 색상으로 바뀌며 미묘하게 강조된다. 이때 대부분 글자·아이콘뿐 아니라 배경의 선택 색상도 함께 바뀐다.

![선택 상태의 색상은 한 단계 차이가 난다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-overview-interactive-selected.png)

White 테마에서 `$layer`의 기본 활성 색상(1)은 Gray 10이고, `$layer-selected`의 선택 색상(2)은 Gray 20이다.

<a id="focus"></a>

### 포커스

포커스 상태는 키보드나 음성으로 탐색할 때 페이지의 현재 요소에 주의를 집중시킨다. Carbon에서는 보통 요소 주위의 2px 테두리로 포커스를 표시한다. 페이지에서 쉽게 찾고 구별할 수 있도록 대부분의 포커스 상태는 테마마다 `$focus` 토큰으로 제어하는 하나의 색상을 사용한다.

- 라이트 테마의 포커스 상태는 보통 Blue 60 테두리로 표시한다.
- 다크 테마의 포커스 상태는 보통 White 테두리로 표시한다.

예외는 고대비를 사용하는 경우이며, 이때는 `$focus-inverse` 색상을 사용한다.

모든 상호작용 요소에는 포커스 상태가 필요하며 색상 대비 3:1을 충족해야 한다. 적절한 3:1 대비를 확보하기 위해 포커스 테두리와 요소 사이에 `$focus-inset` 테두리를 사용하는 경우가 많다.

![포커스 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-overview-interactive-focus.png)

White 테마의 `$focus` 색상(1)과 Gray 90 테마의 `$focus` 색상(2)

<a id="disabled"></a>

### 비활성

권한, 의존 조건, 선행 조건 때문에 사용자가 컴포넌트를 조작할 수 없을 때 비활성 상태를 적용한다. 비활성 상태는 상호작용 기능을 완전히 제거하므로 호버나 포커스를 받지 않는다. 원문은 비활성 스타일이 WC3 대비 준수 기준의 대상이 아니며, 의도적으로 흐리게 표시하여 강조를 낮춘다고 설명한다.

비활성 요소는 원래 색상과 관계없이 항상 회색 계열로 표시한다. 구체적인 스타일은 컴포넌트 안의 요소와 배치된 층에 따라 달라진다. `$layer-disabled`처럼 전용 비활성 토큰이 있는 경우도 있고, 여러 요소를 묶어 `$text-disabled` 같은 공통 비활성 토큰을 사용하는 경우도 있다.

- 라이트 테마의 비활성 색상 값 범위는 White부터 Gray 50까지다.
- 다크 테마의 비활성 색상 값 범위는 Gray 90부터 Gray 40까지다.

<a id="accessibility"></a>

## 접근성

사용자가 쉽게 이용할 수 있는 색상과 인터페이스를 선택할 때 가장 중요한 고려사항은 여러 형태의 대비를 활용하는 것이다. 접근 가능한 색상을 고르려면 표준과 권장 사항을 알아야 한다.

### [IBM Design Language: 접근성](https://www.ibm.com/design/language/color#accessibility)

### [IBM 접근성: 색상과 대비](https://www.ibm.com/able/toolkit/design/visual/color-and-contrast)

<a id="contrast-ratios"></a>

### 대비 비율

대비는 두 요소 사이의 밝기 차이다. [웹 콘텐츠 접근성 지침(WCAG)](https://www.w3.org/TR/WCAG21/)은 읽기에 필요한 최소 대비를 충족하는 구체적인 비율을 정한다. 일반적으로 24px 미만의 작은 글자는 4.5:1 대비가 필요하고, 24px보다 큰 글자는 3:1 대비가 필요하다. 데이터 시각화 같은 그래픽 요소에도 3:1 대비가 필요하다.

IBM 팔레트는 Black, White, 각 색상 계열의 10개 값으로 이루어진 12단계로 구성된다. 다음 표는 두 색상 사이에서 자주 사용하는 대비 비율을 확보하는 데 필요한 최소 단계 수를 보여 준다.

![색상 단계를 보여 주는 그림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/colorgrades_table.png)

| 색상 1 | 색상 2: 대비 4.5:1      | 색상 2: 대비 3:1        |
| ------ | ----------------------- | ----------------------- |
| Black  | 50부터 White까지: 6단계 | 60부터 White까지: 5단계 |
| 100    | 50부터 White까지: 5단계 | 60부터 White까지: 4단계 |
| 90     | 50부터 White까지: 4단계 | 60부터 White까지: 3단계 |
| 80     | 40부터 White까지: 4단계 | 50부터 White까지: 3단계 |
| 70     | 30부터 White까지: 4단계 | 40부터 White까지: 3단계 |
| 60     | 20부터 White까지: 4단계 | 20부터 White까지: 4단계 |
| 50     | 90부터 Black까지: 4단계 | 80부터 Black까지: 3단계 |
| 40     | 80부터 Black까지: 4단계 | 70부터 Black까지: 3단계 |
| 30     | 70부터 Black까지: 4단계 | 70부터 Black까지: 4단계 |
| 20     | 70부터 Black까지: 5단계 | 60부터 Black까지: 4단계 |
| 10     | 60부터 Black까지: 5단계 | 50부터 Black까지: 4단계 |
| White  | 60부터 Black까지: 6단계 | 50부터 Black까지: 5단계 |

<a id="resources"></a>

## 참고 자료

### [RGB 색상 팔레트(.ase·.clr)](https://github.com/carbon-design-system/carbon/raw/refs/heads/main/packages/colors/artifacts/IBM_Colors.zip)

### [Elements 패키지: 색상](https://github.com/carbon-design-system/carbon/tree/main/packages/colors)
