# Form — 폼 / 사양 (specifications)

- 원문: [form / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/form/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

폼은 구조화된 화면 안에서 사용자가 데이터를 제공하거나 옵션을 구성하게 하는 관련 입력 제어의 그룹이다.

<a id="color"></a>

## 색상

각 컴포넌트의 글자 세부 사항은 [텍스트 입력](../text-input/guidelines.md), [드롭다운](../dropdown/guidelines.md), [체크박스](../checkbox/guidelines.md), [라디오 버튼](../radio-button/guidelines.md), [토글](../toggle/guidelines.md), [버튼](../button/guidelines.md) 페이지를 참고한다.

![두 가지 색의 폼 필드 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-style-3.png)

_폼 색상 예시_

<a id="typography"></a>

## 글자

폼 제목과 라벨은 문장형 대소문자로 쓰며 첫 단어의 첫 글자만 대문자로 쓴다. 각 컴포넌트의 글자 세부 사항은 [텍스트 입력](../text-input/guidelines.md), [드롭다운](../dropdown/guidelines.md), [체크박스](../checkbox/guidelines.md), [라디오 버튼](../radio-button/guidelines.md), [토글](../toggle/guidelines.md), [버튼](../button/guidelines.md) 페이지를 참고한다.

| 요소        | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ----------- | ----------------- | ------------- | ------------------ |
| 제목        | 28 / 1.75         | Regular / 400 | `$heading-03`      |
| 라벨        | 12 / 0.75         | Regular / 400 | `$label-01`        |
| 필드 글     | 14 / 0.875        | Regular / 400 | `$body-compact-01` |
| 도움말 글   | 12 / 0.75         | Regular / 400 | `$helper-text-01`  |
| 오류 메시지 | 12 / 0.75         | Regular / 400 | `$label-01`        |

<a id="structure"></a>

## 구조

폼은 여러 컴포넌트로 구성된다. 요소의 배치 순서는 유연하며, 기본적으로 요소 사이의 세로 간격은 아래 지침을 따른다. 기본 폼의 세로 간격은 사용 사례나 레이아웃에 따라 기본값보다 작게 조정할 수 있다.

폼은 한 열이나 두 열일 수 있다. 각 열의 너비는 디자인의 콘텐츠와 레이아웃에 따라 다르다. 모바일에서 폼은 한 열만 가질 수 있다.

<a id="recommended-for-default-forms"></a>

### 기본 폼에 권장

| 요소           | 속성          | px / rem | 간격 토큰     |
| -------------- | ------------- | -------- | ------------- |
| 폼 항목        | margin-bottom | 32 / 2   | `$spacing-07` |
| 제목 영역      | margin-bottom | 40 / 2.5 | `$spacing-08` |
| 항목 사이 거터 | –             | 32 / 2   | `$spacing-07` |
| 버튼           | margin-top    | 48 / 3   | `$spacing-09` |

![두 열 폼의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-style-1.png)

_두 열 폼의 구조·간격 치수 | px / rem_

<a id="recommended-for-fluid-forms"></a>

### 유동형 폼에 권장

| 요소           | 속성          | px / rem | 간격 토큰     |
| -------------- | ------------- | -------- | ------------- |
| 폼 항목        | margin-bottom | 0 px     | –             |
| 제목 영역      | margin-bottom | 40 / 2.5 | `$spacing-08` |
| 항목 사이 거터 | –             | 1 px     | –             |
| 버튼           | margin-top    | 48 / 3   | `$spacing-09` |

![한 열 폼의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-style-4.png)

_두 열 유동형 폼의 구조·간격 치수 | px / rem_

<a id="ai-presence"></a>

## AI 존재 표시

다음은 AI 라벨이 있을 때 컴포넌트에 적용하는 고유 스타일이다. 따로 적지 않은 컴포넌트의 다른 모든 토큰은 AI가 아닌 변형과 같다. 폼 안 개별 컴포넌트의 AI 스타일 사양은 각 컴포넌트의 스타일 탭에 있다.

AI 스타일 요소에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

| 요소                   | 속성             | 토큰 / 크기         |
| ---------------------- | ---------------- | ------------------- |
| 폼:배경                | background-color | `$layer` *          |
|                        | box-shadow       | `$ai-drop-shadow`   |
|                        | inner-shadow     | `$ai-inner-shadow`  |
| 선형 그라데이션:배경   | start            | `$ai-aura-start-sm` |
|                        | stop             | `$ai-aura-stop`     |
| 선형 그라데이션:테두리 | top              | `$ai-border-start`  |
|                        | bottom           | `$ai-border-end`    |
| AI 라벨                | size             | large               |

![폼 AI 존재](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-style-presence.png)

_AI 폼의 구조·간격 치수_
