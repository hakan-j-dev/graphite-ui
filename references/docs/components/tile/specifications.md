# Tile — 타일 / 사양 (specifications)

- 원문: [tile / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/tile/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

타일은 정보, 안내, 다음 단계, 시작하기 자료 등 다양한 콘텐츠를 보여 주는 유연한 컨테이너다.

<a id="overview"></a>

## 개요

이 페이지는 색상, 글자, 구조, AI 존재 표시 같은 시각 사양을 기록한다.

<a id="color"></a>

## 색상

<a id="base-tile-color"></a>

### 기본 타일 색상

| 요소     | 속성             | 색상 토큰       |
| -------- | ---------------- | --------------- |
| 컨테이너 | background-color | `$layer` *      |
| 글       | text color       | `$text-primary` |

![기본 타일 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-color-base.png)

_기본 타일 색상_

<a id="clickable-tile-color"></a>

### 클릭 가능한 타일 색상

클릭 가능한 타일에는 사용할 수 있는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags#overview)가 있다.

| 요소                 | 속성             | 색상 토큰           |
| -------------------- | ---------------- | ------------------- |
| 컨테이너             | background-color | `$layer` *          |
| 글                   | text color       | `$text-primary`     |
| 테두리 (기능 플래그) | border           | `$border-tile` *    |
| 아이콘               | svg              | `$icon-interactive` |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

###

**플래그 켬**

![기능 플래그를 켠 클릭 가능한 타일 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-color-clickable-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 클릭 가능한 타일 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-color-clickable-flag-disabled.png)

###

<a id="clickable-tile-interactive-state-color"></a>

#### 클릭 가능한 타일 상호작용 상태 색상

| 상태        | 요소     | 속성             | 색상 토큰          |
| ----------- | -------- | ---------------- | ------------------ |
| 마우스 올림 | 컨테이너 | background-color | `$layer-hover` *   |
| 포커스      | 컨테이너 | border           | `$focus`           |
| 비활성      | 컨테이너 | border           | `$border-disabled` |
|             | 글       | text color       | `$text-disabled`   |
|             | 아이콘   | svg              | `$icon-disabled`   |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

###

**플래그 켬**

![기능 플래그를 켠 클릭 가능한 타일 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-interactive-color-clickable-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 클릭 가능한 타일 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-interactive-color-clickable-flag-disabled-1.png)

<a id="selectable-tile-color"></a>

### 선택 가능한 타일 색상

선택 가능한 타일에는 사용할 수 있는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags#overview)가 있다.

| 요소     | 속성             | 색상 토큰        |
| -------- | ---------------- | ---------------- |
| 컨테이너 | background-color | `$layer` *       |
| 글       | text color       | `$text-primary`  |
| 테두리   | border           | `$border-tile` * |
| 아이콘   | svg              | `$icon-primary`  |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

**플래그 켬**

![기능 플래그를 켠 선택 가능한 타일 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-color-selectable-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 선택 가능한 타일 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-color-selectable-flag-disabled-1.png)

<a id="selectable-tile-interactive-state-color"></a>

#### 선택 가능한 타일 상호작용 상태 색상

| 상태               | 요소     | 속성             | 색상 토큰          |
| ------------------ | -------- | ---------------- | ------------------ |
| 마우스 올림        | 컨테이너 | background-color | `$layer-hover` *   |
| 선택됨 마우스 올림 | 컨테이너 | background-color | `$layer-hover` *   |
|                    |          | border           | `$border-inverse`  |
| 선택됨             | 컨테이너 | border           | `$border-inverse`  |
| 포커스             | 컨테이너 | border           | `$focus`           |
| 비활성             | 컨테이너 | border           | `$border-disabled` |
|                    | 글       | text color       | `$text-disabled`   |
|                    | 아이콘   | svg              | `$icon-disabled`   |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

**플래그 켬**

![기능 플래그를 켠 선택 가능한 타일 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-interactive-color-single-select-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 선택 가능한 타일 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-interactive-color-single-select-flag-disabled.png)

<a id="expandable-tile-color"></a>

### 펼침 타일 색상

펼침 타일에는 사용할 수 있는 [기능 플래그](https://www.carbondesignsystem.com/building-blocks/core/components/overview/feature-flags#overview)가 있다.

| 요소     | 속성             | 색상 토큰        |
| -------- | ---------------- | ---------------- |
| 컨테이너 | background-color | `$layer` *       |
|          | text color       | `$text-primary`  |
|          | border           | `$border-tile` * |
| 아이콘   | svg              | `$icon-primary`  |

**플래그 켬**

![기능 플래그를 켠 펼침 타일 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-color-expandable-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 펼침 타일 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-color-expandable-flag-disabled.png)

<a id="expandable-tile-interactive-state-color"></a>

#### 펼침 타일 상호작용 상태 색상

| 상태        | 요소     | 속성             | 색상 토큰          |
| ----------- | -------- | ---------------- | ------------------ |
| 마우스 올림 | 컨테이너 | background-color | `$layer-hover` *   |
| 포커스      | 컨테이너 | border           | `$focus`           |
| 비활성      | 컨테이너 | border           | `$border-disabled` |
|             | 글       | text color       | `$text-disabled`   |
|             | 아이콘   | svg              | `$icon-disabled`   |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

####

**플래그 켬**

![대화형 요소가 없고 기능 플래그를 켠 펼침 타일 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-interactive-color-expandable-flag-enabled.png)

**플래그 끔**

![대화형 요소가 없고 기능 플래그를 끈 펼침 타일 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-interactive-color-expandable-flag-disabled.png)

####

**플래그 켬**

![대화형 요소가 있고 기능 플래그를 켠 펼침 타일 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-interactive-color-expandable-element-flag-enabled.png)

**플래그 끔**

![대화형 요소가 있고 기능 플래그를 끈 펼침 타일 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-interactive-color-expandable-element-flag-disabled.png)

<a id="typography"></a>

## 글자

타일 제목의 기본 토큰은 `$body-compact-01`이지만, 제품 팀이 필요에 따라 맞춤 설정할 수 있다.

| 요소 | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ---- | ----------------- | ------------- | ------------------ |
| 제목 | 14 / 0.875        | Regular / 400 | `$body-compact-01` |

<a id="structure"></a>

## 구조

<a id="base-tile-structure"></a>

### 기본 타일 구조

| 요소     | 속성                        | px / rem | 간격 토큰     |
| -------- | --------------------------- | -------- | ------------- |
| 컨테이너 | min-height                  | 64 / 4   | –             |
|          | min-width                   | 128 / 8  | –             |
| 콘텐츠   | padding-top, padding-bottom | 16 / 1   | `$spacing-05` |
|          | padding-left, padding-right | 16 / 1   | `$spacing-05` |

![기본 타일의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-structure-base.png)

_기본 타일의 구조·간격 치수 | px / rem_

<a id="clickable-tile-structure"></a>

### 클릭 가능한 타일 구조

| 요소     | 속성                        | px / rem  | 간격 토큰     |
| -------- | --------------------------- | --------- | ------------- |
| 컨테이너 | min-height                  | 64 / 4    | –             |
|          | min-width                   | 128 / 8   | –             |
| 콘텐츠   | padding-top, padding-bottom | 16 / 1    | `$spacing-05` |
|          | padding-left, padding-right | 16 / 1    | `$spacing-05` |
| 아이콘   | padding-top, padding-bottom | 12 / 0.75 | `$spacing-04` |
|          | padding-left, padding-right | 12 / 0.75 | `$spacing-04` |
|          | size                        | 20px      | –             |

![기능 플래그를 켠 클릭 가능한 타일의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-structure-clickable.png)

_기능 플래그를 켠 클릭 가능한 타일의 구조·간격 치수 | px / rem_

<a id="selectable-tile-structure"></a>

### 선택 가능한 타일 구조

| 요소     | 속성                        | px / rem | 간격 토큰     |
| -------- | --------------------------- | -------- | ------------- |
| 컨테이너 | min-height                  | 64 / 4   | –             |
|          | min-width                   | 128 / 8  | –             |
| 콘텐츠   | padding-top, padding-bottom | 16 / 1   | `$spacing-05` |
|          | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 아이콘   | padding-top, padding-bottom | 16 / 1   | `$spacing-05` |
|          | padding-left, padding-right | 16 / 1   | `$spacing-05` |
|          | size                        | 16px     | –             |

![기능 플래그가 있는 선택 가능한 타일의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-structure-selectable.png)

_기능 플래그를 켠 선택 가능한 타일의 구조·간격 치수 | px / rem_

<a id="expandable-tile-structure"></a>

### 펼침 타일 구조

| 요소     | 속성                        | px / rem | 간격 토큰     |
| -------- | --------------------------- | -------- | ------------- |
| 컨테이너 | min-height                  | 64 / 4   | –             |
|          | min-width                   | 128 / 8  | –             |
| 콘텐츠   | padding-top, padding-bottom | 16 / 1   | `$spacing-05` |
|          | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 아이콘   | padding-top, padding-bottom | 16 / 1   | `$spacing-05` |
|          | padding-left, padding-right | 16 / 1   | `$spacing-05` |
|          | size                        | 16px     | –             |
| 링크     | padding-bottom              | 16 / 1   | `$spacing-05` |
|          | padding-left, padding-right | 16 / 1   | `$spacing-05` |

![기능 플래그를 켠 펼침 타일의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-structure-expandable.png)

_기능 플래그를 켠 펼침 타일의 구조·간격 치수 | px / rem_

<a id="proportions-for-grid"></a>

### 그리드 비율

| 백분율 | XL 1600-1200 | L 1200-992 | M 992-768 | S 768-576 | XS 576-0 |
| ------ | ------------ | ---------- | --------- | --------- | -------- |
| 100%   |              |            |           |           |          |
| 1/2    |              |            |           |           |          |
| 2/3    |              |            |           |           |          |
| 1/3    |              |            |           |           |          |
| 1/4    |              |            |           |           |          |
| 1/6    |              |            |           |           |          |

<a id="ai-presence"></a>

## AI 존재 표시

다음은 AI 라벨이 있을 때 컴포넌트에 적용하는 고유 스타일이다. 따로 적지 않은 컴포넌트의 다른 모든 토큰은 AI가 아닌 변형과 같다.

AI 스타일 요소에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

| 요소                   | 속성             | 토큰 / 크기        |
| ---------------------- | ---------------- | ------------------ |
| 타일:배경              | background-color | `$layer` *         |
|                        | box-shadow       | `$ai-drop-shadow`  |
|                        | inner-shadow     | `$ai-inner-shadow` |
| 선형 그라데이션:배경   | start            | `$ai-aura-start`   |
|                        | top              | `$ai-aura-stop`    |
| 선형 그라데이션:테두리 | start            | `$ai-border-start` |
|                        | stop             | `$ai-border-stop`  |
| AI 라벨                | size             | mini               |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

![AI 존재 표시가 있는 타일의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-style-AI-presence.png)

_AI 존재 표시가 있는 타일의 구조·간격 치수_
