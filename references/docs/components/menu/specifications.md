# Menu — 메뉴 / 사양 (specifications)

- 원문: [menu / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/menu/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

메뉴는 사용자가 요소와 상호작용하거나 특정 행동을 할 때 나타나는 대화형 선택지 목록이다.

<a id="color"></a>

## 색상

| 요소          | 속성             | 색상 토큰                  |
| ------------- | ---------------- | -------------------------- |
| 메뉴 선택지   | background-color | `$layer` *                 |
|               | text-color       | `$text-secondary`          |
|               | border-top       | `$border-subtle` *         |
| 꺾쇠 아이콘   | svg              | `$icon-secondary`          |
| 단축키 아이콘 | svg              | `$icon-secondary`          |
| 컨테이너      | box-shadow       | 0 2px 6px 0 rgba(0,0,0,.2) |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![style-menu-default-state](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-menu-default-state.png)

<a id="interactive-state-color"></a>

### 상호작용 상태 색상

| 상태                      | 요소        | 속성             | 색상 토큰        |
| ------------------------- | ----------- | ---------------- | ---------------- |
| 마우스 올림               | 메뉴 선택지 | background-color | `$layer-hover` * |
|                           | 메뉴 선택지 | text-color       | `$text-primary`  |
|                           | 아이콘      | svg              | `$icon-primary`  |
| 포커스                    | 메뉴 선택지 | background-color | `$layer`*        |
|                           | 메뉴 선택지 | border           | `$focus`         |
| 포커스와 마우스 올림      | 메뉴 선택지 | background-color | `$layer-hover` * |
|                           | 메뉴 선택지 | text-color       | `$text-primary`  |
|                           | 아이콘      | svg              | `$icon-primary`  |
|                           | 메뉴 선택지 | border           | `$focus`         |
| 위험 마우스 올림          | 메뉴 선택지 | background-color | `$support-error` |
|                           | 메뉴 선택지 | text-color       | `$text-on-color` |
|                           | 아이콘      | svg              | `$icon-on-color` |
| 위험 마우스 올림과 포커스 | 메뉴 선택지 | background-color | `$support-error` |
|                           | 메뉴 선택지 | text-color       | `$text-on-color` |
|                           | 메뉴 선택지 | border           | `$focus`         |
|                           | 아이콘      | svg              | `$icon-on-color` |
| 비활성                    | 메뉴 선택지 | background-color | `$layer` *       |
|                           | 메뉴 선택지 | text-color       | `$text-disabled` |
|                           | 아이콘      | svg              | `$icon-disabled` |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![style-menu-interactive-states](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-menu-interactive-states.png)

<a id="typography"></a>

## 글자

| 요소           | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| -------------- | ----------------- | ------------- | ------------------ |
| 메뉴 선택지 글 | 14 / 0.875        | Regular / 400 | `$body-compact-01` |

<a id="structure"></a>

## 구조

| 요소                           | 속성                         | px / rem         | 간격 토큰                    |
| ------------------------------ | ---------------------------- | ---------------- | ---------------------------- |
| 아이콘                         | icon size                    | 16 / 1           | –                            |
| 선택지 (기본)                  | padding-right, padding-left  | 16 / 1           | `$spacing-05`                |
| 선택지 (선택 가능, 선택 안 됨) | padding-right, padding-left  | 16 / 1, 40 / 2.5 | `$spacing-05`, `$spacing-08` |
| 선택지 (선택 가능, 선택됨)     | padding-right, padding-left  | 16 / 1           | `$spacing-05`                |
| 선택지 (구분선 옆)             | margin-top, or margin-bottom | 4 / .25          | `$spacing-02`                |
| 선택지 (처음과 마지막)         | margin-top, or margin-bottom | 4 / .25          | `$spacing-02`                |
| 구분선                         | margin-top                   | 1px              | –                            |

<a id="default-menu-structure"></a>

### 기본 메뉴 구조

![style-menu-structure](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-menu-structure.png)

_주 메뉴의 구조·간격 치수_

<a id="submenu-structure"></a>

### 하위 메뉴 구조

![style-menu-structure-submenus](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-menu-structure-submenus.png)

_하위 메뉴의 구조·간격 치수_

<a id="menu-option-structure"></a>

### 메뉴 선택지 구조

![style-menu-structure-items](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-menu-structure-items.png)

![style-menu-structure-items-submenu](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-menu-structure-items-submenu.png)

_개별 메뉴 선택지의 구조·간격 치수_

<a id="size"></a>

## 크기

메뉴 선택지 크기는 네 가지다. extra small, small, medium, large이다. 메뉴의 높이는 [메뉴 버튼](../menu-buttons/guidelines.md)이 정한다. 메뉴에는 메뉴 항목의 가로 공간을 충분히 확보하도록 고정 최소 너비 160px(10rem)가 있고, 고정 최대 너비 288px(18rem)도 있다.

| 요소        | 크기             | 높이(px/rem) |
| ----------- | ---------------- | ------------ |
| 메뉴 선택지 | Extra small (xs) | 24 / 1.5     |
|             | Small (sm)       | 32 / 2       |
|             | Medium (md)      | 40 / 2 .5    |
|             | Large (lg)       | 48 / 3       |

![style-menu-size](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-menu-size.png)
