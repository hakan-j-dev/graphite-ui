# Dropdown — 드롭다운 / 사양 (specifications)

- 원문: [dropdown / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

드롭다운에는 사용자가 고를 수 있는 선택지 목록이 있다. 이 선택으로 폼을 채우거나 콘텐츠를 거르거나 정렬할 수 있다.

<a id="color"></a>

## 색상

| 요소               | 속성             | 색상 토큰                    |
| ------------------ | ---------------- | ---------------------------- |
| 라벨               | text-color       | `$text-secondary`            |
| 필드 글            | text-color       | `$text-primary`              |
| 필드 글: 안내 문구 | text-color       | `$text-helper`               |
| 도움말 글          | text-color       | `$text-helper`               |
| 필드               | background-color | `$field` *                   |
|                    | border-bottom    | `$border-strong` *           |
| 갈매기형 아이콘    | svg              | `$icon-primary`              |
| 세로 구분선        | border           | `$border-subtle` *           |
| 메뉴 선택지        | text-color       | `$text-secondary`            |
|                    | background-color | `$layer` *                   |
|                    | border-top       | `$border-subtle` *           |
| 메뉴               | box-shadow       | `0 2px 6px 0 rgba(0,0,0,.2)` |
| 체크박스 아이콘    | background-color | `$icon-primary`              |
|                    | check            | `$icon-inverse`              |
|                    | border           | `$icon-primary`              |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 드롭다운 변형 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-1.png)

**유동형**

![유동형 드롭다운 변형 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-1b.png)

<a id="interactive-states"></a>

### 상호작용 상태

| 상태           | 요소             | 속성             | 색상 토큰             |
| -------------- | ---------------- | ---------------- | --------------------- |
| 포커스         | 필드             | border           | `$focus`              |
| 마우스 올림    | 필드             | background-color | `$field-hover` *      |
|                | 메뉴 선택지      | background-color | `$layer-hover` *      |
|                | 메뉴 선택지      | text-color       | `$text-primary`       |
| 유효하지 않음  | 오류 아이콘      | svg              | `$support-error`      |
|                | 필드             | border           | `$support-error`      |
|                | 오류 메시지      | text-color       | `$text-error`         |
| 경고           | 경고 메시지      | text-color       | `$text-primary`       |
|                | 경고 아이콘      | svg              | `$support-warning`    |
| 누름           | 메뉴 선택지      | background-color | `$layer-active` *     |
| 선택됨         | 갈매기형 아이콘  | svg              | `$icon-primary`       |
|                | 세로 구분선      | border           | `$border-subtle` *    |
|                | 닫기 아이콘      | svg              | `$icon-primary`       |
|                | 메뉴 선택지      | background-color | `$layer-selected` *   |
|                | 메뉴 선택지      | checkmark        | `$icon-primary`       |
| 여러 개 선택됨 | 태그             | background-color | `$background-inverse` |
|                | 태그             | text-color       | `$text-inverse`       |
| 비활성         | 필드             | background-color | `$field` *            |
|                | 필드 (기본)      | border-bottom    | transparent           |
|                | 필드 (유동형)    | border-bottom    | `$border-subtle` *    |
|                | 필드             | text-color       | `$text-disabled`      |
|                | 라벨             | text-color       | `$text-disabled`      |
|                | 갈매기형 아이콘  | svg              | `$icon-disabled`      |
| 읽기 전용      | 필드             | border-bottom    | `$border-subtle` *    |
|                | 필드 (기본)      | background-color | transparent           |
|                | 필드 (유동형)    | background-color | `$field` *            |
|                | 라벨             | text-color       | `$text-secondary`     |
|                | 필드 글 (기본)   | text-color       | `$text-primary`       |
|                | 필드 글 (유동형) | text-color       | `$text-secondary`     |
|                | 태그             | background-color | transparent           |
|                | 태그             | border           | `$border-subtle`      |
|                | 태그 (기본)      | text-color       | `$text-primary`       |
|                | 태그 (유동형)    | text-color       | `$text-secondary`     |
|                | 태그             | svg              | `$icon-disabled`      |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![기본 드롭다운 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-default-states.png)

**유동형**

![유동형 드롭다운 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-fluid-states.png)

**기본**

![기본 콤보 상자 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/combobox-style-default-states.png)

**유동형**

![유동형 콤보 상자 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/combobox-style-fluid-states.png)

**기본**

![기본 다중 선택 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/multiselect-style-default-states.png)

**유동형**

![유동형 다중 선택 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/multiselect-style-fluid-states.png)

<a id="inline-dropdown"></a>

### 인라인 드롭다운

| 상태          | 요소            | 속성             | 색상 토큰           |
| ------------- | --------------- | ---------------- | ------------------- |
| 활성          | 필드            | background-color | transparent         |
|               | 필드 글         | text-color       | `$text-primary`     |
|               | 갈매기형 아이콘 | svg              | `$icon-primary`     |
|               | 메뉴 선택지     | text-color       | `$text-secondary`   |
|               | 메뉴 선택지     | background-color | `$layer` *          |
| 마우스 올림   | 필드            | background-color | `$field-hover` *    |
|               | 메뉴 선택지     | background-color | `$layer-hover` *    |
|               | 메뉴 선택지     | text-color       | `$text-primary`     |
| 누름          | 메뉴 선택지     | background-color | `$layer-active` *   |
| 선택됨        | 메뉴 선택지     | background-color | `$layer-selected` * |
|               | 메뉴 선택지     | checkmark        | `$icon-primary`     |
| 유효하지 않음 | 필드            | border           | `$support-error`    |
|               | 오류 메시지     | text-color       | `$text-error`       |
|               | 오류 아이콘     | svg              | `$support-error`    |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![인라인 드롭다운 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-4.png)

_인라인 드롭다운 상태_

<a id="typography"></a>

## 글자

드롭다운의 모든 글은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓴다. 드롭다운 메뉴 선택지 글은 세 단어를 넘지 않는다.

| 요소           | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰        |
| -------------- | ----------------- | ------------- | ---------------- |
| 라벨           | 12 / 0.75         | Regular / 400 | $label-01        |
| 필드 글        | 14 / 0.875        | Regular / 400 | $body-compact-01 |
| 메뉴 선택지 글 | 14 / 0.875        | Regular / 400 | $body-compact-01 |
| 도움말 글      | 12 / 0.75         | Regular / 400 | $helper-text-01  |
| 오류 메시지    | 12 / 0.75         | Regular / 400 | $label-01        |

<a id="structure"></a>

## 구조

드롭다운에는 열림과 닫힘 두 상태가 있다. 열린 드롭다운과 닫힌 드롭다운은 너비가 같아야 하며 디자인, 레이아웃, 콘텐츠에 알맞게 맞아야 한다.

<a id="default-dropdown"></a>

### 기본 드롭다운

| 요소            | 속성                        | px / rem | 간격 토큰     |
| --------------- | --------------------------- | -------- | ------------- |
| 라벨            | margin-bottom               | 8 / 0.5  | `$spacing-03` |
| 필드            | padding-left                | 16 / 1   | `$spacing-05` |
|                 | padding-right               | 48 / 3   | `$spacing-09` |
|                 | border-bottom               | 1px      | –             |
| 갈매기형 아이콘 | padding-right, padding-left | 16 / 1   | `$spacing-05` |
| 도움말 글       | margin-top                  | 4 / 0.25 | `$spacing-02` |
| 상태 아이콘     | padding-right, padding-left | 16 / 1   | `$spacing-05` |

![기본 드롭다운의 구조·간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-5.png)

_기본 드롭다운의 구조·간격 치수 | px / rem_

<a id="fluid-dropdown"></a>

### 유동형 드롭다운

모든 드롭다운 변형의 유동형 컴포넌트는 드롭다운 유동형 컴포넌트와 같은 사양을 따른다.

| 라벨            | margin-bottom               | 4 / 0.25   | `$spacing-02` |
| --------------- | --------------------------- | ---------- | ------------- |
| 필드            | padding-left                | 16 / 1     | `$spacing-05` |
|                 | padding-right               | 48 / 3     | `$spacing-09` |
|                 | border-bottom               | 1px        | –             |
|                 | margin-top, margin-bottom   | 13 / .8125 | –             |
| 갈매기형 아이콘 | padding-right, padding-left | 16 / 1     | `$spacing-05` |
| 상태 아이콘     | padding-right, padding-left | 16 / 1     | `$spacing-05` |

![유동형 드롭다운의 구조·간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-5b.png)

_유동형 드롭다운의 구조·간격 치수 | px / rem_

<a id="combo-box"></a>

### 콤보 상자

| 요소            | 속성                        | px / rem | 간격 토큰     |
| --------------- | --------------------------- | -------- | ------------- |
| 라벨            | margin-bottom               | 8 / 0.5  | `$spacing-03` |
| 필드            | padding-left                | 16 / 1   | `$spacing-05` |
|                 | padding-right               | 72 / 4.5 | –             |
| 갈매기형 아이콘 | padding-right               | 16 / 1   | `$spacing-05` |
| 세로 구분선     | padding-right, padding-left | 8 / 0.5  | `$spacing-03` |
| 지우기 아이콘   | padding-right               | 8 / 0.5  | `$spacing-03` |

![콤보 상자 드롭다운의 간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-6.png)

_콤보 상자 드롭다운의 간격 | px / rem_

<a id="multiselect-dropdown"></a>

### 다중 선택 드롭다운

| 요소            | 속성                        | px / rem | 간격 토큰     |
| --------------- | --------------------------- | -------- | ------------- |
| 라벨            | margin-bottom               | 8 / 0.5  | `$spacing-03` |
| 필드            | padding-left                | 16 / 1   | `$spacing-05` |
|                 | padding-right               | 48 / 3   | `$spacing-09` |
| 갈매기형 아이콘 | padding-left, padding-right | 16 / 1   | `$spacing-05` |
| 태그            | height                      | 24 / 1.5 | –             |
|                 | padding-right               | 8 / 0.5  | `$spacing-03` |
| 체크박스 아이콘 | padding-left                | 16 / 1   | `$spacing-05` |
|                 | padding-right               | 8 / 0.5  | `$spacing-03` |

![다중 선택 드롭다운의 구조·간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-7.png)

_다중 선택 드롭다운의 구조·간격 치수 | px / rem_

<a id="inline-dropdown"></a>

### 인라인 드롭다운

| 요소            | 속성                        | px / rem | 간격 토큰     |
| --------------- | --------------------------- | -------- | ------------- |
| 필드 글         | padding-right, padding-left | 16 / 1   | `$spacing-05` |
| 메뉴 선택지     | padding-right, padding-left | 16 / 1   | `$spacing-05` |
| 갈매기형 아이콘 | padding-left                | 16 / 1   | `$spacing-05` |

![인라인 드롭다운의 구조·간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-8.png)

_인라인 드롭다운의 구조·간격 | px / rem_

<a id="sizes"></a>

## 크기

<a id="default-inputs"></a>

### 기본 입력

필드 높이와 메뉴 선택지 높이는 항상 같아야 한다. 이 크기 선택지는 드롭다운의 모든 변형에 적용할 수 있다.

| 요소      | 크기             | 높이 px / rem |
| --------- | ---------------- | ------------- |
| 필드      | Extra small (xs) | 24 / 1.5      |
|           | Small (sm)       | 32 / 2        |
|           | Medium (md)      | 40 / 2.5      |
|           | Large (lg)       | 48 / 3        |
| 메뉴 항목 | Extra small (xs) | 24 / 1.5      |
|           | Small (sm)       | 32 / 2        |
|           | Medium (md)      | 40 / 2.5      |
|           | Large (lg)       | 48 / 3        |

![기본 드롭다운 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-size-fixed-1.png)

_기본 드롭다운 크기 | px / rem_

<a id="fluid-inputs"></a>

### 유동형 입력

입력 높이는 하나뿐이지만 메뉴 항목 크기는 기본과 압축 두 가지다.

| 요소      | 크기 | 높이 px / rem |
| --------- | ---- | ------------- |
| 필드      | 기본 | 64 / 4        |
| 메뉴 항목 | 기본 | 64 / 4        |
|           | 압축 | 40 / 2.5      |

![유동형 드롭다운 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-size-fluid-1.png)

_유동형 드롭다운 크기 | px / rem_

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

![https://carbondesignsystem.com/static/a30544ad64b89337cd27c1857bfd0a94/92c65/dropdown-style-ai-presence-ai-revert-default.png](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-ai-presence-ai-revert-default.png)

**유동형**

![유동형 드롭다운 AI 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-style-ai-presence-ai-revert-fluid.png)
