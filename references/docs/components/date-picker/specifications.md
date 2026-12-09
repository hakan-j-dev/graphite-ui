# Date picker — 날짜 선택기 / 사양 (specifications)

- 원문: [date-picker / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

날짜·시간 선택기로 사용자는 날짜와 시간을 하나 또는 범위로 선택할 수 있다.

<a id="color"></a>

## 색상

<a id="date-picker-color"></a>

### 날짜 선택기 색상

| 요소         | 속성             | 색상 토큰           |
| ------------ | ---------------- | ------------------- |
| 라벨         | text-color       | `$text-secondary`   |
| 필드         | background-color | `$field` *          |
|              | border-bottom    | `$border-strong` *  |
| 필드 글      | text-color       | `$text-primary`     |
| 자리 표시 글 | text-color       | `$text-placeholder` |
| 도움말 글    | text-color       | `$text-helper`      |
| 달력 아이콘  | svg              | `$icon-primary`     |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 날짜 선택기 입력 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-color-default.png)

**유동형**

![유동형 날짜 선택기 입력 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-color-fluid.png)

<a id="interactive-state-color"></a>

#### 상호작용 상태 색상

| 상태      | 요소             | 속성             | 색상 토큰          |
| --------- | ---------------- | ---------------- | ------------------ |
| 포커스    | 필드             | border           | `$focus`           |
| 오류      | 필드             | border           | `$support-error`   |
|           | 오류 메시지      | text-color       | `$text-error`      |
|           | 오류 아이콘      | svg              | `$support-error`   |
| 경고      | 경고 메시지      | text-color       | `$text-primary`    |
|           | 경고 아이콘      | svg              | `$support-warning` |
| 비활성    | 라벨             | text-color       | `$text-disabled`   |
|           | 필드             | background-color | `$field`           |
|           | 필드 글          | text-color       | `$text-disabled`   |
|           | 필드 (기본)      | border-bottom    | transparent        |
|           | 필드 (유동형)    | border-bottom    | `$border-subtle` * |
|           | 달력 아이콘      | svg              | `$icon-disabled`   |
| 읽기 전용 | 라벨             | text-color       | `$text-secondary`  |
|           | 필드 글 (기본)   | text-color       | `$text-primary`    |
|           | 필드 (기본)      | background-color | transparent        |
|           | 필드 글 (유동형) | text-color       | `$text-secondary`  |
|           | 필드 (유동형)    | background-color | `$field` *         |
|           | 갈매기형 아이콘  | svg              | `$icon-disabled`   |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 날짜 선택기 입력 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-states-default.png)

**유동형**

![유동형 날짜 선택기 입력 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-states-fluid.png)

<a id="calendar-menu-color"></a>

### 달력 메뉴 색상

| 요소      | 속성             | 색상 토큰                        |
| --------- | ---------------- | -------------------------------- |
| 달력      | background-color | `$layer` *                       |
| 달력 메뉴 | box-shadow       | `0 2px 6px 0 rgba(0, 0, 0, 0.2)` |
| 오늘      | text-color       | `$link-01`                       |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![날짜 선택기 달력 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-color-calendar.png)

_날짜 선택기 달력 메뉴 예시_

<a id="interactive-state-color"></a>

#### 상호작용 상태 색상

| 상태        | 요소 | 속성             | 색상 토큰           |
| ----------- | ---- | ---------------- | ------------------- |
| 마우스 올림 | 일   | background-color | `$layer-hover` *    |
| 포커스      | 일   | border           | `$focus`            |
| 비활성      | 일   | text-color       | `$text-disabled`    |
| 선택됨      | 일   | text-color       | `$text-on-color`    |
|             |      | background-color | `$background-brand` |
| 범위 안     | 일   | text-color       | `$text-primary`     |
|             |      | background-color | `$highlight`        |
| 범위 끝     | 일   | text-color       | `$text-primary`     |
|             |      | border           | `$focus`            |
| 다음 달     | 일   | text-color       | `$text-secondary`   |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![날짜 선택기 달력 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-1.png)

_단일 날짜 달력 선택기(왼쪽)와 날짜 범위 달력 선택기(오른쪽) 예시_

<a id="time-picker-color"></a>

### 시간 선택기 색상

시간 선택기는 텍스트 입력과 선택 입력 컴포넌트로 구성된다.

| 요소            | 속성             | 색상 토큰           |
| --------------- | ---------------- | ------------------- |
| 라벨            | text-color       | `$text-secondary`   |
| 필드            | background-color | `$field` *          |
|                 | border-bottom    | `$border-strong` *  |
|                 | dividers (fluid) | `$border-strong` *  |
| 필드 글         | text-color       | `$text-primary`     |
| 자리 표시 글    | text-color       | `$text-placeholder` |
| 갈매기형 아이콘 | svg              | `$icon-primary`     |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 시간 선택기 입력 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-style-color-default.png)

**유동형**

![유동형 시간 선택기 입력 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-style-color-fluid.png)

<a id="interactive-state-color"></a>

#### 상호작용 상태 색상

아래 상호작용 상태 색상 예시는 텍스트 입력 전용이다. 선택 입력 컴포넌트의 상호작용 상태 색상은 [선택 입력](../select/specifications.md) 사양 탭을 참고한다.

| 상태      | 요소             | 속성             | 색상 토큰          |
| --------- | ---------------- | ---------------- | ------------------ |
| 포커스    | 필드             | border           | `$focus`           |
| 오류      | 필드             | border           | `$support-error`   |
|           | 오류 메시지      | text-color       | `$text-error`      |
|           | 오류 아이콘      | svg              | `$support-error`   |
| 경고      | 경고 메시지      | text-color       | `$text-primary`    |
|           | 경고 아이콘      | svg              | `$support-warning` |
| 비활성    | 라벨             | text-color       | `$text-disabled`   |
|           | 필드             | background-color | `$field` *         |
|           | 필드 글          | text-color       | `$text-disabled`   |
|           | 필드 (기본)      | border-bottom    | transparent        |
|           | 필드 (유동형)    | border-bottom    | `$border-subtle` * |
|           | 갈매기형 아이콘  | svg              | `$icon-disabled`   |
| 읽기 전용 | 라벨             | text-color       | `$text-secondary`  |
|           | 필드 글 (기본)   | background-color | `$text-primary`    |
|           | 필드 (기본)      | text-color       | transparent        |
|           | 필드 글 (유동형) | text-color       | `$text-secondary`  |
|           | 필드 (유동형)    | background-color | `$field` *         |
|           | 갈매기형 아이콘  | svg              | `$icon-disabled`   |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 시간 선택기 입력 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-style-states-default.png)

**유동형**

![유동형 시간 선택기 입력 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-style-states-fluid.png)

<a id="typography"></a>

## 글자

라벨은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓰며, 세 단어를 넘지 않는다.

| 요소        | 글자 크기  | 글자 굵기      | 글자 토큰             |
| ----------- | ---------- | -------------- | --------------------- |
| 라벨        | 12 / 0.75  | Regular / 400  | `$label-01`           |
| 필드 글     | 14 / 0.875 | Regular / 400  | `$code-02`            |
| 도움말 글   | 12 / 0.75  | Regular / 400  | `$label-01`           |
| 오류 메시지 | 12 / 0.75  | Regular / 400  | `$label-01`           |
| 경고 메시지 | 12 / 0.75  | Regular / 400  | `$label-01`           |
| 월과 연도   | 14 / 0.875 | SemiBold / 600 | `$heading-compact-01` |
| 일          | 14 / 0.875 | Regular / 400  | `$body-compact-01`    |

<a id="structure"></a>

## 구조

<a id="date-picker-input-structure"></a>

### 날짜 선택기 입력 구조

<a id="default-input"></a>

#### 기본 입력

날짜 입력의 너비는 그리드와 레이아웃에 따라 다를 수 있다.

| 요소        | 속성                        | px / rem | 간격 토큰     |
| ----------- | --------------------------- | -------- | ------------- |
| 라벨        | margin-bottom               | 8 / 0.5  | `$spacing-03` |
| 필드        | padding-left, padding right | 16 / 1   | `$spacing-05` |
|             | border-bottom               | 1px      | -             |
| 도움말 글   | margin-top                  | 4 / 0.25 | `$spacing-02` |
| 달력 아이콘 | height, width               | 16 / 1   | -             |
|             | padding-left                | 8 / 0.5  | `$spacing-03` |

![날짜 선택기 입력의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-4.png)

_기본 날짜 선택기 입력의 구조·간격 | px / rem_

<a id="fluid-input"></a>

#### 유동형 입력

날짜 입력의 너비는 그리드와 레이아웃에 따라 다를 수 있다.

| 요소        | 속성                        | px / rem    | 간격 토큰     |
| ----------- | --------------------------- | ----------- | ------------- |
| 라벨        | padding-bottom              | 4 / 0.25    | `$spacing-02` |
| 필드        | height                      | 64 / 4      | `$spacing-10` |
|             | padding-left,padding-right  | 16 / 1      | `$spacing-05` |
|             | padding-top, padding-bottom | 13 / 0.8125 | -             |
|             | border-bottom               | 1px         | -             |
| 달력 아이콘 | height, width               | 16 / 1      | -             |
|             | padding-left                | 8 / 0.5     | `$spacing-03` |
| 포커스      | border                      | 2px         | -             |
| 오류        | border                      | 2px         | -             |

![날짜 선택기 입력의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-4-fluid.png)

_유동형 날짜 선택기 입력의 구조·간격 | px / rem_

<a id="calendar-menu-structure"></a>

### 달력 메뉴 구조

| 요소      | 속성                                     | px / rem | 간격 토큰     |
| --------- | ---------------------------------------- | -------- | ------------- |
| 달력 메뉴 | height                                   | 336 / 21 | -             |
|           | width                                    | 288 / 18 | -             |
|           | padding-top, padding-right, padding-left | 4 / 0.25 | `$spacing-02` |
|           | padding-bottom                           | 8 / 0.5  | `$spacing-03` |
| 일        | height, width                            | 40 / 2.5 | -             |
| 오늘: 점  | height, width                            | 4 / 0.25 | -             |

![날짜 선택기의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-2.png)

_날짜 선택기의 구조 | px / rem_

![날짜 선택기의 간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-3.png)

_날짜 선택기의 간격 | px / rem_

<a id="time-picker-structure"></a>

### 시간 선택기 구조

시간 선택기는 [텍스트 입력](../text-input/specifications.md#structure)과 [선택 입력](../select/specifications.md#structure) 컴포넌트를 결합한 것이다. 자세한 내용은 각 컴포넌트 페이지를 참고한다.

<a id="default-input"></a>

#### 기본 입력

시간 선택기의 너비는 그리드와 레이아웃에 따라 다를 수 있다.

| 요소      | 속성                        | px / rem | 간격 토큰     |
| --------- | --------------------------- | -------- | ------------- |
| 라벨      | padding-bottom              | 8 / 0.5  | `$spacing-03` |
| 필드      | height                      | 40 / 2.5 | -             |
|           | padding-right, padding-left | 16 / 1   | `$spacing-05` |
| 선택 입력 | padding-right, padding-left | 16 / 1   | `$spacing-05` |

![시간 선택기의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-style-1.png)

_시간 선택기의 구조·간격 | px / rem_

<a id="fluid-input"></a>

#### 유동형 입력

유동형 시간 선택기에서 각 컴포넌트의 너비는 그룹 너비의 백분율이다. 시간 선택기의 전체 너비는 그리드와 레이아웃에 따라 다르다.

| 요소             | 속성                        | px / rem   | 간격 토큰     |
| ---------------- | --------------------------- | ---------- | ------------- |
| 라벨             | padding-bottom              | 4 / 0.25   | `$spacing-02` |
| 필드             | height                      | 64 / 4     | -             |
|                  | padding-right, padding-left | 16 / 1     | `$spacing-05` |
| 구분선           | width                       | 1px        | -             |
| 시간 입력        | width                       | 25% or 50% | -             |
| 시계 선택 입력   | width                       | 25% or 50% | -             |
| 시간대 선택 입력 | width                       | 50%        | -             |

![시간 선택기의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-style-1-fluid-a.png)

_유동형 시간 선택기의 구조·간격 | px / rem_

![시간 선택기의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-style-1-fluid-b.png)

_유동형 시간 선택기에서 각 컴포넌트의 너비는 그룹 너비의 백분율이다._

<a id="size"></a>

## 크기

<a id="default-date-picker-input"></a>

### 기본 날짜 선택기 입력

| 요소 | 크기        | 높이 px / rem |
| ---- | ----------- | ------------- |
| 필드 | Small (sm)  | 32 / 2        |
|      | Medium (md) | 40 / 2.5      |
|      | Large (lg)  | 48 / 3        |

![단순·단일 날짜 달력의 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-style-size.png)

_단순·단일 날짜 달력의 크기 | px / rem_

<a id="default-time-picker-input"></a>

### 기본 시간 선택기 입력

| 요소 | 크기        | 높이 px / rem |
| ---- | ----------- | ------------- |
| 필드 | Small (sm)  | 32 / 2        |
|      | Medium (md) | 40 / 2.5      |
|      | Large (lg)  | 48 / 3        |

![기본 스타일 시간 선택기 입력의 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-style-size.png)

_기본 스타일 시간 선택기 입력의 크기 | px / rem_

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

![AI가 있는 기본 날짜 선택기의 구조·간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-AI-default-style.png)

**유동형**

![AI가 있는 유동형 날짜 선택기의 구조·간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-AI-fluid-style.png)
