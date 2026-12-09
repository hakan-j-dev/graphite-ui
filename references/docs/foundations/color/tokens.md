# Color — 색상 / 토큰 (tokens)

- 원문: [color / tokens](https://www.carbondesignsystem.com/building-blocks/foundations/color/tokens)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/color/tokens.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Carbon의 색상 지침은 디지털 제품과 경험 전반에서 일관되고 흥미로우며 접근 가능한 사용자 인터페이스를 만들도록 돕는다.

<a id="core-tokens"></a>

## 핵심 토큰

핵심 토큰은 여러 컴포넌트에서 사용하는 전역 색상이다. 적용되는 일반 UI 요소를 기준으로 이름을 정하고 그룹으로 묶는다.

<a id="background"></a>

### 배경

| 토큰                         | 역할                                                      | White                                         | Gray 10                                       | Gray 90                                       | Gray 100                                      |
| ---------------------------- | --------------------------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `$background`                | 기본 페이지 배경<br />UI 셸의 기본 색상                   | White<br />`#ffffff`                          | Gray 10<br />`#f4f4f4`                        | Gray 90<br />`#262626`                        | Gray 100<br />`#161616`                       |
| `$layer-background-01`       | 기본 페이지 배경<br />문맥에 따른 층 배경에 자동으로 맞춤 | White<br />`#ffffff`                          | Gray 10<br />`#f4f4f4`                        | Gray 90<br />`#262626`                        | Gray 100<br />`#161616`                       |
| `$background-hover`          | `$background`의 호버 색상<br />투명 배경의 호버 색상      | Gray 50, 12%<br />`rgba(141, 141, 141, 0.12)` | Gray 50, 12%<br />`rgba(141, 141, 141, 0.12)` | Gray 50, 16%<br />`rgba(141, 141, 141, 0.16)` | Gray 50, 16%<br />`rgba(141, 141, 141, 0.16)` |
| `$background-active`         | `$background`의 눌림 색상                                 | Gray 50, 50%<br />`rgba(141, 141, 141, 0.5)`  | Gray 50, 50%<br />`rgba(141, 141, 141, 0.5)`  | Gray 50, 40%<br />`rgba(141, 141, 141, 0.4)`  | Gray 50, 40%<br />`rgba(141, 141, 141, 0.4)`  |
| `$background-selected`       | `$background`의 선택 색상                                 | Gray 50, 20%<br />`rgba(141, 141, 141, 0.2)`  | Gray 50, 20%<br />`rgba(141, 141, 141, 0.2)`  | Gray 50, 24%<br />`rgba(141, 141, 141, 0.24)` | Gray 50, 24%<br />`rgba(141, 141, 141, 0.24)` |
| `$background-selected-hover` | `$background-selected`의 호버 색상                        | Gray 50, 32%<br />`rgba(141, 141, 141, 0.32)` | Gray 50, 32%<br />`rgba(141, 141, 141, 0.32)` | Gray 50, 32%<br />`rgba(141, 141, 141, 0.32)` | Gray 50, 32%<br />`rgba(141, 141, 141, 0.32)` |
| `$background-inverse`        | 고대비 배경<br />고대비 요소                              | Gray 80<br />`#393939`                        | Gray 80<br />`#393939`                        | Gray 10<br />`#f4f4f4`                        | Gray 10<br />`#f4f4f4`                        |
| `$background-inverse-hover`  | `$background-inverse`의 호버 색상                         | #474747<br />`#474747`                        | #474747<br />`#474747`                        | #e8e8e8<br />`#e8e8e8`                        | #e8e8e8<br />`#e8e8e8`                        |
| `$background-brand`          | 특징을 강조하는 배경색                                    | Blue 60<br />`#0f62fe`                        | Blue 60<br />`#0f62fe`                        | Blue 60<br />`#0f62fe`                        | Blue 60<br />`#0f62fe`                        |

<a id="layer"></a>

### 층

| 토큰                       | 역할                                                                               | White                   | Gray 10                 | Gray 90                | Gray 100               |
| -------------------------- | ---------------------------------------------------------------------------------- | ----------------------- | ----------------------- | ---------------------- | ---------------------- |
| `$layer-01`                | `$background` 위의 컨테이너 색상<br />보조 페이지 배경                             | Gray 10<br />`#f4f4f4`  | White<br />`#ffffff`    | Gray 80<br />`#393939` | Gray 90<br />`#262626` |
| `$layer-02`                | `$layer-01` 위의 컨테이너 색상                                                     | White<br />`#ffffff`    | Gray 10<br />`#f4f4f4`  | Gray 70<br />`#525252` | Gray 80<br />`#393939` |
| `$layer-03`                | `$layer-02` 위의 컨테이너 색상                                                     | Gray 10<br />`#f4f4f4`  | White<br />`#ffffff`    | Gray 60<br />`#6f6f6f` | Gray 70<br />`#525252` |
| `$layer-background-02`     | `$layer-background-01` 위의 컨테이너 색상<br />문맥에 따른 층 배경에 자동으로 맞춤 | Gray 10<br />`#f4f4f4`  | White<br />`#ffffff`    | Gray 80<br />`#393939` | Gray 90<br />`#262626` |
| `$layer-background-03`     | `$layer-background-02` 위의 컨테이너 색상<br />문맥에 따른 층 배경에 자동으로 맞춤 | White<br />`#ffffff`    | Gray 10<br />`#f4f4f4`  | Gray 70<br />`#525252` | Gray 80<br />`#393939` |
| `$layer-hover-01`          | `$layer-01`의 호버 색상                                                            | #e8e8e8<br />`#e8e8e8`  | #e8e8e8<br />`#e8e8e8`  | #474747<br />`#474747` | #333333<br />`#333333` |
| `$layer-hover-02`          | `$layer-02`의 호버 색상                                                            | #e8e8e8<br />`#e8e8e8`  | #e8e8e8<br />`#e8e8e8`  | #636363<br />`#636363` | #474747<br />`#474747` |
| `$layer-hover-03`          | `$layer-03`의 호버 색상                                                            | #e8e8e8<br />`#e8e8e8`  | #e8e8e8<br />`#e8e8e8`  | #5e5e5e<br />`#5e5e5e` | #636363<br />`#636363` |
| `$layer-active-01`         | `$layer-01`의 눌림 색상                                                            | Gray 30<br />`#c6c6c6`  | Gray 30<br />`#c6c6c6`  | Gray 60<br />`#6f6f6f` | Gray 70<br />`#525252` |
| `$layer-active-02`         | `$layer-02`의 눌림 색상                                                            | Gray 30<br />`#c6c6c6`  | Gray 30<br />`#c6c6c6`  | Gray 50<br />`#8d8d8d` | Gray 60<br />`#6f6f6f` |
| `$layer-active-03`         | `$layer-03`의 눌림 색상                                                            | Gray 30<br />`#c6c6c6`  | Gray 30<br />`#c6c6c6`  | Gray 80<br />`#393939` | Gray 50<br />`#8d8d8d` |
| `$layer-selected-01`       | `$layer-01`의 선택 색상                                                            | Gray 20<br />`#e0e0e0`  | Gray 20<br />`#e0e0e0`  | Gray 70<br />`#525252` | Gray 80<br />`#393939` |
| `$layer-selected-02`       | `$layer-02`의 선택 색상                                                            | Gray 20<br />`#e0e0e0`  | Gray 20<br />`#e0e0e0`  | Gray 60<br />`#6f6f6f` | Gray 70<br />`#525252` |
| `$layer-selected-03`       | `$layer-03`의 선택 색상                                                            | Gray 20<br />`#e0e0e0`  | Gray 20<br />`#e0e0e0`  | Gray 70<br />`#525252` | Gray 60<br />`#6f6f6f` |
| `$layer-selected-hover-01` | `$layer-selected-01`의 호버 색상                                                   | #d1d1d1<br />`#d1d1d1`  | #d1d1d1<br />`#d1d1d1`  | #636363<br />`#636363` | #474747<br />`#474747` |
| `$layer-selected-hover-02` | `$layer-selected-02`의 호버 색상                                                   | #d1d1d1<br />`#d1d1d1`  | #d1d1d1<br />`#d1d1d1`  | #5e5e5e<br />`#5e5e5e` | #636363<br />`#636363` |
| `$layer-selected-hover-03` | `$layer-selected-03`의 호버 색상                                                   | #d1d1d1<br />`#d1d1d1`  | #d1d1d1<br />`#d1d1d1`  | #636363<br />`#636363` | #5e5e5e<br />`#5e5e5e` |
| `$layer-selected-inverse`  | 고대비 요소<br />요소 대비 4.5:1 AA                                                | Gray 100<br />`#161616` | Gray 100<br />`#161616` | Gray 10<br />`#f4f4f4` | Gray 10<br />`#f4f4f4` |
| `$layer-selected-disabled` | 선택된 층의 비활성 색상                                                            | Gray 50<br />`#8d8d8d`  | Gray 50<br />`#8d8d8d`  | Gray 40<br />`#a8a8a8` | Gray 40<br />`#a8a8a8` |

<a id="layer-accent"></a>

### 층 강조

| 토큰                      | 역할                               | White                  | Gray 10                | Gray 90                | Gray 100               |
| ------------------------- | ---------------------------------- | ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| `$layer-accent-01`        | `$layer-01`과 짝을 이루는 3차 배경 | Gray 20<br />`#e0e0e0` | Gray 20<br />`#e0e0e0` | Gray 70<br />`#525252` | Gray 80<br />`#393939` |
| `$layer-accent-02`        | `$layer-02`와 짝을 이루는 3차 배경 | Gray 20<br />`#e0e0e0` | Gray 20<br />`#e0e0e0` | Gray 60<br />`#6f6f6f` | Gray 70<br />`#525252` |
| `$layer-accent-03`        | `$layer-03`과 짝을 이루는 3차 배경 | Gray 20<br />`#e0e0e0` | Gray 20<br />`#e0e0e0` | Gray 50<br />`#8d8d8d` | Gray 60<br />`#6f6f6f` |
| `$layer-accent-hover-01`  | `$layer-accent-01`의 호버 색상     | #d1d1d1<br />`#d1d1d1` | #d1d1d1<br />`#d1d1d1` | #636363<br />`#636363` | #474747<br />`#474747` |
| `$layer-accent-hover-02`  | `$layer-accent-02`의 호버 색상     | #d1d1d1<br />`#d1d1d1` | #d1d1d1<br />`#d1d1d1` | #5e5e5e<br />`#5e5e5e` | #636363<br />`#636363` |
| `$layer-accent-hover-03`  | `$layer-accent-03`의 호버 색상     | #d1d1d1<br />`#d1d1d1` | #d1d1d1<br />`#d1d1d1` | #7a7a7a<br />`#7a7a7a` | #5e5e5e<br />`#5e5e5e` |
| `$layer-accent-active-01` | `$layer-accent-01`의 눌림 색상     | Gray 40<br />`#a8a8a8` | Gray 40<br />`#a8a8a8` | Gray 50<br />`#8d8d8d` | Gray 60<br />`#6f6f6f` |
| `$layer-accent-active-02` | `$layer-accent-02`의 눌림 색상     | Gray 40<br />`#a8a8a8` | Gray 40<br />`#a8a8a8` | Gray 80<br />`#393939` | Gray 50<br />`#8d8d8d` |
| `$layer-accent-active-03` | `$layer-accent-03`의 눌림 색상     | Gray 40<br />`#a8a8a8` | Gray 40<br />`#a8a8a8` | Gray 70<br />`#525252` | Gray 80<br />`#393939` |

<a id="field"></a>

### 입력 배경

| 토큰              | 역할                                        | White                  | Gray 10                | Gray 90                | Gray 100               |
| ----------------- | ------------------------------------------- | ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| `$field-01`       | 기본 입력 필드<br />`$background` 위의 필드 | Gray 10<br />`#f4f4f4` | White<br />`#ffffff`   | Gray 80<br />`#393939` | Gray 90<br />`#262626` |
| `$field-02`       | 보조 입력 필드<br />`$layer-01` 위의 필드   | White<br />`#ffffff`   | Gray 10<br />`#f4f4f4` | Gray 70<br />`#525252` | Gray 80<br />`#393939` |
| `$field-03`       | 3차 입력 필드<br />`$layer-02` 위의 필드    | Gray 10<br />`#f4f4f4` | White<br />`#ffffff`   | Gray 60<br />`#6f6f6f` | Gray 70<br />`#525252` |
| `$field-hover-01` | `$field-01`의 호버 색상                     | #e8e8e8<br />`#e8e8e8` | #e8e8e8<br />`#e8e8e8` | #474747<br />`#474747` | #333333<br />`#333333` |
| `$field-hover-02` | `$field-02`의 호버 색상                     | #e8e8e8<br />`#e8e8e8` | #e8e8e8<br />`#e8e8e8` | #636363<br />`#636363` | #474747<br />`#474747` |
| `$field-hover-03` | `$field-03`의 호버 색상                     | #e8e8e8<br />`#e8e8e8` | #e8e8e8<br />`#e8e8e8` | #5e5e5e<br />`#5e5e5e` | #636363<br />`#636363` |

<a id="border"></a>

### 테두리

| 토큰                         | 역할                                                                                    | White                   | Gray 10                 | Gray 90                                      | Gray 100                                     |
| ---------------------------- | --------------------------------------------------------------------------------------- | ----------------------- | ----------------------- | -------------------------------------------- | -------------------------------------------- |
| `$border-interactive`        | 대비 3:1 AA<br />선택된 테두리<br />눌린 테두리                                         | Blue 60<br />`#0f62fe`  | Blue 60<br />`#0f62fe`  | Blue 50<br />`#4589ff`                       | Blue 50<br />`#4589ff`                       |
| `$border-subtle-00`          | `$background`와 짝을 이루는 약한 테두리                                                 | Gray 20<br />`#e0e0e0`  | Gray 30<br />`#c6c6c6`  | Gray 70<br />`#525252`                       | Gray 80<br />`#393939`                       |
| `$border-subtle-01`          | `$layer-01`과 짝을 이루는 약한 테두리                                                   | Gray 30<br />`#c6c6c6`  | Gray 20<br />`#e0e0e0`  | Gray 60<br />`#6f6f6f`                       | Gray 70<br />`#525252`                       |
| `$border-subtle-02`          | `$layer-02`와 짝을 이루는 약한 테두리                                                   | Gray 20<br />`#e0e0e0`  | Gray 30<br />`#c6c6c6`  | Gray 50<br />`#8d8d8d`                       | Gray 60<br />`#6f6f6f`                       |
| `$border-subtle-03`          | `$layer-03`과 짝을 이루는 약한 테두리                                                   | Gray 30<br />`#c6c6c6`  | Gray 20<br />`#e0e0e0`  | Gray 50<br />`#8d8d8d`                       | Gray 60<br />`#6f6f6f`                       |
| `$border-subtle-selected-01` | `$border-subtle-01`의 선택 색상                                                         | Gray 30<br />`#c6c6c6`  | Gray 30<br />`#c6c6c6`  | Gray 50<br />`#8d8d8d`                       | Gray 60<br />`#6f6f6f`                       |
| `$border-subtle-selected-02` | `$border-subtle-02`의 선택 색상                                                         | Gray 30<br />`#c6c6c6`  | Gray 30<br />`#c6c6c6`  | Gray 40<br />`#a8a8a8`                       | Gray 50<br />`#8d8d8d`                       |
| `$border-subtle-selected-03` | `$border-subtle-03`의 선택 색상                                                         | Gray 30<br />`#c6c6c6`  | Gray 30<br />`#c6c6c6`  | Gray 40<br />`#a8a8a8`                       | Gray 50<br />`#8d8d8d`                       |
| `$border-strong-01`          | 중간 대비 테두리<br />`$field-01`과 짝을 이루는 아래쪽 테두리<br />비텍스트 대비 3:1 AA | Gray 50<br />`#8d8d8d`  | Gray 50<br />`#8d8d8d`  | Gray 50<br />`#8d8d8d`                       | Gray 60<br />`#6f6f6f`                       |
| `$border-strong-02`          | 중간 대비 테두리<br />`$field-02`와 짝을 이루는 아래쪽 테두리<br />비텍스트 대비 3:1 AA | Gray 50<br />`#8d8d8d`  | Gray 50<br />`#8d8d8d`  | Gray 40<br />`#a8a8a8`                       | Gray 50<br />`#8d8d8d`                       |
| `$border-strong-03`          | 중간 대비 테두리<br />`$field-03`과 짝을 이루는 아래쪽 테두리<br />비텍스트 대비 3:1 AA | Gray 50<br />`#8d8d8d`  | Gray 50<br />`#8d8d8d`  | Gray 30<br />`#c6c6c6`                       | Gray 40<br />`#a8a8a8`                       |
| `$border-tile-01`            | `$layer-01`과 짝을 이루는 조작 가능한 타일 표시                                         | Gray 30<br />`#c6c6c6`  | Gray 40<br />`#a8a8a8`  | Gray 60<br />`#6f6f6f`                       | Gray 70<br />`#525252`                       |
| `$border-tile-02`            | `$layer-02`와 짝을 이루는 조작 가능한 타일 표시                                         | Gray 40<br />`#a8a8a8`  | Gray 30<br />`#c6c6c6`  | Gray 50<br />`#8d8d8d`                       | Gray 60<br />`#6f6f6f`                       |
| `$border-tile-03`            | `$layer-03`과 짝을 이루는 조작 가능한 타일 표시                                         | Gray 30<br />`#c6c6c6`  | Gray 40<br />`#a8a8a8`  | Gray 40<br />`#a8a8a8`                       | Gray 50<br />`#8d8d8d`                       |
| `$border-inverse`            | 고대비 테두리<br />비텍스트 대비 4.5:1 AA                                               | Gray 100<br />`#161616` | Gray 100<br />`#161616` | Gray 10<br />`#f4f4f4`                       | Gray 10<br />`#f4f4f4`                       |
| `$border-disabled`           | 비활성 테두리 색상: border-subtle 계열 제외                                             | Gray 30<br />`#c6c6c6`  | Gray 30<br />`#c6c6c6`  | Gray 50, 50%<br />`rgba(141, 141, 141, 0.5)` | Gray 50, 50%<br />`rgba(141, 141, 141, 0.5)` |

<a id="text"></a>

### 글자

| 토큰                      | 역할                                                                  | White                                       | Gray 10                                     | Gray 90                                       | Gray 100                                      |
| ------------------------- | --------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `$text-primary`           | 주요 글자<br />본문<br />제목<br />`$text-secondary`의 글자 호버 색상 | Gray 100<br />`#161616`                     | Gray 100<br />`#161616`                     | Gray 10<br />`#f4f4f4`                        | Gray 10<br />`#f4f4f4`                        |
| `$text-secondary`         | 보조 글자<br />입력 라벨                                              | Gray 70<br />`#525252`                      | Gray 70<br />`#525252`                      | Gray 30<br />`#c6c6c6`                        | Gray 30<br />`#c6c6c6`                        |
| `$text-placeholder`       | 자리표시자 글자                                                       | Gray 100, 40%<br />`rgba(22, 22, 22, 0.4)`  | Gray 100, 40%<br />`rgba(22, 22, 22, 0.4)`  | Gray 10, 40%<br />`rgba(244, 244, 244, 0.4)`  | Gray 10, 40%<br />`rgba(244, 244, 244, 0.4)`  |
| `$text-on-color`          | 상호작용 색상 위의 글자<br />버튼 색상 위의 글자                      | White<br />`#ffffff`                        | White<br />`#ffffff`                        | White<br />`#ffffff`                          | White<br />`#ffffff`                          |
| `$text-on-color-disabled` | `$text-on-color`의 비활성 색상                                        | Gray 50<br />`#8d8d8d`                      | Gray 50<br />`#8d8d8d`                      | White, 25%<br />`rgba(255, 255, 255, 0.25)`   | White, 25%<br />`rgba(255, 255, 255, 0.25)`   |
| `$text-helper`            | 3차 글자<br />도움말                                                  | Gray 60<br />`#6f6f6f`                      | Gray 60<br />`#6f6f6f`                      | Gray 30<br />`#c6c6c6`                        | Gray 40<br />`#a8a8a8`                        |
| `$text-error`             | 오류 메시지 글자                                                      | Red 60<br />`#da1e28`                       | Red 60<br />`#da1e28`                       | Red 30<br />`#ffb3b8`                         | Red 40<br />`#ff8389`                         |
| `$text-inverse`           | 반전 글자색                                                           | White<br />`#ffffff`                        | White<br />`#ffffff`                        | Gray 100<br />`#161616`                       | Gray 100<br />`#161616`                       |
| `$text-disabled`          | 비활성 글자색                                                         | Gray 100, 25%<br />`rgba(22, 22, 22, 0.25)` | Gray 100, 25%<br />`rgba(22, 22, 22, 0.25)` | Gray 10, 25%<br />`rgba(244, 244, 244, 0.25)` | Gray 10, 25%<br />`rgba(244, 244, 244, 0.25)` |

<a id="link"></a>

### 링크

| 토큰                    | 역할                                             | White                    | Gray 10                  | Gray 90                  | Gray 100                 |
| ----------------------- | ------------------------------------------------ | ------------------------ | ------------------------ | ------------------------ | ------------------------ |
| `$link-primary`         | 주요 링크                                        | Blue 60<br />`#0f62fe`   | Blue 60<br />`#0f62fe`   | Blue 40<br />`#78a9ff`   | Blue 40<br />`#78a9ff`   |
| `$link-primary-hover`   | `$link-primary`의 호버 색상                      | Blue 70<br />`#0043ce`   | Blue 70<br />`#0043ce`   | Blue 30<br />`#a6c8ff`   | Blue 30<br />`#a6c8ff`   |
| `$link-secondary`       | 대비가 낮은 배경의 보조 링크 색상                | Blue 70<br />`#0043ce`   | Blue 70<br />`#0043ce`   | Blue 30<br />`#a6c8ff`   | Blue 30<br />`#a6c8ff`   |
| `$link-inverse`         | `$background-inverse` 배경 위의 링크             | Blue 40<br />`#78a9ff`   | Blue 40<br />`#78a9ff`   | Blue 60<br />`#0f62fe`   | Blue 60<br />`#0f62fe`   |
| `$link-inverse-hover`   | `$background-inverse` 배경 위 링크의 호버 색상   | Blue 30<br />`#a6c8ff`   | Blue 30<br />`#a6c8ff`   | Blue 70<br />`#0043ce`   | Blue 70<br />`#0043ce`   |
| `$link-inverse-active`  | `$background-inverse` 배경 위 링크의 눌림 색상   | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   | Gray 100<br />`#161616`  | Gray 100<br />`#161616`  |
| `$link-inverse-visited` | `$background-inverse` 배경 위 방문한 링크의 색상 | Purple 40<br />`#be95ff` | Purple 40<br />`#be95ff` | Purple 60<br />`#8a3ffc` | Purple 60<br />`#8a3ffc` |
| `$link-visited`         | 방문한 링크의 색상                               | Purple 60<br />`#8a3ffc` | Purple 60<br />`#8a3ffc` | Purple 40<br />`#be95ff` | Purple 40<br />`#be95ff` |

<a id="syntax"></a>

### 구문

| 토큰                             | 역할                 | White                       | Gray 10                     | Gray 90                  | Gray 100                 |
| -------------------------------- | -------------------- | --------------------------- | --------------------------- | ------------------------ | ------------------------ |
| `$syntax-comment`                | 기본 주석 글자       | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 40<br />`#42be65`  | Green 40<br />`#42be65`  |
| `$syntax-line-comment`           | 한 줄 주석           | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 40<br />`#42be65`  | Green 40<br />`#42be65`  |
| `$syntax-block-comment`          | 블록 주석            | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 40<br />`#42be65`  | Green 40<br />`#42be65`  |
| `$syntax-doc-comment`            | 문서화 주석          | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 40<br />`#42be65`  | Green 40<br />`#42be65`  |
| `$syntax-doc-string`             | 독스트링             | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-keyword`                | 키워드               | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 50<br />`#4589ff`   | Blue 50<br />`#4589ff`   |
| `$syntax-operator-keyword`       | 연산자 키워드        | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 50<br />`#4589ff`   | Blue 50<br />`#4589ff`   |
| `$syntax-control-keyword`        | 제어 흐름 키워드     | Purple 70<br />`#6929c4`    | Purple 70<br />`#6929c4`    | Purple 40<br />`#be95ff` | Purple 40<br />`#be95ff` |
| `$syntax-definition-keyword`     | 정의 키워드          | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-module-keyword`         | 모듈·가져오기 키워드 | Purple 70<br />`#6929c4`    | Purple 70<br />`#6929c4`    | Purple 40<br />`#be95ff` | Purple 40<br />`#be95ff` |
| `$syntax-variable`               | 변수                 | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 30<br />`#a6c8ff`   | Blue 30<br />`#a6c8ff`   |
| `$syntax-name`                   | 이름                 | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 30<br />`#a6c8ff`   | Blue 30<br />`#a6c8ff`   |
| `$syntax-variable-name`          | 변수 이름            | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 30<br />`#a6c8ff`   | Blue 30<br />`#a6c8ff`   |
| `$syntax-label-name`             | 라벨 이름            | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 30<br />`#a6c8ff`   | Blue 30<br />`#a6c8ff`   |
| `$syntax-attribute`              | 속성                 | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-attribute-name`         | 속성 이름            | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-property-name`          | 프로퍼티 이름        | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-tag`                    | 태그 구분 기호       | Teal 60<br />`#007d79`      | Teal 60<br />`#007d79`      | Teal 30<br />`#3ddbd9`   | Teal 30<br />`#3ddbd9`   |
| `$syntax-tag-name`               | 태그 이름            | Teal 60<br />`#007d79`      | Teal 60<br />`#007d79`      | Teal 30<br />`#3ddbd9`   | Teal 30<br />`#3ddbd9`   |
| `$syntax-type`                   | 유형                 | Teal 60<br />`#007d79`      | Teal 60<br />`#007d79`      | Teal 30<br />`#3ddbd9`   | Teal 30<br />`#3ddbd9`   |
| `$syntax-type-name`              | 타입 이름            | Teal 60<br />`#007d79`      | Teal 60<br />`#007d79`      | Teal 30<br />`#3ddbd9`   | Teal 30<br />`#3ddbd9`   |
| `$syntax-class-name`             | 클래스 이름          | Teal 60<br />`#007d79`      | Teal 60<br />`#007d79`      | Teal 30<br />`#3ddbd9`   | Teal 30<br />`#3ddbd9`   |
| `$syntax-namespace`              | 이름 공간            | Teal 60<br />`#007d79`      | Teal 60<br />`#007d79`      | Teal 30<br />`#3ddbd9`   | Teal 30<br />`#3ddbd9`   |
| `$syntax-macro-name`             | 매크로 이름          | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-atom`                   | 원자 리터럴          | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-literal`                | 리터럴               | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-bool`                   | 불리언               | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-null`                   | `null` / `undefined` | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-self`                   | `self` / `this`      | Teal 60<br />`#007d79`      | Teal 60<br />`#007d79`      | Teal 30<br />`#3ddbd9`   | Teal 30<br />`#3ddbd9`   |
| `$syntax-number`                 | 숫자                 | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 30<br />`#6fdc8c`  | Green 30<br />`#6fdc8c`  |
| `$syntax-integer`                | 정수                 | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 30<br />`#6fdc8c`  | Green 30<br />`#6fdc8c`  |
| `$syntax-float`                  | 부동소수점 수        | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 30<br />`#6fdc8c`  | Green 30<br />`#6fdc8c`  |
| `$syntax-unit`                   | 단위                 | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 30<br />`#6fdc8c`  | Green 30<br />`#6fdc8c`  |
| `$syntax-string`                 | 문자열               | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-character`              | 문자                 | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-attribute-value`        | 속성 값              | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-special-string`         | 특수 문자열          | Purple 60<br />`#8a3ffc`    | Purple 60<br />`#8a3ffc`    | Purple 40<br />`#be95ff` | Purple 40<br />`#be95ff` |
| `$syntax-regexp`                 | 정규 표현식          | Purple 70<br />`#6929c4`    | Purple 70<br />`#6929c4`    | Purple 40<br />`#be95ff` | Purple 40<br />`#be95ff` |
| `$syntax-escape`                 | 이스케이프 시퀀스    | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-url`                    | URL 리터럴           | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-color`                  | 색상 리터럴          | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-operator`               | 연산자               | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-deref-operator`         | 역참조 연산자        | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-arithmetic-operator`    | 산술 연산자          | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-logic-operator`         | 논리 연산자          | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-bitwise-operator`       | 비트 연산자          | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-compare-operator`       | 비교 연산자          | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-update-operator`        | 갱신 연산자          | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-definition-operator`    | 정의 연산자          | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-type-operator`          | 타입 연산자          | Teal 60<br />`#007d79`      | Teal 60<br />`#007d79`      | Teal 30<br />`#3ddbd9`   | Teal 30<br />`#3ddbd9`   |
| `$syntax-control-operator`       | 제어 연산자          | Purple 70<br />`#6929c4`    | Purple 70<br />`#6929c4`    | Purple 40<br />`#be95ff` | Purple 40<br />`#be95ff` |
| `$syntax-modifier`               | 수식어               | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 50<br />`#4589ff`   | Blue 50<br />`#4589ff`   |
| `$syntax-punctuation`            | 문장부호             | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-separator`              | 구분 기호            | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-bracket`                | 괄호                 | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-angle-bracket`          | 꺾쇠괄호             | Cool Gray 60<br />`#697077` | Cool Gray 60<br />`#697077` | Gray 50<br />`#8d8d8d`   | Gray 50<br />`#8d8d8d`   |
| `$syntax-square-bracket`         | 대괄호               | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-paren`                  | 소괄호               | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-brace`                  | 중괄호               | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-content`                | 콘텐츠               | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-list`                   | 목록                 | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-emphasis`               | 강조                 | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-strong`                 | 강한 강조            | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-monospace`              | 고정폭 글자          | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-strikethrough`          | 취소선               | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-heading`                | 제목                 | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-heading-1`              | 제목 1               | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-heading-2`              | 제목 2               | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-heading-3`              | 제목 3               | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-heading-4`              | 제목 4               | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-heading-5`              | 제목 5               | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-heading-6`              | 제목 6               | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-content-separator`      | 콘텐츠 구분선        | Cool Gray 80<br />`#343a3f` | Cool Gray 80<br />`#343a3f` | Gray 20<br />`#e0e0e0`   | Gray 20<br />`#e0e0e0`   |
| `$syntax-quote`                  | 인용                 | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 40<br />`#42be65`  | Green 40<br />`#42be65`  |
| `$syntax-link`                   | 링크                 | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 50<br />`#4589ff`   | Blue 50<br />`#4589ff`   |
| `$syntax-invalid`                | 유효하지 않음        | Red 60<br />`#da1e28`       | Red 60<br />`#da1e28`       | Red 50<br />`#fa4d56`    | Red 50<br />`#fa4d56`    |
| `$syntax-meta`                   | 메타 정보            | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 40<br />`#42be65`  | Green 40<br />`#42be65`  |
| `$syntax-document-meta`          | 문서 메타 정보       | Green 60<br />`#198038`     | Green 60<br />`#198038`     | Green 40<br />`#42be65`  | Green 40<br />`#42be65`  |
| `$syntax-annotation`             | 주석 표기            | Teal 60<br />`#007d79`      | Teal 60<br />`#007d79`      | Teal 40<br />`#08bdba`   | Teal 40<br />`#08bdba`   |
| `$syntax-processing-instruction` | 처리 명령            | Gray 100<br />`#161616`     | Gray 100<br />`#161616`     | Gray 10<br />`#f4f4f4`   | Gray 10<br />`#f4f4f4`   |
| `$syntax-definition`             | 정의                 | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      | Cyan 40<br />`#33b1ff`   | Cyan 40<br />`#33b1ff`   |
| `$syntax-constant`               | 상수                 | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 50<br />`#4589ff`   | Blue 50<br />`#4589ff`   |
| `$syntax-function`               | 함수                 | Yellow 60<br />`#8e6a00`    | Yellow 60<br />`#8e6a00`    | Yellow 30<br />`#f1c21b` | Yellow 30<br />`#f1c21b` |
| `$syntax-standard`               | 표준                 | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 50<br />`#4589ff`   | Blue 50<br />`#4589ff`   |
| `$syntax-local`                  | 로컬                 | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 30<br />`#a6c8ff`   | Blue 30<br />`#a6c8ff`   |
| `$syntax-special`                | 특수                 | Blue 60<br />`#0f62fe`      | Blue 60<br />`#0f62fe`      | Blue 50<br />`#4589ff`   | Blue 50<br />`#4589ff`   |

<a id="icon"></a>

### 아이콘

| 토큰                      | 역할                                                           | White                                       | Gray 10                                     | Gray 90                                       | Gray 100                                      |
| ------------------------- | -------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `$icon-primary`           | 주요 아이콘                                                    | Gray 100<br />`#161616`                     | Gray 100<br />`#161616`                     | Gray 10<br />`#f4f4f4`                        | Gray 10<br />`#f4f4f4`                        |
| `$icon-secondary`         | 보조 아이콘                                                    | Gray 70<br />`#525252`                      | Gray 70<br />`#525252`                      | Gray 30<br />`#c6c6c6`                        | Gray 30<br />`#c6c6c6`                        |
| `$icon-on-color`          | 상호작용 색상 위의 아이콘<br />층 색상이 아닌 배경 위의 아이콘 | White<br />`#ffffff`                        | White<br />`#ffffff`                        | White<br />`#ffffff`                          | White<br />`#ffffff`                          |
| `$icon-on-color-disabled` | `$icon-on-color`의 비활성 색상                                 | Gray 50<br />`#8d8d8d`                      | Gray 50<br />`#8d8d8d`                      | White, 25%<br />`rgba(255, 255, 255, 0.25)`   | White, 25%<br />`rgba(255, 255, 255, 0.25)`   |
| `$icon-interactive`       | 조작 가능함을 나타내는 아이콘                                  | Blue 60<br />`#0f62fe`                      | Blue 60<br />`#0f62fe`                      | White<br />`#ffffff`                          | White<br />`#ffffff`                          |
| `$icon-inverse`           | 반전 아이콘 색상                                               | White<br />`#ffffff`                        | White<br />`#ffffff`                        | Gray 100<br />`#161616`                       | Gray 100<br />`#161616`                       |
| `$icon-disabled`          | 비활성 아이콘 색상                                             | Gray 100, 25%<br />`rgba(22, 22, 22, 0.25)` | Gray 100, 25%<br />`rgba(22, 22, 22, 0.25)` | Gray 10, 25%<br />`rgba(244, 244, 244, 0.25)` | Gray 10, 25%<br />`rgba(244, 244, 244, 0.25)` |

<a id="support"></a>

### 상태 표시(Support)

| 토큰                         | 역할                          | White                    | Gray 10                  | Gray 90                  | Gray 100                 |
| ---------------------------- | ----------------------------- | ------------------------ | ------------------------ | ------------------------ | ------------------------ |
| `$support-error`             | 오류<br />유효하지 않은 상태  | Red 60<br />`#da1e28`    | Red 60<br />`#da1e28`    | Red 40<br />`#ff8389`    | Red 50<br />`#fa4d56`    |
| `$support-success`           | 성공<br />켜짐                | Green 50<br />`#24a148`  | Green 50<br />`#24a148`  | Green 40<br />`#42be65`  | Green 40<br />`#42be65`  |
| `$support-warning`           | 경고                          | Yellow 30<br />`#f1c21b` | Yellow 30<br />`#f1c21b` | Yellow 30<br />`#f1c21b` | Yellow 30<br />`#f1c21b` |
| `$support-info`              | 정보                          | Blue 70<br />`#0043ce`   | Blue 70<br />`#0043ce`   | Blue 50<br />`#4589ff`   | Blue 50<br />`#4589ff`   |
| `$support-error-inverse`     | 고대비를 사용하는 경우의 오류 | Red 50<br />`#fa4d56`    | Red 50<br />`#fa4d56`    | Red 60<br />`#da1e28`    | Red 60<br />`#da1e28`    |
| `$support-success-inverse`   | 고대비를 사용하는 경우의 성공 | Green 40<br />`#42be65`  | Green 40<br />`#42be65`  | Green 50<br />`#24a148`  | Green 50<br />`#24a148`  |
| `$support-warning-inverse`   | 고대비를 사용하는 경우의 경고 | Yellow 30<br />`#f1c21b` | Yellow 30<br />`#f1c21b` | Yellow 30<br />`#f1c21b` | Yellow 30<br />`#f1c21b` |
| `$support-info-inverse`      | 고대비를 사용하는 경우의 정보 | Blue 50<br />`#4589ff`   | Blue 50<br />`#4589ff`   | Blue 70<br />`#0043ce`   | Blue 70<br />`#0043ce`   |
| `$support-caution-minor`     | 가벼운 주의 상태              | Yellow 30<br />`#f1c21b` | Yellow 30<br />`#f1c21b` | Yellow 30<br />`#f1c21b` | Yellow 30<br />`#f1c21b` |
| `$support-caution-major`     | 심각한 주의 상태              | Orange 40<br />`#ff832b` | Orange 40<br />`#ff832b` | Orange 40<br />`#ff832b` | Orange 40<br />`#ff832b` |
| `$support-caution-undefined` | 정의되지 않은 상태            | Purple 60<br />`#8a3ffc` | Purple 60<br />`#8a3ffc` | Purple 50<br />`#a56eff` | Purple 50<br />`#a56eff` |

<a id="focus"></a>

### 포커스

| 토큰             | 역할                               | White                  | Gray 10                | Gray 90                 | Gray 100                |
| ---------------- | ---------------------------------- | ---------------------- | ---------------------- | ----------------------- | ----------------------- |
| `$focus`         | 포커스 테두리<br />포커스 밑줄     | Blue 60<br />`#0f62fe` | Blue 60<br />`#0f62fe` | White<br />`#ffffff`    | White<br />`#ffffff`    |
| `$focus-inset`   | `$focus`와 짝을 이루는 대비 테두리 | White<br />`#ffffff`   | White<br />`#ffffff`   | Gray 100<br />`#161616` | Gray 100<br />`#161616` |
| `$focus-inverse` | 고대비를 사용하는 경우의 포커스    | White<br />`#ffffff`   | White<br />`#ffffff`   | Blue 60<br />`#0f62fe`  | Blue 60<br />`#0f62fe`  |

<a id="miscellaneous"></a>

### 기타

| 토큰                   | 역할                                                         | White                                    | Gray 10                                  | Gray 90                                  | Gray 100                                 |
| ---------------------- | ------------------------------------------------------------ | ---------------------------------------- | ---------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| `$interactive`         | 대비 3:1 AA<br />선택된 요소<br />눌린 요소<br />강조 아이콘 | Blue 60<br />`#0f62fe`                   | Blue 60<br />`#0f62fe`                   | Blue 50<br />`#4589ff`                   | Blue 50<br />`#4589ff`                   |
| `$highlight`           | 강조 색상                                                    | Blue 20<br />`#d0e2ff`                   | Blue 20<br />`#d0e2ff`                   | Blue 80<br />`#002d9c`                   | Blue 90<br />`#001d6c`                   |
| `$toggle-off`          | 꺼짐 배경<br />대비 3:1 AA                                   | Gray 50<br />`#8d8d8d`                   | Gray 50<br />`#8d8d8d`                   | Gray 50<br />`#8d8d8d`                   | Gray 60<br />`#6f6f6f`                   |
| `$overlay`             | 배경 오버레이                                                | Black 100, 60%<br />`rgba(0, 0, 0, 0.6)` | Black 100, 60%<br />`rgba(0, 0, 0, 0.6)` | Black 100, 60%<br />`rgba(0, 0, 0, 0.6)` | Black 100, 60%<br />`rgba(0, 0, 0, 0.6)` |
| `$skeleton-element`    | 글자와 UI 요소의 스켈레톤 색상                               | Gray 30<br />`#c6c6c6`                   | Gray 30<br />`#c6c6c6`                   | Gray 70<br />`#525252`                   | Gray 80<br />`#393939`                   |
| `$skeleton-background` | 컨테이너의 스켈레톤 색상                                     | #e8e8e8<br />`#e8e8e8`                   | #e8e8e8<br />`#e8e8e8`                   | #333333<br />`#333333`                   | #292929<br />`#292929`                   |

<a id="component-tokens"></a>

## 컴포넌트 토큰

일부 컴포넌트에는 컴포넌트 토큰이라는 전용 색상 토큰이 있다. 특정 컴포넌트에 연결된 속성을 나타낸다. 핵심 토큰처럼 전역으로 사용하지 않으며, 해당 컴포넌트 이외의 용도로 사용해서는 안 된다. 사용 방법은 [개발자 문서](https://github.com/carbon-design-system/carbon/blob/main/packages/styles/docs/sass.md#component-tokens)를 참고한다.

<a id="button"></a>

### 버튼

| 토큰                       | 역할                                                                  | White                  | Gray 10                | Gray 90                                      | Gray 100                                     |
| -------------------------- | --------------------------------------------------------------------- | ---------------------- | ---------------------- | -------------------------------------------- | -------------------------------------------- |
| `$button-primary`          | 주요 버튼 색상                                                        | Blue 60<br />`#0f62fe` | Blue 60<br />`#0f62fe` | Blue 60<br />`#0f62fe`                       | Blue 60<br />`#0f62fe`                       |
| `$button-primary-hover`    | `$button-primary`의 호버 색상                                         | #0050e6<br />`#0050e6` | #0050e6<br />`#0050e6` | #0050e6<br />`#0050e6`                       | #0050e6<br />`#0050e6`                       |
| `$button-primary-active`   | `$button-primary`의 눌림 색상                                         | Blue 80<br />`#002d9c` | Blue 80<br />`#002d9c` | Blue 80<br />`#002d9c`                       | Blue 80<br />`#002d9c`                       |
| `$button-secondary`        | 보조 버튼 색상                                                        | Gray 80<br />`#393939` | Gray 80<br />`#393939` | Gray 60<br />`#6f6f6f`                       | Gray 60<br />`#6f6f6f`                       |
| `$button-secondary-hover`  | `$button-secondary`의 호버 색상                                       | #474747<br />`#474747` | #474747<br />`#474747` | #5e5e5e<br />`#5e5e5e`                       | #5e5e5e<br />`#5e5e5e`                       |
| `$button-secondary-active` | `$button-secondary`의 눌림 색상                                       | Gray 60<br />`#6f6f6f` | Gray 60<br />`#6f6f6f` | Gray 80<br />`#393939`                       | Gray 80<br />`#393939`                       |
| `$button-tertiary`         | 3차 버튼 색상<br />글자 대비 4.5:1 AA                                 | Blue 60<br />`#0f62fe` | Blue 60<br />`#0f62fe` | White<br />`#ffffff`                         | White<br />`#ffffff`                         |
| `$button-tertiary-hover`   | `$button-tertiary`의 호버 색상                                        | #0050e6<br />`#0050e6` | #0050e6<br />`#0050e6` | Gray 10<br />`#f4f4f4`                       | Gray 10<br />`#f4f4f4`                       |
| `$button-tertiary-active`  | `$button-tertiary`의 눌림 색상                                        | Blue 80<br />`#002d9c` | Blue 80<br />`#002d9c` | Gray 30<br />`#c6c6c6`                       | Gray 30<br />`#c6c6c6`                       |
| `$button-danger-primary`   | 주요 위험 버튼 색상<br />비텍스트 대비 3:1 AA                         | Red 60<br />`#da1e28`  | Red 60<br />`#da1e28`  | Red 60<br />`#da1e28`                        | Red 60<br />`#da1e28`                        |
| `$button-danger-secondary` | 3차 위험 버튼 색상<br />고스트 위험 버튼 색상<br />글자 대비 4.5:1 AA | Red 60<br />`#da1e28`  | Red 60<br />`#da1e28`  | Red 40<br />`#ff8389`                        | Red 50<br />`#fa4d56`                        |
| `$button-danger-hover`     | `$danger-primary`의 호버 색상<br />`$danger-secondary`의 호버 색상    | #b81921<br />`#b81921` | #b81921<br />`#b81921` | #b81921<br />`#b81921`                       | #b81921<br />`#b81921`                       |
| `$button-danger-active`    | `$danger-primary`의 눌림 색상<br />`$danger-secondary`의 눌림 색상    | Red 80<br />`#750e13`  | Red 80<br />`#750e13`  | Red 80<br />`#750e13`                        | Red 80<br />`#750e13`                        |
| `$button-separator`        | 유동 버튼의 구분선<br />비텍스트 대비 3:1 AA                          | Gray 20<br />`#e0e0e0` | Gray 20<br />`#e0e0e0` | Gray 100<br />`#161616`                      | Gray 100<br />`#161616`                      |
| `$button-disabled`         | 버튼 요소의 비활성 색상                                               | Gray 30<br />`#c6c6c6` | Gray 30<br />`#c6c6c6` | Gray 50, 30%<br />`rgba(141, 141, 141, 0.3)` | Gray 50, 30%<br />`rgba(141, 141, 141, 0.3)` |

<a id="content-switcher"></a>

### 콘텐츠 전환기

| 토큰                                 | 역할                                                 | White                  | Gray 10                | Gray 90                                       | Gray 100                                      |
| ------------------------------------ | ---------------------------------------------------- | ---------------------- | ---------------------- | --------------------------------------------- | --------------------------------------------- |
| `$content-switcher-background`       | 낮은 대비의 배경색                                   | Gray 20<br />`#e0e0e0` | Gray 20<br />`#e0e0e0` | Black 100, 0%<br />`rgba(0, 0, 0, 0)`         | Black 100, 0%<br />`rgba(0, 0, 0, 0)`         |
| `$content-switcher-background-hover` | `$content-switcher-background`의 낮은 대비 호버 색상 | #d1d1d1<br />`#d1d1d1` | #d1d1d1<br />`#d1d1d1` | Gray 50, 12%<br />`rgba(141, 141, 141, 0.12)` | Gray 50, 12%<br />`rgba(141, 141, 141, 0.12)` |
| `$content-switcher-selected`         | 낮은 대비의 선택 색상                                | White<br />`#ffffff`   | White<br />`#ffffff`   | Gray 50, 24%<br />`rgba(141, 141, 141, 0.24)` | Gray 50, 24%<br />`rgba(141, 141, 141, 0.24)` |

<a id="tag"></a>

### 태그

| 토큰                        | 역할                                                | White                        | Gray 10                      | Gray 90                     | Gray 100                    |
| --------------------------- | --------------------------------------------------- | ---------------------------- | ---------------------------- | --------------------------- | --------------------------- |
| `$tag-background-gray`      | 회색 태그 배경                                      | Gray 20<br />`#e0e0e0`       | Gray 20<br />`#e0e0e0`       | Gray 70<br />`#525252`      | Gray 70<br />`#525252`      |
| `$tag-color-gray`           | 회색 태그 글자<br />회색 태그 아이콘                | Gray 100<br />`#161616`      | Gray 100<br />`#161616`      | Gray 10<br />`#f4f4f4`      | Gray 10<br />`#f4f4f4`      |
| `$tag-hover-gray`           | `$tag-background-gray`의 회색 태그 호버             | #d1d1d1<br />`#d1d1d1`       | #d1d1d1<br />`#d1d1d1`       | #636363<br />`#636363`      | #636363<br />`#636363`      |
| `$tag-border-gray`          | 조작형 태그의 회색 테두리                           | Gray 40<br />`#a8a8a8`       | Gray 40<br />`#a8a8a8`       | Gray 50<br />`#8d8d8d`      | Gray 50<br />`#8d8d8d`      |
| `$tag-background-cool-gray` | 차가운 회색 태그 배경                               | Cool Gray 20<br />`#dde1e6`  | Cool Gray 20<br />`#dde1e6`  | Cool Gray 70<br />`#4d5358` | Cool Gray 70<br />`#4d5358` |
| `$tag-color-cool-gray`      | 차가운 회색 태그 글자<br />차가운 회색 태그 아이콘  | Cool Gray 100<br />`#121619` | Cool Gray 100<br />`#121619` | Cool Gray 10<br />`#f2f4f8` | Cool Gray 10<br />`#f2f4f8` |
| `$tag-hover-cool-gray`      | `$tag-background-cool-gray`의 차가운 회색 태그 호버 | #cdd3da<br />`#cdd3da`       | #cdd3da<br />`#cdd3da`       | #5d646a<br />`#5d646a`      | #5d646a<br />`#5d646a`      |
| `$tag-border-cool-gray`     | 조작형 태그의 차가운 회색 테두리                    | Cool Gray 40<br />`#a2a9b0`  | Cool Gray 40<br />`#a2a9b0`  | Cool Gray 50<br />`#878d96` | Cool Gray 50<br />`#878d96` |
| `$tag-background-warm-gray` | 따뜻한 회색 태그 배경                               | Warm Gray 20<br />`#e5e0df`  | Warm Gray 20<br />`#e5e0df`  | Warm Gray 70<br />`#565151` | Warm Gray 70<br />`#565151` |
| `$tag-color-warm-gray`      | 따뜻한 회색 태그 글자<br />따뜻한 회색 태그 아이콘  | Warm Gray 100<br />`#171414` | Warm Gray 100<br />`#171414` | Warm Gray 10<br />`#f7f3f2` | Warm Gray 10<br />`#f7f3f2` |
| `$tag-hover-warm-gray`      | `$tag-background-warm-gray`의 따뜻한 회색 태그 호버 | #d8d0cf<br />`#d8d0cf`       | #d8d0cf<br />`#d8d0cf`       | #696363<br />`#696363`      | #696363<br />`#696363`      |
| `$tag-border-warm-gray`     | 조작형 태그의 따뜻한 회색 테두리                    | Warm Gray 40<br />`#ada8a8`  | Warm Gray 40<br />`#ada8a8`  | Warm Gray 50<br />`#8f8b8b` | Warm Gray 50<br />`#8f8b8b` |
| `$tag-background-red`       | 빨강 태그 배경                                      | Red 20<br />`#ffd7d9`        | Red 20<br />`#ffd7d9`        | Red 70<br />`#a2191f`       | Red 70<br />`#a2191f`       |
| `$tag-color-red`            | 빨강 태그 글자<br />빨강 태그 아이콘                | Red 70<br />`#a2191f`        | Red 70<br />`#a2191f`        | Red 20<br />`#ffd7d9`       | Red 20<br />`#ffd7d9`       |
| `$tag-hover-red`            | `$tag-background-red`의 빨강 태그 호버              | #ffc2c5<br />`#ffc2c5`       | #ffc2c5<br />`#ffc2c5`       | #c21e25<br />`#c21e25`      | #c21e25<br />`#c21e25`      |
| `$tag-border-red`           | 조작형 태그의 빨강 테두리                           | Red 40<br />`#ff8389`        | Red 40<br />`#ff8389`        | Red 50<br />`#fa4d56`       | Red 50<br />`#fa4d56`       |
| `$tag-background-magenta`   | 마젠타 태그 배경                                    | Magenta 20<br />`#ffd6e8`    | Magenta 20<br />`#ffd6e8`    | Magenta 70<br />`#9f1853`   | Magenta 70<br />`#9f1853`   |
| `$tag-color-magenta`        | 마젠타 태그 글자<br />마젠타 태그 아이콘            | Magenta 70<br />`#9f1853`    | Magenta 70<br />`#9f1853`    | Magenta 20<br />`#ffd6e8`   | Magenta 20<br />`#ffd6e8`   |
| `$tag-hover-magenta`        | `$tag-background-magenta`의 마젠타 태그 호버        | #ffbdda<br />`#ffbdda`       | #ffbdda<br />`#ffbdda`       | #bf1d63<br />`#bf1d63`      | #bf1d63<br />`#bf1d63`      |
| `$tag-border-magenta`       | 조작형 태그의 마젠타 테두리                         | Magenta 40<br />`#ff7eb6`    | Magenta 40<br />`#ff7eb6`    | Magenta 50<br />`#ee5396`   | Magenta 50<br />`#ee5396`   |
| `$tag-background-purple`    | 보라 태그 배경                                      | Purple 20<br />`#e8daff`     | Purple 20<br />`#e8daff`     | Purple 70<br />`#6929c4`    | Purple 70<br />`#6929c4`    |
| `$tag-color-purple`         | 보라 태그 글자<br />보라 태그 아이콘                | Purple 70<br />`#6929c4`     | Purple 70<br />`#6929c4`     | Purple 20<br />`#e8daff`    | Purple 20<br />`#e8daff`    |
| `$tag-hover-purple`         | `$tag-background-purple`의 보라 태그 호버           | #dcc7ff<br />`#dcc7ff`       | #dcc7ff<br />`#dcc7ff`       | #7c3dd6<br />`#7c3dd6`      | #7c3dd6<br />`#7c3dd6`      |
| `$tag-border-purple`        | 조작형 태그의 보라 테두리                           | Purple 40<br />`#be95ff`     | Purple 40<br />`#be95ff`     | Purple 50<br />`#a56eff`    | Purple 50<br />`#a56eff`    |
| `$tag-background-blue`      | 파랑 태그 배경                                      | Blue 20<br />`#d0e2ff`       | Blue 20<br />`#d0e2ff`       | Blue 70<br />`#0043ce`      | Blue 70<br />`#0043ce`      |
| `$tag-color-blue`           | 파랑 태그 글자<br />파랑 태그 아이콘                | Blue 70<br />`#0043ce`       | Blue 70<br />`#0043ce`       | Blue 20<br />`#d0e2ff`      | Blue 20<br />`#d0e2ff`      |
| `$tag-hover-blue`           | `$tag-background-blue`의 파랑 태그 호버             | #b8d3ff<br />`#b8d3ff`       | #b8d3ff<br />`#b8d3ff`       | #0053ff<br />`#0053ff`      | #0053ff<br />`#0053ff`      |
| `$tag-border-blue`          | 조작형 태그의 파랑 테두리                           | Blue 40<br />`#78a9ff`       | Blue 40<br />`#78a9ff`       | Blue 50<br />`#4589ff`      | Blue 50<br />`#4589ff`      |
| `$tag-background-cyan`      | 시안 태그 배경                                      | Cyan 20<br />`#bae6ff`       | Cyan 20<br />`#bae6ff`       | Cyan 70<br />`#00539a`      | Cyan 70<br />`#00539a`      |
| `$tag-color-cyan`           | 시안 태그 글자<br />시안 태그 아이콘                | Cyan 70<br />`#00539a`       | Cyan 70<br />`#00539a`       | Cyan 20<br />`#bae6ff`      | Cyan 20<br />`#bae6ff`      |
| `$tag-hover-cyan`           | `$tag-background-cyan`의 시안 태그 호버             | #99daff<br />`#99daff`       | #99daff<br />`#99daff`       | #0066bd<br />`#0066bd`      | #0066bd<br />`#0066bd`      |
| `$tag-border-cyan`          | 조작형 태그의 시안 테두리                           | Cyan 40<br />`#33b1ff`       | Cyan 40<br />`#33b1ff`       | Cyan 50<br />`#1192e8`      | Cyan 50<br />`#1192e8`      |
| `$tag-background-teal`      | 청록 태그 배경                                      | Teal 20<br />`#9ef0f0`       | Teal 20<br />`#9ef0f0`       | Teal 70<br />`#005d5d`      | Teal 70<br />`#005d5d`      |
| `$tag-color-teal`           | 청록 태그 글자<br />청록 태그 아이콘                | Teal 70<br />`#005d5d`       | Teal 70<br />`#005d5d`       | Teal 20<br />`#9ef0f0`      | Teal 20<br />`#9ef0f0`      |
| `$tag-hover-teal`           | `$tag-background-teal`의 청록 태그 호버             | #57e5e5<br />`#57e5e5`       | #57e5e5<br />`#57e5e5`       | #007070<br />`#007070`      | #007070<br />`#007070`      |
| `$tag-border-teal`          | 조작형 태그의 청록 테두리                           | Teal 40<br />`#08bdba`       | Teal 40<br />`#08bdba`       | Teal 50<br />`#009d9a`      | Teal 50<br />`#009d9a`      |
| `$tag-background-green`     | 초록 태그 배경                                      | Green 20<br />`#a7f0ba`      | Green 20<br />`#a7f0ba`      | Green 70<br />`#0e6027`     | Green 70<br />`#0e6027`     |
| `$tag-color-green`          | 초록 태그 글자<br />초록 태그 아이콘                | Green 70<br />`#0e6027`      | Green 70<br />`#0e6027`      | Green 20<br />`#a7f0ba`     | Green 20<br />`#a7f0ba`     |
| `$tag-hover-green`          | `$tag-background-green`의 초록 태그 호버            | #74e792<br />`#74e792`       | #74e792<br />`#74e792`       | #11742f<br />`#11742f`      | #11742f<br />`#11742f`      |
| `$tag-border-green`         | 조작형 태그의 초록 테두리                           | Green 40<br />`#42be65`      | Green 40<br />`#42be65`      | Green 50<br />`#24a148`     | Green 50<br />`#24a148`     |

<a id="notification"></a>

### 알림

| 토큰                                                           | 역할                        | White                                       | Gray 10                                     | Gray 90                | Gray 100               |
| -------------------------------------------------------------- | --------------------------- | ------------------------------------------- | ------------------------------------------- | ---------------------- | ---------------------- |
| `$notification-background-error`                               | 낮은 대비 오류 알림의 배경  | Red 10<br />`#fff1f1`                       | Red 10<br />`#fff1f1`                       | Gray 80<br />`#393939` | Gray 90<br />`#262626` |
| `$notification-background-success`                             | 낮은 대비 성공 알림의 배경  | Green 10<br />`#defbe6`                     | Green 10<br />`#defbe6`                     | Gray 80<br />`#393939` | Gray 90<br />`#262626` |
| `$notification-background-info`                                | 낮은 대비 정보 알림의 배경  | Blue 10<br />`#edf5ff`                      | Blue 10<br />`#edf5ff`                      | Gray 80<br />`#393939` | Gray 90<br />`#262626` |
| `$notification-background-warning`                             | 낮은 대비 경고 알림의 배경  | Yellow 10<br />`#fcf4d6`                    | Yellow 10<br />`#fcf4d6`                    | Gray 80<br />`#393939` | Gray 90<br />`#262626` |
| `$notification-action-hover`                                   | 알림 고스트 버튼의 호버     | White<br />`#ffffff`                        | White<br />`#ffffff`                        | –                      | –                      |
| `$notification-action-tertiary-inverse`                        | 알림의 3차 버튼 색상        | White<br />`#ffffff`                        | White<br />`#ffffff`                        | Blue 60<br />`#0f62fe` | Blue 60<br />`#0f62fe` |
| `$notification-action-tertiary-inverse-active`                 | 알림의 3차 버튼 눌림 색상   | Gray 30<br />`#c6c6c6`                      | Gray 30<br />`#c6c6c6`                      | Blue 80<br />`#002d9c` | Blue 80<br />`#002d9c` |
| `$notification-action-tertiary-inverse-hover`                  | 알림의 3차 버튼 호버 색상   | Gray 10<br />`#f4f4f4`                      | Gray 10<br />`#f4f4f4`                      | #0050e6<br />`#0050e6` | #0050e6<br />`#0050e6` |
| `$notification-action-tertiary-inverse-text`                   | 알림의 3차 버튼 글자색      | Gray 100<br />`#161616`                     | Gray 100<br />`#161616`                     | White<br />`#ffffff`   | White<br />`#ffffff`   |
| `$notification-action-tertiary-inverse-text-on-color-disabled` | 알림의 3차 버튼 비활성 색상 | White, 25%<br />`rgba(255, 255, 255, 0.25)` | White, 25%<br />`rgba(255, 255, 255, 0.25)` | Gray 50<br />`#8d8d8d` | Gray 50<br />`#8d8d8d` |

<a id="ai-tokens"></a>

## AI 토큰

새로운 AI 스타일을 지원하기 위해 Carbon의 주요 테마에 새로운 색상 토큰 집합을 추가했다. 이 토큰은 UI에 AI 전용 컴포넌트, 변형, 개별 항목을 만들 때만 사용해야 한다. 사용 방법은 [Carbon for AI](../carbon-for-ai/README.md) 문서를 참고한다.

<a id="general-ai"></a>

### 일반 AI

| 토큰                          | 역할                                                                                          | White                                         | Gray 10                                       | Gray 90                                       | Gray 100                                      |
| ----------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `$ai-aura-start`              | 큰 AI 층의 선형 그라데이션 시작 값                                                            | Blue 50, 10%<br />`rgba(69, 137, 255, 0.1)`   | Blue 50, 10%<br />`rgba(69, 137, 255, 0.1)`   | Blue 50, 10%<br />`rgba(69, 137, 255, 0.1)`   | Blue 50, 10%<br />`rgba(69, 137, 255, 0.1)`   |
| `$ai-aura-start-sm`           | 작은 AI 층의 선형 그라데이션 시작 값                                                          | Blue 50, 16%<br />`rgba(69, 137, 255, 0.16)`  | Blue 50, 16%<br />`rgba(69, 137, 255, 0.16)`  | Blue 50, 16%<br />`rgba(69, 137, 255, 0.16)`  | Blue 50, 16%<br />`rgba(69, 137, 255, 0.16)`  |
| `$ai-aura-end`                | 모든 AI 층의 선형 그라데이션 끝 값                                                            | White, 0%<br />`rgba(255, 255, 255, 0)`       | White, 0%<br />`rgba(255, 255, 255, 0)`       | Black 100, 0%<br />`rgba(0, 0, 0, 0)`         | Black 100, 0%<br />`rgba(0, 0, 0, 0)`         |
| `$ai-aura-hover-start`        | AI 광채 호버의 선형 그라데이션 시작 값                                                        | Blue 50, 32%<br />`rgba(69, 137, 255, 0.32)`  | Blue 50, 32%<br />`rgba(69, 137, 255, 0.32)`  | Blue 50, 40%<br />`rgba(69, 137, 255, 0.4)`   | Blue 50, 40%<br />`rgba(69, 137, 255, 0.4)`   |
| `$ai-aura-hover-end`          | AI 광채 호버의 선형 그라데이션 끝 값                                                          | White, 0%<br />`rgba(255, 255, 255, 0)`       | White, 0%<br />`rgba(255, 255, 255, 0)`       | Black 100, 0%<br />`rgba(0, 0, 0, 0)`         | Black 100, 0%<br />`rgba(0, 0, 0, 0)`         |
| `$ai-aura-hover-background`   | AI 층의 호버 배경색                                                                           | Blue 10<br />`#edf5ff`                        | Blue 10<br />`#edf5ff`                        | #474747<br />`#474747`                        | #333333<br />`#333333`                        |
| `$ai-border-start`            | AI 테두리의 선형 그라데이션 시작 값                                                           | Blue 30, 64%<br />`rgba(166, 200, 255, 0.64)` | Blue 30, 64%<br />`rgba(166, 200, 255, 0.64)` | Blue 30, 36%<br />`rgba(166, 200, 255, 0.36)` | Blue 30, 36%<br />`rgba(166, 200, 255, 0.36)` |
| `$ai-border-end`              | AI 테두리의 선형 그라데이션 끝 값                                                             | Blue 40<br />`#78a9ff`                        | Blue 40<br />`#78a9ff`                        | Blue 50<br />`#4589ff`                        | Blue 50<br />`#4589ff`                        |
| `$ai-border-strong`           | AI 요소의 중간 대비 테두리<br />AI 필드와 짝을 이루는 아래쪽 테두리<br />비텍스트 대비 3:1 AA | Blue 50<br />`#4589ff`                        | Blue 50<br />`#4589ff`                        | Blue 40<br />`#78a9ff`                        | Blue 40<br />`#78a9ff`                        |
| `$ai-drop-shadow`             | AI 층의 바깥 그림자                                                                           | Blue 60, 10%<br />`rgba(15, 98, 254, 0.1)`    | Blue 60, 10%<br />`rgba(15, 98, 254, 0.1)`    | Black 100, 28%<br />`rgba(0, 0, 0, 0.28)`     | Black 100, 28%<br />`rgba(0, 0, 0, 0.28)`     |
| `$ai-inner-shadow`            | AI 층의 안쪽 그림자                                                                           | Blue 50, 10%<br />`rgba(69, 137, 255, 0.1)`   | Blue 50, 10%<br />`rgba(69, 137, 255, 0.1)`   | Blue 50, 16%<br />`rgba(69, 137, 255, 0.16)`  | Blue 50, 16%<br />`rgba(69, 137, 255, 0.16)`  |
| `$ai-popover-background`      | AI 설명 팝오버의 배경색                                                                       | White<br />`#ffffff`                          | White<br />`#ffffff`                          | Gray 100<br />`#161616`                       | Gray 100<br />`#161616`                       |
| `$ai-popover-shadow-outer-01` | AI 설명 팝오버의 그림자 색상 2개 중 첫 번째                                                   | Blue 70, 6%<br />`rgba(0, 67, 206, 0.06)`     | Blue 70, 6%<br />`rgba(0, 67, 206, 0.06)`     | Black 100, 12%<br />`rgba(0, 0, 0, 0.12)`     | Black 100, 12%<br />`rgba(0, 0, 0, 0.12)`     |
| `$ai-popover-shadow-outer-02` | AI 설명 팝오버의 그림자 색상 2개 중 두 번째                                                   | Black 100, 4%<br />`rgba(0, 0, 0, 0.04)`      | Black 100, 4%<br />`rgba(0, 0, 0, 0.04)`      | Black 100, 8%<br />`rgba(0, 0, 0, 0.08)`      | Black 100, 8%<br />`rgba(0, 0, 0, 0.08)`      |
| `$ai-skeleton-background`     | AI 컨테이너의 스켈레톤 색상                                                                   | Blue 20<br />`#d0e2ff`                        | Blue 20<br />`#d0e2ff`                        | Blue 40, 50%<br />`rgba(120, 169, 255, 0.5)`  | Blue 40, 50%<br />`rgba(120, 169, 255, 0.5)`  |
| `$ai-overlay`                 | AI 컴포넌트의 배경 오버레이                                                                   | Blue 100, 50%<br />`rgba(0, 17, 65, 0.5)`     | Blue 100, 50%<br />`rgba(0, 17, 65, 0.5)`     | Black 100, 50%<br />`rgba(0, 0, 0, 0.5)`      | Black 100, 50%<br />`rgba(0, 0, 0, 0.5)`      |

<a id="chat"></a>

### 채팅

| 토큰                        | 역할                                           | White                                     | Gray 10                                   | Gray 90                                | Gray 100                               |
| --------------------------- | ---------------------------------------------- | ----------------------------------------- | ----------------------------------------- | -------------------------------------- | -------------------------------------- |
| `$chat-avatar-bot`          | 봇 채팅 아바타의 배경색                        | Gray 60<br />`#6f6f6f`                    | Gray 60<br />`#6f6f6f`                    | Gray 50<br />`#8d8d8d`                 | Gray 50<br />`#8d8d8d`                 |
| `$chat-avatar-agent`        | 상담원 채팅 아바타의 배경색                    | Gray 80<br />`#393939`                    | Gray 80<br />`#393939`                    | Gray 30<br />`#c6c6c6`                 | Gray 30<br />`#c6c6c6`                 |
| `$chat-avatar-user`         | 사용자 채팅 아바타의 배경색                    | Blue 60<br />`#0f62fe`                    | Blue 60<br />`#0f62fe`                    | Blue 50<br />`#4589ff`                 | Blue 50<br />`#4589ff`                 |
| `$chat-bubble-user`         | 사용자 채팅 말풍선의 배경색                    | Gray 20<br />`#e0e0e0`                    | Gray 20<br />`#e0e0e0`                    | Gray 80<br />`#393939`                 | Gray 80<br />`#393939`                 |
| `$chat-bubble-agent`        | 상담원 채팅 말풍선의 배경색                    | White<br />`#ffffff`                      | White<br />`#ffffff`                      | Gray 90<br />`#262626`                 | Gray 90<br />`#262626`                 |
| `$chat-bubble-agent-text`   | 상담원 채팅 말풍선의 글자색                    | Gray 100<br />`#161616`                   | Gray 100<br />`#161616`                   | Gray 10<br />`#f4f4f4`                 | Gray 10<br />`#f4f4f4`                 |
| `$chat-bubble-border`       | 상담원 채팅 말풍선의 테두리색                  | Gray 20<br />`#e0e0e0`                    | Gray 20<br />`#e0e0e0`                    | Gray 70<br />`#525252`                 | Gray 70<br />`#525252`                 |
| `$chat-bubble-user-text`    | 사용자 채팅 말풍선의 글자색                    | Gray 100<br />`#161616`                   | Gray 100<br />`#161616`                   | Gray 10<br />`#f4f4f4`                 | Gray 10<br />`#f4f4f4`                 |
| `$chat-prompt-background`   | 채팅 프롬프트 입력의 배경색                    | White<br />`#ffffff`                      | White<br />`#ffffff`                      | Gray 100<br />`#161616`                | Gray 100<br />`#161616`                |
| `$chat-prompt-border-start` | 채팅 프롬프트 테두리의 선형 그라데이션 시작 값 | Gray 10<br />`#f4f4f4`                    | Gray 10<br />`#f4f4f4`                    | Gray 90<br />`#262626`                 | Gray 90<br />`#262626`                 |
| `$chat-prompt-border-end`   | 채팅 프롬프트 테두리의 선형 그라데이션 끝 값   | Gray 10, 0%<br />`rgba(244, 244, 244, 0)` | Gray 10, 0%<br />`rgba(244, 244, 244, 0)` | Gray 90, 0%<br />`rgba(38, 38, 38, 0)` | Gray 90, 0%<br />`rgba(38, 38, 38, 0)` |
| `$chat-prompt-text`         | 채팅 프롬프트의 글자                           | Gray 100<br />`#161616`                   | Gray 100<br />`#161616`                   | Gray 10<br />`#f4f4f4`                 | Gray 10<br />`#f4f4f4`                 |
| `$chat-shell-background`    | 채팅 셸의 배경색                               | White<br />`#ffffff`                      | White<br />`#ffffff`                      | Gray 90<br />`#262626`                 | Gray 90<br />`#262626`                 |
| `$chat-header-background`   | 채팅 헤더의 배경색                             | White<br />`#ffffff`                      | White<br />`#ffffff`                      | Gray 90<br />`#262626`                 | Gray 90<br />`#262626`                 |
| `$chat-header-text`         | 헤더의 글자색·채움색                           | Gray 100<br />`#161616`                   | Gray 100<br />`#161616`                   | Gray 10<br />`#f4f4f4`                 | Gray 10<br />`#f4f4f4`                 |

<a id="chat-button"></a>

### 채팅 버튼

| 토큰                         | 역할                       | White                                         | Gray 10                                       | Gray 90                                       | Gray 100                                      |
| ---------------------------- | -------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `$chat-button`               | 채팅 빠른 행동 버튼 색상   | Blue 60<br />`#0f62fe`                        | Blue 60<br />`#0f62fe`                        | Blue 40<br />`#78a9ff`                        | Blue 40<br />`#78a9ff`                        |
| `$chat-button-hover`         | `$chat-button`의 호버 색상 | Gray 50, 12%<br />`rgba(141, 141, 141, 0.12)` | Gray 50, 12%<br />`rgba(141, 141, 141, 0.12)` | Gray 50, 16%<br />`rgba(141, 141, 141, 0.16)` | Gray 50, 16%<br />`rgba(141, 141, 141, 0.16)` |
| `$chat-button-text-hover`    | 호버된 채팅 버튼의 글자색  | Blue 70<br />`#0043ce`                        | Blue 70<br />`#0043ce`                        | Blue 30<br />`#a6c8ff`                        | Blue 30<br />`#a6c8ff`                        |
| `$chat-button-active`        | `$chat-button`의 눌림 색상 | Gray 50, 50%<br />`rgba(141, 141, 141, 0.5)`  | Gray 50, 50%<br />`rgba(141, 141, 141, 0.5)`  | Gray 50, 40%<br />`rgba(141, 141, 141, 0.4)`  | Gray 50, 40%<br />`rgba(141, 141, 141, 0.4)`  |
| `$chat-button-selected`      | `$chat-button`의 선택 색상 | Gray 50, 20%<br />`rgba(141, 141, 141, 0.2)`  | Gray 50, 20%<br />`rgba(141, 141, 141, 0.2)`  | Gray 50, 24%<br />`rgba(141, 141, 141, 0.24)` | Gray 50, 24%<br />`rgba(141, 141, 141, 0.24)` |
| `$chat-button-text-selected` | 선택된 채팅 버튼의 글자색  | Gray 70<br />`#525252`                        | Gray 70<br />`#525252`                        | Gray 30<br />`#c6c6c6`                        | Gray 30<br />`#c6c6c6`                        |
