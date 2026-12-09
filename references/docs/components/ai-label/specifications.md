# AI label — AI 라벨 / 사양 (specifications)

- 원문: [ai-label / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

AI 라벨은 UI에서 AI를 식별한다. AI 아이콘을 시각적으로 알아보게 하여 투명성을 높이고, 설명 가능성 팝오버를 연다.

<a id="overview"></a>

## 개요

이 페이지는 색상, 글자, 구조, 크기 같은 시각 사양을 기록한다.

<a id="color"></a>

## 색상

<a id="default-color"></a>

### 기본 색상

| 상태        | 요소 | 속성       | 색상 토큰             |
| ----------- | ---- | ---------- | --------------------- |
| 활성        | 글   | text color | `$text-primary`       |
|             | 버튼 | border     | `$border-inverse`     |
|             |      | background | `transparent`         |
| 마우스 올림 | 글   | text color | `$text-inverse`       |
|             | 버튼 | border     | `$border-inverse`     |
|             |      | background | `$background-inverse` |
| 포커스      | 버튼 | border     | `$focus`              |

![기본 AI 라벨 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-ai-label-states-default.png)

<a id="inline-color"></a>

### 인라인 색상

| 상태        | 요소 | 속성       | 색상 토큰         |
| ----------- | ---- | ---------- | ----------------- |
| 활성        | 글   | text color | `$text-primary`   |
|             | dot  | fill       | `$icon-primary`   |
|             | 버튼 | background | `transparent`     |
| 마우스 올림 | 글   | text color | `$text-secondary` |
|             | 버튼 | border     | `$border-inverse` |
|             |      | background | `transparent`     |
| 포커스      | 버튼 | border     | `$focus`          |

![인라인 AI 라벨 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-ai-label-states-inline.png)

<a id="explainability-popover-color"></a>

### 설명 가능성 팝오버 색상

| 요소          | 속성                   | 색상 토큰                |
| ------------- | ---------------------- | ------------------------ |
| 팝오버 배경   | background             | `$ai-popover-background` |
|               | linear-gradient: start | `$ai-aura-start`         |
|               | linear-gradient: end   | `$ai-aura-end`           |
| 팝오버 테두리 | linear-gradient: start | `$ai-border-start`       |
|               | linear-gradient: end   | `$ai-border-end`         |

![설명 가능성 팝오버 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-ai-label-explainability.png)

<a id="typography"></a>

## 글자

<a id="default-type"></a>

### 기본 글자

| 요소        | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰     |
| ----------- | ----------------- | -------------- | ------------- |
| 글 (xl)     | 20 / 1.25         | SemiBold / 600 | `$heading-03` |
| 글 (sm–lg)  | 16 / 1            | SemiBold / 600 | `$heading-02` |
| 글 (2xs–xs) | 12 / 0.75         | SemiBold / 600 | –             |
| 글 (mini)   | 9 / 0.5625        | SemiBold / 600 | –             |

<a id="inline-type"></a>

### 인라인 글자

| 요소    | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰     |
| ------- | ----------------- | -------------- | ------------- |
| 글 (lg) | 16 / 1            | SemiBold / 600 | `$heading-02` |
| 글 (md) | 14 / 0.875        | SemiBold / 600 | `$heading-01` |
| 글 (sm) | 12 / 0.75         | SemiBold / 600 | –             |

<a id="explainability-popover-type"></a>

### 설명 가능성 팝오버 글자

| 요소 | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰     |
| ---- | ----------------- | ------------- | ------------- |
| 글   | 14 / 0.875        | Regular / 400 | `$label-02`   |
| 제목 | 28 / 1.75         | Regular / 400 | `$heading-04` |
| 본문 | 14 / 0.875        | Regular / 400 | `$body-01`    |

<a id="structure"></a>

## 구조

<a id="default-structure"></a>

### 기본 구조

| 요소 | 속성    | 값                                           | 간격 토큰 |
| ---- | ------- | -------------------------------------------- | --------- |
| 버튼 | border  | 1px                                          | –         |
|      | height  | [크기](specifications.md#default-sizes) 참고 | –         |
| 글   | padding | centered                                     | –         |

![기본 AI 라벨의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-ai-label-structure-default.png)

<a id="inline-structure"></a>

### 인라인 구조

| 요소                | 속성                        | px/rem                                      | 간격 토큰     |
| ------------------- | --------------------------- | ------------------------------------------- | ------------- |
| 글                  | padding-left                | 4px                                         | `$spacing-02` |
| 버튼                | border                      | 1px                                         | –             |
|                     | padding-left, padding-right | 4px                                         | `$spacing-02` |
|                     | height                      | [크기](specifications.md#inline-sizes) 참고 | –             |
| 글머리 기호 (sm-md) | height, width               | 4px                                         | –             |
| 글머리 기호 (lg)    | height, width               | 8px                                         | –             |

![인라인 AI 라벨의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-ai-label-structure-inline.png)

<a id="explainability-popover-structure"></a>

### 설명 가능성 팝오버 구조

| 요소     | 속성    | px/rem | 간격 토큰     |
| -------- | ------- | ------ | ------------- |
| 컨테이너 | padding | 24px   | `$spacing-06` |
| 바닥글   | height  | 48px   | –             |

![설명 가능성 팝오버의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-ai-label-explainability-structure.png)

<a id="sizes"></a>

## 크기

<a id="default-sizes"></a>

### 기본 크기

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

### 인라인 크기

| 인라인 크기 | 높이(px/rem) |
| ----------- | ------------ |
| Small (sm)  | 16 / 1       |
| Medium (md) | 18 / 1.125   |
| Large (lg)  | 22 / 1.375   |
