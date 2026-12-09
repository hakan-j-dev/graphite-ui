# Menu buttons — 메뉴 버튼 / 사양 (specifications)

- 원문: [menu-buttons / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/menu-buttons/specifications)
- 원문 갱신일: 2026-09-28
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

메뉴 버튼, 콤보 버튼, 넘침 메뉴를 포함한 메뉴 버튼류는 대화형 선택지 목록이 있는 메뉴를 연다.

<a id="overview"></a>

## 개요

이 페이지는 색상, 글자, 구조, 크기 같은 시각 사양을 기록한다.

<a id="color"></a>

## 색상

메뉴 버튼의 활성 상태와 상호작용 상태는 [버튼 스타일](../button/specifications.md) 지침을 따른다. 메뉴 버튼은 Primary, Tertiary, Ghost 버튼을 쓸 수 있다. 콤보 버튼은 Primary 버튼만, 넘침 메뉴는 Ghost 버튼만 쓸 수 있다.

메뉴 버튼에 쓰는 메뉴는 [메뉴 스타일](../menu/specifications.md)을 따른다.

<a id="menu-button-color"></a>

### 메뉴 버튼 색상

![메뉴 버튼 변형](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-menu-buttons.png)

_세 가지 버튼 유형을 쓰는 메뉴 버튼 예시_

<a id="combo-button-color"></a>

### 콤보 버튼 색상

![콤보 버튼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-combo-button.png)

_Primary 버튼을 쓰는 콤보 버튼 예시_

<a id="overflow-menu-color"></a>

### 넘침 메뉴 색상

![넘침 메뉴](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-overflow-menu.png)

_넘침 메뉴는 닫혀 있을 때 Ghost 버튼으로 보이고, 열리면 메뉴에 맞게 알맞은 `$layer` 색상 토큰으로 색이 바뀐다._

<a id="typography"></a>

## 글자

| 요소           | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| -------------- | ----------------- | ------------- | ------------------ |
| 버튼 글        | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 메뉴 선택지 글 | 14 / 0.875        | Regular / 400 | `$body-compact-01` |

<a id="structure"></a>

## 구조

메뉴 버튼의 구조는 [버튼 스타일](../button/specifications.md) 지침을 따른다.

<a id="menu-button"></a>

### 메뉴 버튼

![메뉴 버튼 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-structure-menu-button.png)

_기본 너비 메뉴 버튼(왼쪽)과 유동 너비 메뉴 버튼(오른쪽)_

<a id="combo-button"></a>

### 콤보 버튼

![콤보 버튼 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-structure-combo-button.png)

_기본 너비 콤보 버튼(왼쪽)과 유동 너비 메뉴 버튼(오른쪽)_

<a id="size"></a>

## 크기

메뉴 버튼 크기는 네 가지다. **extra small**, **small**, **medium**, **large**이다. 메뉴 버튼을 쓸 때 메뉴 각 항목의 높이는 사용하는 트리거 버튼과 같은 크기를 따른다.

| 요소 | 크기             | 높이(px/rem) |
| ---- | ---------------- | ------------ |
| 버튼 | Extra small (xs) | 24 / 1.5     |
|      | Small (sm)       | 32 / 2       |
|      | Medium (md)      | 40 / 2.5     |
|      | Large (lg)       | 48 / 3       |

![메뉴 버튼 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/style-menu-button-sizes-1.png)
