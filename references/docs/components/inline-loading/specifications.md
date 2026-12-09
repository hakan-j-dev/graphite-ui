# Inline loading — 인라인 로딩 / 사양 (specifications)

- 원문: [inline-loading / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/inline-loading/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

인라인 로딩 컴포넌트는 데이터를 처리하고 있고 작업이 진행 중임을 시각적 피드백으로 알린다.

<a id="color"></a>

## 색상

| 클래스                       | 속성   | 색상 토큰             |
| ---------------------------- | ------ | --------------------- |
| `.cds--loading__background`  | stroke | `$border-subtle` *    |
| `.cds--loading__stroke`      | stroke | `$border-interactive` |
| `.cds--inline-loading__text` | color  | `$text-secondary`     |
| `status: finished`           | svg    | `$support-success`    |
| `status: finished`           | svg    | `$support-error`      |

_\* 놓인 층에 따라 값이 바뀌는 문맥 색상 토큰을 나타낸다._

![인라인 로딩 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-states-style.png)

<a id="typography"></a>

## 글자

글은 문장형 대소문자로 쓴다. 구의 첫 단어와 고유 명사만 대문자로 쓴다.

| 요소 | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰          |
| ---- | ----------------- | ------------- | ------------------ |
| 글   | 14 / 0.75         | Regular / 400 | `$body-compact-01` |

<a id="structure"></a>

## 구조

| 클래스    | 속성          | px / rem | 간격 토큰 |
| --------- | ------------- | -------- | --------- |
| 스피너    | width, height | 16 / 1   | –         |
| 체크 표시 | width, height | 16 / 1   | –         |

![인라인 로딩 스피너의 구조 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-style-1.png)

<a id="placement"></a>

### 배치

인라인 로딩 컴포넌트는 사용자 행동이 로딩되는 동안 나타나야 한다. 버튼으로 행동을 실행하면 인라인 로딩 컴포넌트가 그 버튼을 대신해야 한다.

![맥락 속 인라인 로딩 스피너 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-style-3.png)

_small과 large 로딩 스피너의 구조 치수 | px / rem_
