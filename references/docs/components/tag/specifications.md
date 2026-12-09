# Tag — 태그 / 사양 (specifications)

- 원문: [tag / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/tag/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

태그는 설명하는 키워드로 항목에 라벨을 달고, 분류하고, 정리하도록 돕는다. 콘텐츠를 더 쉽게 찾고, 거르고, 관리하게 한다.

<a id="color"></a>

## 색상

태그의 읽기 전용, 닫을 수 있는, 조작형 변형은 IBM Design Language [색상 팔레트](../../foundations/color/overview.md)의 값으로 [컴포넌트 토큰](../../foundations/color/tokens.md#component-tokens)을 쓴다. 라이트 테마는 글과 아이콘에 70단계, 테두리에 40단계, 배경에 20단계를 쓴다. 다크 테마는 글과 아이콘에 20단계, 테두리에 50단계, 배경에 70단계를 쓴다. [핵심 토큰](../../foundations/color/tokens.md#core-tokens)을 쓰는 유일한 예외는 고대비와 테두리 스타일이다.

선택 가능한 태그 변형은 핵심 토큰만 쓰며 컴포넌트 토큰을 쓰지 않는다.

| 변형              | 색상      | 요소   | 속성             | 색상 토큰                                                         |
| ----------------- | --------- | ------ | ---------------- | ----------------------------------------------------------------- |
| 읽기 전용 태그    | 모든 색상 | 글     | text-color       | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   |           | 아이콘 | icon-color       | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   |           | 배경   | background-color | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   | 고대비    | 글     | text-color       | `$text-inverse`                                                   |
|                   |           | 아이콘 | icon-color       | `$icon-color`                                                     |
|                   |           | 테두리 | border           | `$border-inverse`                                                 |
|                   |           | 배경   | background-color | `$background-inverse`                                             |
|                   | 테두리형  | 글     | text-color       | `$text-primary`                                                   |
|                   |           | 아이콘 | icon-color       | `$icon-primary`                                                   |
|                   |           | 테두리 | border           | `$border-inverse`                                                 |
|                   |           | 배경   | background-color | `$background`                                                     |
| 닫을 수 있는 태그 | 모든 색상 | 글     | text-color       | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   |           | 아이콘 | icon-color       | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   |           | 배경   | background-color | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   | 고대비    | 글     | text-color       | `$text-inverse`                                                   |
|                   |           | 아이콘 | icon-color       | `$icon-color`                                                     |
|                   |           | 테두리 | border           | `$border-inverse`                                                 |
|                   |           | 배경   | background-color | `$background-inverse`                                             |
|                   | 테두리형  | 글     | text-color       | `$text-primary`                                                   |
|                   |           | 아이콘 | icon-color       | `$icon-primary`                                                   |
|                   |           | 테두리 | border           | `$border-inverse`                                                 |
|                   |           | 배경   | background-color | `$background`                                                     |
| 조작형 태그       | 모든 색상 | 글     | text-color       | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   |           | 아이콘 | icon-color       | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   |           | 테두리 | border           | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   |           | 배경   | background-color | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
| 선택 가능한 태그  |           | 글     | text-color       | `$text-primary`                                                   |
|                   |           | 아이콘 | icon-color       | `$icon-primary`                                                   |
|                   |           | 테두리 | border           | `$border-inverse`                                                 |
|                   |           | 배경   | background-color | `$layer` *                                                        |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![읽기 전용 태그 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-color-read-only.png)

_읽기 전용 태그 색상_

![닫을 수 있는 태그 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-color-dismissible.png)

_닫을 수 있는 태그 색상_

![조작형 태그 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-color-operational.png)

_조작형 태그 색상_

![선택 가능한 태그 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-color-selectable.png)

_선택 가능한 태그 색상_

<a id="interactive-state-color"></a>

### 상호작용 상태 색상

읽기 전용 태그 변형은 대화형 기능이 없으므로 상호작용 상태 색상이 없다.

닫을 수 있는 태그와 조작형 태그 변형은 마우스 올림 상태에 컴포넌트 토큰을 쓴다. 포커스와 비활성 상태에는 핵심 토큰을 쓴다.

선택 가능한 태그 변형은 핵심 토큰만 쓰며 컴포넌트 토큰을 쓰지 않는다.

| 변형              | 색상      | 상태        | 요소   | 속성             | 색상 토큰                                                         |
| ----------------- | --------- | ----------- | ------ | ---------------- | ----------------------------------------------------------------- |
| 닫을 수 있는 태그 | 모든 색상 | 마우스 올림 | 배경   | background-color | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   |           | 포커스      | 테두리 | border           | `$focus`                                                          |
|                   |           | 비활성      | 글     | text-color       | `$text-disabled`                                                  |
|                   |           |             | 배경   | background-color | `$layer` *                                                        |
|                   | 고대비    | 마우스 올림 | 배경   | background-color | `$background-hover`                                               |
|                   |           | 포커스      | 테두리 | border           | `$focus`                                                          |
|                   |           | 비활성      | 글     | text-color       | `$text-disabled`                                                  |
|                   |           |             | 배경   | background-color | `$layer` *                                                        |
|                   | 테두리형  | 마우스 올림 | 배경   | background-color | `$background-hover`                                               |
|                   |           | 포커스      | 테두리 | border           | `$focus`                                                          |
|                   |           | 비활성      | 글     | text-color       | `$text-disabled`                                                  |
|                   |           |             | 테두리 | border           | `$border-disabled`                                                |
|                   |           |             | 배경   | background-color | `$background-disabled`                                            |
| 조작형 태그       | 모든 색상 | 마우스 올림 | 배경   | background-color | 모든 컴포넌트 [색상 토큰](../../foundations/color/tokens.md) 보기 |
|                   |           | 포커스      | 테두리 | border           | `$focus`                                                          |
|                   |           | 비활성      | 글     | text-color       | `$text-disabled`                                                  |
|                   |           |             | 테두리 | border           | `$border-disabled`                                                |
|                   |           |             | 배경   | background-color | `$layer` *                                                        |
| 선택 가능한 태그  |           | 마우스 올림 | 배경   | background-color | `$layer-hover` *                                                  |
|                   |           | 포커스      | 테두리 | border           | `$focus`                                                          |
|                   |           | 선택됨      | 글     | text-color       | `$text-inverse`                                                   |
|                   |           |             | 배경   | background-color | `$background-inverse`                                             |
|                   |           | 비활성      | 글     | text-color       | `$text-disabled`                                                  |
|                   |           |             | 테두리 | border           | `$border-disabled`                                                |
|                   |           |             | 배경   | background-color | `$layer` *                                                        |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![닫을 수 있는 태그 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-interactive-color-dismissible.png)

_닫을 수 있는 태그 상호작용 색상_

![조작형 태그 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-interactive-color-operational.png)

_조작형 태그 상호작용 색상_

![선택 가능한 태그 상호작용 색상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-interactive-color-selectable.png)

_선택 가능한 태그 상호작용 색상_

<a id="typography"></a>

## 글자

태그 제목은 간결해야 하며 몇 단어로 태그를 설명하거나, 가능하면 20자 미만이어야 한다. 사용자 정의 이름이나 시스템이 생성한 문자열처럼 필요할 때만 태그에 긴 제목을 넣는다.

| 요소 | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰   |
| ---- | ----------------- | ------------- | ----------- |
| 제목 | 12 / 0.75         | Regular / 400 | `$label-01` |

<a id="structure"></a>

## 구조

태그의 고정 높이는 세 가지다. large(32px), medium(24px), small(18px)이다. 하지만 태그의 너비는 제목 길이에 따라 다를 수 있다.

| 요소               | 속성                                     | px / rem   | 간격 토큰     |
| ------------------ | ---------------------------------------- | ---------- | ------------- |
| 태그 컨테이너 (lg) | height                                   | 32 / 2     | –             |
|                    | radius                                   | 16px       | –             |
|                    | padding-left, padding-right              | 12 / 0.75  | `$spacing-04` |
| 태그 아이콘 (lg)   | padding-left (decorative)                | 8 / 0.5    | `$spacing-03` |
|                    | padding-right (decorative)               | 4 / 0.25   | `$spacing-02` |
|                    | padding-left (dismissible)               | 12 / 0.75  | `$spacing-04` |
|                    | padding-right (dismissible)              | 8 / 0.5    | `$spacing-03` |
|                    | icon                                     | 16px       | –             |
| 태그 컨테이너 (md) | height                                   | 24 / 1.5   | –             |
|                    | radius                                   | 16px       | –             |
|                    | padding-left, padding-right              | 8 / 0.5    | `$spacing-03` |
| 태그 아이콘 (md)   | padding-left, padding-right (decorative) | 4 / 0.25   | `$spacing-02` |
|                    | padding-left (dismissible)               | 8 / 0.5    | `$spacing-03` |
|                    | padding-right (dismissible)              | 4 / 0.25   | `$spacing-02` |
|                    | icon                                     | 16px       | –             |
| 태그 컨테이너 (sm) | height                                   | 18 / 1.125 | –             |
|                    | radius                                   | 16px       | –             |
|                    | padding-left, padding-right              | 8 / 0.5    | `$spacing-03` |
| 태그 아이콘 (sm)   | padding-left (dismissible)               | 8 / 0.5    | `$spacing-03` |
|                    | padding-right (dismissible)              | 1 / 0.0625 | –             |
|                    | icon                                     | 16px       | –             |

![읽기 전용 태그의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-structure-read-only.png)

_읽기 전용 태그의 구조·간격 치수 | px / rem_

![닫을 수 있는 태그의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-structure-dismissible.png)

_닫을 수 있는 태그의 구조·간격 치수 | px / rem_

![조작형 태그의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-structure-operational.png)

_조작형 태그의 구조·간격 치수 | px / rem_

![선택 가능한 태그의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-structure-selectable.png)

_선택 가능한 태그의 구조·간격 치수 | px / rem_

![조작형 태그 툴팁의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-structure-operational-tooltip.png)

_조작형 태그 툴팁의 구조·간격 치수 | px / rem_

![조작형 태그 팝오버 스타일의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-structure-operational-popover.png)

_조작형 태그 팝오버 스타일의 구조·간격 치수 | px / rem_

![그룹 안 태그 사이의 권장 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-structure-group.png)

_그룹 안 태그 사이의 권장 구조·간격 치수 | px / rem_

<a id="size"></a>

## 크기

태그 크기는 세 가지다. small, medium, large이다.

| 요소     | 크기        | 높이(px/rem) |
| -------- | ----------- | ------------ |
| 컨테이너 | Small (sm)  | 18 / 1.125   |
|          | Medium (md) | 24 / 1.5     |
|          | Large (lg)  | 32 / 2       |

![태그의 small, medium, large 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-size.png)

_태그의 small, medium, large 크기_

<a id="ai-presence"></a>

## AI 존재 표시

태그 AI 변형의 스타일 수정은 AI 라벨 추가뿐이다. 컴포넌트의 다른 모든 토큰은 AI가 아닌 변형과 같다. AI 라벨의 색은 태그 글 색과 같아야 한다.

AI 스타일 요소에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

| 요소             | 속성          | 값            | 간격 토큰     |
| ---------------- | ------------- | ------------- | ------------- |
| AI 라벨 (인라인) | size          | small         | –             |
|                  | padding-right | 4px / 0.25rem | `$spacing-02` |

![AI 태그의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-style-structure-ai.png)

_AI 태그의 구조·간격 치수 | px / rem_
