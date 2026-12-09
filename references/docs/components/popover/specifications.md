# Popover — 팝오버 / 사양 (specifications)

- 원문: [popover / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/popover/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

팝오버는 현재 화면을 떠나지 않고 추가 정보, 맥락, 행동을 주도록 페이지 콘텐츠 위에 나타나는 층이다.

<a id="color"></a>

## 색상

| 요소     | 속성             | 색상 토큰             |
| -------- | ---------------- | --------------------- |
| 컨테이너 | background-color | `$layer` *            |
|          | background-color | `$background-inverse` |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![팝오버 컨테이너 색상 (스타일)](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-style-2.png)

<a id="structure"></a>

## 구조

팝오버 컨테이너의 너비와 높이는 안의 콘텐츠 양에 따라 다를 수 있다. 팝오버 너비가 네 열을 넘지 않기를 권장한다.

| 요소      | 속성          | px / rem | 간격 토큰     |
| --------- | ------------- | -------- | ------------- |
| 컨테이너  | max-width     | 352 / 22 | –             |
|           | padding       | 16 / 1   | `$spacing-05` |
| 꺾쇠 꼬리 | height, width | 8 / .5   | –             |
|           | margin-top    | 4 / .25  | `$spacing-02` |

![팝오버 컨테이너의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-style-4.png)

_팝오버 컨테이너의 구조·간격 치수 | px / rem_

![팝오버 컨테이너와 트리거 버튼 사이의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-style-5.png)

_팝오버 컨테이너와 트리거 버튼 사이의 구조·간격 치수 | px / rem_
