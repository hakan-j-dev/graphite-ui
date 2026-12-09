# Number input — 숫자 입력 / 사양 (specifications)

- 원문: [number-input / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

숫자 입력으로 사용자는 숫자 값을 입력하고, 두 칸짜리 제어로 값을 조금씩 늘리거나 줄일 수 있다.

<a id="color"></a>

## 색상

| 요소 | 속성             | 색상 토큰          |
| ---- | ---------------- | ------------------ |
| 라벨 | text color       | `$text-secondary`  |
| 숫자 | text color       | `$text-primary`    |
| 필드 | background-color | `$field` *         |
|      | border-bottom    | `$border-strong` * |
| 제어 | svg color        | `$icon-primary`    |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 숫자 입력 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-style-1.png)

**유동형**

![유동형 숫자 입력 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-style-1b.png)

<a id="interactive-states"></a>

### 상호작용 상태

| 상태          | 요소        | 속성                       | 색상 토큰          |
| ------------- | ----------- | -------------------------- | ------------------ |
| 마우스 올림   | 제어        | background-color           | `field-hover` *    |
| 포커스        | 필드        | border                     | `$focus`           |
|               | 제어        | border                     | `$focus`           |
| 유효하지 않음 | 필드        | border                     | `$support-error`   |
|               | 오류 아이콘 | svg                        | `$support-error`   |
|               | 오류 메시지 | text color                 | `$text-error`      |
| 경고          | 경고 아이콘 | svg                        | `support-warning`  |
|               | 경고 메시지 | text color                 | `text-primary`     |
| 비활성        | 라벨        | text color                 | `$text-disabled`   |
|               | 필드        | background-color           | `$field` *         |
|               |             | border-bottom (default)    | transparent        |
|               |             | border-bottom (fluid)      | `$border-subtle` * |
|               | 숫자        | text color                 | `$text-disabled`   |
|               | 제어        | svg color                  | `$icon-disabled`   |
| 읽기 전용     | 필드        | background-color (default) | transparent        |
|               |             | background-color (fluid)   | `$field` *         |
|               |             | border-bottom              | `$border-subtle` * |
|               | 숫자        | text color (default)       | `$text-primary`    |
|               |             | text color (fluid)         | `$text-secondary`  |
|               | 제어        | svg color                  | `$icon-disabled`   |

**기본**

![기본 숫자 입력 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-6.png)

**유동형**

![유동형 숫자 입력 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-usage-6-fluid.png)

<a id="typography"></a>

## 글자

숫자 입력 라벨은 문장형 대소문자를 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓴다.

| 요소        | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ----------- | ----------------- | ------------- | ------------------ |
| 라벨        | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 필드 입력   | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 오류 메시지 | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 경고 메시지 | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 도움말 글   | 12 / 0.75         | Regular / 400 | `$helper-text-01`  |

<a id="structure"></a>

## 구조

<a id="default-input"></a>

### 기본 입력

더하기·빼기 아이콘은 [아이콘](../../foundations/icons/README.md) 라이브러리에 있다.

| 요소        | 속성                        | px / rem | 간격 토큰     |
| ----------- | --------------------------- | -------- | ------------- |
| 라벨        | margin-bottom               | 8 / 0.5  | `$spacing-03` |
| 필드 (기본) | height                      | 40 / 2.5 | –             |
|             | border-bottom               | 1px      | –             |
| 숫자        | padding-left                | 16 / 1   | `$spacing-05` |
| 제어        | padding-left, padding-right | 16 / 1   | `$spacing-05` |

![기본 숫자 입력의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-style-3.png)

_기본 숫자 입력의 구조·간격 치수 | px / rem_

<a id="fluid-input"></a>

### 유동형 입력

| 요소               | 속성                        | px / rem    | 간격 토큰     |
| ------------------ | --------------------------- | ----------- | ------------- |
| 라벨               | padding-bottom              | 4 / 0.25    | `$spacing-02` |
| 필드               | height                      | 64 / 4      | `$spacing-10` |
|                    | padding-left, padding-right | 16 / 1      | `$spacing-05` |
|                    | padding-top, padding-bottom | 13 / 0.8125 | –             |
|                    | border-bottom               | 1px         | –             |
| 더하기·빼기 아이콘 | height, width               | 16 / 1      | –             |
| 포커스             | border                      | 2px         | –             |
| 오류               | border                      | 2px         | –             |
|                    | padding-top, padding-bottom | 8 / 0.5     | `$spacing-03` |

![유동형 숫자 입력의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-style-1-fluid.png)

_유동형 숫자 입력의 구조·간격 치수 | px / rem_

<a id="sizes"></a>

## 크기

<a id="default-input-heights"></a>

### 기본 입력 높이

높이는 크기 변형마다 다르고, 너비는 콘텐츠, 레이아웃, 디자인에 따라 다르다.

| 요소 | 크기        | 높이(px/rem) |
| ---- | ----------- | ------------ |
| 필드 | Small (sm)  | 32 / 2       |
|      | Medium (md) | 40 / 2.5     |
|      | Large (lg)  | 48 / 3       |

![숫자 입력 필드 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-style-size.png)

_숫자 입력 필드 크기 | px / rem_

<a id="ai-presence"></a>

## AI 존재 표시

다음은 AI 라벨이 있을 때 컴포넌트에 적용하는 고유 스타일이다. 따로 적지 않은 컴포넌트의 다른 모든 토큰은 AI가 아닌 변형과 같다.

AI 스타일 요소에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

| 요소            | 속성             | 토큰 / 크기         |
| --------------- | ---------------- | ------------------- |
| 선형 그라데이션 | start            | `$ai-aura-start-sm` |
|                 | stop             | `$ai-aura-stop`     |
| 필드            | border-bottom    | `$ai-border-strong` |
|                 | background color | `$field`*           |
| AI 라벨         | size             | mini                |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 숫자 입력 스타일의 AI 존재 표시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-style-ai-presence-ai-revert-default.png)

**유동형**

![유동형 숫자 입력 스타일의 AI 존재 표시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-style-ai-presence-ai-revert-fluid.png)
