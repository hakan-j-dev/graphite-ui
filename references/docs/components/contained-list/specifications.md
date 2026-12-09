# Contained list — 포함 목록 / 사양 (specifications)

- 원문: [contained-list / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/contained-list/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

포함 목록은 비슷하거나 관련된 콘텐츠를 묶으며 읽기 전용 정보나 대화형 정보를 담을 수 있다.

<a id="color"></a>

## 색상

| 요소              | 속성             | 색상 토큰         |
| ----------------- | ---------------- | ----------------- |
| 목록 제목: 페이지 | text color       | `$text-primary`   |
|                   | background-color | `$background`     |
| 목록 제목: 펼침   | text color       | `$text-secondary` |
|                   | background-color | `$layer`*         |
| 목록 항목         | text color       | `$text-primary`   |
|                   | background-color | transparent       |
| 아이콘(선택)      | svg              | `$icon-primary`   |
| 행 구분선         | border-bottom    | `$border-subtle`* |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![포함 목록 변형](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-style-1.png)

_포함 목록 변형의 활성 상태 예시_

<a id="interactive-states"></a>

### 상호작용 상태

| 요소        | 속성             | 색상 토큰          |
| ----------- | ---------------- | ------------------ |
| 마우스 올림 | background-color | `$layer-hover`*    |
| 포커스      | border           | `$focus`           |
| 누름        | background-color | `$layer-active`*   |
| 비활성      | text color       | `$text-disabled`   |
|             | border           | `$border-disabled` |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![포함 목록 항목 행의 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-style-2.png)

_포함 목록 항목 행의 상호작용 상태 예시_

![포함 목록 인라인 행동의 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-style-3.png)

_포함 목록 인라인 행동의 상호작용 상태 예시_

<a id="typography"></a>

## 글자

포함 목록의 모든 글은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓴다.

| 요소              | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| ----------------- | ----------------- | -------------- | --------------------- |
| 목록 제목: 페이지 | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |
| 목록 제목: 펼침   | 12 / 0.75         | Regular / 400  | `$label-01`           |
| 목록 항목         | 14 / 0.875        | Regular / 400  | `$body-01`            |

<a id="structure"></a>

## 구조

| 요소                          | 속성                        | px / rem | 간격 토큰     |
| ----------------------------- | --------------------------- | -------- | ------------- |
| 목록 헤더 영역: 페이지        | height                      | 32 / 2   | `$spacing-07` |
|                               | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 목록 헤더 영역: 펼침          | height                      | 48 / 3   | `$spacing-09` |
|                               | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 목록 항목                     | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 대화형이 아닌 아이콘(선택)    | height, width               | 16px     | —             |
|                               | padding left, padding-right | 16 / 1   | `$spacing-05` |
| 인라인 행동 아이콘 버튼(선택) | height, width               | 16px     | —             |
|                               | padding left, padding-right | 16 / 1   | `$spacing-05` |
| 검색 아이콘 버튼(선택)        | height, width               | 16px     | —             |
|                               | padding left, padding-right | 16 / 1   | `$spacing-05` |

![페이지 목록 변형의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-style-11.png)

_페이지 목록 변형의 구조·간격 치수 | px / rem_

![펼침 목록 변형의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-style-5.png)

_펼침 목록 변형의 구조·간격 치수 | px / rem_

![행 콘텐츠 높이·너비의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-style-6.png)

_행 콘텐츠 높이·너비의 구조·간격 치수 | px / rem_

![안쪽 여백과 구분선 정렬의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-style-7.png)

_안쪽 여백과 구분선 정렬의 구조·간격 치수 | px / rem_

![인라인 행동의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-style-8.png)

_인라인 행동의 구조·간격 치수 | px / rem_

![대화형이 아닌 아이콘의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-non-interactive-icons-style-1.png)

_대화형이 아닌 아이콘의 구조·간격 치수 | px / rem_

![검색과 필터링의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-search-style-1.png)

_검색과 필터링의 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

<a id="on-page-list"></a>

### 페이지 목록

| 크기             | 요소      | 높이 px / rem |
| ---------------- | --------- | ------------- |
| Small (sm)       | 헤더와 행 | 32 / 2        |
| Medium (md)      | 헤더와 행 | 40 / 2.5      |
| Large (lg)       | 헤더와 행 | 48 / 3        |
| Extra large (xl) | 헤더      | 48 / 3        |
|                  | 행        | 64 / 4        |

![포함 목록 페이지 변형의 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-style-9.png)

_포함 목록 페이지 변형의 크기 | px / rem_

<a id="disclosed-list"></a>

### 펼침 목록

| 크기       | 요소 | 높이 px / rem |
| ---------- | ---- | ------------- |
| Large (lg) | 헤더 | 32 / 2        |
|            | 행   | 48 / 3        |

![포함 목록 펼침 변형의 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-style-10.png)

_포함 목록 펼침 변형의 크기 | px / rem_
