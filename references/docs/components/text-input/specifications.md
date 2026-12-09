# Text input — 텍스트 입력 / 사양 (specifications)

- 원문: [text-input / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

텍스트 입력으로 사용자는 짧은 입력과 긴 입력에 자유 형식 글을 입력할 수 있으며, 다양한 데이터 입력 요구를 지원한다.

<a id="color"></a>

## 색상

<a id="text-input-color"></a>

### 텍스트 입력 색상

| 요소         | 속성             | 색상 토큰           |
| ------------ | ---------------- | ------------------- |
| 라벨         | text-color       | `$text-secondary`   |
| 필드 글      | text-color       | `$text-primary`     |
| 자리 표시 글 | text-color       | `$text-placeholder` |
| 도움말 글    | text-color       | `$text-helper`      |
| 필드         | background-color | `$field` *          |
|              | border-bottom    | `$border-strong` *  |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![고정 텍스트 입력 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-style-color-fixed.png)

**유동형**

![유동형 텍스트 입력 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-style-color-fluid.png)

<a id="interactive-state-color"></a>

#### 상호작용 상태 색상

| 상태          | 요소             | 속성          | 색상 토큰          |
| ------------- | ---------------- | ------------- | ------------------ |
| 포커스        | 필드             | border        | `$focus`           |
| 유효하지 않음 | 필드             | border        | `$support-error`   |
|               | 오류 메시지      | text-color    | `$text-error`      |
|               | 오류 아이콘      | svg           | `$support-error`   |
| 경고          | 경고 메시지      | text-color    | `$text-primary`    |
|               | 경고 아이콘      | svg           | `$support-warning` |
| 비활성        | 필드             | background    | `$field` *         |
|               | 필드 (기본)      | border-bottom | transparent        |
|               | 필드 (유동형)    | border-bottom | `$border-subtle` * |
|               | 필드 글          | text-color    | `$text-disabled`   |
| 읽기 전용     | 필드 (기본)      | background    | transparent        |
|               | 필드 (유동형)    | background    | `$field` *         |
|               | 필드 글 (기본)   | text-color    | `$text-primary`    |
|               | 필드 글 (유동형) | text-color    | `$text-secondary`  |
|               | 필드             | border-bottom | `$border-subtle` * |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 스타일 텍스트 입력 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-style-states-fixed.png)

**유동형**

![유동형 스타일 텍스트 입력 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-style-states-fluid.png)

<a id="password-input-color"></a>

### 비밀번호 입력 색상

| 요소         | 속성             | 색상 토큰           |
| ------------ | ---------------- | ------------------- |
| 라벨         | text-color       | `$text-secondary`   |
| 필드 글      | text-color       | `$text-primary`     |
| 자리 표시 글 | text-color       | `$text-placeholder` |
| 도움말 글    | text-color       | `$text-helper`      |
| 필드         | background-color | `$field` *          |
|              | border-bottom    | `$border-strong` *  |
| 보기 아이콘  | svg              | `$icon-primary`     |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 스타일의 활성 비밀번호 입력 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-password-style-color-fixed-1.png)

**유동형**

![유동형 스타일의 활성 비밀번호 입력 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-password-style-color-fluid-1.png)

<a id="interactive-state-color"></a>

#### 상호작용 상태 색상

| 상태          | 요소             | 속성          | 색상 토큰          |
| ------------- | ---------------- | ------------- | ------------------ |
| 마우스 올림   | 보기 아이콘      | svg           | `$icon-primary`    |
| 포커스        | 필드             | border        | `$focus`           |
| 유효하지 않음 | 필드             | border        | `$support-error`   |
|               | 오류 메시지      | text-color    | `$text-error`      |
|               | 오류 아이콘      | svg           | `$support-error`   |
| 경고          | 경고 메시지      | text-color    | `$text-primary`    |
|               | 경고 아이콘      | svg           | `$support-warning` |
| 비활성        | 필드             | background    | `$field` *         |
|               | 필드 (기본)      | border-bottom | transparent        |
|               | 필드 (유동형)    | border-bottom | `$border-subtle` * |
|               | 필드 글          | text-color    | `$text-disabled`   |
| 읽기 전용     | 필드 (기본)      | background    | transparent        |
|               | 필드 (유동형)    | background    | `$field` *         |
|               | 필드 글 (기본)   | text-color    | `$text-primary`    |
|               | 필드 글 (유동형) | text-color    | `$text-secondary`  |
|               | 필드             | border-bottom | `$border-subtle` * |
|               | 보기 아이콘      | svg           | `$icon-primary`    |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 스타일 비밀번호 입력 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-password-style-states-fixed.png)

**유동형**

![유동형 스타일 텍스트 입력 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-password-style-states-fluid.png)

<a id="text-area-color"></a>

### 텍스트 영역 색상

| 요소         | 속성             | 색상 토큰           |
| ------------ | ---------------- | ------------------- |
| 라벨         | text-color       | `$text-secondary`   |
| 필드 글      | text-color       | `$text-primary`     |
| 자리 표시 글 | text-color       | `$text-placeholder` |
| 도움말 글    | text-color       | `$text-helper`      |
| 필드         | background-color | `$field` *          |
|              | border-bottom    | `$border-strong` *  |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 스타일의 활성 텍스트 영역 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-style-color-fixed-1.png)

**유동형**

![유동형 스타일의 활성 텍스트 영역 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-style-color-fluid-1.png)

<a id="interactive-state-color"></a>

#### 상호작용 상태 색상

| 상태          | 요소             | 속성          | 색상 토큰          |
| ------------- | ---------------- | ------------- | ------------------ |
| 포커스        | 필드             | border        | `$focus`           |
| 유효하지 않음 | 필드             | border        | `$support-error`   |
|               | 오류 메시지      | text-color    | `$text-error`      |
|               | 오류 아이콘      | svg           | `$support-error`   |
| 경고          | 경고 메시지      | text-color    | `$text-primary`    |
|               | 경고 아이콘      | svg           | `$support-warning` |
| 비활성        | 필드             | background    | `$field` *         |
|               | 필드 (기본)      | border-bottom | transparent        |
|               | 필드 (유동형)    | border-bottom | `$border-subtle` * |
|               | 필드 글          | text-color    | `$text-disabled`   |
| 읽기 전용     | 필드 (기본)      | background    | transparent        |
|               | 필드 (유동형)    | background    | `$field` *         |
|               | 필드 글 (기본)   | text-color    | `$text-primary`    |
|               | 필드 글 (유동형) | text-color    | `$text-secondary`  |
|               | 필드             | border-bottom | `$border-subtle` * |

**기본**

![기본 스타일 텍스트 영역 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-style-states-fixed-1.png)

**유동형**

![유동형 스타일 텍스트 영역 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-style-states-fluid-1.png)

<a id="typography"></a>

## 글자

텍스트 입력 라벨과 필드 글은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓴다. 텍스트 입력 라벨은 세 단어 이하여야 한다.

| 요소                      | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ------------------------- | ----------------- | ------------- | ------------------ |
| 라벨                      | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 필드 글                   | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 도움말 글                 | 12 / 0.75         | Regular / 400 | `$helper-text-01`  |
| 유효하지 않음·경고 메시지 | 12 / 0.75         | Regular / 400 | `$label-01`        |

<a id="structure"></a>

## 구조

<a id="default-text-input-structure"></a>

### 기본 텍스트 입력 구조

| 요소          | 속성                        | px / rem | 간격 토큰     |
| ------------- | --------------------------- | -------- | ------------- |
| 라벨          | margin-bottom               | 8 / 0.5  | `$spacing-03` |
| 도움말 글     | margin-top                  | 4 / 0.25 | `$spacing-02` |
| 필드 글       | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 필드          | border-bottom               | 1px      | –             |
| 포커스        | border                      | 2px      | –             |
| 유효하지 않음 | border                      | 2px      | –             |

![기본 텍스트 입력의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-style-structure-fixed.png)

_기본 텍스트 입력의 구조·간격 치수 | px / rem_

<a id="fluid-text-input-structure"></a>

### 유동형 텍스트 입력 구조

| 요소          | 속성                        | px / rem    | 간격 토큰     |
| ------------- | --------------------------- | ----------- | ------------- |
| 라벨          | padding-bottom              | 4 / 0.25    | `$spacing-02` |
| 필드          | height                      | 64 / 4      | `$spacing-10` |
|               | padding-left, padding-right | 16 / 1      | `$spacing-05` |
|               | padding-top, padding-bottom | 13 / 0.8125 | –             |
|               | border-bottom               | 1px         | –             |
| 포커스        | border                      | 2px         | –             |
| 유효하지 않음 | border                      | 2px         | –             |

![유동형 텍스트 입력의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-style-structure-fluid.png)

_유동형 텍스트 입력의 구조·간격 치수 | px / rem_

<a id="default-password-input-structure"></a>

### 기본 비밀번호 입력 구조

| 요소          | 속성                        | px / rem | 간격 토큰     |
| ------------- | --------------------------- | -------- | ------------- |
| 라벨          | margin-bottom               | 8 / 0.5  | `$spacing-03` |
| 도움말 글     | margin-top                  | 4 / 0.25 | `$spacing-02` |
| 필드 글       | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 필드          | border-bottom               | 1px      | –             |
| 포커스        | border                      | 2px      | –             |
| 유효하지 않음 | border                      | 2px      | –             |
| 보기 아이콘   | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 상태 아이콘   | padding-left                | 16 / 1   | `$spacing-05` |
|               | padding-right               | 8 / 0.5  | `$spacing-03` |

![기본 비밀번호 입력의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-password-style-structure-fixed.png)

_기본 비밀번호 입력의 구조·간격 치수 | px / rem_

<a id="fluid-password-input-structure"></a>

### 유동형 비밀번호 입력 구조

| 요소          | 속성                        | px / rem | 간격 토큰     |
| ------------- | --------------------------- | -------- | ------------- |
| 라벨          | margin-bottom               | 8 / 0.5  | `$spacing-03` |
| 도움말 글     | margin-top                  | 4 / 0.25 | `$spacing-02` |
| 필드 글       | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 필드          | border-bottom               | 1px      | –             |
| 포커스        | border                      | 2px      | –             |
| 유효하지 않음 | border                      | 2px      | –             |
| 보기 아이콘   | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 상태 아이콘   | padding-left, padding-right | 16 / 1   | `$spacing-05` |

![유동형 비밀번호 입력의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-password-style-structure-fluid.png)

_유동형 비밀번호 입력의 구조·간격 치수 | px / rem_

<a id="default-text-area-structure"></a>

### 기본 텍스트 영역 구조

| 요소      | 속성                        | px / rem    | 간격 토큰     |
| --------- | --------------------------- | ----------- | ------------- |
| 라벨      | margin-bottom               | 8 / 0.5     | `$spacing-03` |
| 필드      | height                      | varies      | –             |
|           | padding-left, padding-right | 16 / 1      | `$spacing-05` |
|           | padding-top, padding-bottom | 11 / 0.6875 | –             |
|           | border-bottom               | 1px         | –             |
| 포커스    | border                      | 2px         | –             |
| 도움말 글 | margin-top                  | 4 / 0.25    | `$spacing-02` |

![기본 텍스트 영역의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-style-structure-fixed.png)

_기본 텍스트 영역의 구조·간격 치수 | px / rem_

<a id="fluid-text-area-structure"></a>

### 유동형 텍스트 영역 구조

| 요소   | 속성                        | px / rem    | 간격 토큰     |
| ------ | --------------------------- | ----------- | ------------- |
| 라벨   | margin-bottom               | 4 / 0.25    | `$spacing-02` |
| 필드   | height                      | varies      | –             |
|        | padding-left, padding-right | 16 / 1      | `$spacing-05` |
|        | padding-top, padding-bottom | 11 / 0.6875 | –             |
|        | border-bottom               | 1px         | –             |
| 포커스 | border                      | 2px         | –             |

![유동형 텍스트 영역의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-style-structure-fluid.png)

_유동형 텍스트 영역의 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

이 크기는 기본 스타일의 텍스트 입력과 비밀번호 입력에만 적용된다.

| 요소        | 크기             | 높이(px / rem) |
| ----------- | ---------------- | -------------- |
| 텍스트 입력 | Extra small (xs) | 24 / 1.5       |
|             | Small (sm)       | 32 / 2         |
|             | Medium (md)      | 40 / 2.5       |
|             | Large (lg)       | 48 / 3         |

![텍스트 입력 스타일 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-style-size-1.png)

_기본 텍스트 입력 크기 | px / rem_

![비밀번호 입력 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/password-input-style-size-1.png)

_기본 비밀번호 텍스트 입력 크기 | px / rem_

<a id="ai-presence"></a>

## AI 존재 표시

다음은 AI 라벨이 있을 때 컴포넌트에 적용하는 고유 스타일이다. 따로 적지 않은 컴포넌트의 다른 모든 토큰은 AI가 아닌 변형과 같다. AI 스타일 요소에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

| 요소            | 속성             | 토큰 / 크기         |
| --------------- | ---------------- | ------------------- |
| 선형 그라데이션 | start            | `$ai-aura-start-sm` |
|                 | stop             | `$ai-aura-stop`     |
| 필드            | border-bottom    | `$ai-border-strong` |
|                 | background color | `$field`*           |
| AI 라벨         | size             | mini                |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 텍스트 입력과 텍스트 영역 AI 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-text-area-ai-presence-ai-revert-default.png)

**유동형**

![유동형 텍스트 입력과 텍스트 영역 AI 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-text-area-ai-presence-ai-revert-fluid.png)
