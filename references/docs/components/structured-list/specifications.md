# Structured list — 구조화 목록 / 사양 (specifications)

- 원문: [structured-list / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

구조화 목록은 용어와 정의처럼 관련 콘텐츠를 명확한 형식으로 묶어 훑어보기와 이해를 돕는다.

<a id="color"></a>

## 색상

구조화 목록에는 투명한 배경 층이 있다. 선택적으로 구조화 목록에 배경색을 적용할 수 있다. 배경색이 있는 구조화 목록은 걸침 정렬에서만 쓸 수 있다.

<a id="default-color"></a>

### 기본 색상

| 요소     | 속성             | 색상 토큰          |
| -------- | ---------------- | ------------------ |
| 헤더     | background-color | transparent        |
| 헤더: 글 | text color       | `$text-primary`    |
| 행       | background-color | transparent        |
| 행: 글   | text color       | `$text-secondary`  |
| 구분선   | border-bottom    | `$border-subtle` * |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![기본 구조화 목록 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-color-default-transparent.png)

_기본 구조화 목록 색상_

<a id="selectable-color"></a>

### 선택 가능 색상

선택 가능 구조화 목록에는 사용할 수 있는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags)가 있다.

| 요소     | 속성             | 색상 토큰          |
| -------- | ---------------- | ------------------ |
| 헤더     | background-color | transparent        |
| 헤더: 글 | text color       | `$text-primary`    |
| 행       | background-color | transparent        |
| 행: 글   | text color       | `$text-secondary`  |
| 구분선   | border-bottom    | `$border-subtle` * |
| 아이콘   | svg              | `$icon-primary`    |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**플래그 켬**

![기능 플래그를 켠 선택 가능 구조화 목록 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-color-selectable-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 선택 가능 구조화 목록 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-color-selectable-flag-disabled.png)

<a id="selectable-interactive-state-color"></a>

### 선택 가능 상호작용 상태 색상

| 상태                 | 요소   | 속성             | 색상 토큰                 |
| -------------------- | ------ | ---------------- | ------------------------- |
| 활성 (선택됨)        | 행     | background-color | `$layer-selected` *       |
|                      | 행: 글 | text color       | `$text-primary`           |
| 마우스 올림          | 행     | background-color | `$layer-hover` *          |
|                      | 행: 글 | text color       | `$text-primary`           |
| 마우스 올림 (선택됨) | 행     | background-color | `$layer-selected-hover` * |
|                      | 행: 글 | text color       | `$text-primary`           |
| 포커스               | 행     | border           | `$focus`                  |
| 포커스 (선택됨)      | 행     | background-color | `$layer-selected` *       |
|                      | 행: 글 | text color       | `$text-primary`           |
|                      | 테두리 | border           | `$focus`                  |
| 비활성               |        |                  |                           |
|                      | 행: 글 | text color       | `$text-disabled`          |
|                      | 아이콘 | svg              | `$icon-disabled`          |
| 비활성 (선택됨)      | 행     | background-color | `$layer-selected` *       |
|                      | 행: 글 | text color       | `$text-disabled`          |
|                      | 아이콘 | svg              | `$icon-disabled`          |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**플래그 켬**

![기능 플래그를 켠 선택 가능 구조화 목록 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-interactive-color-selectable-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 선택 가능 구조화 목록 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-interactive-color-selectable-flag-disabled.png)

<a id="with-color-background"></a>

### 배경색 있음

| 요소 | 속성             | 색상 토큰  |
| ---- | ---------------- | ---------- |
| 헤더 | background-color | `$layer` * |
| 행   | background-color | `$layer` * |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**플래그 켬**

![기능 플래그를 켠 선택 가능 구조화 목록 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-color-selectable-background-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 선택 가능 구조화 목록 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-color-selectable-background-flag-disabled.png)

<a id="with-background-interactive-state-color"></a>

### 배경색 있음 상호작용 상태 색상

**플래그 켬**

![기능 플래그를 켠 선택 가능 구조화 목록 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-interactive-color-selectable-background-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 선택 가능 구조화 목록 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-interactive-color-selectable-background-flag-disabled.png)

<a id="typography"></a>

## 글자

구조화 목록 헤더와 행 글은 문장형 대소문자를 쓴다. 모든 글자는 왼쪽 정렬이다.

| 요소    | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| ------- | ----------------- | -------------- | --------------------- |
| 헤더 글 | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |
| 행 글   | 14 / 0.875        | Regular / 400  | `$body-01`            |

<a id="structure"></a>

## 구조

<a id="default-structure"></a>

### 기본 구조

| 요소     | 속성                 | px / rem    | 간격 토큰     |
| -------- | -------------------- | ----------- | ------------- |
| 컨테이너 | min-width            | 500 / 31.25 | –             |
| 헤더: 글 | padding-top          | 16 / 1      | `$spacing-05` |
|          | padding-bottom       | 8 / 0.5     | `$spacing-03` |
|          | padding-right        | 16 / 1      | `$spacing-05` |
|          | padding-left (hang)  | 16 / 1      | `$spacing-05` |
|          | padding-left (flush) | 0px         | –             |
| 행: 글   | padding-top          | 16 / 1      | `$spacing-05` |
|          | padding-bottom       | 24 / 1.5    | `$spacing-06` |
|          | padding-right        | 16 / 1      | `$spacing-05` |
|          | padding-left (hang)  | 16 / 1      | `$spacing-05` |
|          | padding-left (flush) | 0px         | –             |

![기능 플래그가 있는 선택 가능 구조화 목록의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-structure.png)

_걸침·맞붙임 정렬 기본 구조화 목록의 간격·치수 | px / rem_

<a id="selectable-structure"></a>

### 선택 가능 구조

| 요소     | 속성                        | px / rem    | 간격 토큰     |
| -------- | --------------------------- | ----------- | ------------- |
| 컨테이너 | min-width                   | 500 / 31.25 | –             |
| 헤더: 글 | padding-top                 | 16 / 1      | `$spacing-05` |
|          | padding-bottom              | 8 / 0.5     | `$spacing-03` |
|          | padding-right               | 16 / 1      | `$spacing-05` |
|          | padding-left, padding-right | 16 / 1      | `$spacing-05` |
| 행: 글   | padding-top                 | 16 / 1      | `$spacing-05` |
|          | padding-bottom              | 24 / 1.5    | `$spacing-06` |
|          | padding-left, padding-right | 16 / 1      | `$spacing-05` |
| 아이콘   | height, width               | 16px        | –             |
|          | padding-left, padding-right | 16 / 1      | `$spacing-05` |

![기능 플래그가 있는 선택 가능 구조화 목록의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-structure-selectable-flag-enabled.png)

_기능 플래그가 있는 선택 가능 구조화 목록의 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

구조화 목록의 높이 크기는 두 가지다. **기본**과 **압축**이다.

| 요소 | 크기 | 높이(px/rem) |
| ---- | ---- | ------------ |
| 행   | 기본 | 60 / 3.75    |
|      | 압축 | 36 / 2.25    |

![기능 플래그가 있는 선택 가능 구조화 목록의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/structured-list-style-size.png)

_구조화 목록 크기 | px / rem_
