# Accordion — 아코디언 / 사양 (specifications)

- 원문: [accordion / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/accordion/specifications)
- 원문 갱신일: 2026-09-09
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

아코디언은 세로로 쌓은 헤더 목록이다. 각 헤더는 연결된 콘텐츠 구역을 보여 주거나 숨긴다.

<a id="color"></a>

## 색상

| 요소   | 속성          | 색상 토큰        |
| ------ | ------------- | ---------------- |
| 제목   | color         | `$text-primary`  |
| 콘텐츠 | color         | `$text-primary`  |
| 아이콘 | fill          | `$icon-primary`  |
| 헤더   | border-top    | `$border-subtle` |
|        | background    | 투명             |
| 패널   | border-bottom | `$border-subtle` |
|        | background    | 투명             |

<a id="interactive-states"></a>

### 상호작용 상태

| 요소   | 상태        | 속성       | 색상 토큰        |
| ------ | ----------- | ---------- | ---------------- |
| 헤더   | 마우스 올림 | background | `$layer-hover`   |
|        | 포커스      | border     | `$focus`         |
|        | 비활성      | border-top | `$border-subtle` |
| 제목   | 비활성      | background | `$text-disabled` |
| 아이콘 | 비활성      | fill       | `$icon-disabled` |

**기본**

![기본 정렬 아코디언의 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-style-2.png)

**맞붙임**

![맞붙임 정렬 아코디언의 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-style-3.png)

<a id="typography"></a>

## 글자

모든 아코디언 제목은 문장형 대소문자로 쓴다. 자세한 내용은 아코디언 [콘텐츠 지침](guidelines.md#content)을 참고한다.

| 요소   | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰  |
| ------ | ----------------- | ------------- | ---------- |
| 제목   | 14 / 0.875        | Regular / 400 | `$body-01` |
| 콘텐츠 | 14/ 0.875         | Regular / 400 | `$body-01` |

<a id="structure"></a>

## 구조

열린 패널에는 최대 높이가 없지만 세로 공간이 제한되면 아코디언이 [스크롤](guidelines.md#scrolling-content)될 수 있다. 아코디언 너비는 콘텐츠, 레이아웃, 페이지 디자인에 따라 다르다. 헤더에 쓰는 아이콘은 `chevron`이다. 아코디언은 기본적으로 들여 쓴 정렬이지만 맞붙임 정렬로 설정할 수도 있다.

<a id="default-alignment"></a>

### 기본 정렬

| 요소   | 속성           | px / rem | 간격 토큰     |
| ------ | -------------- | -------- | ------------- |
| 헤더   | height         | 40 / 2.5 | –             |
| 항목   | border-top     | 1        | –             |
| 제목   | margin-left    | 16 / 1   | `$spacing-05` |
| 패널   | padding-top    | 8 / 0.5  | `$spacing-03` |
|        | padding-bottom | 24 / 1.5 | `$spacing-06` |
|        | padding-right  | 25%      | –             |
|        | padding-left   | 16 / 1   | `$spacing-05` |
| 아이콘 | size           | 16 / 1   | –             |
|        | padding-right  | 16 / 1   | `$spacing-05` |

![기본 정렬 아코디언의 구조 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-style-4.png)

_기본 정렬 아코디언의 구조 치수 | px / rem_

![기본 정렬 아코디언의 간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-style-5.png)

_기본 정렬 아코디언의 간격 치수 | px / rem_

<a id="flush-alignment"></a>

### 맞붙임(flush) 정렬

| 요소   | 속성           | px / rem | 간격 토큰     |
| ------ | -------------- | -------- | ------------- |
| 헤더   | height         | 40 / 2.5 | –             |
| 항목   | border-top     | 1        | –             |
| 제목   | margin-left    | 0        | –             |
| 패널   | padding-top    | 8 / 0.5  | `$spacing-03` |
|        | padding-bottom | 24 / 1.5 | `$spacing-06` |
|        | padding-right  | 25%      | –             |
|        | padding-left   | 0        | –             |
| 아이콘 | size           | 16 / 1   | –             |
|        | padding-right  | 0        | –             |

![맞붙임 정렬 아코디언의 구조 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-style-6.png)

_맞붙임 정렬 아코디언의 구조 치수 | px / rem_

![맞붙임 정렬 아코디언의 간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-style-7.png)

_맞붙임 정렬 아코디언의 간격 치수 | px / rem_

<a id="margin-right"></a>

### 오른쪽 바깥 여백

아코디언의 오른쪽 바깥 여백은 너비에 따라 바뀐다. 너비가 640px 이상인 아코디언은 `margin-right: 25%`이며, 백분율은 아코디언이 들어간 컨테이너 너비를 기준으로 한다. 더 좁은 너비에서는 `margin-right`가 고정 크기다.

아코디언 안의 본문은 제목을 포함해 항상 margin-right 규칙을 따른다. 하지만 입력과 다른 컴포넌트는 아코디언 패널 전체 너비까지 넓어질 수 있다.

| 아코디언 너비 | margin-right | 간격 토큰     |
| ------------- | ------------ | ------------- |
| > 640         | 25%          | –             |
| 420-640px     | 64px / 4rem  | `$spacing-10` |
| < 420         | 16px / 1rem  | `$spacing-05` |

<a id="sizes"></a>

## 크기

| 요소 | 크기        | 높이(px/rem) |
| ---- | ----------- | ------------ |
| 헤더 | Small (sm)  | 32 / 2       |
|      | Medium (md) | 40 / 2.5     |
|      | Large (lg)  | 48 / 3       |

![아코디언 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/accordion-style-size.png)
