# Loading — 로딩 / 사양 (specifications)

- 원문: [loading / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/loading/specifications)
- 원문 갱신일: 2026-09-28
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

로딩 표시는 데이터를 가져오거나 느린 계산을 할 때 쓰며, 과정이 진행 중임을 사용자에게 알린다.

<a id="color"></a>

## 색상

<a id="text-input-color"></a>

### 텍스트 입력 색상

| 요소        | 속성             | 색상 토큰         |
| ----------- | ---------------- | ----------------- |
| Large 표시  | stroke           | `$interactive`    |
| 필드 글     | stroke           | `$text-primary`   |
|             | background-color | `$layer-accent *` |
| 페이지 덮개 | background-color | `$overlay`        |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

**기본**

![large 로딩 컴포넌트 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-style-color-large.png)

**Small**

![loading-style-color-small](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Small loading component color.png)

<a id="typography"></a>

## 글자

로딩 표시에는 기본적으로 라벨 글이 없다. 글을 넣는다면 large 표시와 small 표시 모두 `body-compact-01`을 쓰기를 권장한다. 더 구체적인 글자 안내는 인라인 로딩의 [사양](../inline-loading/specifications.md#typography) 탭을 참고한다.

<a id="size"></a>

## 크기

로딩 표시 크기는 **large**와 **small** 두 가지다. 로딩 표시 크기별 사용 사례는 사용법 탭의 [크기 지정](guidelines.md#sizing) 절을 참고한다.

| 요소 | 크기       | 높이(px / rem) |
| ---- | ---------- | -------------- |
| 표시 | Large (lg) | 88 / 5.5       |
|      | Small (sm) | 16 / 1         |

![large·small 표시 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/loading-style-size.png)

_large·small 표시 크기_
