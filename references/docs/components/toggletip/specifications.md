# Toggletip — 토글팁 / 사양 (specifications)

- 원문: [toggletip / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/toggletip/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

토글팁은 사용자 행동으로 실행되면 추가 정보를 보여 주거나 숨기며, 대화형 요소를 담을 수 있다.

<a id="color"></a>

## 색상

토글팁에는 두 가지 상태가 있다. **열림**과 **닫힘**이다. 열림 상태는 사용자가 트리거 버튼을 클릭하거나 Enter를 누를 때이고, 닫힘 상태는 토글팁이 숨겨진 상태다.

| 요소        | 속성             | 색상 토큰             |
| ----------- | ---------------- | --------------------- |
| 트리거 버튼 | svg              | `$icon-secondary`     |
| 컨테이너    | background-color | `$background-inverse` |
| 글          | color            | `$text-inverse`       |

<a id="interactive-state-color"></a>

### 상호작용 상태 색상

| 상태              | 요소        | 속성   | 색상 토큰         |
| ----------------- | ----------- | ------ | ----------------- |
| 닫힘: 마우스 올림 | 트리거 버튼 | svg    | `$icon-primary`   |
| 닫힘: 포커스      | 트리거 버튼 | svg    | `$icon-secondary` |
|                   | 테두리      | border | `$focus`          |
| 열림: 마우스 올림 | 트리거 버튼 | svg    | `$icon-primary`   |
|                   | 테두리      | border | `$focus`          |
| 열림: 포커스      | 테두리      | border | `$focus`          |

![마우스·키보드 상호작용에 따른 토글팁 닫힘·열림 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-tip-style-1.png)

_마우스·키보드 상호작용에 따른 닫힘·열림 상태의 토글팁_

<a id="typography"></a>

## 글자

| 요소    | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰  |
| ------- | ----------------- | ------------- | ---------- |
| 본문 글 | 14px / 0.875rem   | Regular / 400 | `$body-01` |

<a id="structure"></a>

## 구조

모든 토글팁의 높이는 담는 콘텐츠 양에 따라 다르다.

| 요소          | 속성          | px / rem | 간격 토큰     |
| ------------- | ------------- | -------- | ------------- |
| 컨테이너      | max-width     | 288 / 18 | —             |
|               | padding       | 16 / 1   | `$spacing-05` |
|               | margin-top    | 8 / 0.5  | `$spacing-03` |
| 트리거 아이콘 | height, width | 16 / 1   | —             |
|               | margin-left   | 8 / 0.5  | `$spacing-03` |

![토글팁의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggle-tip-style-2.png)

_토글팁의 구조·간격 치수 | px / rem_

<a id="placement"></a>

### 배치

토글팁 방향은 기본적으로 자동이다. 토글팁은 열릴 때 브라우저 가장자리를 감지하여 컨테이너가 잘리지 않도록 화면 안에 알맞게 배치된다. 또는 토글팁에 특정 방향을 지정하여 트리거 항목의 **위**, **오른쪽**, **아래**, **왼쪽**에 둘 수 있다. 토글팁은 페이지 아래쪽에서 최소 16px / 1rem 떨어뜨려 두며, 페이지 밖으로 넘치거나 다른 콘텐츠 뒤에 가려지지 않게 한다. 모바일에서 토글팁은 토글팁 UI 트리거 아래에만 나타날 수 있다.

![토글팁 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggletip-style-3.png)

_토글팁 배치 예시_
