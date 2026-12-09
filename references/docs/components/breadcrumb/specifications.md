# Breadcrumb — 브레드크럼 / 사양 (specifications)

- 원문: [breadcrumb / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

브레드크럼은 보조 탐색 패턴이다. 사용자가 수준 사이의 계층을 이해하고 상위 수준으로 되돌아가도록 돕는다.

<a id="color"></a>

## 색상

| 요소         | 속성       | 색상 토큰       |
| ------------ | ---------- | --------------- |
| 글: 활성     | text-color | `$link-primary` |
| 글: 현재     | text-color | `$text-primary` |
| 사선         | text-color | `$text-primary` |
| 넘침: 아이콘 | svg        | `$link-primary` |

![브레드크럼 색상과 넘침 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-style-color-overflow-3.png)

_브레드크럼 색상과 넘침 색상_

<a id="breadcrumb-interactive-state-color"></a>

### 브레드크럼 상호작용 상태 색상

| 상태        | 요소   | 속성       | 색상 토큰             |
| ----------- | ------ | ---------- | --------------------- |
| 마우스 올림 | 글     | text-color | `$link-primary-hover` |
| 포커스      | 글     | text-color | `$link-primary`       |
|             | 테두리 | border     | `$focus`              |
| 누름        | 글     | text-color | `$text-primary`       |
|             | 테두리 | border     | `$focus`              |
| 현재        | 글     | text-color | `$text-primary`       |

![브레드크럼 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-style-interactive-state-color-2.png)

_브레드크럼 상호작용 상태 색상_

<a id="breadcrumb-overflow-interactive-state-color"></a>

### 브레드크럼 넘침 상호작용 상태 색상

넘침 콘텐츠가 있는 브레드크럼 그룹은 넘침 메뉴 컴포넌트를 써서 추가 브레드크럼을 메뉴 화면으로 보여 준다. 마우스 올림, 포커스, 누름 상태에서는 툴팁 컴포넌트가 나타난다. 이 경우 [메뉴](../menu/specifications.md)와 [툴팁](../tooltip/specifications.md) 색상을 사용한다.

| 상태        | 요소   | 속성   | 색상 토큰             |
| ----------- | ------ | ------ | --------------------- |
| 마우스 올림 | 아이콘 | svg    | `$link-primary-hover` |
| 포커스      | 아이콘 | svg    | `$link-primary`       |
|             | 테두리 | border | `$focus`              |
| 누름        | 아이콘 | svg    | `$icon-primary`       |
|             | 테두리 | border | `$focus`              |

![브레드크럼 넘침 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-style-interactive-state-color-overflow-2.png)

_브레드크럼 넘침 상호작용 상태 색상_

<a id="typography"></a>

## 글자

브레드크럼 크기는 small과 medium 두 가지다. 크기마다 다른 글자 토큰을 쓴다. 마우스 올림, 포커스, 누름 상태에서 브레드크럼에 밑줄이 생긴다.

| 요소          | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ------------- | ----------------- | ------------- | ------------------ |
| 글: small     | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 글: medium    | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 글: 넘침 메뉴 | 14 / 0.875        | Regular / 400 | `$body-compact-01` |

<a id="structure"></a>

## 구조

넘침 브레드크럼을 보여 주는 넘침 메뉴가 있으면 [메뉴](../menu/specifications.md#structure) 컴포넌트 구조를 사용한다.

<a id="small-breadcrumb-structure"></a>

### Small 브레드크럼 구조

| 요소              | 속성                      | px/rem   | 간격 토큰     |
| ----------------- | ------------------------- | -------- | ------------- |
| 링크              | margin-left, margin-right | 4 / 0.25 | `$spacing-02` |
| 링크: 넘침 아이콘 | margin-left, margin-right | 4 / 0.25 | `$spacing-02` |
| 링크: 넘침 메뉴   | height                    | 40 / 2.5 | `$spacing-08` |

![small 브레드크럼의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-style-structure-small-2.png)

_small 브레드크럼의 구조·간격 치수 | px / rem_

![small 브레드크럼 넘침의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-style-structure-small-overflow-3.png)

_small 브레드크럼 넘침의 구조·간격 치수 | px / rem_

<a id="medium-breadcrumb-structure"></a>

### Medium 브레드크럼 구조

| 요소              | 속성                      | px/rem   | 간격 토큰     |
| ----------------- | ------------------------- | -------- | ------------- |
| 링크              | margin-left, margin-right | 8 / 0.5  | `$spacing-03` |
| 링크: 넘침 아이콘 | margin-left, margin-right | 8 / 0.5  | `$spacing-03` |
| 링크: 넘침 메뉴   | height                    | 40 / 2.5 | `$spacing-08` |

![medium 브레드크럼의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-style-structure-medium-2.png)

_medium 브레드크럼의 구조·간격 치수 | px / rem_

![medium 브레드크럼 넘침의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-style-structure-medium-overflow-3.png)

_medium 브레드크럼 넘침의 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

| 요소       | 크기        | 높이(px/rem) |
| ---------- | ----------- | ------------ |
| 브레드크럼 | Small (sm)  | 16 / 1       |
|            | Medium (md) | 18 / 1.125   |

![small과 medium 브레드크럼의 크기 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/breadcrumb-style-size-1.png)

_small과 medium 브레드크럼의 크기 치수 | px / rem_
