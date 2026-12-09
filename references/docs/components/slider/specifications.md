# Slider — 슬라이더 / 사양 (specifications)

- 원문: [slider / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/slider/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

슬라이더는 트랙을 따라 손잡이를 움직여 값을 시각적으로 조정하며, 정해진 범위 안에서 정확하게 선택하게 한다.

<a id="color"></a>

## 색상

| 요소       | 속성             | 색상 토큰          |
| ---------- | ---------------- | ------------------ |
| 손잡이     | fill             | `$icon-primary`    |
| 트랙       | background-color | `$border-subtle` * |
| 트랙: 채움 | background-color | `$border-inverse`  |
| 라벨       | text-color       | `$text-secondary`  |
| 범위 라벨  | text-color       | `$text-primary`    |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 슬라이더 색상 활성 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-default-slider.png)

**범위**

![범위 슬라이더 색상 활성 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-range-slider.png)

<a id="interactive-states"></a>

### 상호작용 상태

슬라이더는 값을 입력하는 데 숫자 입력을 쓴다. 상호작용 상태에 관한 자세한 내용은 [숫자 입력](../number-input/guidelines.md#overview)을 참고한다.

| 상태      | 요소        | 속성             | 색상 토큰          |
| --------- | ----------- | ---------------- | ------------------ |
| 포커스    | 손잡이      | border           | `$focus`           |
|           | 트랙        | background-color | `$interactive`     |
| 누름      | 손잡이      | fill             | `$interactive`     |
|           | 트랙        | background-color | `$interactive`     |
| 오류      | 숫자 입력   | border           | `$support-error`   |
|           | 오류 아이콘 | svg              | `$support-error`   |
|           | 오류 메시지 | text-color       | `$text-error`      |
| 경고      | 경고 아이콘 | svg              | `$support-warning` |
|           | 경고 메시지 | text-color       | `$text-primary`    |
| 비활성    | 라벨        | text-color       | `$text-disabled`   |
|           | 범위 라벨   | text-color       | `$text-disabled`   |
|           | 손잡이      | fill             | `$border-disabled` |
|           | 트랙        | background-color | `$border-disabled` |
| 읽기 전용 | 라벨        | text-color       | `$text-secondary`  |
|           | 범위 라벨   | text-color       | `$text-primary`    |
|           | 트랙        | background-color | `$border-subtle` * |
|           | 트랙: 채움  | background-color | `$border-inverse`  |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 슬라이더 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-default-style-states.png)

**범위**

![범위 슬라이더 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-range-style-states.png)

<a id="typography"></a>

## 글자

슬라이더 라벨은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓰며, 세 단어를 넘지 않는다.

| 요소      | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| --------- | ----------------- | ------------- | ------------------ |
| 라벨      | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 범위 라벨 | 14 / 0.875        | Regular / 400 | `$body-compact-01` |

<a id="structure"></a>

## 구조

슬라이더의 너비는 페이지 콘텐츠와 레이아웃에 따라 다르다.

<a id="default-slider-structure"></a>

### 기본 슬라이더 구조

| 요소         | 속성                        | px / rem   | 간격 토큰     |
| ------------ | --------------------------- | ---------- | ------------- |
| 손잡이       | height, width               | 14 / 0.875 | –             |
| 손잡이: 누름 | height, width               | 20 / 1.25  | –             |
| 트랙         | height                      | 4 / 0.25   | –             |
|              | margin-left, margin-right   | 8 / 0.5    | `$spacing-03` |
| 라벨         | margin-bottom               | 8 / 0.5    | `$spacing-03` |
| 범위 라벨    | margin-right                | 16 / 1     | `$spacing-05` |
| 오류 메시지  | margin-top                  | 16 / 1     | `$spacing-05` |
| 오류 아이콘  | padding-right, padding-left | 16 / 1     | `$spacing-05` |
| 툴팁         | padding-bottom              | 4 / 0.25   | `$spacing-02` |

![기본 슬라이더 활성 상태의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-style-structure-default-enabled.png)

![기본 슬라이더 오류 상태의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-style-structure-default-error.png)

![툴팁이 있고 숫자 입력이 없는 기본 슬라이더의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-style-structure-default-tooltip.png)

<a id="range-slider-structure"></a>

### 범위 슬라이더 구조

| 요소         | 속성                        | px / rem | 간격 토큰     |
| ------------ | --------------------------- | -------- | ------------- |
| 손잡이       | height, width               | 16 / 1   | `$spacing-05` |
| 손잡이: 누름 | height, width               | 16 / 1   | `$spacing-05` |
| 트랙         | height                      | 4 / 0.25 | –             |
|              | margin-left, margin-right   | 16 / 1   | `$spacing-05` |
| 라벨         | margin-bottom               | 8 / 0.5  | `$spacing-03` |
| 범위 라벨    | margin-right                | 16 / 1   | `$spacing-05` |
| 오류 메시지  | margin-top                  | 16 / 1   | `$spacing-05` |
| 오류 아이콘  | padding-right, padding-left | 16 / 1   | `$spacing-05` |
| 툴팁         | padding-bottom              | 0        | –             |

![범위 슬라이더 활성 상태의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-style-structure-range-enabled.png)

![범위 슬라이더 오류 상태의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-style-structure-range-error.png)

![범위 슬라이더 오류 상태의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/slider-style-structure-range-tooltip.png)

<a id="size"></a>

## 크기

다음 사양은 슬라이더 컴포넌트에 내장되어 있지 않지만, 디자인에서 슬라이더 트랙 선의 알맞은 크기로 권장한다.

| 요소     | 속성      | px / rem   | 간격 토큰 |
| -------- | --------- | ---------- | --------- |
| 슬라이더 | min-width | 200 / 12.5 | –         |
|          | max-width | 640 / 40   | –         |
