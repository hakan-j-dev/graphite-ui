# Link — 링크 / 사양 (specifications)

- 원문: [link / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/link/specifications)
- 원문 갱신일: 2026-09-28
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

링크는 탐색 요소로 쓴다. 사용자를 다른 사이트, 자원, 같은 페이지의 다른 구역 같은 다른 위치로 이동시킨다.

<a id="color"></a>

## 색상

| 요소   | 속성       | 색상 토큰           |
| ------ | ---------- | ------------------- |
| 링크   | text-color | <br>`$link-primary` |
| 아이콘 | svg        | <br>`$link-primary` |

![상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-style-color.png)

<a id="interactive-state-color"></a>

### 상호작용 상태 색상

| 요소    | 상태        | 속성       | 색상 토큰             |
| ------- | ----------- | ---------- | --------------------- |
| 링크 글 | 마우스 올림 | text-color | `$link-primary-hover` |
|         | 포커스      | text-color | `$link-primary`       |
|         | 누름        | text-color | `$text-primary`       |
|         | 방문함      | text-color | <br>`$link-visited`   |
|         | 비활성      | text-color | `$text-disabled`      |
| 아이콘  | 마우스 올림 | svg        | `$link-primary-hover` |
|         | 포커스      | svg        | `$link-primary`       |
|         | 누름        | svg        | `$icon-primary`       |
|         | 방문함      | svg        | `$link-visited`       |
|         | 비활성      | svg        | `$icon-disabled`      |
| 테두리  | 포커스      | border     | `$focus`              |
|         | 누름        | border     | `$focus`              |

![링크의 상호작용 상태 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-style-interactive-color.png)

<a id="typography"></a>

## 글자

링크 크기는 세 가지다. small, medium, large이다.

| 요소   | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ------ | ----------------- | ------------- | ------------------ |
| Small  | 12 / 0.75         | Regular / 400 | `$helper-text-01`  |
| Medium | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| Large  | 16 / 1            | Regular / 400 | `$body-compact-02` |

![링크 글자](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-style-3.png)

<a id="structure"></a>

## 구조

링크 크기는 large, medium, small 세 가지다. 하지만 링크의 너비는 링크 글 길이로 정해진다.

링크는 세로나 가로로 묶을 수 있다. 다음 사양은 링크 컴포넌트에 구현되어 있지 않지만, 디자인에서 묶인 링크 사이의 알맞은 거리로 권장한다.

| 요소                      | 속성           | px / rem | 간격 토큰     |
| ------------------------- | -------------- | -------- | ------------- |
| 링크 글                   | padding-right  | 16 / 1   | `$spacing-05` |
|                           | padding-bottom | 4 / 0.25 | `$spacing-02` |
|                           | padding-bottom | 8 / 0.5  | `$spacing-03` |
| 아이콘: small·medium 링크 | svg            | 16 x 16  | –             |
| 아이콘: large 링크        | svg            | 20 x 20  | –             |

![아이콘이 있는 링크의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-style-structure.png)

_아이콘이 있는 링크의 구조·간격 치수 | px / rem_

![링크 묶음의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-style-4.png)

_링크 묶음의 구조·간격 치수 | px_

<a id="size"></a>

## 크기

링크의 고정 높이는 세 가지다. small(16px), medium(18px), large(22px)이다.

| 크기   | 높이       |
| ------ | ---------- |
| Small  | 16 / 1     |
| Medium | 18 / 1.125 |
| Large  | 22 / 1.375 |

![크기는 단독 링크와 인라인 링크 모두에 적용된다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-style-size.png)

_크기는 단독 링크와 인라인 링크 모두에 적용된다_
