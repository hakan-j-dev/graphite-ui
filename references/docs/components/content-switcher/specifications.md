# Content switcher — 콘텐츠 전환기 / 사양 (specifications)

- 원문: [content-switcher / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher/specifications)
- 원문 갱신일: 2026-09-11
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

콘텐츠 전환기로 사용자는 화면의 같은 공간에서 둘 이상의 콘텐츠 구역 사이를 전환할 수 있다.

<a id="color"></a>

## 색상

콘텐츠 전환기에는 선택 안 됨과 선택됨의 두 가지 주 활성 상태가 있다.

<a id="high-contrast-color"></a>

### 고대비 색상

| 유형       | 요소     | 속성             | 색상 토큰                 |
| ---------- | -------- | ---------------- | ------------------------- |
| 선택 안 됨 | 컨테이너 | background-color | transparent               |
|            | 글       | text-color       | `$text-secondary`         |
|            | 아이콘   | svg              | `$icon-primary`           |
|            | 테두리   | border           | `$border-inverse`         |
|            | 구분선   | border           | `$border-subtle` *        |
| 선택됨     | 컨테이너 | background-color | `$layer-selected-inverse` |
|            | 글       | text-color       | `$text-inverse`           |
|            | 아이콘   | svg              | `$icon-inverse`           |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 콘텐츠 전환기의 고대비 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-high-contrast-text-color-1.png)

**아이콘**

![아이콘 콘텐츠 전환기의 고대비 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-high-contrast-icon-color-1.png)

<a id="high-contrast-interactive-state-color"></a>

#### 고대비 상호작용 상태 색상

| 유형       | 상태        | 요소     | 속성             | 색상 토큰                  |
| ---------- | ----------- | -------- | ---------------- | -------------------------- |
| 선택 안 됨 | 마우스 올림 | 컨테이너 | background-color | `$background-hover`        |
|            |             | 라벨 글  | text-color       | `$text-primary`            |
|            |             | 아이콘   | svg              | `$icon-primary`            |
|            |             | 테두리   | border           | `$border-inverse`          |
|            | 포커스      | 컨테이너 | background-color | transparent                |
|            |             | 라벨 글  | text-color       | `$text-secondary`          |
|            |             | 아이콘   | svg              | `$icon-primary`            |
|            |             | 테두리   | border           | `$focus`                   |
|            | 비활성      | 컨테이너 | background-color | transparent                |
|            |             | 라벨 글  | text-color       | `$text-disabled`           |
|            |             | 아이콘   | text-color       | `$icon-disabled`           |
|            |             | 테두리   | border           | `$border-disabled`         |
|            |             | 구분선   | border           | `$border-subtle` *         |
| 선택됨     | 포커스      | 컨테이너 | background-color | `$layer-selected-inverse`  |
|            |             | 라벨 글  | text-color       | `$text-inverse`            |
|            |             | 아이콘   | svg              | `$text-inverse`            |
|            |             | 테두리   | inner-border     | `$focus-inset`             |
|            | 비활성      | 컨테이너 | background-color | `$layer-selected-disabled` |
|            |             | 라벨 글  | text-color       | `$text-disabled`           |
|            |             | 아이콘   | text-color       | `$text-disabled`           |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 콘텐츠 전환기의 고대비 상호작용 상태 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-high-contrast-text-interactive-color-1.png)

**아이콘**

![아이콘 콘텐츠 전환기의 고대비 상호작용 상태 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-high-contrast-icon-interactive-color-1.png)

<a id="low-contrast-color"></a>

### 저대비 색상

| 유형       | 요소     | 속성             | 색상 토큰                      |
| ---------- | -------- | ---------------- | ------------------------------ |
| 선택 안 됨 | 컨테이너 | background-color | `$content-switcher-background` |
|            | 글       | text-color       | `$text-secondary`              |
|            | 아이콘   | svg              | `$icon-secondary`              |
|            | 테두리   | border           | `$border-strong` *             |
|            | 구분선   | border           | `$border-strong` *             |
| 선택됨     | 컨테이너 | background-color | `$content-switcher-selected`   |
|            | 글       | text-color       | `$text-primary`                |
|            | 아이콘   | svg              | `$icon-primary`                |
|            |          |                  |                                |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 콘텐츠 전환기의 저대비 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-low-contrast-text-color-1.png)

**아이콘**

![아이콘 콘텐츠 전환기의 저대비 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-low-contrast-icon-color-1.png)

<a id="low-contrast-interactive-state-color"></a>

#### 저대비 상호작용 상태 색상

| 유형       | 상태        | 요소     | 속성             | 색상 토큰                            |
| ---------- | ----------- | -------- | ---------------- | ------------------------------------ |
| 선택 안 됨 | 마우스 올림 | 컨테이너 | background-color | `$content-switcher-background-hover` |
|            |             | 글       | text-color       | `$text-primary`                      |
|            |             | 아이콘   | svg              | `$icon-primary`                      |
|            | 포커스      | 테두리   | border           | `$focus`                             |
|            | 비활성      | 컨테이너 | background-color | `$content-switcher-background`       |
|            |             | 글       | text-color       | `$text-disabled`                     |
|            |             | 아이콘   | text-color       | `$icon-disabled`                     |
|            |             | 테두리   | border           | `$border-disabled`                   |
|            |             | 구분선   | border           | `$border-disabled`                   |
| 선택됨     | 포커스      | 컨테이너 | border           | `$focus`                             |
|            | 비활성      | 컨테이너 | background-color | `$content-switcher-selected`         |
|            |             | 글       | text-color       | `$text-disabled`                     |
|            |             | 아이콘   | svg              | `$icon-disabled`                     |
|            |             | 테두리   | border           | `$border-disabled`                   |

**기본**

![기본 콘텐츠 전환기의 저대비 상호작용 상태 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-low-contrast-text-interactive-color-1.png)

**아이콘**

![아이콘 콘텐츠 전환기의 저대비 상호작용 상태 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-low-contrast-icon-interactive-color-1.png)

<a id="typography"></a>

## 글자

콘텐츠 전환기 라벨 글은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓴다. 라벨 글은 세 단어를 넘지 않는다.

<a id="high-contrast-typography"></a>

### 고대비 글자

| 요소           | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| -------------- | ----------------- | ------------- | ------------------ |
| 글: 선택 안 됨 | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 글: 선택됨     | 14 / 0.875        | Regular / 400 | `$body-compact-01` |

<a id="low-contrast-typography"></a>

### 저대비 글자

| 요소           | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| -------------- | ----------------- | -------------- | --------------------- |
| 글: 선택 안 됨 | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |
| 글: 선택됨     | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |

<a id="structure"></a>

## 구조

콘텐츠 전환기에는 사용자가 고를 선택지가 최소 두 개 있어야 한다. 콘텐츠 전환기를 이루는 각 컨테이너의 크기는 같다.

| 요소        | 속성                        | px / rem   | 간격 토큰     |
| ----------- | --------------------------- | ---------- | ------------- |
| 컨테이너    | corner radius               | 4px        | –             |
| 라벨 글     | padding-left, padding-right | 16 / 1     | `$spacing-05` |
| 아이콘 (sm) | padding-left, padding-right | 8 / 0.5    | `$spacing-03` |
| 아이콘 (md) | padding-left, padding-right | 12 / 0.75  | `$spacing-04` |
| 아이콘 (lg) | padding-left, padding-right | 14 / 0.875 | –             |
| 구분선      | border                      | 1px        | –             |

<a id="default-structure"></a>

### 기본 구조

글 컨테이너의 너비는 콘텐츠 전환기 안에서 가장 긴 라벨 글의 길이로 정한다.

![기본 콘텐츠 전환기의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-structure-text-1.png)

_글 콘텐츠 전환기의 구조·간격 치수 | px / rem_

<a id="icon-structure"></a>

### 아이콘 구조

아이콘 컨테이너의 너비는 콘텐츠 전환기 안의 고정 크기로 정한다.

![아이콘 콘텐츠 전환기의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-structure-icon-1.png)

_아이콘 콘텐츠 전환기의 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

콘텐츠 전환기 크기는 세 가지다. small(32px), medium(40px), large(48px)이다.

| 요소     | 크기        | 높이(px / rem) |
| -------- | ----------- | -------------- |
| 컨테이너 | Small (sm)  | 32 / 2         |
|          | Medium (md) | 40 / 2.5       |
|          | Large (lg)  | 48 / 3         |
| 아이콘   | Small (sm)  | 16 / 1         |
|          | Medium (md) | 16 / 1         |
|          | Large (lg)  | 20 / 1.25      |

![기본 콘텐츠 전환기 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-size-text-1.png)

_기본 콘텐츠 전환기 크기 | px / rem_

![아이콘 콘텐츠 전환기 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-style-size-icon-1.png)

_아이콘 콘텐츠 전환기 크기 | px / rem_
