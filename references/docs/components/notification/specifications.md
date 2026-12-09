# Notification — 알림 / 사양 (specifications)

- 원문: [notification / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/notification/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

알림은 사용자에게 정보를 전달하는 메시지다. 알림 변형은 네 가지다. 토스트, 인라인, 행동형, 안내형이다.

<a id="color"></a>

## 색상

<a id="low-contrast"></a>

### 저대비

![저대비 알림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification-style-low-contrast.png)

_White 테마의 저대비 알림_

| 요소      | 속성              | 색상 토큰                                |
| --------- | ----------------- | ---------------------------------------- |
| 제목      | text color        | `$text-primary`                          |
| 부제목    | text color        | `$text-primary`                          |
| 닫기 버튼 | fill              | `$icon-primary`                          |
| 오류      | background-color  | `$notification-error-background-color`   |
|           | border-left       | `$support-error`                         |
|           | svg               | `$support-error`                         |
| 성공      | background-color. | `$notification-success-background-color` |
|           | border-left       | `$support-success`                       |
|           | svg               | `$support-success`                       |
| 경고      | background-color  | `$notification-warning-background-color` |
|           | border-left       | `$support-warning`                       |
|           | svg               | `$support-warning`                       |
| 정보      | background-color  | `$notification-info-background-color`    |
|           | border-left       | `$support-info`                          |
|           | svg               | `$support-info`                          |

<a id="high-contrast"></a>

### 고대비

![White 테마의 고대비 알림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification-style-high-contrast.png)

_White 테마의 고대비 알림_

| 요소      | 속성             | 색상 토큰                  |
| --------- | ---------------- | -------------------------- |
| 제목      | text color       | `$text-inverse`            |
| 부제목    | text color       | `$text-inverse`            |
| 닫기 버튼 | fill             | `$icon-inverse`            |
| 배경      | background-color | `$background-inverse`      |
| 오류      | border-left      | `$support-error-inverse`   |
|           | svg              | `$support-error-inverse`   |
| 성공      | border-left      | `$support-success-inverse` |
|           | svg              | `$support-success-inverse` |
| 경고      | border-left      | `$support-warning-inverse` |
|           | svg              | `$support-warning-inverse` |
| 정보      | border-left      | `$support-info-inverse`    |
|           | svg              | `$support-info-inverse`    |

<a id="typography"></a>

## 글자

알림은 문장형 대소문자로 쓴다. 첫 단어만 대문자로 쓴다는 뜻이다. 알림 제목은 간결하고 요점만 쓴다.

| 요소   | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| ------ | ----------------- | -------------- | --------------------- |
| 제목   | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |
| 부제목 | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |

<a id="structure"></a>

## 구조

<a id="toast"></a>

### 토스트

| 요소        | 속성                     | px / rem | 간격 토큰     |
| ----------- | ------------------------ | -------- | ------------- |
| 알림        | width                    | 288 / 18 | –             |
|             | border-left              | 3px      | –             |
|             | padding-right            | 16 / 1   | `$spacing-05` |
| 제목        | margin-top               | 16 / 1   | `$spacing-05` |
| 부제목      | margin-bottom            | 24 / 1.5 | `$spacing-06` |
| 세부 정보   | padding-right            | 16 / 1   | `$spacing-05` |
| 캡션        | margin-bottom            | 16 / 1   | `$spacing-05` |
| 닫기 버튼   | height, width            | 48 / 3   | –             |
| 닫기 아이콘 | margin-top, margin-right | 16 / 1   | `$spacing-05` |

![토스트 알림의 구조·간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification-style-structure-toast.png)

_토스트 알림의 구조·간격 치수 | px / rem_

<a id="inline"></a>

### 인라인

_인라인 알림_의 너비는 콘텐츠나 레이아웃에 따라 다르다.

| 요소        | 속성                        | px / rem  | 간격 토큰     |
| ----------- | --------------------------- | --------- | ------------- |
| 인라인 알림 | min-height                  | 48 / 3    | `$spacing-09` |
|             | border-left                 | 3px       | –             |
| 세부 정보   | margin-left, margin-right   | 16 / 1    | `$spacing-05` |
| 글 감싸개   | padding-top, padding-bottom | 12 / 0.75 | `$spacing-04` |
| 아이콘      | margin-right                | 16 / 1    | `$spacing-05` |
| 닫기 버튼   | height, width               | 48 / 3    | –             |
| 닫기 아이콘 | icon size                   | 16 x 16   | –             |

![인라인 알림의 구조·간격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification-style-structure-inline.png)

_인라인 알림의 구조·간격 치수 | px / rem_

<a id="callout"></a>

### 안내형

_안내형 알림_의 너비는 콘텐츠나 레이아웃에 따라 다르다.

| 요소      | 속성                        | px / rem  | 간격 토큰     |
| --------- | --------------------------- | --------- | ------------- |
| 안내형    | min-height                  | 48 / 3    | `$spacing-09` |
|           | border-left                 | 3px       | –             |
| 세부 정보 | margin-left, margin-right   | 16 / 1    | `$spacing-05` |
| 글 감싸개 | padding-top, padding-bottom | 12 / 0.75 | `$spacing-04` |
| 아이콘    | margin-right                | 16 / 1    | `$spacing-05` |

![안내형 알림의 구조·간격 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/notification-style-callout.png)

_안내형 알림의 구조·간격 | px / rem_
