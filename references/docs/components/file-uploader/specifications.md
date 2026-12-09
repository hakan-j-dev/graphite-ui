# File uploader — 파일 업로더 / 사양 (specifications)

- 원문: [file-uploader / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

파일 업로더로 사용자는 파일을 하나 이상 골라 특정 위치에 올릴 수 있다.

<a id="color"></a>

## 색상

| 요소               | 속성                                                                  | 색상 토큰         |
| ------------------ | --------------------------------------------------------------------- | ----------------- |
| 제목               | text-color                                                            | `$text-primary`   |
| 설명               | text-color                                                            | `$text-secondary` |
| 버튼               | [Primary 버튼](../button/specifications.md#primary-button-color) 참고 |                   |
| 놓기 영역 글       | text-color                                                            | `$link-primary`   |
| 놓기 영역 컨테이너 | border                                                                | `$border-strong`  |
| 파일 이름          | text-color                                                            | `$text-primary`   |
| 파일 컨테이너      | background-color                                                      | `$field` *        |
| 삭제 아이콘        | svg                                                                   | `$icon-primary`   |

- 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다.

![파일 업로더 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-style-1.png)

_파일 업로더 색상_

<a id="interactive-states"></a>

### 상호작용 상태

| 상태          | 요소               | 속성                                                          | 색상 토큰        |
| ------------- | ------------------ | ------------------------------------------------------------- | ---------------- |
| 마우스 올림   | 놓기 영역 글       | text-color                                                    | `link-primary`   |
|               | 놓기 영역 컨테이너 | border                                                        | `$focus`         |
| 포커스        | 삭제 아이콘        | border                                                        | `$focus`         |
|               | 놓기 영역 컨테이너 | border                                                        | `$focus`         |
| 로딩          | 로더               | [인라인 로딩](../inline-loading/specifications.md#color) 참고 |                  |
| 업로드 완료   | 체크 표시 아이콘   | svg                                                           | `$interactive`   |
| 유효하지 않음 | 파일               | border                                                        | `$support-error` |
|               | 오류 제목          | text-color                                                    | `$text-primary`  |
|               | 오류 메시지        | text-color                                                    | `$text-error`    |
|               | 경고 아이콘        | svg                                                           | `$support-error` |
|               | 구분선             | border-top                                                    | `$border-subtle` |
| 비활성        | 라벨               | text-color                                                    | `$text-disabled` |
|               | 설명               | text-color                                                    | `$text-disabled` |
|               | 놓기 영역 글       | text-color                                                    | `$text-disabled` |

![파일 업로더의 파일 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-style-2.png)

_선택한 파일의 상태: 로딩, 완료, 포커스, 유효하지 않음_

![끌어 놓기 파일 업로더의 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-style-3.png)

_끌어 놓기 파일 업로더의 상태_

<a id="typography"></a>

## 글자

파일 업로더 라벨과 설명 글은 문장형 대소문자로 쓴다. 문장 첫 단어의 첫 글자만 대문자로 쓴다.

| 요소         | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| ------------ | ----------------- | -------------- | --------------------- |
| 제목         | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |
| 설명         | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |
| 오류 메시지  | 12 / 0.75         | Regular / 400  | `$label-01`           |
| 놓기 영역 글 | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |
| 파일 이름    | 14 / 0.875        | Regular / 400  | `$body-compact-01`    |

<a id="structure"></a>

## 구조

올린 파일의 너비는 디자인의 콘텐츠와 레이아웃에 따라 다르다.

| 요소        | 속성                                                       | px / rem | 간격 토큰     |
| ----------- | ---------------------------------------------------------- | -------- | ------------- |
| 파일        | width                                                      | 288 / 18 | –             |
|             | padding-left                                               | 16 / 1   | `$spacing-05` |
|             | margin-bottom                                              | 8 / 0.5  | `$spacing-03` |
|             | padding-right                                              | 16 / 1   | `$spacing-05` |
| 삭제 아이콘 | height, width                                              | 16 / 1   | –             |
|             | margin-left, margin-right                                  | 16 / 1   | `$spacing-05` |
| 버튼        | [Primary 버튼](../button/specifications.md#structure) 참고 |          |               |

![파일 업로더의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-style-4.png)

_파일 업로더의 구조·간격 치수 | px / rem_

![여러 파일 업로드 기능이 있는 끌어 놓기의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-style-5.png)

_여러 파일 업로드 기능이 있는 끌어 놓기의 구조·간격 치수 | px / rem_

![파일 하나 업로드 기능이 있는 끌어 놓기의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-style-7.png)

_파일 하나 업로드 기능이 있는 끌어 놓기의 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

파일과 버튼의 높이는 항상 같아야 한다.

| 요소 | 크기        | 높이 px / rem |
| ---- | ----------- | ------------- |
| 파일 | Small (sm)  | 32 / 2        |
|      | Medium (md) | 40 / 2.5      |
|      | Large (lg)  | 48 / 3        |
| 버튼 | Small (sm)  | 32 / 2        |
|      | Medium (md) | 40 / 2.5      |
|      | Large (lg)  | 48 / 3        |

![파일과 버튼의 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/file-uploader-style-size.png)

_파일과 버튼 크기 | px / rem_
