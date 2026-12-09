# Tooltip — 툴팁 / 사양 (specifications)

- 원문: [tooltip / specifications](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/specifications)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

툴팁은 마우스 올림이나 포커스 때 추가 정보를 보여 주며, 사용자에게 의미를 분명히 하는 도움 되고 맥락에 맞는 필수가 아닌 안내를 준다.

<a id="color"></a>

## 색상

툴팁에는 두 가지 상태가 있다. 열림과 닫힘이다. 열림 상태는 사용자가 UI 요소에 마우스를 올리거나 포커스를 줄 때이고, 닫힘 상태는 툴팁이 숨겨진 상태다. 기본적으로 툴팁은 숨겨져 있고 비활성이다.

| 요소                  | 속성   | 색상 토큰        |
| --------------------- | ------ | ---------------- |
| 트리거 (다른 UI 요소) | –      | –                |
| 트리거 (정의 라벨)    | border | `$border-strong` |

![아이콘 버튼과 정의 툴팁의 닫힘 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-style-1.png)

_닫힘 상태의 아이콘 버튼과 정의 툴팁 예시_

<a id="interactive-state-color"></a>

### 상호작용 상태 색상

이 색상 표는 UI 요소나 정의 라벨이 실행되어 열림 상태일 때 툴팁에 적용된다.

| 상태                            | 요소        | 속성             | 색상 토큰             |
| ------------------------------- | ----------- | ---------------- | --------------------- |
| 툴팁이 있는 모든 컴포넌트: 열림 | 컨테이너    | background-color | `$background-inverse` |
|                                 | 글          | text-color       | `$text-inverse`       |
| 정의 툴팁: 열림 (마우스 올림)   | 아래 테두리 | border           | `$border-interactive` |
| 정의 툴팁: 열림 (포커스)        | 테두리      | border           | `$focus`              |
|                                 | 아래 테두리 | border           | `$border-interactive` |

![툴팁 열림 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-style-2.png)

_마우스·키보드 상호작용에 따른 열림 상태의 아이콘 버튼과 정의 툴팁 예시_

<a id="typography"></a>

## 글자

툴팁 라벨과 글은 문장형 대소문자로 쓴다.

| 요소    | 글자 크기(px/rem) | 글자 굵기     | 글자 토큰   |
| ------- | ----------------- | ------------- | ----------- |
| 라벨    | 12 / 0.75         | Regular / 400 | `$label-01` |
| 본문 글 | 14 / 0.875        | Regular / 400 | `$body-01`  |

<a id="structure"></a>

## 구조

툴팁 컨테이너의 높이는 콘텐츠에 따라 다르다. 툴팁은 여러 줄 글과 한 줄 글을 모두 고려해 설계했다. 여러 줄 글은 간격을 위해 사방에 16px 안쪽 여백이 있고, 한 줄 글은 보통 몇 단어뿐이고 둘째 줄로 줄바꿈하지 않으므로 더 작다.

| 요소               | 속성                        | px / rem  | 간격 토큰     |
| ------------------ | --------------------------- | --------- | ------------- |
| 컨테이너 (여러 줄) | max-width                   | 288 / 18  | —             |
|                    | padding                     | 16 / 1    | `$spacing-05` |
|                    | margin-top                  | 4 / 0.25  | `$spacing-02` |
| 컨테이너 (한 줄)   | max-width                   | 208 / 13  | —             |
|                    | padding-left, padding-right | 16 / 1    | `$spacing-05` |
|                    | padding-top, padding-bottom | 2 / 0.125 | `$spacing-01` |
|                    | margin-top                  | 4 / 0.25  | `$spacing-02` |
| 꺾쇠               | popover-caret               | 6 / 0.375 | —             |

![툴팁의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-style-3.png)

_여러 줄 글과 한 줄 글의 구조·간격 치수 | px / rem_

<a id="definition-tooltip-structure"></a>

### 정의 툴팁 구조

| 요소     | 속성                        | px / rem     | 간격 토큰     |
| -------- | --------------------------- | ------------ | ------------- |
| 컨테이너 | max-width                   | 176 / 11     | —             |
|          | padding-left, padding-right | 16 / 1       | `$spacing-05` |
|          | padding-top, padding-bottom | 8 / 0.5      | `$spacing-03` |
|          | margin-top                  | 4 / 0.25     | `$spacing-02` |
| 꺾쇠     | popover-caret               | 6 / 0.375    | –             |
| 트리거   | border-bottom               | 1 px, dotted | –             |

![정의 툴팁의 구조·간격 치수](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-style-4.png)

_정의 툴팁의 구조·간격 치수 | px / rem_

<a id="default-placement"></a>

### 기본 배치

툴팁 방향은 기본적으로 자동이다. 툴팁은 열릴 때 브라우저 가장자리를 감지하여 컨테이너가 잘리지 않도록 화면 안에 배치된다. 또는 툴팁에 특정 방향을 지정하여 트리거 항목의 **위**, **오른쪽**, **아래**, **왼쪽**에 둘 수 있다. 툴팁은 페이지 아래쪽에서 최소 16px / 1rem 떨어뜨려 두며, 페이지 밖으로 넘치거나 다른 콘텐츠 뒤에 가려지지 않게 한다. 모바일에서 툴팁은 툴팁 아이콘 아래에만 나타날 수 있다.

![툴팁 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-style-7.png)

_툴팁 배치 예시_
