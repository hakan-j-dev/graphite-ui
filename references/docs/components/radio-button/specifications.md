# Radio button — 라디오 버튼 / 사양 (specifications)

- 원문: [radio-button / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

서로 배타적인 선택지 그룹에서 하나만 고를 수 있을 때 라디오 버튼을 쓴다.

<a id="color"></a>

## 색상

| 요소                     | 속성             | 색상 토큰         |
| ------------------------ | ---------------- | ----------------- |
| 그룹 라벨                | text color       | `$text-secondary` |
| 라디오 버튼 라벨         | text color       | `$text-primary`   |
| 라디오 버튼 (선택 안 됨) | border           | `$icon-primary`   |
|                          | background-color | 투명              |
| 라디오 버튼 (선택됨)     | border           | `$icon-primary`   |
|                          | dot              | `$icon-primary`   |
| 도움말 글                | text color       | `$text-secondary` |

![라디오 버튼 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-style-1.png)

_라디오 버튼 상태: 선택 안 됨(위)과 선택됨(아래)_

<a id="interactive-colors"></a>

### 상호작용 색상

| 상태      | 요소        | 속성       | 색상 토큰          |
| --------- | ----------- | ---------- | ------------------ |
| 포커스    | 라디오 버튼 | border     | `$focus`           |
| 비활성    | 라벨        | text color | `$text-disabled`   |
|           | 라디오 버튼 | border     | `$icon-disabled`   |
|           |             | inner fill | `$icon-disabled`   |
| 읽기 전용 | 라벨        | text color | `$text-primary`    |
|           | 라디오 버튼 | border     | `$icon-disabled`   |
|           |             | inner fill | `$icon-primary`    |
| 오류      | 라벨        | text color | `$text-primary`    |
|           | 라디오 버튼 | border     | `$support-error`   |
|           | 오류 메시지 | text color | `$text-error`      |
|           | 오류 아이콘 | svg        | `$support-error`   |
| 경고      | 라벨        | text color | `$text-primary`    |
|           | 라디오 버튼 | border     | `$icon-primary`    |
|           | 경고 메시지 | text color | `$text-primary`    |
|           | 경고 아이콘 | svg        | `$support-warning` |
|           |             | inner fill | `$black`           |

![라디오 버튼의 상호작용 상태 예시: 포커스, 비활성, 읽기 전용, 오류, 경고](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-style-2.png)

_포커스, 비활성, 읽기 전용, 오류, 경고 상태의 선택된·선택 안 된 라디오 버튼_

<a id="typography"></a>

## 글자

라디오 버튼 라벨은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓴다.

| 요소             | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ---------------- | ----------------- | ------------- | ------------------ |
| 그룹 라벨        | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 라디오 버튼 라벨 | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 도움말 글        | 12 / 0.75         | Regular / 400 | `$helper-text-01`  |
| 오류 메시지      | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 경고 메시지      | 12 / 0.75         | Regular / 400 | `$label-01`        |

<a id="structure"></a>

## 구조

| 요소               | 속성          | px / rem  | 간격 토큰     |
| ------------------ | ------------- | --------- | ------------- |
| 라디오 버튼 아이콘 | height, width | 20 / 1.25 | –             |
|                    | margin-right  | 8 / 0.5   | `$spacing-03` |
| 점                 | height, width | 8 / 0.5   | –             |
|                    | margin-right  | 8 / 0.5   | `$spacing-03` |
| 그룹 라벨          | margin-bottom | 8 / 0.5   | `$spacing-03` |
| 가로 그룹 항목     | margin-left   | 8 / 0.5   | `$spacing-03` |
| 세로 그룹 항목     | margin-bottom | 8 / 0.5   | `$spacing-03` |

![라디오 버튼의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-style-3.png)

_라디오 버튼의 구조·간격 치수 | px | rem_

![라디오 버튼(그룹 포함)의 구조·간격 치수 | px / rem](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-style-4.png)

_라디오 버튼의 구조·간격 치수 | px | rem_

<a id="ai-presence"></a>

## AI 존재 표시

라디오 버튼 AI 변형의 스타일 수정은 AI 라벨 추가뿐이다. 컴포넌트의 다른 모든 토큰은 AI가 아닌 변형과 같다.

AI 스타일 요소에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

| 요소    | 속성 | 토큰 / 크기 |
| ------- | ---- | ----------- |
| AI 라벨 | size | mini        |

![AI 존재 표시가 있는 라디오 버튼의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-style-5.png)

_AI 존재 표시가 있는 라디오 버튼의 구조·간격 치수_
