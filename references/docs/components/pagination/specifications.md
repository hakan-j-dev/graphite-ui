# Pagination — 페이지 매김 / 사양 (specifications)

- 원문: [pagination / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/pagination/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

페이지 매김은 콘텐츠나 데이터를 여러 페이지로 나누고, 다음 페이지나 이전 페이지로 이동하는 제어를 제공한다.

<a id="color"></a>

## 색상

<a id="pagination-color"></a>

### 페이지 매김 색상

| 요소                        | 속성             | 색상 토큰          |
| --------------------------- | ---------------- | ------------------ |
| 컨테이너                    | background-color | `$layer` *         |
| 테두리                      | border-top       | `$border-subtle` * |
| 글: 페이지당 항목 수        | text-color       | `$text-primary`    |
| 글: 항목 수                 | text-color       | `$text-primary`    |
| 글: 전체 항목의 페이지 범위 | text-color       | `$text-secondary`  |
| 아이콘                      | fill             | `$icon-primary`    |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![페이지 매김 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-style-color-pagination.png)

_페이지 매김 색상 예시_

<a id="pagination-interactive-state-color"></a>

#### 페이지 매김 상호작용 상태 색상

페이지 매김 변형에는 상호작용 상태가 있는 선택 입력과 Ghost 아이콘 버튼이 들어 있다. 자세한 내용은 [선택 입력](../select/specifications.md)과 [버튼](../button/specifications.md) 사양 탭을 참고한다.

| 상태        | 요소   | 속성             | 색상 토큰       |
| ----------- | ------ | ---------------- | --------------- |
| 마우스 올림 | 배경   | background-color | `$layer` *      |
| 포커스      | 테두리 | border           | `$focus`        |
| 비활성      | 글     | text-color       | `$text-primary` |
|             | 아이콘 | fill             | `$icon-primary` |
|             | 배경   | background-color | `$layer` *      |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![페이지 매김 상호작용 상태 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-style-interactive-pagination.png)

_페이지 매김 상호작용 상태 색상 예시_

<a id="pagination-nav-color"></a>

### 페이지 매김 탐색 색상

| 요소           | 속성             | 색상 토큰             |
| -------------- | ---------------- | --------------------- |
| 컨테이너       | background-color | transparent           |
| 글             | text-color       | `$text-primary`       |
| 아이콘         | fill             | `$icon-primary`       |
| 페이지: 선택됨 | border           | `$border-interactive` |

![페이지 매김 탐색 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-style-color-pagination-nav.png)

_페이지 매김 탐색 색상 예시_

<a id="pagination-nav-interactive-state-color"></a>

#### 페이지 매김 탐색 상호작용 상태 색상

페이지 매김 탐색 변형에는 상호작용 상태가 있는 Ghost 아이콘 버튼이 들어 있다. 자세한 내용은 [버튼](../button/specifications.md) 사양 탭을 참고한다.

| 상태        | 요소   | 속성             | 색상 토큰             |
| ----------- | ------ | ---------------- | --------------------- |
| 마우스 올림 | 배경   | background-color | `$layer-hover` *      |
| 포커스      | 테두리 | border           | `$focus`              |
| 선택됨      | 테두리 | border           | `$border-interactive` |
| 비활성      | 글     | text-color       | `$text-disabled`      |
|             | 아이콘 | fill             | `$icon-disabled`      |
|             | 배경   | background-color | transparent           |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![페이지 매김 탐색 상호작용 상태 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-style-interactive-pagination-nav.png)

_페이지 매김 탐색 상호작용 상태 색상 예시_

<a id="typography"></a>

## 글자

페이지 매김 글은 문장형 대소문자로 쓰며 각 단어의 첫 글자를 대문자로 쓴다.

<a id="pagination-typography"></a>

### 페이지 매김 글자

| 요소 | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ---- | ----------------- | ------------- | ------------------ |
| 글   | 14 / 0.875        | Regular / 400 | `$body-compact-01` |

<a id="pagination-nav-typography"></a>

### 페이지 매김 탐색 글자

| 요소           | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| -------------- | ----------------- | -------------- | --------------------- |
| 글: 선택 안 됨 | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |
| 글: 선택됨     | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |

<a id="structure"></a>

## 구조

<a id="pagination-structure"></a>

### 페이지 매김 구조

페이지 매김 변형은 데이터 표 아래에 연결되며, 너비는 데이터 표의 너비로 정해진다.

| 요소                        | 속성                        | px / rem  | 간격 토큰     |
| --------------------------- | --------------------------- | --------- | ------------- |
| 컨테이너                    | border                      | 1px       | –             |
|                             | padding-left, padding-right | 16 / 1    | `$spacing-05` |
| 선택 제어: 페이지당 항목 수 | padding-left                | 8 / .5    | `$spacing-03` |
|                             | padding-right               | 16 / 1    | `$spacing-05` |
| 선택 제어: 페이지 수        | padding-left                | 16 / 1    | `$spacing-05` |
|                             | padding-right               | 8 / .5    | `$spacing-03` |
| 갈매기형 아이콘             | svg                         | 16 x 16px | –             |
| 꺾쇠 아이콘                 | svg                         | 16 x 16px | –             |

![페이지 매김의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-style-structure-pagination.png)

_페이지 매김의 구조·간격 치수 | px / rem_

<a id="pagination-nav-structure"></a>

### 페이지 매김 탐색 구조

페이지 매김 탐색 변형은 페이지로 나누는 정보 가까이에 두며, 너비는 사용 가능한 페이지 수로 정해진다.

| 요소           | 속성   | px / rem  | 간격 토큰 |
| -------------- | ------ | --------- | --------- |
| 테두리: 선택됨 | border | 4px       | –         |
| 꺾쇠 아이콘    | svg    | 16 x 16px | –         |

![페이지 매김 탐색의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-style-structure-pagination-nav.png)

_페이지 매김 탐색의 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

<a id="pagination-size"></a>

### 페이지 매김 크기

페이지 매김 컴포넌트는 두 변형 모두 크기가 네 가지다. extra small, small, medium, large이다.

| 요소          | 크기             | 높이(px/rem) |
| ------------- | ---------------- | ------------ |
| 컨테이너 높이 | Extra small (sm) | 24 / 1.5     |
|               | Small (sm)       | 32 / 2       |
|               | Medium (md)      | 40 / 2.5     |
|               | Large (lg)       | 48 / 3       |
| 아이콘 버튼   | Extra small (sm) | 24 / 1.5     |
|               | Small (sm)       | 32 / 2       |
|               | Medium (md)      | 40 / 2.5     |
|               | Large (lg)       | 48 / 3       |

![페이지 매김 크기: extra small, small, medium, large](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-usage-sizes-1.png)

_페이지 매김 크기: extra small, small, medium, large_

<a id="pagination-nav-size"></a>

### 페이지 매김 탐색 크기

페이지 매김 탐색 컴포넌트는 두 변형 모두 크기가 세 가지다. small, medium, large이다.

| 요소          | 크기        | 높이(px/rem) |
| ------------- | ----------- | ------------ |
| 컨테이너 높이 | Small (sm)  | 32 / 2       |
|               | Medium (md) | 40 / 2.5     |
|               | Large (lg)  | 48 / 3       |
| 아이콘 버튼   | Small (sm)  | 32 / 2       |
|               | Medium (md) | 40 / 2.5     |
|               | Large (lg)  | 48 / 3       |

![페이지 매김 탐색 크기: small, medium, large](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-sizes-pagination-nav.png)

_페이지 매김 탐색 크기: small, medium, large_
