# Toggle — 토글 / 사양 (specifications)

- 원문: [toggle / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/toggle/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

토글로 사용자는 두 상태 사이를 빠르게 전환할 수 있으며, 흔히 켜기·끄기 설정과 제어에 쓴다.

<a id="color"></a>

## 색상

기본 토글과 작은 토글 변형은 같은 색상과 상호작용 상태 속성을 쓴다.

| 요소          | 속성             | 색상 토큰          |
| ------------- | ---------------- | ------------------ |
| 라벨 글       | text-color       | `$text-secondary`  |
| 상태 글       | text-color       | `$text-primary`    |
| 배경 (꺼짐)   | background-color | `$toggle-off`      |
| 손잡이 (꺼짐) | background-color | `$icon-on-color`   |
| 배경 (켜짐)   | background-color | `$support-success` |
| 손잡이 (켜짐) | background-color | `$icon-on-color`   |
| 체크 표시     | fill             | `$support-success` |

**플래그 켬**

![기능 플래그를 켠 토글 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-style-color-flag-enabled.png)

**플래그 끔**

![기능 플래그를 끈 토글 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-style-color-flag-disabled.png)

<a id="interactive-state-color"></a>

### 상호작용 상태 색상

기본 토글과 작은 토글은 포커스, 비활성, 읽기 전용 상태에서 켜짐과 꺼짐을 바꿀 수 있다.

| 상태      | 요소      | 속성             | 색상 토큰                 |
| --------- | --------- | ---------------- | ------------------------- |
| 포커스    | 토글      | border           | `$focus`                  |
| 비활성    | 라벨 글   | text-color       | `$text-disabled`          |
|           | 상태 글   | text-color       | `$text-disabled`          |
|           | 배경      | background-color | `$button-disabled`        |
|           | 손잡이    | background-color | `$icon-on-color-disabled` |
|           | 체크 표시 | inner fill       | `$button-disabled`        |
| 읽기 전용 | 라벨 글   | text-color       | `$text-secondary`         |
|           | 상태 글   | text-color       | `$text-primary`           |
|           | 배경      | background-color | transparent               |
|           | 테두리    | border           | `$border-subtle` *        |
|           | 손잡이    | background-color | `$icon-primary`           |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**플래그 켬**

![플래그를 켠 토글. 라벨과 토글 사이 간격이 줄어든다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-style-states-flag-enabled.png)

**플래그 끔**

![플래그를 끈 토글. 라벨과 토글 사이 간격이 늘어난다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-style-states-flag-disabled.png)

<a id="typography"></a>

## 글자

토글 라벨은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓰며, 세 단어를 넘지 않는다.

| 요소    | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ------- | ----------------- | ------------- | ------------------ |
| 라벨 글 | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 상태 글 | 14 / 0.875        | Regular / 400 | `$body-compact-01` |

<a id="structure"></a>

## 구조

<a id="default-toggle-structure"></a>

### 기본 토글 구조

| 요소                  | 속성                      | px / rem  | 간격 토큰     |
| --------------------- | ------------------------- | --------- | ------------- |
| 토글                  | width                     | 48 / 3    | –             |
|                       | height                    | 24 / 1.5  | –             |
| 손잡이                | height, width             | 18 / 1.25 | –             |
| 라벨 글 (기능 플래그) | margin-top, margin-bottom | 8 / 0.5   | `$spacing-03` |
| 라벨 글               | margin-top, margin-bottom | 16 / 1    | `$spacing-05` |
| 상태 글               | margin-left               | 8 / 0.5   | `$spacing-03` |

![플래그를 켠 토글 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-style-default-spec-flag-enabled.png)

_기능 플래그를 켠 기본 토글의 구조·간격 치수 | px / rem_

![플래그를 끈 토글 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-style-default-spec-flag-disabled.png)

_기능 플래그를 끈 기본 토글의 구조·간격 치수 | px / rem_

<a id="small-toggle-structure"></a>

### 작은 토글 구조

| 요소                  | 속성                      | px / rem   | 간격 토큰     |
| --------------------- | ------------------------- | ---------- | ------------- |
| 토글                  | width                     | 32 / 2     | –             |
|                       | height                    | 16 / 1     | –             |
| 손잡이                | height, width             | 10 / 0.625 | –             |
| 라벨 글 (기능 플래그) | margin-top, margin-bottom | 8 / 0.5    | `$spacing-03` |
| 라벨 글               | margin-top, margin-bottom | 16 / 1     | `$spacing-05` |
| 상태 글               | margin left               | 8 / 0.5    | `$spacing-03` |

![플래그를 켠 작은 토글 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-style-small-spec-flag-enabled.png)

_기능 플래그를 켠 작은 토글의 구조·간격 치수 | px / rem_

![플래그를 끈 작은 토글 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-style-small-spec-flag-disabled.png)

_기능 플래그를 끈 작은 토글의 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

| 크기       | 높이(px / rem) |
| ---------- | -------------- |
| Small (sm) | 16 / 1         |
| 기본       | 24 / 1.5       |

![기본 토글과 작은 토글의 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-style-sizes.png)

_토글의 기본·작은 크기 | px / rem_
