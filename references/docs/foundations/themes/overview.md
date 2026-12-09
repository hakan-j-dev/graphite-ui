# Themes — 테마 / 개요 (overview)

- 원문: [themes / overview](https://www.carbondesignsystem.com/building-blocks/foundations/themes/overview)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/themes/overview.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

테마는 브랜드나 제품의 시각적 정체성과 미적 요구 사항에 맞게 컴포넌트 스타일을 조정한다.

<a id="theming-basics"></a>

## 테마의 기초

테마는 기존 컴포넌트를 특정한 시각적 스타일에 맞게 수정하는 데 사용한다. 개발자는 Carbon의 토큰을 사용하여 개별 컴포넌트를 수정하지 않고 공통 변수 집합만 바꾸어 모든 컴포넌트를 쉽게 맞춤 설정할 수 있다.

<a id="theme-terms"></a>

### 테마 용어

| 용어   | 정의                                                                                           |     |
| ------ | ---------------------------------------------------------------------------------------------- | --- |
| _테마_ | 특정한 미적 표현을 만들기 위해 토큰에 지정한 시각적 속성의 모음                                |     |
| _토큰_ | 테마에 값을 지정하는 역할 기반 식별자. 토큰은 공통으로 사용하며 테마가 달라져도 바뀌지 않는다. |     |
| _역할_ | 토큰을 체계적으로 사용하는 용도. 역할은 테마 사이에서 바꿀 수 없다.                            |     |
| _값_   | 토큰에 지정하는 실제 스타일 값. 예를 들어 16진수 색상 코드가 있다.                             |     |

<a id="default-theme"></a>

### 기본 테마

Carbon은 [색상 사용 지침](../color/guidelines.md)에 나온 네 가지 테마를 제공한다.

White 대신 Gray 10, Gray 90 또는 Gray 100을 기본 테마로 사용하려면 `with`로 Sass 모듈을 설정한다.

<a id="customizing-a-theme"></a>

## 테마 맞춤 설정

기본 테마를 출발점으로 삼아 디자이너와 개발자는 자체 컴포넌트와 스타일이 기본값과 어떻게 달라질지 정의할 수 있다. 기본 토큰 값 중 하나, 일부 또는 전부를 바꾸면 새 테마가 만들어진다. 개발자는 `with`로 Sass 모듈을 설정하여 새 값을 구성한다. 이를 통해 기본 테마의 값을 대체하거나 새로운 사용자 정의 토큰을 추가할 수도 있다.

<a id="tokens"></a>

## 토큰

토큰을 사용하면 한 곳의 코드만 바꾸어 시스템 전체에 효과를 적용할 수 있다. 토큰은 모든 컴포넌트에서 사용하며, 전체의 패턴과 스타일을 일관되게 유지하는 데 도움이 된다.

모든 토큰은 Carbon 컴포넌트 소스 코드에 미리 포함되어 있다. 토큰에는 `$` 접두사를 붙인다. 예: `$layer-01`. 토큰은 다른 토큰 안에 중첩될 수도 있다. 예를 들어 기본 테마에서 `$interactive`는 IBM Design Language 색상 팔레트의 `$blue-60` 토큰을 호출하여 값을 사용한다.

토큰에는 여러 범주가 있다.

- 색상
- 간격
- 타이포그래피
- 공통

사용 가능한 전체 토큰 목록은 `@carbon/themes` 패키지의 테마별 소스인 [white](https://github.com/carbon-design-system/carbon/blob/main/packages/themes/src/white.ts), [g10](https://github.com/carbon-design-system/carbon/blob/main/packages/themes/src/g10.js), [g90](https://github.com/carbon-design-system/carbon/blob/main/packages/themes/src/g90.ts), [g100](https://github.com/carbon-design-system/carbon/blob/main/packages/themes/src/g100.ts)에서 확인할 수 있다.

<a id="color"></a>

### 색상

각 테마에는 공통 역할과 용도에 따라 정한 범용 색상 변수를 지정한다. 이렇게 하면 스타일을 자유롭게 조정하면서도 테마 간에 색상을 일관되게 적용할 수 있다. 자세한 내용은 [색상](../color/overview.md) 페이지를 참고한다.

<a id="spacing"></a>

### 간격

개별 컴포넌트를 만들 때 간격 척도를 사용한다. 세부 설계에서 적절한 공간적 관계를 만드는 데 필요한 작은 단위를 포함한다. 자세한 내용은 [간격](../spacing/overview.md) 페이지를 참고한다.

<a id="typography"></a>

### 타이포그래피

타이포그래피에는 토큰으로 맞춤 설정할 수 있는 네 가지 글자 스타일 범주인 범용, 업무용, 편집용, 추가 스타일이 있다. 이 토큰은 컴포넌트 내부와 레이아웃 전체에서 사용한다. 글자 토큰은 시스템 전반에서의 역할에 따라 정한다. 자세한 내용은 [타이포그래피](../typography/overview.md) 페이지를 참고한다.

<a id="global"></a>

### 공통

그 밖의 범주에는 공통 변수와 컴포넌트별 변수가 있다. 이 변수는 층의 사용 방식이나 테두리 너비처럼 컴포넌트의 더 일반적인 스타일을 제어한다. 사용 가능한 전체 토큰 목록은 [`@carbon/themes` 패키지의 소스](https://github.com/carbon-design-system/carbon/blob/main/packages/themes/src/white.ts)에서 확인할 수 있다.

<a id="theming-applied"></a>

## 테마 적용

다음 예는 서로 다른 테마의 관계를 보여 준다. 각 테마는 같은 변수와 역할을 공유하며, 테마마다 값만 바뀐다.

![기본 테마 적용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/themes-1.png)

| 키  | 토큰              | 역할               | White 테마 값 | Gray 100 테마 값 |
| --- | ----------------- | ------------------ | ------------- | ---------------- |
| 1   | `$text-secondary` | 라벨 색상          | Gray 70       | Gray 30          |
| 2   | `$text-primary`   | 기본 텍스트 색상   | Gray 100      | Gray 10          |
| 3   | `$border-strong`  | 아래쪽 테두리 색상 | Gray 50       | Gray 60          |
| 4   | `$icon-primary`   | 기본 아이콘 색상   | Gray 100      | Gray 10          |
| 5   | `$field-01`       | 입력 영역 색상     | Gray 10       | Gray 90          |
| 6   | `$background`     | 페이지 배경        | White         | Gray 100         |

<a id="resources"></a>

## 참고 자료

### [Carbon themes 패키지](https://github.com/carbon-design-system/carbon/tree/main/packages/themes)
