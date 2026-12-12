# 데이터 표 대조 결과

2026-12-13 · Graphite UI 0.2.0에서 수정한 작업본 · [전체 판정 기준](carbon-audit.md)

## 확인한 범위

- [IBM 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)에서 구조, 행 크기, 선택·펼침의 순서, 조작 대상, 일괄 작업을 확인했다. [접근성 지침](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility)에서 키보드 조작과 정렬 표시 기준을 확인했다.
- [IBM React](../scripts/component-reference/carbon-table/react.jsx) 1.118.0과 같은 버전의 Carbon CSS, [Svelte](../scripts/component-reference/carbon-table/Original.svelte) 0.113.1과 동봉 CSS, [Graphite](../scripts/component-reference/carbon-table/Graphite.svelte) 0.2.0의 공개 부품과 미리보기 CSS를 별도 문서에서 실행했다. [공통 데이터](../scripts/component-reference/carbon-table/rows.json)는 한글 3행이다. 운영 데이터는 사용하지 않았다.
- 흰색 테마, LTR, 기본 글꼴, 390·768·1280px, Chromium 158에서 측정했다. 크기별 치수는 React 5종, Svelte 4종, Graphite 5종에 세 너비를 적용한 42건이다. 키보드와 마우스로 실행한 범위는 각 구현에서 대표 크기 하나씩 9건이다.
- [검사](../scripts/component-reference/carbon-table/compare.mjs)는 React와 Graphite의 행·헤더·툴바, 펼침·선택·정렬 영역과 문서 넘침을 대조한다. 선택·해제, 일괄 취소, 펼침, 정렬 순서와 검색 복원도 확인한다.

## 클릭 영역

React와 Graphite는 lg, Svelte는 medium이다. 세 너비에서 같은 결과를 확인했다. 단위는 CSS px이다.

| 측정                                            | IBM React | Carbon Svelte | 수정 전 | 수정 후 |
| ----------------------------------------------- | --------: | ------------: | ------: | ------: |
| 도구 막대 / 행                                  |   48 / 48 |       48 / 40 | 48 / 48 | 48 / 48 |
| 표 전체 높이                                    |       195 |           160 |     193 |     195 |
| 검색창 아래 선                                  |         0 |             0 |       1 |       0 |
| 펼침 버튼                                       |   32 × 32 |       32 × 32 | 48 × 47 | 32 × 32 |
| 선택 라벨                                       |   28 × 24 |       28 × 24 | 20 × 20 | 28 × 24 |
| 펼침 칸 왼쪽에서 2px 안쪽 클릭                  |      유지 |          유지 |    펼침 |    유지 |
| 선택 라벨 중앙에서 오른쪽으로 12px 클릭         |      선택 |          선택 |    유지 |    선택 |
| 취소 버튼 높이                                  |        48 |            48 |      64 |      48 |
| 머리글 상단에서 3px 아래를 취소 버튼이 가리는가 |    아니요 |        아니요 |      예 |  아니요 |

일반 본문 구분선은 [원본 스타일](../references/carbon-reference/node_modules/@carbon/styles/scss/components/data-table/_data-table.scss)에 따라 층마다 `border-subtle-01`부터 `03`까지 쓴다. 펼친 내용의 구분선은 현재 층의 `border-subtle`이다. 접힌 내용은 렌더링하지 않는다. 선 두께를 유지하는 빈 행은 포커스와 접근성 트리에서 제외한다.

## 필터와 행 작업

Carbon 지침에서 검색과 표 전체의 필터는 도구 막대에 둔다. 머리글의 화살표는 정렬이다. 원하는 열에만 필터 메뉴를 붙이는 요구는 [별도 예시](../preview/TableActionsPreview.svelte)로 구분했다. 이 기능은 원본 측정에 포함하지 않는다.

[조작 검사](../scripts/component-tests/table-actions.mjs)에서 정렬과 필터를 따로 실행한다. Escape로 필터 메뉴를 닫을 때의 포커스, 행 작업과 행 클릭의 분리, 일괄 작업 중 개별 작업 차단도 확인한다.

## 다시 실행하는 방법

패키지 루트에서 처음 한 번 `npm install`과 `npm run setup`을 실행한다. 이후에는 `npm run test:carbon`만 실행한다. 실행 중인 미리보기가 있으면 먼저 종료해 5178 포트를 비운다.

검사가 작업본을 빌드하고 React 비교 의존성을 출력 폴더에만 설치한다. Chromium에서 41종 비교와 열 필터·행 작업·입력 조합 검사를 실행한 뒤 서버를 종료한다.

`output/playwright/carbon-table/`의 `core.html`은 41종 비교 화면이다. `index.html`은 데이터 표의 세 구현을 보여 준다. HTML에 이미지를 포함하므로 서버를 중지해도 볼 수 있다. 분홍색은 버튼과 라벨의 경계다. 실제 클릭 결과는 `report.json`에서 확인한다. 다른 40종의 측정값은 `core.json`에 있다.
