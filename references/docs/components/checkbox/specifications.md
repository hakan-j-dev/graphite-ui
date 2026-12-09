# Checkbox — 체크박스 / 사양 (specifications)

- 원문: [checkbox / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

체크박스는 목록에서 선택할 항목이 여러 개일 때 쓴다. 사용자는 항목을 0개, 1개, 또는 몇 개든 선택할 수 있다.

<a id="color"></a>

## 색상

| 요소                | 속성             | 색상 토큰         |
| ------------------- | ---------------- | ----------------- |
| 그룹 라벨           | text color       | `$text-secondary` |
| 체크박스 라벨       | text color       | `$text-primary`   |
| 체크박스:선택 안 됨 | border           | `$icon-primary`   |
|                     | background-color | transparent       |
| 체크박스:선택됨     | background-color | `$icon-primary`   |
|                     | checkmark        | `$icon-inverse`   |
| 도움말 글           | text color       | `$text-secondary` |

![체크박스 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-style-12.png)

_체크박스 상태: 선택 안 됨(위), 선택됨(가운데), 미확정(아래)_

<a id="interactive-states"></a>

### 상호작용 상태

| 상태      | 요소        | 속성       | 색상 토큰          |
| --------- | ----------- | ---------- | ------------------ |
| 포커스    | 체크박스    | border     | `$focus`           |
| 비활성    | 라벨        | text color | `$text-disabled`   |
|           | 체크박스    | border     | `$icon-disabled`   |
|           |             | background | `$icon-disabled`   |
| 읽기 전용 | 라벨        | text color | `$text-primary`    |
|           | 체크박스    | border     | `$icon-disabled`   |
|           |             | inner fill | `$icon-primary`    |
| 오류      | 라벨        | text color | `$text-primary`    |
|           | 체크박스    | border     | `$support-error`   |
|           | 오류 메시지 | text color | `$text-error`      |
|           | 오류 아이콘 | svg        | `$support-error`   |
| 경고      | 라벨        | text color | `$text-primary`    |
|           | 체크박스    | border     | `$icon-primary`    |
|           | 경고 메시지 | text color | `$text-primary`    |
|           | 경고 아이콘 | svg        | `$support-warning` |
|           |             | inner fill | `$black`           |

![체크박스의 포커스, 비활성, 읽기 전용, 오류, 경고 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-style-11.png)

_포커스, 비활성, 읽기 전용, 오류, 경고 상태의 선택 안 됨·선택됨·미확정 체크박스_

<a id="typography"></a>

## 글자

체크박스 라벨과 그룹 라벨은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓴다. 체크박스 라벨과 그룹 라벨은 세 단어를 넘지 않는다.

| 요소          | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ------------- | ----------------- | ------------- | ------------------ |
| 그룹 라벨     | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 체크박스 라벨 | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 도움말 글     | 12 / 0.75         | Regular / 400 | `$helper-text-01`  |
| 오류 메시지   | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 경고 메시지   | 12 / 0.75         | Regular / 400 | `$label-01`        |

<a id="structure"></a>

## 구조

| 요소            | 속성          | px / rem | 간격 토큰     |
| --------------- | ------------- | -------- | ------------- |
| 체크박스        | 높이·너비     | 16px     | –             |
|                 | border        | 1px      | –             |
| 체크박스:포커스 | border        | 2px      | –             |
|                 | border inset  | 1px      | –             |
| 그룹 라벨       | margin-bottom | 8 / 0.5  | `$spacing-03` |
| 체크박스 라벨   | padding-left  | 8 / 0.5  | `$spacing-03` |
| 체크박스 항목   | margin-bottom | 4 / 0.25 | `$spacing-02` |

![체크박스 그룹의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-style-14.png)

_체크박스 그룹의 구조·간격 치수 | px / rem_

![세로·가로 체크박스 그룹의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-style-15.png)

_세로·가로 체크박스 그룹의 구조·간격 치수 | px / rem_

<a id="ai-presence"></a>

## AI 존재 표시

체크박스 AI 변형의 스타일 수정은 AI 라벨 추가뿐이다. 컴포넌트의 다른 모든 토큰은 AI가 아닌 변형과 같다.

AI 스타일 요소에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

| 요소    | 속성 | 토큰 / 크기 |
| ------- | ---- | ----------- |
| AI 라벨 | size | mini        |

![AI 존재 표시가 있는 체크박스의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-style-16.png)

_AI 존재 표시가 있는 체크박스의 구조·간격 치수_
