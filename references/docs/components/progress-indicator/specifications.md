# Progress indicator — 진행 표시기 / 사양 (specifications)

- 원문: [progress-indicator / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

진행 표시기는 완료한 단계, 현재 단계, 앞으로의 단계를 보여 주어 선형 다단계 작업을 안내한다.

<a id="color"></a>

## 색상

진행 표시기의 단계는 완료, 현재, 시작 안 함일 수 있다. 다음 표는 각 [상태](guidelines.md#states)에 쓰는 색상 토큰을 설명한다.

| 요소              | 속성             | 색상 토큰             |
| ----------------- | ---------------- | --------------------- |
| 완료 아이콘       | fill             | `$interactive`        |
| 현재 아이콘       | fill             | `$interactive`        |
| 시작 안 함 아이콘 | fill             | `$icon-primary`       |
| 진행 단계 선      | background-color | `$border-interactive` |
| 비진행 단계 선    | background-color | `$border-subtle` *    |
| 라벨              | text color       | `$text-primary`       |
| 도움말 글         | text color       | `$text-secondary`     |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![진행 표시기의 완료, 현재, 앞으로의 단계 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-indicator-style-1.png)

_진행 표시기의 완료, 현재, 앞으로의 단계 예시_

<a id="interactive-states"></a>

### 상호작용 상태

| 요소              | 속성       | 색상 토큰             |
| ----------------- | ---------- | --------------------- |
| 단계: 포커스      | border     | `$focus`              |
| 라벨: 마우스 올림 | text color | `$link-primary-hover` |
| 아이콘: 오류      | fill       | `$support-error`      |
| 아이콘: 비활성    | fill       | `$icon-disabled`      |

![진행 표시기의 포커스, 마우스 올림, 오류, 비활성 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-indicator-style-2.png)

_진행 표시기의 포커스, 마우스 올림, 오류, 비활성 상태 예시_

<a id="typography"></a>

## 글자

라벨은 한두 단어로만 쓰며 라벨마다 전체 16자로 제한한다. 모든 라벨은 문장형 대소문자로 쓴다.

| 요소      | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| --------- | ----------------- | ------------- | ------------------ |
| 라벨      | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 도움말 글 | 12 / 0.75         | Regular / 400 | `$label-01`        |

<a id="structure"></a>

## 구조

모든 아이콘은 [아이콘](../../foundations/icons/README.md) 라이브러리에 있다.

| 요소   | 속성                     | px / rem | 간격 토큰     |
| ------ | ------------------------ | -------- | ------------- |
| 단계   | min-width                | 128 / 8  | –             |
| 아이콘 | height, width            | 16 / 1   | –             |
|        | margin-top, margin-right | 16 / 1   | `$spacing-05` |
| 라벨   | margin-top               | 16 / 1   | `$spacing-05` |

![진행 표시기의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-indicator-style-3.png)

_진행 표시기의 구조·간격 치수 | px / rem_
