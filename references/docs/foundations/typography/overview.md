# Typography — 타이포그래피 / 개요 (overview)

- 원문: [typography / overview](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/typography/overview.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-29
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

Carbon의 타이포그래피 체계는 IBM Plex와 세심하게 설계한 크기 척도, 스타일, 굵기를 사용하여 계층을 만들고, 정보를 구성하고, 사용자를 안내합니다.

<a id="type-tokens-and-sets"></a>

## 글자 토큰과 글자 스타일 세트

Carbon은 두 가지 글자 스타일 세트에 속한 글자 토큰으로 타이포그래피를 관리합니다. 글자 토큰은 글자 크기, 굵기, 리딩(행간) 같은 타이포그래피 요소를 미리 설정한 구성입니다. 제품에서 [IBM Plex](http://ibm.com/plex)와 함께 사용하도록 정밀하게 조정되어 있습니다. 적절한 글자 스타일은 레이아웃이나 템플릿의 구조에 따라 선택합니다. 레이아웃에는 서로 다른 글자 계층이 필요한 여러 구조 단계나 영역이 있을 수 있습니다.

<a id="productive-and-expressive-type-sets"></a>

### 업무용 글자 스타일 세트와 표현용 글자 스타일 세트

업무용 글자 스타일 세트는 주로 제품 화면에 사용합니다. 콘텐츠를 더 압축해서 보여 주면 사용자가 작업에 집중하는 데 도움이 되는 영역입니다. 업무용 스타일은 함께 작동하여 정보의 계층을 지원하고 사용자가 무엇을 기대할지 알게 합니다. 반면, 더 큰 표현용 글자 스타일은 편집 및 마케팅 디자인에서 글자를 더 극적이고 시각적으로 사용할 수 있게 합니다. 이 글자 스타일은 긴 글을 읽거나 훑어보기에 좋지만, 제품에서 사용하면 주의를 분산시킬 수 있습니다.

**본문 스타일**과 **보조 스타일**에는 같은 종류의 스타일이 제공됩니다. 업무용 스타일 이름에는 `-01` 접미사가 붙고, 표현용 스타일 이름에는 `-02` 접미사가 붙습니다.

제목 세트는 두 가지입니다. 두 세트의 가장 큰 차이는 코드로 구현하는 방식입니다. 업무용 글자 스타일 세트는 고정 제목을 사용합니다. 표현용 제목은 반응형이며, 화면 전환점에 따라 글자 스타일의 크기가 달라집니다.

자세한 내용은 [스타일 선택 전략](style-strategies.md)과 [글자 스타일 세트](type-sets.md)를 참조하세요.

<a id="typeface-ibm-plex"></a>

## 서체: IBM Plex

Carbon은 오픈 소스 서체인 **IBM Plex**를 사용합니다. IBM Plex는 세계적인 기술 기업인 IBM의 요구를 충족하고, IBM의 정신과 신념, 디자인 원칙을 반영하도록 세심하게 설계되었습니다. IBM Plex는 [Plex GitHub 저장소](https://github.com/ibm/plex)에서 확인하고 내려받을 수 있습니다.

| 예시           | 원본 스타일                     |
| -------------- | ------------------------------- |
| IBM Plex Sans  | cds--type                       |
| IBM Plex Serif | cds--type-serif cds--type-serif |
| IBM Plex Mono  | cds--type-mono cds--type-mono   |

<a id="sans-serif-font-stack"></a>

### 산세리프 대체 서체 목록

```scss
font-family: "IBM Plex Sans", "Helvetica Neue", Arial, sans-serif;
```

<a id="serif-font-stack"></a>

### 세리프 대체 서체 목록

```scss
font-family: "IBM Plex Serif", "Georgia", Times, serif;
```

<a id="mono-font-stack"></a>

### 모노스페이스 대체 서체 목록

```scss
font-family:
  "IBM Plex Mono", "Menlo", "DejaVu Sans Mono", "Bitstream Vera Sans Mono",
  Courier, monospace;
```

<a id="scale"></a>

## 크기 척도

IBM의 글자 크기 척도는 하나의 방정식을 바탕으로 합니다. 모든 유형의 경험에서 계층을 제공하도록 이 공식을 만들었습니다. 공식에서는 y₀=12 px라고 가정합니다.

| rem   | px      |
| ----- | ------- |
| 0.75  | Plex 12 |
| 0.875 | Plex 14 |
| 1     | Plex 16 |
| 1.125 | Plex 18 |
| 1.25  | Plex 20 |
| 1.5   | Plex 24 |
| 1.75  | Plex 28 |
| 2     | Plex 32 |
| 2.25  | Plex 36 |
| 2.625 | Plex 42 |
| 3     | Plex 48 |
| 3.375 | Plex 54 |
| 3.75  | Plex 60 |
| 4.25  | Plex 68 |
| 4.75  | Plex 76 |
| 5.25  | Plex 84 |
| 5.75  | Plex 92 |

Xn = Xn-1 + {INT[(n-2)/4] + 1} * 2<br />Xn: n 단계의 글자 크기. Xn-1: n-1 단계의 글자 크기.

<a id="style"></a>

## 스타일

타이포그래피는 목적에 맞는 시각적 질감을 만들어, 사용자가 글을 읽고 정보의 계층을 이해하도록 안내합니다. 적절한 글자 표현과 절제된 글자 스타일 사용은 콘텐츠의 표시 방식을 관리하고, 콘텐츠를 유용하고 단순하며 효과적으로 유지하는 데 도움이 됩니다.

<a id="weights"></a>

### 굵기

글자 굵기는 강조를 더하고 콘텐츠의 계층을 구분할 수 있는 중요한 타이포그래피 변수입니다. 글자 굵기와 크기의 조합은 신중하게 균형을 맞춰야 합니다. 같은 크기에서는 굵은 글자가 가는 글자보다 항상 더 강조됩니다. 그러나 가는 글자의 크기가 굵은 글자보다 훨씬 크면, 가는 글자가 계층상 더 높은 위치를 차지할 수 있습니다.

디지털 경험에서는 IBM Plex Light, Regular, SemiBold 사용을 권장합니다. SemiBold 굵기는 구역 제목에 적합하지만, 긴 글에는 사용하지 않아야 합니다.

| 예시          | 원본 스타일        |
| ------------- | ------------------ |
| 세미볼드(600) | cds--type-semibold |
| 레귤러(400)   | cds--type-regular  |
| 라이트(300)   | cds--type-light    |

<a id="italic"></a>

### 기울임꼴

각 굵기에는 기울임꼴 스타일이 있습니다. 문장에서 특정 단어를 강조해야 할 때만 사용해야 합니다. 예를 들어 작품 제목, 기술 용어, 기기 이름, 캡션이 이에 해당합니다.

| 예시                   | 원본 스타일                         |
| ---------------------- | ----------------------------------- |
| 세미볼드 기울임꼴(600) | cds--type-semibold cds--type-italic |
| 레귤러 기울임꼴(400)   | cds--type-regular cds--type-italic  |
| 라이트 기울임꼴(300)   | cds--type-light cds--type-italic    |

<a id="type-color"></a>

## 글자색

글자색은 읽기 쉬움과 접근성을 가장 우선하여 신중하게 선택해야 합니다. 이어지는 본문에는 중립색 글자를 유지하세요. 주요 동작에는 기본 파란색을 사용하세요.

### 올바른 예

![본문에 중립색을 사용한 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Typography_overview_Type-color-1.svg)

### 잘못된 예

![아무 이유 없이 마젠타색을 사용한 문장](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Typography_overview_Type-color-2.svg)

### 올바른 예

![본문에 중립색을 사용한 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Typography_overview_Type-color-3.svg)

### 잘못된 예

![색상은 장식용이 아님을 보여 주는 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Typography_overview_Type-color-4.svg)

### 올바른 예

![아이콘이 있는 링크](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Typography_overview_Type-color-5.svg)

글자 링크와 주요 동작에는 기본 파란색을 사용합니다.

### 올바른 예

![아이콘이 있는 다운로드 동작](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Typography_overview_Type-color-6.svg)

보조 동작에는 Gray 100과 아이콘을 사용합니다.

### 올바른 예

![“이런, 문제가 발생했습니다!”라는 색상 글자](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Typography_overview_Type-color-7.svg)

글자색을 사용하는 다른 사례로는 코드 조각, 경고, 알림 등이 있습니다.

### 올바른 예

![색상 글자로 구문을 강조한 코드 조각](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Typography_overview_Type-color-8.svg)
