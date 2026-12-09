# Tabs — 탭 / 사양 (specifications)

- 원문: [tabs / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/tabs/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

탭은 관련 콘텐츠를 정리하는 데 쓴다. 사용자가 같은 맥락에 나타나는 정보 그룹 사이를 이동하게 한다.

<a id="color"></a>

## 색상

<a id="line-tab-color"></a>

### 선형 탭 색상

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

| 유형       | 요소   | 속성             | 색상 토큰             |
| ---------- | ------ | ---------------- | --------------------- |
| 선택 안 됨 | 탭     | background-color | transparent           |
|            |        | border-bottom    | `$border-subtle` *    |
|            | 라벨   | text-color       | `$text-secondary`     |
|            | 아이콘 | svg              | `$icon-secondary`     |
| 선택됨     | 라벨   | text-color       | `$text-primary`       |
|            | 아이콘 | svg              | `$icon-primary`       |
|            | 탭     | border-bottom    | `$border-interactive` |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![선택된 선형 탭과 선택 안 된 선형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-1.png)

_선택된 선형 탭과 선택 안 된 선형 탭 예시_

<a id="line-tab-interactive-state-color"></a>

### 선형 탭 상호작용 상태 색상

| 상태        | 요소           | 속성             | 색상 토큰          |
| ----------- | -------------- | ---------------- | ------------------ |
| 마우스 올림 | 라벨           | text-color       | `$text-primary`    |
|             | 아이콘         | svg              | `$icon-primary`    |
|             | 탭             | border-bottom    | `$border-strong`   |
| 포커스      | 탭: 선택 안 됨 | border           | `$focus`           |
|             | 탭: 선택됨     | border           | `$focus`           |
| 비활성      | 라벨           | text-color       | `$text-disabled`   |
|             | 아이콘         | svg              | `$icon-disabled`   |
|             | 탭             | background-color | transparent        |
|             |                | border-bottom    | `$border-disabled` |

![선형 탭의 마우스 올림, 선택 안 됨 포커스, 선택됨 포커스, 비활성 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-2.png)

_선형 탭의 마우스 올림, 선택 안 됨 포커스, 선택됨 포커스, 비활성 상태 예시_

<a id="line-tab-scrollable-states"></a>

### 스크롤 가능한 선형 탭 상태

| 상태        | 요소   | 속성             | 색상 토큰                              |
| ----------- | ------ | ---------------- | -------------------------------------- |
| 활성        | 아이콘 | svg              | `$icon-primary`                        |
|             | 버튼   | linear-gradient  | `$background` to 100% transparent, 8px |
|             |        | background-color | `$background`                          |
| 마우스 올림 | 버튼   | background-color | `$background-hover`                    |
| 누름        | 버튼   | background-color | `$background-active`                   |

![스크롤 가능한 선형 탭의 활성, 마우스 올림, 누름 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-3.png)

_스크롤 가능한 선형 탭의 활성, 마우스 올림, 누름 상태 예시_

<a id="dismissible-line-tab-color"></a>

### 닫을 수 있는 선형 탭 색상

| 유형       | 요소   | 속성             | 색상 토큰             |
| ---------- | ------ | ---------------- | --------------------- |
| 선택 안 됨 | 탭     | background-color | transparent           |
|            |        | border-bottom    | `$border-subtle` *    |
|            | 라벨   | text-color       | `$text-secondary`     |
|            | 아이콘 | svg              | `$icon-secondary`     |
| 선택됨     | 라벨   | text-color       | `$text-primary`       |
|            | 아이콘 | svg              | `$icon-primary`       |
|            | 탭     | border-bottom    | `$border-interactive` |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![선택된 닫을 수 있는 선형 탭과 선택 안 된 닫을 수 있는 선형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-4.png)

_선택된 닫을 수 있는 선형 탭과 선택 안 된 닫을 수 있는 선형 탭 예시_

<a id="dismissible-line-tab-interactive-state"></a>

### 닫을 수 있는 선형 탭 상호작용 상태

| 상태        | 요소           | 속성             | 색상 토큰           |
| ----------- | -------------- | ---------------- | ------------------- |
| 마우스 올림 | 라벨           | text-color       | `$text-primary`     |
|             | 아이콘         | svg              | `$icon-primary`     |
|             |                | background-color | `$background-hover` |
|             | 탭             | border-bottom    | `$border-strong` *  |
| 포커스      | 탭: 선택 안 됨 | border           | `$focus`            |
|             | 탭: 선택됨     | border           | `$focus`            |
| 비활성      | 라벨           | text-color       | `$text-disabled`    |
|             | 아이콘         | svg              | `$icon-disabled`    |
|             | 탭             | background-color | transparent         |
|             |                | border-bottom    | `$border-disabled`  |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![닫을 수 있는 선형 탭의 선택 안 됨 닫기 마우스 올림, 선택 안 됨 마우스 올림, 선택 안 됨 포커스, 비활성 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-5.png)

_닫을 수 있는 선형 탭의 선택 안 됨 닫기 마우스 올림, 선택 안 됨 마우스 올림, 선택 안 됨 포커스, 비활성 상태 예시_

![닫을 수 있는 포함형 탭의 선택됨 닫기 마우스 올림과 선택됨 포커스 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-12.png)

_닫을 수 있는 선형 탭의 선택됨 닫기 마우스 올림과 선택됨 포커스 상태 예시_

<a id="contained-tab-color"></a>

### 포함형 탭 색상

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

| 유형       | 요소      | 속성             | 색상 토큰             |
| ---------- | --------- | ---------------- | --------------------- |
| 선택 안 됨 | 탭        | background-color | `$layer-accent` *     |
|            |           | border-right     | `$border-strong` *    |
|            | 라벨      | text-color       | `$text-secondary`     |
|            | 보조 라벨 | text-color       | `$text-secondary`     |
|            | 아이콘    | svg              | `$icon-secondary`     |
| 선택됨     | 탭        | background-color | `$layer` *            |
|            |           | border-top       | `$border-interactive` |
|            | 라벨      | text-color       | `$text-primary`       |
|            | 보조 라벨 | text-color       | `$text-primary`       |
|            | 아이콘    | svg              | `$icon-primary`       |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![선택된 포함형 탭과 선택 안 된 포함형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-7.png)

_선택된 포함형 탭과 선택 안 된 포함형 탭 예시_

<a id="contained-tab-interactive-state-color"></a>

### 포함형 탭 상호작용 상태 색상

| 상태        | 요소      | 속성             | 색상 토큰                 |
| ----------- | --------- | ---------------- | ------------------------- |
| 마우스 올림 | 탭        | background-color | `$layer-accent-hover` *   |
|             | 라벨      | text-color       | `$text-primary`           |
|             | 보조 라벨 | text-color       | `$text-primary`           |
|             | 아이콘    | svg              | `$icon-primary`           |
| 포커스      | 탭        | border           | `$focus`                  |
| 비활성      | 라벨      | text-color       | `$text-on-color-disabled` |
|             | 보조 라벨 | text-color       | `$text-on-color-disabled` |
|             | 아이콘    | svg              | `$icon-on-color-disabled` |
|             | 탭        | background-color | `$button-disabled`        |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![포함형 탭의 마우스 올림, 선택 안 됨 포커스, 선택됨 포커스, 비활성 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-8.png)

_포함형 탭의 마우스 올림, 선택 안 됨 포커스, 선택됨 포커스, 비활성 상태 예시_

<a id="contained-tab-scrollable-states"></a>

### 스크롤 가능한 포함형 탭 상태

| 상태        | 요소   | 속성             | 색상 토큰                |
| ----------- | ------ | ---------------- | ------------------------ |
| 활성        | 아이콘 | svg              | `$icon-secondary`        |
|             | 버튼   | background-color | `$layer-accent` *        |
| 마우스 올림 | 버튼   | background-color | `$layer-accent-hover` *  |
|             | 아이콘 | svg              | `$icon-primary`          |
| 누름        | 버튼   | background-color | `$layer-accent-active` * |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![스크롤 가능한 포함형 탭의 활성, 마우스 올림, 누름 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-9.png)

_스크롤 가능한 포함형 탭의 활성, 마우스 올림, 누름 상태 예시_

<a id="dismissible-contained-tab-color"></a>

### 닫을 수 있는 포함형 탭 색상

| 유형       | 요소        | 속성             | 색상 토큰             |
| ---------- | ----------- | ---------------- | --------------------- |
| 선택 안 됨 | 탭          | background-color | `$layer-accent` *     |
|            |             | border-right     | `$border-strong` *    |
|            | 라벨        | text-color       | `$text-secondary`     |
|            | 아이콘      | svg              | `$icon-secondary`     |
|            | 닫기 아이콘 | svg              | `$icon-secondary`     |
| 선택됨     | 탭          | background-color | `$layer` *            |
|            |             | border-top       | `$border-interactive` |
|            | 라벨        | text-color       | `$text-primary`       |
|            | 아이콘      | svg              | `$icon-primary`       |
|            | 닫기 아이콘 | svg              | `$icon-primary`       |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![선택된 닫을 수 있는 포함형 탭과 선택 안 된 닫을 수 있는 포함형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-10.png)

_선택된 닫을 수 있는 포함형 탭과 선택 안 된 닫을 수 있는 포함형 탭 예시_

<a id="dismissible-contained-tab-interactive-state-color"></a>

### 닫을 수 있는 포함형 탭 상호작용 상태 색상

| 상태        | 요소                    | 속성             | 색상 토큰                 |
| ----------- | ----------------------- | ---------------- | ------------------------- |
| 마우스 올림 | 탭                      | background-color | `$layer-accent-hover` *   |
|             | 라벨                    | text-color       | `$text-primary`           |
|             | 아이콘                  | svg              | `$icon-primary`           |
|             | 닫기 아이콘             | svg              | `$icon-primary`           |
|             | 닫기 아이콘: 선택됨     | background-color | `$layer-hover` *          |
|             | 닫기 아이콘: 선택 안 됨 | background-color | `$layer-accent-hover` *   |
| 포커스      | 탭                      | border           | `$focus`                  |
| 비활성      | 라벨                    | text-color       | `$text-on-color-disabled` |
|             | 아이콘                  | svg              | `$icon-on-color-disabled` |
|             | 탭                      | background-color | `$button-disabled`        |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![닫을 수 있는 포함형 탭의 선택 안 됨 닫기 마우스 올림, 선택 안 됨 마우스 올림, 선택 안 됨 포커스, 비활성 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-11.png)

_닫을 수 있는 포함형 탭의 선택 안 됨 닫기 마우스 올림, 선택 안 됨 마우스 올림, 선택 안 됨 포커스, 비활성 상태 예시_

![닫을 수 있는 포함형 탭의 선택됨 닫기 마우스 올림과 선택됨 포커스 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-12.png)

_닫을 수 있는 포함형 탭의 선택됨 닫기 마우스 올림과 선택됨 포커스 상태 예시_

<a id="vertical-tab-color"></a>

### 세로형 탭 색상

| 유형       | 요소       | 속성                                     | 색상 토큰               |
| ---------- | ---------- | ---------------------------------------- | ----------------------- |
| 선택 안 됨 | 탭         | background-color                         | `$layer` *              |
|            |            | border-bottom, border-right, border-left | `$border-subtle` *      |
|            | 라벨       | text-color                               | `$text-secondary`       |
|            | 확장 배경  | background-color                         | `$layer` *              |
|            |            | border-right                             | `$border-subtle` *      |
| 선택됨     | 탭         | background-color                         | `$layer` *              |
|            |            | border-bottom                            | `$border-subtle` *      |
|            |            | border-left                              | `$border-interactive` * |
|            | 라벨       | text-color                               | `$text-primary`         |
| tab panel  | background | background-color                         | `$layer` *              |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![선택된 세로형 탭과 선택 안 된 세로형 탭 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-20.png)

_선택된 세로형 탭과 선택 안 된 세로형 탭 예시_

<a id="vertical-tab-interactive-state-color"></a>

### 세로형 탭 상호작용 상태 색상

| 상태        | 요소             | 속성             | 색상 토큰                 |
| ----------- | ---------------- | ---------------- | ------------------------- |
| 마우스 올림 | 라벨             | text-color       | `$text-primary`           |
|             | 탭               | background-color | `$layer-hover` *          |
| 포커스      | 탭: 선택 안 됨   | border           | `$focus`                  |
|             | 라벨: 선택 안 됨 | text-color       | `$text-secondary`         |
|             | 탭: 선택됨       | border           | `$focus`                  |
|             | 라벨: 선택됨     | text-color       | `$text-primary`           |
| 비활성      | 라벨             | text-color       | `$text-on-color-disabled` |

![세로형 탭의 마우스 올림, 선택 안 됨 포커스, 선택됨 포커스, 비활성 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-21.png)

_세로형 탭의 마우스 올림, 선택 안 됨 포커스, 선택됨 포커스, 비활성 상태 예시_

<a id="typography"></a>

## 글자

탭 라벨은 문장형 대소문자로 쓰며 세 단어를 넘지 않는다.

| 요소             | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| ---------------- | ----------------- | -------------- | --------------------- |
| 라벨: 선택 안 됨 | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |
| 라벨: 선택됨     | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |
| 보조 라벨        | 12 / 0.75         | Regular / 400  | `$label-01`           |

<a id="structure"></a>

## 구조

<a id="line-tab-structure"></a>

### 선형 탭 구조

| 요소          | 속성                        | px / rem   | 간격 토큰     |
| ------------- | --------------------------- | ---------- | ------------- |
| 탭            | height                      | 40 / 2.5   | –             |
|               | border-bottom               | 2px        | –             |
|               | width                       | auto-width | –             |
|               | margin-left                 | 1px        | –             |
| 라벨          | padding-left, padding-right | 16 / 1     | `$spacing-05` |
|               | padding-top, padding-bottom | 8 / 0.5    | `$spacing-03` |
| 아이콘        | padding-right               | 16 / 1     | `$spacing-05` |
|               | padding-left                | 8 / 0.5    | `$spacing-03` |
|               | svg                         | 16 x 16    | –             |
| 스크롤 아이콘 | svg                         | 16 x 16    | –             |

![선형 탭의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-27.png)

_선형 탭의 구조·간격 치수 | px / rem_

<a id="line-tab-icon-only-modifier"></a>

### 선형 탭 아이콘 전용 수정자

| 요소    | 속성          | px / rem | 간격 토큰 |
| ------- | ------------- | -------- | --------- |
| 탭 (sm) | height, width | 32 / 2   | –         |
|         | svg           | 16 x 16  | –         |
| 탭 (md) | height, width | 40 / 2.5 | –         |
|         | svg           | 16 x 16  | –         |
| 탭 (lg) | height, width | 48 / 3   | –         |
|         | svg           | 20 x 20  | –         |

![아이콘 전용 선형 탭의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-26.png)

_아이콘 전용 선형 탭의 구조·간격 치수 | px / rem_

<a id="dismissible-line-tab-structure"></a>

### 닫을 수 있는 선형 탭 구조

| 요소        | 속성                        | px / rem   | 간격 토큰     |
| ----------- | --------------------------- | ---------- | ------------- |
| 탭          | height                      | 40 / 2.5   | –             |
|             | border-bottom               | 2px        | –             |
|             | width                       | auto-width | –             |
|             | margin-left                 | 1px        | –             |
| 라벨        | padding-left, padding-right | 16 / 1     | `$spacing-05` |
|             | padding-top, padding-bottom | 8 / 0.5    | `$spacing-03` |
| 닫기 아이콘 | padding-right               | 16 / 1     | `$spacing-05` |
|             | padding-left                | 8 / 0.5    | `$spacing-03` |
|             | svg                         | 16 x 16    | –             |
| 아이콘      | padding-right               | 8 / 0.5    | `$spacing-03` |
|             | padding-left                | 16 / 1     | `$spacing-05` |
|             | svg                         | 16 x 16    | –             |

![아이콘이 없는(위) 닫을 수 있는 선형 탭과 아이콘이 있는(아래) 닫을 수 있는 선형 탭의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-25.png)

_아이콘이 없는(위) 닫을 수 있는 선형 탭과 아이콘이 있는(아래) 닫을 수 있는 선형 탭의 구조·간격 치수 | px / rem_

<a id="contained-tab-structure"></a>

### 포함형 탭 구조

| 요소          | 속성                        | px / rem         | 간격 토큰     |
| ------------- | --------------------------- | ---------------- | ------------- |
| 탭            | height                      | 40 / 2.5         | –             |
|               | border-top                  | 2px              | –             |
|               | width                       | auto-width, grid | –             |
| 라벨          | padding-left, padding-right | 16 / 1           | `$spacing-05` |
| 아이콘        | padding-right               | 16 / 1           | `$spacing-05` |
|               | padding-left                | 16 / 1           | `$spacing-05` |
|               | svg                         | 16 x 16          | –             |
| 탭            | border-right                | 1px              | –             |
| 스크롤 아이콘 | svg                         | 16 x 16          | –             |
| 스크롤 버튼   | border-right, border-left   | 1px              | –             |

![포함형 탭의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-24.png)

_포함형 탭의 구조·간격 치수 | px / rem_

<a id="contained-tab-icon-only-modifier"></a>

### 포함형 탭 아이콘 전용 수정자

| 요소    | 속성          | px / rem | 간격 토큰 |
| ------- | ------------- | -------- | --------- |
| 탭 (lg) | height, width | 48 / 3   | –         |
|         | svg           | 20 x 20  | –         |

![아이콘 전용 포함형 탭의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-23.png)

_아이콘 전용 포함형 탭의 구조·간격 치수 | px / rem_

<a id="dismissible-contained-tab-structure"></a>

### 닫을 수 있는 포함형 탭 구조

| 요소        | 속성                        | px / rem         | 간격 토큰     |
| ----------- | --------------------------- | ---------------- | ------------- |
| 탭          | height                      | 40 / 2.5         | –             |
|             | border-top                  | 2px              | –             |
|             | width                       | auto-width, grid | –             |
| 라벨        | padding-left, padding-right | 16 / 1           | `$spacing-05` |
| 닫기 아이콘 | padding-right               | 16 / 1           | `$spacing-05` |
|             | padding-left                | 8 / .5           | `$spacing-03` |
|             | svg                         | 16 x 16          | –             |
| 아이콘      | padding-right               | 8 / .5           | `$spacing-03` |
|             | padding-left                | 16 / 1           | `$spacing-05` |
|             | svg                         | 16 x 16          | –             |
| 탭          | border-right                | 1px              | –             |

![아이콘이 없는(위) 닫을 수 있는 포함형 탭과 아이콘이 있는(아래) 닫을 수 있는 포함형 탭의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-19.png)

_아이콘이 없는(위) 닫을 수 있는 선형 탭과 아이콘이 있는(아래) 닫을 수 있는 선형 탭의 구조·간격 치수 | px / rem_

<a id="vertical-tab-structure"></a>

### 세로형 탭 구조

| 요소           | 속성                        | px / rem | 간격 토큰     |
| -------------- | --------------------------- | -------- | ------------- |
| 탭             | height                      | 64 / 4   | –             |
|                | border-left                 | 3 px     | –             |
| 탭: 선택 안 됨 | border-bottom, border-right | 1 px     | –             |
| 탭: 선택됨     | border-bottom               | 1 px     | –             |
| 라벨           | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 확장 배경      | border-right                | 1 px     | –             |

![넘침이 없는(왼쪽) 세로형 탭과 넘침이 있는(오른쪽) 세로형 탭의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-28.png)

_넘침이 없는(왼쪽) 세로형 탭과 넘침이 있는(오른쪽) 세로형 탭의 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

<a id="line-tab-size"></a>

### 선형 탭 크기

글이 있는 선형 탭의 높이 크기는 두 가지다. small과 medium이다. 아이콘 전용 선형 탭에는 large 크기가 하나 더 있다.

| 요소     | 크기        | 높이(px/rem) |
| -------- | ----------- | ------------ |
| 컨테이너 | Small (sm)  | 32 / 2       |
|          | Medium (md) | 40 / 2.5     |
|          | Large (lg)  | 48 / 3       |

![글이 있는 선형 탭 크기: small과 medium | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-line-sizing-text.png)

_글이 있는 선형 탭 크기: small과 medium | px / rem_

![아이콘 전용 선형 탭 크기: small, medium, large | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-line-sizing-icon-1.png)

_아이콘 전용 선형 탭 크기: small, medium, large | px / rem_

<a id="contained-tab-size"></a>

### 포함형 탭 크기

글이 있는 포함형 탭의 높이 크기는 세 가지다. small, medium, large이다. 아이콘 전용 포함형 탭도 크기가 같다.

| 요소     | 크기        | 높이(px/rem) |
| -------- | ----------- | ------------ |
| 컨테이너 | Small (sm)  | 32 / 2       |
|          | Medium (md) | 40 / 2.5     |
|          | Large (lg)  | 48 / 3       |

![글이 있는 포함형 탭 크기: small, medium, large | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-contained-sizing-text-1.png)

_글이 있는 포함형 탭 크기: small, medium, large | px / rem_

![아이콘 전용 포함형 탭 크기: small, medium, large | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-contained-sizing-icon-1.png)

_아이콘 전용 포함형 탭 크기: small, medium, large | px / rem_

<a id="vertical-tab-size"></a>

### 세로형 탭 크기

세로형 탭의 높이 크기는 네 가지다. small, medium, large, extra large이다.

| 요소     | 크기             | 높이(px/rem) |
| -------- | ---------------- | ------------ |
| 컨테이너 | Small (sm)       | 32 / 2       |
|          | Medium (md)      | 40 / 2.5     |
|          | Large (lg)       | 48 / 3       |
|          | Extra large (xl) | 64 / 4       |

![세로형 탭 크기: small, medium, large, extra large | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tab-style-vertical-sizing-2.png)

_세로형 탭 크기: small, medium, large, extra large | px / rem_
