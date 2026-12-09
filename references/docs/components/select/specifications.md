# Select — 선택 입력 / 사양 (specifications)

- 원문: [select / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/select/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

선택 입력(select)으로 사용자는 값 목록에서 선택지 하나를 고를 수 있으며, 정확한 입력과 일관된 데이터 선택을 돕는다.

<a id="color"></a>

## 색상

| 요소             | 속성          | 색상 토큰          |
| ---------------- | ------------- | ------------------ |
| 필드             | background    | `$field` *         |
|                  | border-bottom | `$border-strong` * |
| 인라인 선택 입력 | background    | transparent        |
| 라벨             | text color    | `$text-secondary`  |
| 필드 글          | text color    | `$text-primary`    |
| 도움말 글        | text color    | `$text-helper`     |
| 아이콘           | fill          | `$icon-primary`    |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다_

**기본**

![기본 선택 입력의 활성 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-style-enabled-default.png)

**유동형**

![유동형 선택 입력의 활성 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-style-enabled-fluid.png)

<a id="interactive-states"></a>

### 상호작용 상태

| 상태          | 요소            | 속성                       | 색상 토큰          |
| ------------- | --------------- | -------------------------- | ------------------ |
| 마우스 올림   | 필드            | background-color           | `$field-hover` *   |
| 포커스        | 필드            | border                     | `$focus`           |
| 유효하지 않음 | 필드            | border                     | `$support-error`   |
|               | 오류 메시지     | text-color                 | `$text-error`      |
|               | 오류 아이콘     | fill                       | `$support-error`   |
| 경고          | 경고 메시지     | text-color                 | `$text-primary`    |
|               | 경고 아이콘     | fill                       | `$support-warning` |
| 비활성        | 필드            | background-color           | `$field` *         |
|               |                 | border-bottom (default)    | transparent        |
|               |                 | border-bottom (fluid)      | `$border-subtle` * |
|               | 라벨            | text-color                 | `$text-disabled`   |
|               | 입력 글         | text-color                 | `$text-disabled`   |
|               | 갈매기형 아이콘 | fill                       | `$icon-disabled`   |
| 읽기 전용     | 필드            | background-color (default) | transparent        |
|               |                 | background-color (fluid)   | `$field` *         |
|               |                 | border-bottom              | `$border-subtle` * |
|               | 라벨            | text-color                 | `$text-secondary`  |
|               | 입력 글         | text-color (default)       | `$text-primary`    |
|               |                 | text-color (fluid)         | `$text-secondary`  |
|               | 갈매기형 아이콘 | fill                       | `$icon-disable`    |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 선택 입력의 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-style-interactive-states-default.png)

**유동형**

![유동형 선택 입력의 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-style-interactive-states-fluid.png)

<a id="typography"></a>

## 글자

선택 입력 글은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓴다. 선택 입력 글은 세 단어 이하여야 한다.

| 요소        | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ----------- | ----------------- | ------------- | ------------------ |
| 라벨        | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 필드 글     | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 도움말 글   | 12 / 0.75         | Regular / 400 | `$helper-text`     |
| 경고 메시지 | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 오류 메시지 | 12 / 0.75         | Regular / 400 | `$label-01`        |

<a id="structure"></a>

## 구조

<a id="default-select"></a>

### 기본 선택 입력

| 요소            | 속성                        | px / rem | 간격 토큰     |
| --------------- | --------------------------- | -------- | ------------- |
| 라벨            | margin-bottom               | 8 / 0.5  | `$spacing-03` |
| 입력 글         | padding-left                | 16 / 1   | `$spacing-05` |
| 도움말 글       | margin-top                  | 4 / 0.25 | `$spacing-02` |
| 필드            | padding-left                | 16 / 1   | `$spacing-05` |
|                 | padding-right               | 48 / 3   | `$spacing-09` |
|                 | border-bottom               | 1px      | –             |
| 갈매기형 아이콘 | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 상태 아이콘     | padding-left, padding-right | 16 / 1   | `$spacing-05` |

![기본 선택 입력의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-style-structure-default.png)

_기본 선택 입력의 구조·간격 치수 | px / rem_

<a id="default-inline-select"></a>

### 기본 인라인 선택 입력

| 요소            | 속성          | px / rem | 간격 토큰     |
| --------------- | ------------- | -------- | ------------- |
| 입력 글         | padding-left  | 16 / 1   | `$spacing-05` |
|                 | padding-right | 8 / 0.5  | `$spacing-03` |
| 갈매기형 아이콘 | padding-right | 16 / 1   | `$spacing-05` |
|                 | padding-left  | 8 / 0.5  | `$spacing-03` |

![기본 인라인 선택 입력의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-style-structure-inline.png)

<a id="fluid-select"></a>

### 유동형 선택 입력

| 요소            | 속성                        | px / rem | 간격 토큰     |
| --------------- | --------------------------- | -------- | ------------- |
| 라벨            | margin-bottom               | 4 / .25  | `$spacing-02` |
| 입력 글         | padding-left                | 16 / 1   | `$spacing-05` |
| 도움말 글       | margin-top                  | 4 / .25  | `$spacing-02` |
| 필드            | padding-left                | 16 / 1   | `$spacing-05` |
|                 | padding-right               | 48 / 3   | `$spacing-09` |
|                 | border-bottom               | 1px      | –             |
| 갈매기형 아이콘 | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 상태 아이콘     | padding-left, padding-right | 16 / 1   | `$spacing-05` |

![유동형 선택 입력의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-style-structure-fluid.png)

_유동형 선택 입력의 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

<a id="default-select"></a>

### 기본 선택 입력

| 요소 | 크기             | 높이(px / rem) |
| ---- | ---------------- | -------------- |
| 필드 | Extra small (xs) | 24 / 1.5       |
|      | Small (sm)       | 32 / 2         |
|      | Medium (md)      | 40 / 2.5       |
|      | Large (lg)       | 48 / 3         |

![기본 선택 입력 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-style-size-default-1.png)

_기본 선택 입력 크기: extra small, small, medium, large | px / rem_

![인라인 선택 입력 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-style-size-inline-1.png)

_기본 인라인 선택 입력 크기: extra small, small, medium, large | px / rem_

<a id="fluid-select"></a>

### 유동형 선택 입력

| 요소 | 크기 | 높이(px / rem) |
| ---- | ---- | -------------- |
| 필드 | 기본 | 64 / 4         |

![인라인 선택 입력 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-style-size-fluid.png)

_유동형 선택 입력 크기 | px / rem_

<a id="ai-presence"></a>

## AI 존재 표시

다음은 AI 라벨이 있을 때 컴포넌트에 적용하는 고유 스타일이다. 따로 적지 않은 컴포넌트의 다른 모든 토큰은 AI가 아닌 변형과 같다.

AI 스타일 요소에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

| 요소            | 속성             | 토큰 / 크기         |
| --------------- | ---------------- | ------------------- |
| 선형 그라데이션 | start            | `$ai-aura-start-sm` |
|                 | stop             | `$ai-aura-stop`     |
| 필드            | border-bottom    | `$ai-border-strong` |
|                 | background color | `$field` *          |
| AI 라벨         | size             | mini                |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![AI가 있는 기본 선택 입력의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-AI-default-style.png)

**유동형**

![AI가 있는 유동형 선택 입력의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-AI-fluid-style.png)
