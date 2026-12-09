# Search — 검색 / 사양 (specifications)

- 원문: [search / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/search/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

검색으로 사용자는 단어나 구를 입력하여 관련 콘텐츠를 찾을 수 있다. 페이지나 메뉴를 거쳐 탐색할 필요를 줄인다.

<a id="color"></a>

## 색상

| 요소             | 속성             | 색상 토큰           |
| ---------------- | ---------------- | ------------------- |
| 필드             | background-color | `$field` *          |
|                  | border-bottom    | `$border-strong` *  |
| 라벨 글 (유동형) | text color       | `$text-secondary`   |
| 자리 표시 글     | text color       | `$text-placeholder` |
| 검색 아이콘      | fill             | `$icon-secondary`   |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다_

![검색 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-style-1.png)

_검색 예시_

<a id="interactive-colors"></a>

### 상호작용 색상

| 상태   | 요소             | 속성          | 색상 토큰          |
| ------ | ---------------- | ------------- | ------------------ |
| 포커스 | 필드             | border        | `$focus`           |
| 채워짐 | 필드 글          | text-color    | `$text-primary`    |
|        | 닫기 아이콘      | fill          | `$icon-primary`    |
| 비활성 | 필드 글          | text-color    | `$text-disabled`   |
|        | 라벨 글 (유동형) | text-color    | `$text-disabled`   |
|        | 검색 아이콘      | fill          | `$icon-disabled`   |
|        | 필드 (유동형)    | border-bottom | `$border-subtle` * |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 검색의 포커스, 채워짐, 비활성 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-style-fixed-2.png)

**유동형**

![유동형 검색의 포커스, 채워짐, 비활성 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-style-fluid-2.png)

<a id="typography"></a>

## 글자

검색 글은 문장형 대소문자로 쓴다. 첫 단어의 첫 글자만 대문자로 쓴다.

| 요소             | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ---------------- | ----------------- | ------------- | ------------------ |
| 필드 글          | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 라벨 글 (유동형) | 12 / 0.75         | Regular / 400 | `$label-01`        |

<a id="structure"></a>

## 구조

<a id="default-inputs"></a>

### 기본 입력

검색 필드의 너비는 콘텐츠의 디자인과 레이아웃에 알맞게 맞아야 한다. 너비는 그리드와 레이아웃에 따라 다를 수 있다.

| 요소             | 속성                        | px / rem | 간격 토큰     |
| ---------------- | --------------------------- | -------- | ------------- |
| 검색 아이콘      | height, width               | 16 / 1   | –             |
| 닫기 아이콘      | height, width               | 16 / 1   | –             |
| Extra small 필드 | padding-left, padding-right | 24 / 1.5 | `$spacing-06` |
| Small 필드       | padding-left, padding-right | 32 / 2   | `$spacing-07` |
| Medium 필드      | padding-left, padding-right | 40 / 2.5 | `$spacing-08` |
| Large 필드       | padding-left, padding-right | 48 / 3   | `$spacing-09` |

![extra small 검색의 구조·간격 치수 | px | rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-style-fixed-3-extra%20small-1.png)

_기본 extra small 검색의 구조·간격 치수 | px | rem_

![기본 small 검색의 구조·간격 치수 | px | rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-style-fixed-3a.png)

_기본 small 검색의 구조·간격 치수 | px | rem_

![기본 medium 검색의 구조·간격 치수 | px | rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-style-fixed-3b.png)

_기본 medium 검색의 구조·간격 치수 | px | rem_

![기본 large 검색의 구조·간격 치수 | px | rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-style-fixed-3c.png)

_기본 large 검색의 구조·간격 치수 | px | rem_

<a id="fluid-inputs"></a>

### 유동형 입력

검색 필드의 너비는 콘텐츠의 디자인과 레이아웃에 알맞게 맞아야 한다. 너비는 그리드와 레이아웃에 따라 다를 수 있다.

| 요소        | 속성                        | px / rem   | 간격 토큰     |
| ----------- | --------------------------- | ---------- | ------------- |
| 라벨        | margin-bottom               | 4 / 0.25   | `$spacing-02` |
| 필드        | padding-left                | 16 / 1     | `$spacing-05` |
|             | padding-right               | 80 / 5     | `$spacing-11` |
|             | border                      | 1px        | –             |
|             | margin-top, margin-bottom   | 13 / .8125 | –             |
| 닫기 아이콘 | padding-right, padding-left | 12 / .75   | `$spacing-04` |
| 검색 아이콘 | padding-right, padding-left | 12 / .75   | `$spacing-04` |

![유동형 검색의 구조·간격 치수 | px | rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-style-fluid-3a.png)

_유동형 검색의 구조·간격 치수 | px | rem_

<a id="size"></a>

## 크기

**기본 입력 높이**

검색 크기는 네 가지다. extra small, small, medium, large이다. 정렬과 시각적 조화를 유지하도록 레이아웃 전체에서 컴포넌트 크기를 일관되게 쓴다.

| 크기             | 높이 px / rem |
| ---------------- | ------------- |
| Extra small (xs) | 24 / 1.5      |
| Small (sm)       | 32 / 2        |
| Medium (md)      | 40 / 2.5      |
| Large (lg)       | 48 / 3        |

![검색 크기 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-style-size-1.png)

_검색 크기: extra small, small, medium, large_
