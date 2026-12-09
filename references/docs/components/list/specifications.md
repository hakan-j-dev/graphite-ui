# List — 목록 / 사양 (specifications)

- 원문: [list / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/list/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

목록은 관련 콘텐츠를 세로로 묶은 것이다. 항목은 글머리 기호나 번호로 정리하여 읽기 쉽고 구조가 분명하게 한다.

<a id="color"></a>

## 색상

순서 없는 목록과 순서 있는 목록 변형은 같은 색상 속성을 쓴다.

| 요소 | 속성       | 색상 토큰       |
| ---- | ---------- | --------------- |
| 항목 | text-color | `$text-primary` |

![순서 없는 목록과 순서 있는 목록의 색상 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-style-color.png)

_순서 없는 목록과 순서 있는 목록의 색상 예시_

<a id="typography"></a>

## 글자

목록 항목은 문장형 대소문자를 쓴다. 첫 단어와 고유 명사만 대문자로 쓴다. IBM 제품에서는 아래의 14px 옵션을 쓴다. IBM.com에서는 더 큰 expressive 16px 옵션을 쓴다.

| 요소                    | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰  |
| ----------------------- | ----------------- | ------------- | ---------- |
| 항목                    | 14 / 0.875        | Regular / 400 | `$body-01` |
| 항목: 중첩              | 14 / 0.875        | Regular / 400 | `$body-01` |
| 항목 (expressive)       | 16 / 1            | Regular / 400 | `$body-02` |
| 항목: 중첩 (expressive) | 16 / 1            | Regular / 400 | `$body-02` |

<a id="structure"></a>

## 구조

목록은 **순서 없는 목록**과 **순서 있는 목록** 두 유형이다. 순서 없는 목록에서 1수준 표시 기호는 엔 대시, 2수준 표시 기호는 사각형이다. 순서 있는 목록에서 1수준 표시 기호는 숫자, 2수준 표시 기호는 글자다. 두 변형은 같은 구조 속성을 따른다.

| 요소        | 속성          | px / rem | 간격 토큰     |
| ----------- | ------------- | -------- | ------------- |
| 항목: 1수준 | margin-bottom | 0        | –             |
| 항목: 2수준 | margin-bottom | 0        | –             |
|             | padding-left  | 16 / 1   | `$spacing-05` |

![순서 있는 목록과 순서 없는 목록의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/list-style-structure.png)

_순서 없는 목록과 순서 있는 목록의 구조·간격 치수 | px / rem_
