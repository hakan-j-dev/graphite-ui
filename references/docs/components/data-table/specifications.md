# Data table — 데이터 표 / 사양 (specifications)

- 원문: [data-table / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

데이터 표는 데이터를 효율적으로 정리하고 보여 준다. 데이터 표 컴포넌트는 제품 사용자에게 필요한 추가 기능으로 맞춤 구성할 수 있다.

<a id="color"></a>

## 색상

<a id="table-header"></a>

### 표 헤더

| 요소    | 속성             | 색상 토큰         |
| ------- | ---------------- | ----------------- |
| 표 헤더 | background-color | `$layer` *        |
| 제목    | text-color       | `$text-primary`   |
| 설명    | text-color       | `$text-secondary` |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![데이터 표 헤더](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-11.png)

<a id="column-header"></a>

### 열 헤더

| 상태        | 속성             | 색상 토큰                |
| ----------- | ---------------- | ------------------------ |
| 활성        | background-color | `$layer-accent` *        |
|             | text-color       | `$text-primary`          |
|             | svg              | `$icon-primary`          |
| 마우스 올림 | background-color | `$layer-accent-hover` *  |
|             | text-color       | `$text-primary`          |
| 포커스      | border           | `$focus`                 |
| 누름        | background-color | `$layer-accent-active` * |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![열 헤더](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-9.png)

<a id="row"></a>

### 행

| 상태                 | 속성             | 색상 토큰                  |
| -------------------- | ---------------- | -------------------------- |
| 활성                 | background-color | `$layer` *                 |
|                      | text-color       | `$text-secondary`          |
|                      | border-bottom    | `$border-subtle` *         |
|                      | svg              | `$icon-secondary`          |
| 마우스 올림          | background-color | `$layer-hover` *           |
|                      | text-color       | `$text-primary`            |
| 포커스               | border           | `$focus`                   |
| 선택됨               | background-color | `$layer-selected` *        |
|                      | text-color       | `$text-primary`            |
|                      | border-bottom    | `$border-subtle-selected`* |
|                      | svg              | `$icon-primary`            |
| 선택됨 + 마우스 올림 | background-color | `$layer-selected-hover` *  |
| 펼침                 | background-color | `$layer` *                 |
|                      | svg              | `$icon-primary`            |
| 줄무늬               | background-color | `$layer-accent` *          |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![데이터 표 행](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-4.png)

<a id="toolbar"></a>

### 도구 막대

| 요소        | 속성                                                                  | 색상 토큰  |
| ----------- | --------------------------------------------------------------------- | ---------- |
| 도구 막대   | background-color                                                      | `$layer` * |
| 아이콘 버튼 | [Ghost 버튼](../button/specifications.md#ghost-button-color) 참고     |            |
| 버튼        | [Primary 버튼](../button/specifications.md#primary-button-color) 참고 |            |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

![데이터 표 도구 막대](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-10.png)

<a id="batch-action-bar"></a>

### 일괄 작업 막대

| 요소 | 속성                                                                  | 색상 토큰           |
| ---- | --------------------------------------------------------------------- | ------------------- |
| 막대 | background-color                                                      | `$background-brand` |
| 요약 | text-color                                                            | `$text-on-color`    |
| 버튼 | [Primary 버튼](../button/specifications.md#primary-button-color) 참고 |                     |

![데이터 표 일괄 작업](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-12.png)

<a id="typography"></a>

## 글자

| 요소    | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| ------- | ----------------- | -------------- | --------------------- |
| 표 헤더 | 20 / 1.25         | Regular / 400  | `$heading-03`         |
| 열 헤더 | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |
| 행 글   | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |

<a id="structure"></a>

## 구조

표는 구성하고 맞춤 설정할 수 있는 컴포넌트다. 디자이너는 특정 요소와 상호작용을 골라 쓸 수 있다. 기본 표 스타일은 표를 개발할 때 반드시 필요한 바탕이다. 기본 표는 헤더 행과 그 아래 데이터 행으로 구성된다.

| 요소        | 속성                        | px / rem | 간격 토큰     |
| ----------- | --------------------------- | -------- | ------------- |
| 표 헤더     | margin-top                  | 16 / 1   | `$spacing-05` |
|             | margin-bottom               | 24 / 1.5 | `$spacing-06` |
|             | padding left, padding right | 16 / 1   | `$spacing-05` |
| 정렬 아이콘 | padding                     | 8 / 0.5  | `$spacing-03` |
| 앞뒤 글     | padding-left, padding-right | 16 / 1   | `$spacing-05` |

![데이터 표 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-1.png)

_기본 데이터 표의 구조·간격 치수 | px/rem_

<a id="columns"></a>

### 열

열 너비는 콘텐츠에 따라 다를 수 있으며 열 사이의 최소 간격만 필요하다. 표에는 열이 세 개 이상 필요하다.

| 사이 간격 | 속성    | px / rem | 간격 토큰     |
| --------- | ------- | -------- | ------------- |
| 열        | padding | 16 /1    | `$spacing-05` |

![데이터 표 열 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-2.png)

_데이터 표 열의 구조·간격 치수 | px/rem_

<a id="rows"></a>

### 행

행 크기는 맞춤 설정할 수 있다. 열 헤더 행은 항상 표의 행 크기와 같아야 한다. 열 헤더와 행 글은 항상 행의 세로 가운데에 있다. 예외는 extra large이며 `padding-top: 16px`로 위치를 옮긴다. extra large 행 높이는 한 행에 내용이 두 줄일 것으로 예상될 때만 권장한다.

| 크기             | 높이(px / rem) |
| ---------------- | -------------- |
| Extra small (xs) | 24 / 1.5       |
| Small (sm)       | 32 / 2         |
| Medium (md)      | 40 / 2.5       |
| Large (lg)       | 48 / 3         |
| Extra large (xl) | 64 / 4         |

![데이터 표 행 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-size.png)

_데이터 표의 행·헤더 높이: extra small, small, medium, large, extra large_

<a id="enhancements"></a>

### 기능 추가

단순 표 구조를 바탕으로 선택 가능한 행, 펼치는 행, 행 메뉴, 표 일괄 작업, 표 전체 메뉴, 표 필터를 더해 표를 확장할 수 있다.

| 요소            | 속성                        | px / rem  | 간격 토큰     |
| --------------- | --------------------------- | --------- | ------------- |
| 체크박스        | height, width               | 20 / 1.25 | –             |
|                 | padding-left, padding-right | 16 / 1    | `$spacing-05` |
| 라디오 버튼     | height, width               | 20 / 1.25 | –             |
|                 | padding-left, padding-right | 16 / 1    | `$spacing-05` |
| 넘침 메뉴 (sm)  | height                      | 32 / 2    | –             |
| 갈매기형 아이콘 | svg                         | 16 / 1    | –             |
|                 | click target                | 32 / 2    | `$spacing-07` |
|                 | padding-left, padding-right | 16 / 1    | `$spacing-05` |
| 펼친 패널       | padding-top, padding-right  | 16 / 1    | `$spacing-05` |
|                 | padding-left                | 48 / 3    | `$spacing-09` |
|                 | padding-bottom              | 24 / 1.5  | `$spacing-06` |

![선택 기능이 있는 데이터 표 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-5c.png)

_선택된 행의 구조·간격 치수 | px/rem_

![데이터 표 펼친 행 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-5.png)

_펼친 행의 구조·간격 치수 | px/rem_

![펼침과 선택이 있는 데이터 표 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-5b.png)

_펼치고 선택한 행의 구조·간격 치수 | px/rem_

<a id="toolbar"></a>

### 도구 막대

large 48px 도구 막대는 extra large와 large 행 크기와 짝짓는다. small 도구 막대는 small과 extra small 행 크기와 짝짓는다.

| 요소                   | 속성                      | px / rem | 간격 토큰     |
| ---------------------- | ------------------------- | -------- | ------------- |
| 도구 막대: extra small | height, width             | 24 / 1.5 | –             |
|                        | margin-top, margin-bottom | 8 / 0.5  | `$spacing-02` |
| 도구 막대: small       | height, width             | 32 / 2   | –             |
|                        | margin-top, margin-bottom | 4 / 0.25 | `$spacing-03` |
| 도구 막대: large       | height, width             | 48 / 3   | –             |
|                        | margin-top, margin-bottom | 16 / 1   | `$spacing-05` |

![데이터 표 도구 막대 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-toolbar-1.png)

_도구 막대의 구조·간격 치수 | px/rem_

<a id="batch-action-bar"></a>

### 일괄 작업 막대

large 48px 일괄 작업 막대는 extra large와 large 행 크기와 짝짓는다. small 일괄 작업 막대는 small과 extra small 행 크기와 짝짓는다.

| 요소                        | 속성                        | px / rem | 간격 토큰     |
| --------------------------- | --------------------------- | -------- | ------------- |
| 일괄 작업 막대: extra small | height                      | 24 / 1.5 | –             |
| 버튼                        | size                        | 24px     | –             |
| 일괄 작업 막대: small       | height                      | 32 / 2   | –             |
| 버튼                        | size                        | 32px     | –             |
| 일괄 작업 막대: large       | height                      | 48 / 3   | –             |
| 버튼                        | size                        | 48px     | –             |
| 앞뒤 글                     | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 버튼: 아이콘                | padding-right               | 16 / 1   | `$spacing-05` |

![데이터 표 일괄 작업 막대 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-batch-action.png)

_일괄 작업 막대의 구조·간격 치수 | px/rem_

<a id="pagination"></a>

### 페이지 매김

시각적 정렬과 일관성을 유지하도록 페이지 매김 높이는 항상 데이터 표의 행 높이와 같아야 한다.

| 크기             | 높이(px / rem) |
| ---------------- | -------------- |
| Extra small (xs) | 24 / 1.5       |
| Small (sm)       | 32 / 2         |
| Medium (md)      | 40 / 2.5       |
| Large (lg)       | 48 / 3         |

![데이터 표 페이지 매김 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-style-pagination-1.png)

_데이터 표 페이지 매김 높이: extra small, small, medium, large, extra large_

<a id="ai-presence"></a>

## AI 존재 표시

다음은 AI 라벨이 있을 때 컴포넌트에 적용하는 고유 스타일이다. 따로 적지 않은 컴포넌트의 다른 모든 토큰은 AI가 아닌 변형과 같다.

AI 스타일 요소에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

<a id="entire-table"></a>

### 표 전체

| 요소                   | 속성             | 토큰 / 크기         |
| ---------------------- | ---------------- | ------------------- |
| 데이터 표:배경         | background-color | `$layer` *          |
|                        | box-shadow       | `$ai-drop-shadow`   |
|                        | inner-shadow     | `$ai-inner-shadow`  |
| 선형 그라데이션:배경   | start            | `$ai-aura-start-sm` |
|                        | stop             | `$ai-aura-stop`     |
| 선형 그라데이션:테두리 | top              | `$ai-border-start`  |
|                        | bottom           | `$ai-border-end`    |
| AI 라벨                | size             | large               |

![AI 데이터 표](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-ai-presence-entire-datatable.png)

_AI가 생성한 데이터 표 전체의 구조·간격 치수_

<a id="individual-cells"></a>

### 개별 셀

| 요소           | 속성 | 토큰 / 크기 |
| -------------- | ---- | ----------- |
| 인라인 AI 라벨 | size | medium      |

![AI가 생성한 셀이 있는 데이터 표](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-ai-presence-individual-cells.png)

_AI가 생성한 데이터 표 개별 셀의 구조·간격 치수_

<a id="rows-and-columns"></a>

### 행과 열

| 요소                   | 속성      | 토큰 / 크기         |
| ---------------------- | --------- | ------------------- |
| 선형 그라데이션:배경   | start     | `$ai-aura-start-sm` |
|                        | stop      | `$ai-aura-stop`     |
| 선형 그라데이션:테두리 | left, top | `$ai-border-strong` |
| AI 라벨                | size      | mini                |

![AI가 생성한 행과 열이 있는 데이터 표](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-ai-presence-row-columns.png)

_AI가 생성한 데이터 표 행과 열의 구조·간격 치수_

![AI 데이터 표 마우스 올림 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-ai-presence-datatable-row-hover.png)

_AI가 생성한 행의 마우스 올림 상호작용_
