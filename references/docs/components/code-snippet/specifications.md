# Code snippet — 코드 조각 / 사양 (specifications)

- 원문: [code-snippet / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet/specifications)
- 원문 갱신일: 2026-09-09
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

코드 조각은 복사하여 코드 파일에 넣을 수 있는 문자열이나 재사용 가능한 작은 코드 블록이다.

<a id="color"></a>

## 색상

<a id="single-line"></a>

### 한 줄

| 요소            | 속성                                                                            | 색상 토큰       |
| --------------- | ------------------------------------------------------------------------------- | --------------- |
| 컨테이너        | background                                                                      | `$layer` *      |
| 코드            | text color                                                                      | `$text-primary` |
| 복사 버튼       | [Ghost 버튼 - 아이콘 전용](../button/specifications.md#ghost-button-color) 참고 |                 |
| 컨테이너:포커스 | border                                                                          | `$focus`        |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

![한 줄 코드 조각의 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-style-color-5.png)

<a id="multi-line"></a>

### 여러 줄

| 요소                   | 속성                                                                            | 색상 토큰       |
| ---------------------- | ------------------------------------------------------------------------------- | --------------- |
| 컨테이너               | background                                                                      | `$layer` *      |
| 코드                   | text color                                                                      | `$text-primary` |
| 아이콘                 | svg                                                                             | `$icon-primary` |
| 복사 버튼<br>조각 버튼 | [Ghost 버튼 - 아이콘 전용](../button/specifications.md#ghost-button-color) 참고 |                 |
| 컨테이너:포커스        | border                                                                          | `$focus`        |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

![여러 줄 코드 조각의 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-style-color-6.png)

_복사 버튼의 상태: 누름, 활성, 마우스 올림, 포커스, 비활성_

![보기 전환의 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-style-color-7.png)

_보기 전환의 상태: 활성, 마우스 올림, 포커스_

<a id="inline-snippet"></a>

### 인라인 조각

| 요소                 | 속성             | 색상 토큰         |
| -------------------- | ---------------- | ----------------- |
| 컨테이너             | background-color | `$layer` *        |
| 코드                 | text color       | `$text-primary`   |
| 컨테이너:마우스 올림 | background-color | `$layer-hover` *  |
| 컨테이너:포커스      | focus            | `$focus`          |
| 컨테이너:누름        | background-color | `$layer-active` * |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

![인라인 코드 조각의 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-style-color-8.png)

_인라인 코드 조각의 상태: 활성, 마우스 올림, 누름, 포커스_

<a id="syntax-colors"></a>

### 문법 색상

Carbon은 접근 가능한 문법 색상 집합을 정했다. CodePen에서 맥락 속 [예시](https://codepen.io/team/carbon/full/eKMBLw/)를 본다.

<a id="typography"></a>

## 글자

| 요소    | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰  |
| ------- | ----------------- | ------------- | ---------- |
| 코드 글 | 12 / 0.75         | Regular / 400 | `$code-01` |

<a id="structure"></a>

## 구조

<a id="single-line"></a>

### 한 줄

| 요소     | 속성          | px / rem | 간격 토큰     |
| -------- | ------------- | -------- | ------------- |
| 컨테이너 | height        | 40 / 3   | –             |
|          | max-width     | 768 / 48 | –             |
|          | padding-right | 48 / 3   | `$spacing-09` |
|          | padding-left  | 16 / 1   | `$spacing-05` |

![코드 조각의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-style-4.png)

_코드 조각의 구조·간격 치수 | px / rem_

<a id="multi-line-code-snippet"></a>

### 여러 줄 코드 조각

| 요소      | 속성          | px / rem             | 간격 토큰     |
| --------- | ------------- | -------------------- | ------------- |
| 컨테이너  | min-height    | 288 / 18             | –             |
|           | max-height    | 콘텐츠에 따라 다르다 | –             |
|           | max-width     | 768 / 48             | –             |
|           | padding       | 16 / 1               | `$spacing-05` |
|           | padding-right | 40 / 2.5             | `$spacing-08` |
| 아이콘    | height, width | 16px                 | –             |
| 조각 버튼 | height, width | 40 / 2.5             | –             |
| 복사 버튼 | height, width | 32 / 2               | –             |

![여러 줄 조각의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-style-5.png)

_여러 줄 조각의 구조·간격 치수 | px / rem_

<a id="inline-code-snippet"></a>

### 인라인 코드 조각

| 요소     | 속성                        | px / rem             | 간격 토큰     |
| -------- | --------------------------- | -------------------- | ------------- |
| 컨테이너 | height                      | 16 / 1               | –             |
|          | width                       | 콘텐츠에 따라 다르다 | –             |
|          | border-radius               | 2                    | -             |
| 코드     | padding-right, padding-left | 8 / 0.5              | `$spacing-03` |

![인라인 코드 조각의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-style-6.png)

_인라인 코드 조각의 구조·간격 치수 | px / rem_
