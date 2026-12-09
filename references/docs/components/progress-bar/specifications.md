# Progress bar — 진행 막대 / 사양 (specifications)

- 원문: [progress-bar / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

진행 막대는 과정의 상태와 소요 시간에 관한 피드백을 주어, 사용자가 진행 상황과 예상 대기 시간을 이해하도록 돕는다.

<a id="color"></a>

## 색상

| 요소            | 속성       | 색상 토큰             |
| --------------- | ---------- | --------------------- |
| 라벨            | text-color | `$text-primary`       |
| 도움말 글       | text-color | `$text-helper`        |
| 도움말 글: 오류 | text-color | `$text-error`         |
| 트랙            | background | `$border-subtle`      |
| 막대: 진행      | background | `$border-interactive` |
| 막대: 성공      | background | `$support-success`    |
| 아이콘: 성공    | fill       | `$support-success`    |
| 막대: 오류      | background | `$support-error`      |
| 아이콘: 오류    | fill       | `$support-error`      |

![진행 막대 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-style-1.png)

_진행 막대 상태_

<a id="typography"></a>

## 글자

| 요소      | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| --------- | ----------------- | ------------- | ------------------ |
| 라벨      | 14px / 0.875rem   | Regular / 400 | `$body-compact-01` |
| 도움말 글 | 12px / 0.75rem    | Regular / 400 | `$helper-text-01`  |

<a id="structure"></a>

## 구조

사용 사례에 따라 진행 막대는 글 정렬 선택지 세 가지를 쓸 수 있다. 기본, 인라인, 들여쓰기다. 진행 막대의 너비는 맥락에 알맞게 맞춤 설정할 수 있다. 진행 막대의 최소 너비는 48px다. 가능하면 최대 여섯 열 이내로 유지한다.

| 요소             | 속성           | px / rem | 간격 토큰     |
| ---------------- | -------------- | -------- | ------------- |
| 라벨 (위쪽 정렬) | padding-bottom | 8 / 0.5  | `$spacing-03` |
| 도움말 글        | padding-top    | 8 / 0.5  | `$spacing-03` |
| 라벨 (왼쪽 정렬) | padding-right  | 16 / 1   | `$spacing-05` |

![진행 막대의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-style-4.png)

_진행 막대의 구조·간격 치수 | px / rem_

![아이콘이 있는 진행 막대의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-style-5.png)

_아이콘이 있는 진행 막대의 구조·간격 치수_

<a id="sizes"></a>

## 크기

진행 막대 높이 크기는 두 가지다. big과 small이다.

| 크기  | 높이 px / rem |
| ----- | ------------- |
| Big   | 8 / 0.5       |
| Small | 4 / 0.25      |

![진행 막대 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-style-6.png)
