# Modal — 모달 / 사양 (specifications)

- 원문: [modal / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/modal/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

모달은 페이지 콘텐츠 위에 나타나는 창으로 사용자의 주의를 한 가지 작업이나 정보에만 집중시킨다.

<a id="color"></a>

## 색상

거래형 모달의 Primary·Secondary 버튼 스타일은 [버튼](../button/specifications.md)을 참고한다.

| 요소                    | 속성             | 색상 토큰          |
| ----------------------- | ---------------- | ------------------ |
| 컨테이너                | background-color | `$layer` *         |
| 컨테이너                | border           | `$border-subtle` * |
| 헤더 라벨               | text color       | `$text-secondary`  |
| 헤더                    | text color       | `$text-primary`    |
| 콘텐츠                  | text color       | `$text-primary`    |
| 닫기 아이콘             | fill             | `$icon-primary`    |
| 닫기 아이콘:마우스 올림 | background-color | `$layer-hover` *   |
| 페이지 덮개             | color            | `$overlay`         |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

<a id="typography"></a>

## 글자

모달 라벨과 제목은 문장형 대소문자로 쓴다. 모든 라벨과 제목은 간결하고 요점만 쓴다. 모달 라벨은 선택 사항이다.

| 요소   | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰     |
| ------ | ----------------- | ------------- | ------------- |
| 라벨   | 12 / 0.75         | Regular / 400 | `$label-01`   |
| 제목   | 20 / 1.25         | Regular / 400 | `$heading-03` |
| 콘텐츠 | 14 / 0.875        | Regular / 400 | `$body-01`    |

<a id="structure"></a>

## 구조

| 요소                    | 속성                      | px / rem | 간격 토큰     |
| ----------------------- | ------------------------- | -------- | ------------- |
| 컨테이너                | border                    | 1px      | –             |
| 닫기 버튼               | height, width             | 48 x 48  | –             |
| 닫기 아이콘             | height, width             | 16 x 16  | –             |
| 헤더 라벨               | margin-bottom             | 4 / 0.25 | `$spacing-02` |
| 헤더                    | padding top, padding left | 16 / 1   | `$spacing-05` |
|                         | margin-bottom             | 16 / 1   | `$spacing-05` |
| 콘텐츠                  | padding-left              | 16 / 1   | `$spacing-05` |
|                         | padding-right             | 20%      | –             |
|                         | margin-bottom             | 48 / 3   | `$spacing-09` |
| 바닥글 (유동 버튼 그룹) | border                    | 1px      | –             |

![수동형 모달의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-style-1.png)

_수동형 모달의 구조·간격 치수 | px / rem_

![거래형 모달의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-style-2.png)

_거래형 모달의 구조·간격 치수 | px / rem_

<a id="margin-right"></a>

### margin-right

너비가 36% 이상인 모달은 `margin-right: 20%`이다(바깥 여백 백분율은 모달 창 너비 기준이다). 모달이 36%보다 작으면 고정 `margin-right: 16px/1rem`이다. 모달 안의 본문은 제목을 포함해 항상 20% margin-right 규칙을 따른다. 하지만 입력과 다른 컴포넌트는 모달 창 전체 너비로 넓어질 수 있다.

![36% 미만 모달과 36% 이상 모달의 margin-right](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-style-3.png)

_36% 미만 모달(왼쪽)과 36% 이상 모달(오른쪽)의 margin-right_

<a id="button-structure"></a>

### 버튼 구조

| 버튼 수 | 모달 너비 백분율 | 위치                        |
| ------- | ---------------- | --------------------------- |
| 1       | 50%              | 오른쪽 맞붙임               |
| 2       | 50% each         | 가장자리까지                |
| 3       | 25% each         | 오른쪽 맞붙임               |
| 3       | 25% each         | 1 flush left, 2 flush right |

![모달 버튼 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-style-button.png)

<a id="sizes"></a>

## 크기

모달 크기는 네 가지다. extra small, small, medium, large이다. 각 모달 크기에는 브라우저 크기에 따라 바뀌는 반응형 너비가 있다. 브라우저가 작아지면 모달 너비 백분율이 커져 모달과 브라우저 사이의 알맞은 비율을 유지한다. 모달 너비는 브라우저의 백분율로 정의하지만 2x 그리드의 열에 맞는다.

![모달 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-sizes-1.png)

<a id="extra-small-xs"></a>

### Extra small (xs)

| 브레이크포인트 | 너비 백분율 | 차지하는 열 | margin-right |
| -------------- | ----------- | ----------- | ------------ |
| 1584           | 24%         | 4 of 16     | 16px / 1rem  |
| 1312           | 24%         | 4 of 16     | 16px / 1rem  |
| 1056           | 32%         | 5 of 16     | 16px / 1rem  |
| 672            | 48%         | 4 of 8      | 16px / 1rem  |
| 320            | 100%        | 4 of 4      | 16px / 1rem  |

<a id="small-sm"></a>

### Small (sm)

| 브레이크포인트 | 너비 백분율 | 차지하는 열 | margin-right |
| -------------- | ----------- | ----------- | ------------ |
| 1584           | 36%         | 6 of 16     | 20%          |
| 1312           | 36%         | 6 of 16     | 20%          |
| 1056           | 42%         | 7 of 16     | 16px / 1rem  |
| 672            | 60%         | 5 of 8      | 16px / 1rem  |
| 320            | 100%        | 4 of 4      | 16px / 1rem  |

<a id="medium-md"></a>

### Medium (md)

| 브레이크포인트 | 너비 백분율 | 차지하는 열 | margin-right |
| -------------- | ----------- | ----------- | ------------ |
| 1584           | 48%         | 8 of 16     | 20%          |
| 1312           | 48%         | 8 of 16     | 20%          |
| 1056           | 60%         | 10 of 16    | 20%          |
| 672            | 84%         | 7 of 8      | 20%          |
| 320            | 100%        | 4 of 4      | 16px / 1rem  |

<a id="large-lg"></a>

### Large (lg)

| 브레이크포인트 | 너비 백분율 | 차지하는 열 | margin-right |
| -------------- | ----------- | ----------- | ------------ |
| 1584           | 72%         | 12 of 16    | 20%          |
| 1312           | 72%         | 12 of 16    | 20%          |
| 1056           | 84%         | 14 of 16    | 20%          |
| 672            | 96%         | 8 of 8      | 20%          |
| 320            | 100%        | 4 of 4      | 16px / 1rem  |

<a id="max-sizes"></a>

### 최대 크기

알맞은 창 비율을 유지하도록 각 모달 크기에는 최대 높이가 있다.

| 모달 크기        | 최대 높이 |
| ---------------- | --------- |
| Extra small (xs) | 48%       |
| Small (sm)       | 72%       |
| Medium (md)      | 84%       |
| Large (lg)       | 96%       |

![모달 최대 높이](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-usage-max-heights-1.png)

_모달 최대 높이_

<a id="mobile"></a>

### 모바일

모바일 기기의 작은 브레이크포인트에서는 최대 높이가 적용되지 않는다. 높이는 화면의 100%이거나, 콘텐츠가 정한 높이를 유지하며 모바일 화면 아래에 붙는다.

![모달 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-style-4.png)

<a id="ai-presence"></a>

## AI 존재 표시

다음은 AI 라벨이 있을 때 컴포넌트에 적용하는 고유 스타일이다. 따로 적지 않은 컴포넌트의 다른 모든 토큰은 AI가 아닌 변형과 같다. 모달 안 개별 컴포넌트의 AI 스타일 사양은 각 컴포넌트의 스타일 탭에 있다.

AI 스타일 요소에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

| 요소                   | 속성             | 토큰 / 크기         |
| ---------------------- | ---------------- | ------------------- |
| 모달:배경              | background-color | `$layer` *          |
|                        | box-shadow       | `$ai-drop-shadow`   |
|                        | inner-shadow     | `$ai-inner-shadow`  |
| 덮개                   | background-color | `$ai-overlay`       |
| 선형 그라데이션:배경   | start            | `$ai-aura-start-sm` |
|                        | stop             | `$ai-aura-stop`     |
| 선형 그라데이션:테두리 | top              | `$ai-border-start`  |
|                        | bottom           | `$ai-border-end`    |
| AI 라벨                | size             | large               |

![모달 AI 존재](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-style-presence.png)

_AI 모달의 구조·간격 치수_
