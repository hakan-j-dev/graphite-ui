# UI shell right panel — UI 셸 오른쪽 패널 / 사양 (specifications)

- 원문: [ui-shell-right-panel / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/specifications)
- 원문 갱신일: 2026-10-02
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

오른쪽 패널은 Carbon UI 셸의 일부이며, 여러 제품에서 일관된 경험을 만드는 공유 상호작용 패턴을 제공한다.

<a id="color"></a>

## 색상

셸 영역에 인라인 테마를 적용하면 UI 셸을 IBM 테마 네 가지 중 어느 것이든 쓰도록 맞춤 설정할 수 있다.

| 요소      | 속성                      | 색상 토큰        |
| --------- | ------------------------- | ---------------- |
| 패널      | background color          | `$layer`         |
|           | border-left               | `$border-subtle` |
| 헤더 행동 | border-left, border-right | `$border-subtle` |

![UI 셸 오른쪽 패널 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/right-panel-style-1.png)

_UI 셸 전환기 예시_

<a id="item"></a>

### 항목

| 상태        | 속성             | 색상 토큰         |
| ----------- | ---------------- | ----------------- |
| 활성        | text color       | `$text-secondary` |
| 마우스 올림 | background color | `$layer-hover`    |
|             | text color       | `$text-primary`   |
| 포커스      | border           | `$focus`          |
| 누름        | background color | `$layer-active`   |
|             | text color       | `$text-primary`   |
| 선택됨      | background color | `$layer-selected` |
|             | text color       | `$text-primary`   |
| 비활성      | text color       | `$text-disabled`  |

<a id="typography"></a>

## 글자

| 요소 | 글자 크기(px/rem) | 글자 굵기      | 글자 토큰             |
| ---- | ----------------- | -------------- | --------------------- |
| 항목 | 14 / 0.875        | SemiBold / 600 | `$heading-compact-01` |

<a id="structure"></a>

## 구조

패널은 브라우저 전체 높이를 차지하며 창 오른쪽 가장자리에 고정된다.

| 요소      | 속성                        | px/rem    | 간격 토큰     |
| --------- | --------------------------- | --------- | ------------- |
| 패널      | width                       | 256 / 16  | –             |
| 항목      | height                      | 32 / 2    | –             |
|           | padding left, padding right | 16 / 1    | `$spacing-05` |
| 헤더 행동 | height, width               | 48 / 8    | –             |
|           | svg                         | 20 / 1.25 | –             |

![UI 셸 오른쪽 패널 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/right-panel-style-2.png)

_오른쪽 패널의 구조·간격 치수 | px | rem_
