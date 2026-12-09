# UI shell header — UI 셸 헤더 / 사양 (specifications)

- 원문: [ui-shell-header / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/specifications)
- 원문 갱신일: 2026-10-02
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

UI 셸 헤더는 Carbon UI 셸의 일부이며, 여러 제품에서 일관된 경험을 만드는 공유 상호작용 패턴을 제공한다.

<a id="color"></a>

## 색상

셸 영역에 인라인 테마를 적용하면 UI 셸을 IBM 테마 네 가지 중 어느 것이든 쓰도록 맞춤 설정할 수 있다.

| 요소      | 속성             | 색상 토큰        |
| --------- | ---------------- | ---------------- |
| 헤더      | background color | `$background`    |
|           | border-bottom    | `$border-subtle` |
| 제품 이름 | text color       | `$text-primary`  |

![UI 셸 헤더](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-style-1.png)

<a id="menu"></a>

### 메뉴

| 상태        | 속성             | 색상 토큰            |
| ----------- | ---------------- | -------------------- |
| 활성        | svg              | `$icon-primary`      |
| 마우스 올림 | background color | `$background-hover`  |
|             | svg              | `$icon-primary`      |
| 포커스      | border           | `$focus`             |
| 누름        | background color | `$background-active` |
|             | svg              | `$icon-primary`      |

![메뉴 트리거 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-style-5.png)

_메뉴 트리거 상호작용 상태_

<a id="header-link"></a>

### 헤더 링크

| 상태        | 속성             | 색상 토큰             |
| ----------- | ---------------- | --------------------- |
| 활성        | text color       | `$text-secondary`     |
| 마우스 올림 | background color | `$background-hover`   |
|             | text color       | `$text-primary`       |
| 포커스      | border           | `$focus`              |
| 누름        | background color | `$background-active`  |
|             | text color       | `$text-primary`       |
| 선택됨      | background color | `$background`         |
|             | text color       | `$text-primary`       |
|             | border-bottom    | `$border-interactive` |

![메뉴 항목 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-style-6.png)

_하위 메뉴 상호작용 상태_

<a id="sub-menu"></a>

### 하위 메뉴

| 요소      | 상태        | 속성             | 색상 토큰             |
| --------- | ----------- | ---------------- | --------------------- |
| 하위 메뉴 | 활성        | background color | `$background`         |
|           |             | text color       | `$text-secondary`     |
|           |             | svg              | `$icon-secondary`     |
|           | 마우스 올림 | background color | `$background-hover`   |
|           |             | text color       | `$text-primary`       |
|           |             | svg              | `$icon-primary`       |
|           | 포커스      | border           | `$focus`              |
|           | 누름        | background color | `$background-active`  |
|           |             | text color       | `$text-primary`       |
|           |             | svg              | `$icon-primary`       |
|           | 선택됨      | background color | `$layer`              |
|           |             | text color       | `$text-primary`       |
|           |             | svg              | `$icon-primary`       |
| 항목      | 활성        | background color | `$layer`              |
|           |             | text color       | `$text-secondary`     |
|           |             | svg              | `$icon-secondary`     |
|           | 마우스 올림 | background color | `$layer-hover`        |
|           |             | text color       | `$text-primary`       |
|           |             | svg              | `$icon-primary`       |
|           | 포커스      | border           | `$focus`              |
|           | 누름        | background color | `$layer-active`       |
|           |             | text color       | `$text-primary`       |
|           |             | svg              | `$icon-primary`       |
|           | 선택됨      | background color | `$layer-selected`     |
|           |             | text color       | `$text-primary`       |
|           |             | svg              | `$icon-primary`       |
|           |             | border-left      | `$border-interactive` |

![하위 메뉴 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-style-7.png)

<a id="header-actions"></a>

### 헤더 행동

| 상태        | 속성             | 색상 토큰            |
| ----------- | ---------------- | -------------------- |
| 활성        | svg              | `$icon-secondary`    |
| 마우스 올림 | background color | `$background-hover`  |
|             | svg              | `$icon-primary`      |
| 포커스      | border           | `$focus`             |
| 누름        | background color | `$background-active` |
|             | svg              | `$icon-primary`      |
| 선택됨      | background color | `$layer`             |
|             | border           | `$border-subtle`     |
|             | svg              | `$icon-primary`      |

![헤더 행동 상호작용 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-style-8.png)

_헤더 행동 상호작용 상태_

<a id="typography"></a>

## 글자

메뉴 라벨과 글은 문장형 대소문자로 쓴다.

| 요소        | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| ----------- | ----------------- | -------------- | --------------------- |
| 제품 이름   | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |
| 회사 접두어 | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |
| 헤더 링크   | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |
| 하위 메뉴   | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |

<a id="structure"></a>

## 구조

헤더는 브라우저 창 전체 너비를 차지해야 한다. 헤더는 브라우저 맨 위에 고정되거나 스크롤되어 사라질 수 있다.

| 요소            | 속성                        | px/rem  | 간격 토큰     |
| --------------- | --------------------------- | ------- | ------------- |
| 헤더            | height                      | 48 / 3  | –             |
| 메뉴            | height, width               | 48 / 3  | –             |
| 제품 이름       | padding-left                | 16 / 1  | `$spacing-05` |
|                 | padding-right               | 32 / 2  | `$spacing-07` |
| 링크            | padding-left, padding right | 16 / 1  | `$spacing-05` |
| 하위 메뉴       | padding-left, padding right | 16 / 1  | `$spacing-05` |
| 갈매기형 아이콘 | padding-left                | 8 / 0.5 | `$spacing-03` |
| 하위 메뉴 항목  | padding-left, padding right | 16 / 1  | `$spacing-05` |
| 헤더 행동       | height, width               | 48 / 3  | –             |

![UI 셸 헤더 사양](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-style-2.png)

_UI 셸 헤더의 구조·간격 치수 | px | rem_

![UI 셸 헤더 하위 메뉴 사양](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-style-3.png)

_헤더 하위 메뉴의 구조·간격 치수 | px | rem_

<a id="responsive-behavior"></a>

### 반응형 동작

작은 브라우저 창에서는 헤더의 `menu items`가 왼쪽 사이드 탐색 메뉴로 접혀야 한다. 패널에 이미 다른 항목이 있으면 헤더에 있던 항목은 사이드 탐색 패널 맨 위에 쌓여야 한다.

![반응형 동작 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/header-style-4.png)

_UI 셸 헤더의 반응형 동작_
