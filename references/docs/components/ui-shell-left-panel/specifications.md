# UI shell left panel — UI 셸 왼쪽 패널 / 사양 (specifications)

- 원문: [ui-shell-left-panel / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/specifications)
- 원문 갱신일: 2026-10-02
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

왼쪽 패널은 Carbon UI 셸의 일부이며, 여러 제품에서 일관된 경험을 만드는 공유 상호작용 패턴을 제공한다.

<a id="color"></a>

## 색상

셸 영역에 인라인 테마를 적용하면 UI 셸을 IBM 테마 네 가지 중 어느 것이든 쓰도록 맞춤 설정할 수 있다.

| 요소 | 속성             | 색상 토큰     |
| ---- | ---------------- | ------------- |
| 패널 | background color | `$background` |

![UI 셸 사이드 탐색 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/left-nav-style-1.png)

_UI 셸 사이드 탐색 예시_

<a id="link"></a>

### 링크

| 상태        | 속성             | 색상 토큰              |
| ----------- | ---------------- | ---------------------- |
| 활성        | text color       | `$text-secondary`      |
|             | icon color       | `$icon-secondary`      |
| 마우스 올림 | background color | `$background-hover`    |
|             | text color       | `$text-primary`        |
|             | icon color       | `$icon-primary`        |
| 포커스      | border           | `$focus`               |
| 누름        | background color | `$background-active`   |
|             | text color       | `$text-primary`        |
|             | icon color       | `$icon-primary`        |
| 선택됨      | background color | `$background-selected` |
|             | text color       | `$text-primary`        |
|             | icon color       | `$icon-primary`        |
|             | border           | `$border-interactive`  |

![링크 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/left-nav-style-4.png)

_링크 상태_

<a id="sub-menu"></a>

### 하위 메뉴

| 요소           | 상태        | 속성             | 색상 토큰              |
| -------------- | ----------- | ---------------- | ---------------------- |
| 하위 메뉴      | 활성        | text color       | `$text-secondary`      |
|                |             | svg              | `$icon-secondary`      |
|                | 마우스 올림 | background color | `$background-hover`    |
|                |             | text color       | `$text-primary`        |
|                |             | svg              | `$icon-primary`        |
|                | 포커스      | border           | `$focus`               |
|                | 누름        | background color | `$background-active`   |
|                |             | text color       | `$text-primary`        |
|                |             | svg              | `$icon-primary`        |
| 하위 메뉴 항목 | 활성        | text color       | `$text-secondary`      |
|                | 마우스 올림 | background color | `$background-hover`    |
|                |             | text color       | `$text-primary`        |
|                | 포커스      | border           | `$focus`               |
|                | 누름        | background color | `$background-active`   |
|                |             | text color       | `$text-primary`        |
|                | 선택됨      | background color | `$background-selected` |
|                |             | text color       | `$text-primary`        |
|                |             | border           | `$border-interactive`  |

![링크 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/left-nav-style-4.png)

_하위 메뉴 상태_

<a id="icon"></a>

### 아이콘

| 상태        | 속성 | 색상 토큰         |
| ----------- | ---- | ----------------- |
| 활성        | svg  | `$icon-secondary` |
| 마우스 올림 | svg  | `$icon-primary`   |
| 누름        | svg  | `$icon-primary`   |
| 선택됨      | svg  | `$icon-primary`   |

<a id="typography"></a>

## 글자

메뉴 라벨과 글은 문장형 대소문자로 쓴다.

| 요소           | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| -------------- | ----------------- | -------------- | --------------------- |
| 링크           | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |
| 하위 메뉴      | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |
| 하위 메뉴 항목 | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |

<a id="structure"></a>

## 구조

패널은 브라우저 전체 높이를 차지하며 창 왼쪽 가장자리에 고정된다.

| 요소           | 속성                        | px/rem   | 간격 토큰     |
| -------------- | --------------------------- | -------- | ------------- |
| 패널           | width                       | 256 / 16 | –             |
| 링크           | height                      | 32 / 2   | –             |
|                | padding left, padding right | 16 / 1   | `$spacing-05` |
| 하위 메뉴      | height                      | 32 / 2   | –             |
|                | padding left, padding right | 16 / 1   | `$spacing-05` |
| 하위 메뉴 항목 | height                      | 32 / 2   | –             |
|                | padding left                | 32 / 2   | `$spacing-07` |
|                | padding right               | 16 / 1   | `$spacing-05` |
| 선택 테두리    | width                       | 4 / 0.25 | –             |
| 아이콘         | size                        | 16 / 1   | –             |

![UI 셸 사이드 탐색](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/left-nav-style-2.png)

_사이드 탐색의 구조·간격 치수 | px | rem_

![아이콘이 있는 UI 셸 사이드 탐색](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/left-nav-style-3.png)

_아이콘이 있는 사이드 탐색의 구조·간격 치수 | px | rem_
