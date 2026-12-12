# Carbon 이식 검토

2026-12-13 · Graphite UI 0.2.0에서 수정한 작업본 · Chromium 158

**공식 웹이 판정 기준이다.** [41종 표](#41종의-기준과-측정-대상)는 웹이 정한 동작과 실제 검사 범위를 구분한다. [주요 차이](#웹과-구현이-다를-때)를 먼저 확인한다. 204개 부품의 공개 이름이나 대표 영역 측정만으로 전체 상태가 일치한다고 판정하지 않는다.

## 이번 웹 검토의 범위

- **문서 대조**. 41종에 해당하는 웹 지침·규격·접근성 본문을 확인했다. 웹 그림의 모든 픽셀이나 보조 기술의 실제 동작까지 대조한 결과는 아니다.
- **대표 영역 재검사**. 40종 × 3개 너비와 데이터 표 치수 42건·조작 9건을 검사했다. [구조화 목록의 웹 규격](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/specifications)에 따라 390px 화면에서 Graphite 행 너비는 500px, React는 358px이다. Graphite는 목록 안에서만 가로로 스크롤한다. 두 구현의 실측값은 `output/playwright/carbon-table/core.html`에서 비교할 수 있다.
- **브라우저**. 변경에 관련된 23개 조작 검사를 통과했다. 이번 재검사 로그는 `output/playwright/web-check/<검사명>.log`에 둔다. 아래 동작 검사 링크에서 확장자를 뺀 파일명이 검사명이다. `### Result`의 조건과 `### Error`를 확인한다. 진단용 `before`·`probe` 기록과 빌드 로그는 통과 근거에서 제외한다. 표의 이전 조작 열은 웹 재검토 전 기록이다.
- **확인한 예**. `modal.log`에서 세 너비와 두 테마, 671/672·1055/1056·1311/1312px 경계를 확인했다. `header-combined.log`는 [도구와 검색](header-reference.md#판정-기록)의 여섯 너비, `table-actions.log`는 필터와 행 작업의 세 너비를 확인했다. `layout-primitives.log`의 글자 검사는 592개 상태와 176개 경계를 다뤘다.
- **기초**. 웹 제목의 글자 크기와 행간 42/50px·54/64px, 굵기 600인 부모 아래 도움말의 굵기 400을 확인했다. 글자 역할을 지정하지 않은 본문은 15개 폭 × 2개 글꼴 설정 × 2개 CSS에서 React 기준 CSS의 16px 행간과 Graphite의 24px 행간이 다르다. `output/playwright/foundations/summary.json`과 `differences.json`에 이 60건을 따로 기록했다.
- **페이지 탐색**. 390·768·1280px에서 말줄임 목록에 포커스를 둔 뒤 숫자 3을 입력하고 Enter를 누르면 3쪽이 선택됐다. 위·아래 화살표의 실제 `showPicker()` 호출과 Escape 뒤 페이지·포커스 유지도 확인했다. ↓↓Enter와 Space↓Enter로는 Graphite와 같은 옵션의 일반 select 대조군 모두 값이 바뀌지 않았다. 운영체제 선택 창에서 방향키로 확정하는 동작은 미확인이다. `native.log`, `native-control.log`, `native-typing.log`에서 비교한다.
- **미확인**. 해당 실행 기록이 없는 조건, 실기기·한글 입력기와 화면 낭독기는 별도다.

### 이번에 재현한 조작 오류

| 재현 조건                                                     | 수정 후 확인                             | 검사                                                      |
| ------------------------------------------------------------- | ---------------------------------------- | --------------------------------------------------------- |
| 폼 초기화를 취소하면 검색어가 사라짐                          | 입력과 바인딩 모두 유지                  | [검색](../scripts/component-tests/search.mjs)             |
| 모달 바깥 닫기를 차단해도 배경을 누르면 본문으로 포커스 이탈  | 모달에 포커스 유지, Escape로 닫기        | [모달](../scripts/component-tests/modal.mjs)              |
| 헤더 검색 열기 버튼과 사용자 지정 목록의 이름이 Search로 고정 | 두 곳 모두 지정한 이름 사용              | [헤더 검색](../scripts/component-tests/header-search.mjs) |
| 번역한 정렬에서 내림차순 다음 동작을 오름차순으로 안내        | 정렬 해제를 안내하고 처음 순서 복원      | [표](../scripts/component-tests/table-actions.mjs)        |
| 비활성 더보기 링크의 가운데 클릭으로 새 탭 열림               | 링크 목적지 제거, 새 탭과 메뉴 닫기 없음 | [메뉴](../scripts/component-tests/menu.mjs)               |

첫 재현은 `output/playwright/web-check/before.log`에 남겼다. 웹이 정의하는 키보드·포커스 기준과 구현 자체의 폼 값·번역·링크 처리를 구분한다.

첫 비교에서 UI shell은 제품명만 있는 헤더의 바깥 영역을 썼다. 이 예시에는 전역 아이콘 버튼, 텍스트 버튼과 펼침 메뉴가 없었다. [헤더의 부품별 기준](header-reference.md)에 따라 이 조합을 별도로 검사한다. 기존 검사 결과는 실제로 측정한 항목에 한해 사용한다.

[재실행 절차](data-table-audit.md#다시-실행하는-방법)로 비교 화면과 측정값을 다시 만든다. 판정에는 다음 세 가지 검사를 함께 사용한다.

- **공개 API 이름**. `npm run verify`가 빌드 후 [원본과 타입 선언](../scripts/component-reference/contracts.mjs)을 대조한다. 이식 대상 204개 부품에서 속성 1,557개, 슬롯 241개, 전달하거나 이름이 고정된 이벤트 758개, 인스턴스에서 읽는 값·메서드 25개를 확인한다. 이름만으로 값의 의미나 이벤트 순서는 판정할 수 없다.
- **대표 영역**. `npm run test:carbon`이 IBM React 1.118.0과 Graphite를 각각 흰색 테마, LTR, 390·768·1280px에서 실행한다. [40종](../scripts/component-reference/carbon-core/compare.mjs)의 아래 측정값과 [데이터 표](data-table-audit.md)의 치수 및 조작 결과가 판정 기준에서 벗어나면 실패한다. 웹이 명시한 목록 최소 너비는 React와 별도로 검사한다. 사진은 측정에서 다루지 않은 부분을 살필 때 사용한다.
- **조작**. 아래 각 항목의 검사를 `npm run test:browser -- 이름`으로 실행한다. 이름은 링크한 파일에서 확장자를 뺀 값이다. 여러 기능의 충돌은 [조합](../scripts/component-tests/interaction-audit.mjs), [입력기](../scripts/component-tests/composition.mjs), [열 필터와 행 작업](../scripts/component-tests/table-actions.mjs)에서 따로 검사한다.

## 무엇을 기준으로 판단하는가

**판정 순서**. 공식 웹이 정한 조작이 막히거나 규격에서 벗어나면 먼저 재현하고 수정한다. 고정 구현에도 같은 문제가 있으면 양쪽에 기록한다. 권고는 해당 조합의 사용 조건을 확인한다. 웹에 없는 기능은 기존 계약과 승인된 확장 범위에서만 비교한다. 웹 내부의 설명이 다르면 일치하는 조건부터 검증하고 나머지는 미확인으로 둔다.

1. [공식 구성 목록](https://www.carbondesignsystem.com/building-blocks/core/components/overview/components)에서 사용 지침, 사양, 접근성 탭을 읽는다. 필수 동작, 선택 기능, 사용 권장 사항을 구분한다. 클릭 영역 그림을 볼 때는 어떤 기능을 어디서 실행할 수 있어야 하는지 적는다.
2. IBM React와 스타일 1.118.0에서 같은 조합을 실행한다. 실제 버튼의 경계, 키보드 이동과 상태를 기록한다. 가이드와 구현이 다르면 양쪽을 남긴다. 크기 이름이 같아도 실제 높이를 잰다.
3. [고정 Svelte 0.113.1](../references/carbon-reference/README.md)에서 같은 조합이 가능한지 확인한다. 지원하지 않는 기능은 별도로 표시한다. Svelte에 없는 기능도 가이드에 있으면 조사한다.
4. Graphite의 공개 부품으로 같은 화면을 만든다. 화면 너비, 테마, 글 방향, 데이터, 초기 상태와 입력 순서를 맞춘다. CSS는 문서별로 격리한다. 기본 글꼴이 다르면 글자 폭의 차이만으로 결함을 판정하지 않는다.
5. 차이가 발견되면 원본에도 같은 현상이 있는지, 공개 설정으로 해소되는지, 사용자가 요청한 확장인지 구분한다. 오류를 재현하는 가장 작은 예시와 수정을 확인할 조작을 함께 남긴다.

## 한 항목을 판정하는 기준

| 확인할 것       | 기록할 증거                                                                                                            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 구조와 변형     | 필수 영역, 선택 영역, 같이 켰을 때의 순서와 크기. 비운 영역이 계속 공간을 차지하는지도 확인한다.                       |
| 상태와 움직임   | 전환 전·중·후의 색, 경계, 위치. 비활성·오류와 포커스가 겹칠 때 우선하는 상태. 모션을 줄인 경우의 최종 위치.            |
| 조작 영역       | 아이콘, 실제 버튼, 부모 칸의 크기를 구분한다. 중앙·가장자리·바깥을 누르고 바뀐 대상과 그대로여야 하는 대상을 확인한다. |
| 키보드와 접근성 | 이름, 역할, 상태, 탭 순서와 닫은 뒤 포커스. 화면에서 사라진 조작에 키보드가 들어가지 않는지 확인한다.                  |
| 조합            | 적어도 두 기능을 함께 켠다. 하위 메뉴의 Escape, 행의 선택·펼침처럼 한 번의 입력이 다른 동작까지 실행하는지 본다.       |
| 화면 폭과 내용  | 390·768·1280px에서 긴 한글과 빈 값, 스크롤과 잘림을 본다. 전환점이 있으면 전후도 확인한다.                             |
| 공개 사용 방법  | 앱에서 내부 선택자나 추가 이벤트 차단 없이 만들 수 있는지 확인한다. 런타임 보정이 필요하면 최소 예시를 남긴다.         |

**일치**는 실행한 조건에서 결과를 확인한 경우에만 쓴다. **차이**는 두 구현의 동작이 다를 때 쓴다. **결함**은 다른 조작을 가리거나 선택하지 않은 항목에 포커스를 표시하는 등 깨진 조건을 입증할 때 쓴다. **확장**은 별도 요구다. 재현에 실패한 기록은 **미재현**, 검사하지 않은 조건은 **미확인**으로 둔다. 관련 없는 조건은 이유와 함께 제외한다. 과거 통과 기록이나 파일 존재만으로 상태를 올리지 않는다.

- **외형**. 계산된 크기와 색, 화면에 그려진 픽셀을 함께 본다. SVG는 실제 경로의 채움과 선을 확인한다. 부모 SVG의 채움색이 자식 경로에 적용되지 않을 수 있다.
- **동작**. 두 구현에서 같은 의미의 속성과 상태를 먼저 확인한다. 예를 들어 `aria-current="true"`와 `aria-current="page"`는 헤더에서 서로 다른 선택자를 적용받는다. 누르는 동안과 놓은 뒤의 상태를 구분한다.
- **조합**. 개별 부품, 부모 영역 안에 둔 부품, 옆에 다른 도구가 있는 경우를 나누어 검사한다. 생략한 기본값과 호출자가 지정한 값도 나누어 기록한다.
- **미확인**. 위 세 범주 중 실행하지 않은 항목과 남은 차이를 함께 공개한다. 대표 사례의 일치 결과를 전체 항목으로 확대하지 않는다.

## 기존 검사에서 확인한 개별 동작

- **표**. 선택 상태에서 취소 버튼이 머리글을 가리지 않는다. 검색, 정렬, 선택, 펼침을 독립적으로 조작한다. 열별 필터는 요청에 따라 추가한 선택 기능이다.
- **선택과 입력**. 체크박스의 빈 오른쪽 공간을 눌렀을 때 선택이 바뀌지 않는다. 드롭다운, 콤보 상자와 복수 선택의 라벨은 텍스트 폭에 맞춘다. 조합 중 Enter나 Escape로 검색어가 지워지거나 상위 대화 상자가 닫히지 않는지 검사한다.
- **버튼과 탐색**. 아이콘 없는 Ghost의 기본 너비와 처리 중 너비를 유지한다. 탭과 타일의 포커스가 다른 항목에 표시되지 않게 한다. 아코디언을 외부에서 닫을 때 포커스를 복원한다. 모션을 줄인 환경에서도 측면 탐색 위치를 확인한다.
- **겹쳐 뜨는 영역**. 화면 끝에서 메뉴가 잘리는지, 스크롤할 때 기준점이 유지되는지, 안쪽 메뉴를 닫은 뒤 포커스가 어디로 돌아가는지 확인한다. 알림 닫기 아이콘은 16px, 화살표가 있는 팝오버의 기본 간격은 10px이다.

## 41종의 기준과 측정 대상

대표 요소의 너비·높이는 CSS px 단위로 반올림한다. 요소에 따라 배경, 글자 크기와 색, 아이콘 높이와 색, 라벨 폭과 간격을 비교한다. 대화 상자는 본체와 닫기 버튼 치수를 잰다. 표는 별도의 크기별 검사를 사용한다. 모든 픽셀이나 모든 속성 조합의 동일성을 보장하지 않는다.

[React 예시](../scripts/component-reference/carbon-core/react.jsx)와 [Graphite 예시](../scripts/component-reference/carbon-core/Graphite.svelte)에서 목록, 파일 업로드, 검색과 메뉴 버튼은 크기를 명시해 같은 크기끼리 비교한다. 기존 Svelte 사용자가 생략한 옵션의 기본값은 유지한다.

### 상태표를 읽는 방법

- **대표 측정 대상**은 IBM React·스타일 1.118.0과 실제로 대조한 범위다. 40종은 `output/playwright/carbon-table/core.json`의 `results`와 `diff`, 표는 같은 위치의 `report.json`을 사용한다. 이전 비교에서 같은 글꼴 파일을 제공한 뒤 40종 × 세 너비의 대표 수치가 일치했다. 표는 세 너비에서 React 15건, Svelte 12건, Graphite 15건을 측정하고 공통 행 조작 9건을 확인했다.
- **이전 조작**은 각 행에 연결된 브라우저 검사에서 실제 수행한 동작이다. 고정 Svelte의 공개 속성·이벤트와 비교한 검사도 포함한다. 원본을 같이 실행했는지는 개별 검사 코드에서 구분한다. 예를 들어 페이지 나누기는 원본 화면과 대조하며, 포함 목록은 Graphite에서 변형별 행 높이와 조작을 검사한다.
- **조작 확인**은 해당 검사 범위만 통과했다는 뜻이다. **재검사 확인**은 첫 실행에서 실패한 뒤 다시 실행해 확인한 항목이다. **수정 후 확인**은 추가로 드러난 문제를 고친 뒤 같은 절차를 다시 실행한 항목이다. 로그는 `output/playwright/carbon-header/all1/`과 재실행한 `serial*/`·`batch2/`·`final1/`의 `runs.txt` 및 검사 이름별 로그에 있다. 전체 76개 검사 중 첫 실행에서 70개가 통과했다. 나머지 6개는 재실행과 기준 보완 후 확인했다. Text의 별도 재실행 결과는 `output/playwright/foundations/layout-test.log`에 있다. 마지막 열은 이전에 같은 조건으로 교차 검사하지 않은 조합이다.
- [기초 규격](foundations.md#기초-규격의-독립-대조)은 네 테마와 세 레이어, 글자 역할, 아이콘 도형과 모션을 별도로 검증한다. 개별 부품의 상태별 검사를 대신하지 않는다.

2026-12-13에 공식 웹 42개 경로의 사용 지침·규격·접근성 본문 126개를 직접 확인했다. UI shell은 세 경로, Multiselect는 Dropdown과 같은 경로다. [보관 번역](../references/docs/components/README.md)과 구분한다. AI label은 웹 갱신일이 2026-11-03으로 보관본보다 늦다.

이름은 해당 조건을 설명한 웹 탭으로 연결된다. 조건은 해당 변형에서 확인할 동작이다. 검사 링크와 이전 결과는 실제 다룬 범위에만 적용한다. 조건 전체가 통과했다는 뜻은 아니다.

| 공식 웹                                                                                                                | 확인할 조건                                              | 동작 검사                                                                                                                                                               | 대표 측정 대상                                  | 이전 조작             | 추가 확인 조합                                  |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | --------------------- | ----------------------------------------------- |
| [Accordion](https://www.carbondesignsystem.com/building-blocks/core/components/accordion/guidelines)                   | 헤더 전체 클릭과 Enter·Space로 펼침 전환                 | [단일·다중 펼침과 Space](../scripts/component-tests/accordion.mjs)                                                                                                      | 아코디언 버튼                                   | 조작 확인             | 긴 제목과 아이콘을 함께 둔 펼침 전환 중 픽셀    |
| [AI label](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/accessibility)                  | Enter·Space로 열고 포커스 유지, Esc로 복귀               | [설명 열기와 작업 영역](../scripts/component-tests/ai-label.mjs)                                                                                                        | 설명 버튼                                       | 조작 확인             | 작업이 있는 설명을 좁은 패널에서 연 상태        |
| [Breadcrumb](https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb/accessibility)              | 현재 페이지를 표시하면 마지막 비링크                     | [탐색 이름과 구분자](../scripts/component-tests/breadcrumb.mjs)                                                                                                         | 링크                                            | 조작 확인             | 긴 경로를 접고 펼칠 때 마지막 링크의 위치       |
| [Button](https://www.carbondesignsystem.com/building-blocks/core/components/button/accessibility)                      | 아이콘 전용은 호버와 포커스에 이름 표시                  | [크기·아이콘·배지](../scripts/component-tests/button.mjs)                                                                                                               | 버튼                                            | 조작 확인             | 아이콘·긴 이름·처리 중 표시가 겹치는 순간       |
| [Checkbox](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/accessibility)                  | Tab으로 개별 진입, Space로 독립 선택                     | [그룹·오류·선택](../scripts/component-tests/checkbox.mjs)                                                                                                               | 선택 라벨                                       | 재검사 확인           | 혼합 선택을 해제한 직후 포커스 표시             |
| [Code snippet](https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet/accessibility)          | Enter·Space로 복사, 방향키로 스크롤                      | [접힘·펼침과 포커스](../scripts/component-tests/code-snippet.mjs)                                                                                                       | 한 줄 코드 영역                                 | 재검사 확인           | 여러 줄 펼침 뒤 스크롤 끝의 가림막              |
| [Contained list](https://www.carbondesignsystem.com/building-blocks/core/components/contained-list/accessibility)      | 기본은 정적, 조작형은 Tab과 Enter·Space                  | [제목·머리글·구분선](../scripts/component-tests/contained-list.mjs)                                                                                                     | 목록 항목                                       | 조작 확인             | 제목 내 작업과 행 내 작업의 포커스 순서         |
| [Content switcher](https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher/accessibility)  | Tab 한 번, 수동은 방향키 이동 후 Enter·Space 확정        | [패널 연결과 선택](../scripts/component-tests/content-switcher.mjs)                                                                                                     | 선택 버튼                                       | 조작 확인             | RTL에서 비활성 항목을 건너뛴 선택 표시          |
| [Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)                 | 펼침·선택·정렬은 독립, 펼침이 선택보다 앞                | [정렬·선택·검색·열 설정](../scripts/component-tests/data-table.mjs) · [필터와 행 작업](../scripts/component-tests/table-actions.mjs)                                    | [표·헤더·막대와 경계 클릭](data-table-audit.md) | 수정 후 확인          | 열 필터와 일괄 작업·페이지 이동의 동시 상태     |
| [Date picker](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker/guidelines)               | 달력의 방향키 이동과 Enter로 범위 양 끝 확정             | [방향키·날짜 선택·Escape](../scripts/component-tests/date-picker.mjs)                                                                                                   | 날짜 입력                                       | 조작 확인             | 날짜 범위를 입력하다 달력이 월 경계를 넘는 순간 |
| [Dropdown](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/accessibility)                  | 미선택 시 Enter·Space는 열기, ↓는 첫 옵션 진입           | [비활성 항목과 키보드](../scripts/component-tests/dropdown.mjs)                                                                                                         | 목록 선택 영역                                  | 조작 확인             | 긴 선택값과 경고 아이콘의 동시 배치             |
| [File uploader](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/accessibility)        | 드롭 영역도 Enter·Space로 파일 선택                      | [파일 선택과 허용 형식](../scripts/component-tests/file-uploader.mjs)                                                                                                   | 업로드 버튼                                     | 조작 확인             | 실패와 재시도가 섞인 여러 파일의 행 작업        |
| [Form](https://www.carbondesignsystem.com/building-blocks/core/components/form/accessibility)                          | 추가 도움말 아이콘은 키보드로 열기                       | [레이블·제출·초기화·RTL](../scripts/component-tests/form.mjs)                                                                                                           | 여러 줄 입력                                    | 조작 확인             | 제출 오류로 도움말 길이가 변할 때의 재배치      |
| [Inline loading](https://www.carbondesignsystem.com/building-blocks/core/components/inline-loading/accessibility)      | 설명 또는 아이콘 제목으로 상태 전달                      | [오류·완료 알림](../scripts/component-tests/loading.mjs)                                                                                                                | 진행 표시와 문구                                | 조작 확인             | 대기에서 완료로 바뀔 때 화면 낭독 순서          |
| [Link](https://www.carbondesignsystem.com/building-blocks/core/components/link/accessibility)                          | 밑줄 없는 링크도 포커스 시 밑줄                          | [호버·누름·포커스](../scripts/component-tests/link.mjs)                                                                                                                 | 링크                                            | 조작 확인             | 여러 줄 링크의 포커스 윤곽과 끝 아이콘          |
| [List](https://www.carbondesignsystem.com/building-blocks/core/components/list/accessibility)                          | 정적 항목은 Tab 제외, 내부 링크는 조작 유지              | [번호·표식·들여쓰기](../scripts/component-tests/list.mjs)                                                                                                               | 목록 항목                                       | 조작 확인             | 번호가 두 자리로 바뀌는 중첩 목록 들여쓰기      |
| [Loading](https://www.carbondesignsystem.com/building-blocks/core/components/loading/accessibility)                    | 로딩 시작을 보조 기술에 알림                             | [오버레이·지연·모션](../scripts/component-tests/loading.mjs)                                                                                                            | 회전 전 크기                                    | 조작 확인             | 중첩 패널 위 오버레이의 가장자리와 가림 범위    |
| [Menu](https://www.carbondesignsystem.com/building-blocks/core/components/menu/accessibility)                          | 열면 첫 항목 진입, 하위 메뉴는 → 열기·← 닫기             | [방향키·비활성·Escape](../scripts/component-tests/menu.mjs)                                                                                                             | 메뉴 버튼                                       | 수정 후 확인          | RTL에서 긴 하위 메뉴를 연 뒤의 가로 범위        |
| [Menu buttons](https://www.carbondesignsystem.com/building-blocks/core/components/menu-buttons/accessibility)          | Enter·Space로 열고 첫 항목 진입, Esc 닫기                | [크기별 메뉴 버튼](../scripts/component-tests/menu.mjs)                                                                                                                 | 메뉴 버튼                                       | 조작 확인             | 좁은 화면에서 분할 버튼의 두 영역과 열린 메뉴   |
| [Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/specifications)                       | 작업 유형별 버튼 너비와 초기 포커스                      | [포커스·닫기·모바일 작업](../scripts/component-tests/modal.mjs)                                                                                                         | 대화 상자와 닫기 버튼                           | 조작 확인             | 긴 제목·스크롤 본문·위험 작업을 함께 둔 상태    |
| [Multiselect](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/accessibility)               | 일반형 Enter·Space로 선택 전환, Esc 닫기                 | [범위 선택과 전체 선택](../scripts/component-tests/multi-select.mjs)                                                                                                    | 복수 선택 영역                                  | 재검사 확인           | 검색 필터와 부분 선택이 함께 있는 목록          |
| [Notification](https://www.carbondesignsystem.com/building-blocks/core/components/notification/accessibility)          | 작업형 알림은 처리·닫기까지 포커스 유지                  | [알림 역할과 너비](../scripts/component-tests/notification.mjs) · [작업과 변형](../scripts/component-tests/notification-variants.mjs)                                   | 닫기 버튼                                       | 조작 확인             | 긴 제목·본문·작업이 함께 있는 알림의 줄바꿈     |
| [Number input](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/accessibility)          | Tab 한 번, 입력과 ↑↓ 증감, 증감 버튼은 Tab 제외          | [기본 입력·읽기 전용·RTL](../scripts/component-tests/number-input.mjs)                                                                                                  | 숫자 입력                                       | 조작 확인             | 오류 상태에서 숫자 한계에 도달한 증감 버튼      |
| [Pagination](https://www.carbondesignsystem.com/building-blocks/core/components/pagination/accessibility)              | 페이지 버튼 Enter·Space, 말줄임은 선택 메뉴              | [크기와 페이지 상태](../scripts/component-tests/pagination.mjs)                                                                                                         | 비활성 이동 버튼                                | 조작 확인             | 긴 번역과 마지막 페이지의 크기 선택 영역        |
| [Popover](https://www.carbondesignsystem.com/building-blocks/core/components/popover/accessibility)                    | 열 때 버튼에 포커스 유지, Tab으로 내부 진입              | [내부 클릭·닫기](../scripts/component-tests/portal.mjs)                                                                                                                 | 내용과 기준점 간격                              | 조작 확인             | 중첩 스크롤 영역에서 전환 중인 화살표 위치      |
| [Progress bar](https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar/accessibility)          | 라벨과 도움말 변경을 보조 기술에 전달                    | [진행률과 값 설명](../scripts/component-tests/progress-bar.mjs)                                                                                                         | 진행 영역                                       | 조작 확인             | 진행 중 오류로 바뀔 때 설명과 막대의 정렬       |
| [Progress indicator](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator/guidelines) | 가로 단계는 ←→로 이동                                    | [단계 목록과 상태](../scripts/component-tests/progress-indicator.mjs)                                                                                                   | 단계 버튼                                       | 조작 확인             | 여러 줄 단계명·오류·현재 단계의 동시 표시       |
| [Radio button](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/accessibility)          | 그룹 Tab 한 번, 미선택 시 첫 항목, 방향키 선택           | [Space와 방향키 이동](../scripts/component-tests/radio-button.mjs)                                                                                                      | 선택 라벨                                       | 조작 확인             | 긴 선택지와 그룹 오류가 함께 있을 때의 정렬     |
| [Search](https://www.carbondesignsystem.com/building-blocks/core/components/search/accessibility)                      | Enter 제출, Esc 지우기, 값이 있으면 다음 Tab은 지우기    | [입력과 도움말 연결](../scripts/component-tests/search.mjs)                                                                                                             | 검색 입력                                       | 조작 확인             | 검색어가 있을 때 닫기와 지우기 버튼의 구분      |
| [Select](https://www.carbondesignsystem.com/building-blocks/core/components/select/accessibility)                      | 현재 선택값에서 방향키 이동, Esc 닫기                    | [값 타입과 초기화](../scripts/component-tests/select.mjs)                                                                                                               | 선택 상자                                       | 조작 확인             | 긴 선택값·오류·비활성 상태의 실제 색상          |
| [Slider](https://www.carbondesignsystem.com/building-blocks/core/components/slider/accessibility)                      | 방향키 조절, Shift 조합은 큰 단위                        | [초기값·방향·레이블](../scripts/component-tests/slider.mjs)                                                                                                             | 이동 손잡이                                     | 조작 확인             | 범위 양끝 손잡이가 가까워질 때의 값 표시        |
| [Structured list](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/guidelines)       | 선택형 단일 선택, 행 전체 클릭, Tab·↑↓ 이동과 Space 선택 | [선택과 역할](../scripts/component-tests/structured-list.mjs)                                                                                                           | 행                                              | 조작 확인             | 정렬·선택·여러 줄 행의 아이콘과 기준선          |
| [Tabs](https://www.carbondesignsystem.com/building-blocks/core/components/tabs/accessibility)                          | 탭 목록에서 Tab으로 패널 또는 첫 조작에 진입             | [키보드 정지점과 비활성](../scripts/component-tests/tabs.mjs)                                                                                                           | 탭 버튼                                         | 조작 확인             | 넘치는 탭에서 현재 항목의 스크롤과 포커스       |
| [Tag](https://www.carbondesignsystem.com/building-blocks/core/components/tag/accessibility)                            | 읽기 전용은 Tab 제외, 제거형은 닫기 아이콘 포커스        | [색·버튼·키보드](../scripts/component-tests/tag.mjs)                                                                                                                    | 태그                                            | 조작 확인             | 긴 이름의 제거 버튼과 인접 태그의 간격          |
| [Text input](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/accessibility)              | 비밀번호 표시를 Enter·Space로 전환                       | [오류·포커스·비밀번호](../scripts/component-tests/text-input.mjs)                                                                                                       | 텍스트 입력                                     | 조작 확인             | 비밀번호 표시 전환과 검증 오류가 겹친 상태      |
| [Tile](https://www.carbondesignsystem.com/building-blocks/core/components/tile/accessibility)                          | 클릭형 Enter 실행, 단일 선택 그룹은 Tab 한 번            | [그룹 선택과 폼](../scripts/component-tests/tile.mjs)                                                                                                                   | 타일                                            | 조작 확인             | 긴 이름과 선택 표시·작업 아이콘이 겹친 상태     |
| [Toggle](https://www.carbondesignsystem.com/building-blocks/core/components/toggle/accessibility)                      | Enter·Space로 상태 전환                                  | [폼 속성과 상태](../scripts/component-tests/toggle.mjs)                                                                                                                 | 전환 트랙                                       | 재검사 확인           | 다국어 켜짐·꺼짐 라벨과 이동 중인 손잡이        |
| [Toggletip](https://www.carbondesignsystem.com/building-blocks/core/components/toggletip/accessibility)                | 버튼으로 열고 내부 Tab 이동, Esc·이탈로 닫기             | [열기·방향·포털·포커스](../scripts/component-tests/toggletip.mjs)                                                                                                       | 도움말 버튼                                     | 재검사 확인           | 좁은 패널의 포털 안에서 Tab으로 나가는 순간     |
| [Tooltip](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/accessibility)                    | 호버·포커스로 표시, Esc·포커스 이탈로 닫기               | [열림 상태와 접근성 연결](../scripts/component-tests/tooltip.mjs)                                                                                                       | 도움말 버튼                                     | 조작 확인             | 화면 모서리에서 긴 설명의 자동 방향 전환        |
| [Tree view](https://www.carbondesignsystem.com/building-blocks/core/components/tree-view/accessibility)                | Tab 한 번으로 선택 노드 또는 첫 노드 진입                | [키보드 탐색·선택·RTL](../scripts/component-tests/tree-view.mjs)                                                                                                        | 트리 항목                                       | 조작 확인             | 깊은 선택 노드의 긴 이름과 펼침 아이콘          |
| [UI shell](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/accessibility)           | 첫 Tab에 본문 건너뛰기, 도구 48×48과 이름 표시           | [헤더](../scripts/component-tests/header-content.mjs) · [측면 탐색](../scripts/component-tests/side-nav.mjs) · [탐색 조합](../scripts/component-tests/ui-shell-nav.mjs) | 상단 헤더                                       | 조작 확인 · 시각 차이 | 긴 이름·RTL·두 도구 전환 시 포커스와 패널 위치  |

## 웹과 구현이 다를 때

1. **조작과 접근성부터 확인한다.** [헤더](header-reference.md)는 전역 아이콘의 48×48px 영역과 이름 노출을 따로 확인한다. [아이콘 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)의 툴팁은 필수다. 접근성 이름만으로는 [호버·포커스 표시와 Esc 닫기](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/accessibility)를 증명할 수 없다. [툴팁 내용으로 포인터를 옮겨도 표시를 유지한다](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/guidelines). [검색](https://www.carbondesignsystem.com/building-blocks/core/components/search/accessibility)은 아이콘 실행 또는 포커스로 펼치는 두 형태가 있다. 펼친 뒤에는 입력에 포커스가 있어야 한다.
2. **선택 방식에 따라 나눈다.** [드롭다운](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/accessibility)과 일반 복수 선택은 기존 선택이 있으면 열 때 해당 항목에 진입한다. [콤보 상자](../scripts/component-tests/combo-box.mjs)와 검색형 복수 선택은 Space를 문자로 입력한다. [구조화 목록](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/guidelines)은 단일 선택형에서 행 클릭으로 선택과 해제를 지원한다. 선택 표시의 실험 옵션은 외형을 바꾸며 동작은 같다. Space는 선택, 재입력 해제는 미규정이다. 다중 선택과 정렬은 별도 구현이다. [페이지 탐색](https://www.carbondesignsystem.com/building-blocks/core/components/pagination/accessibility)의 말줄임 메뉴는 Space·↑·↓로 열고 Enter·Space로 확정하거나 Esc로 닫는다. 순환은 선택 사항이다.
3. **표는 동작 영역을 분리한다.** [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)과 [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility)에 따라 정렬·선택·펼침이 서로 실행되지 않아야 한다. 펼침은 아코디언처럼 Enter·Space로 전환한다. 전체 펼침은 선택 사항이다. 일괄 작업 중 개별 작업 비활성화는 권고다. [규격](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/specifications)의 일괄 막대 본문은 xs 행에 sm을 연결하지만 표에는 xs 24px도 있고 md는 없다. 이 구간은 구현 간 높이 차이만으로 결함을 판정하지 않는다. [열별 필터](data-table-audit.md)는 요청된 확장이다. 가상화 방식은 웹 미규정이며, 어느 쪽도 펼침과 선택을 방해해서는 안 된다.
4. **모달은 웹 변형별로 잰다.** [일반·진행형](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)과 [버튼 너비 표](https://www.carbondesignsystem.com/building-blocks/core/components/modal/specifications)를 함께 적용한다. 정보만 보여 주면 하단 작업이 없다. 확인 하나는 오른쪽 50%, 두 개는 보조·주 작업 순서로 각 50%, 세 개는 오른쪽에 각 25%다. 진행형만 취소를 왼쪽, 이전·다음을 오른쪽에 둔다. 672px 미만에서도 가로 비율은 같다. 모바일의 별도 설명은 전체 높이 또는 하단에 붙는 콘텐츠 높이다. Native Mobile 베타의 세로 배치와 네 버튼은 웹 의무가 아니다. [초기 포커스](https://www.carbondesignsystem.com/building-blocks/core/components/modal/accessibility)는 입력 폼이면 첫 입력, 정보형은 닫기, 확인형은 주 작업, 파괴적 작업은 취소로 구분한다.
5. **글꼴과 행간을 따로 잰다.** [서체](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview)와 [글자 역할](https://www.carbondesignsystem.com/building-blocks/foundations/typography/type-sets)에 따라 기본 sans의 첫 후보는 IBM Plex Sans다. `heading-07`은 54px·행간 64px다. `helper-text-01`과 `helper-text-02`는 부모가 굵어도 400이다. [고정 CSS와 JS](foundations.md#글꼴과-행간)의 64.26px와 64.746px는 비교값이다. 동일 폰트로 맞춘 폭 검사는 기본 서체의 일치나 한글 글리프의 실제 표시를 보장하지 않는다.
6. **최소·최대 너비는 해당 영역에서 잰다.** [구조화 목록](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/specifications)은 기본형과 선택형 모두 최소 500px이다. 좁은 영역에서 다른 목록을 고려하라는 권고는 이 값의 예외가 아니다. 가로 스크롤을 위해 목록과 스켈레톤 바깥에 요소가 하나 추가됐다. 전달한 클래스는 목록 본체에 남으므로 부모의 직접 자식 선택자와 flex·grid 배치를 확인한다. [진행 단계](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator/specifications)는 단계당 최소 128px, [팝오버](https://www.carbondesignsystem.com/building-blocks/core/components/popover/specifications)는 컨테이너 최대 352px이다.

## 추가 조작으로 드러난 차이

아래 수치와 경로는 공식 웹 재검토 전의 비교 이력이다.

1. **표의 열 필터**. [예시](../preview/TableActionsPreview.svelte)의 그룹 필터에서 Enter → 아래쪽 화살표 → Enter로 동부를 선택했다. 필터는 적용됐지만 포커스가 본문으로 빠졌다. 다음 Tab에서 화면 위 테마 선택으로 이동했다. 390·768·1280px에서 재현했다. 기존 Escape 복귀와 마우스 선택 검사로는 이 문제를 발견할 수 없었다. 열별 필터는 확장 기능이고, 메뉴 항목 선택 후 키보드 복귀는 IBM OverflowMenu의 동작이다. 수정 후 세 너비에서 포커스가 필터 버튼으로 돌아왔고 다음 Tab에서 다음 열 정렬 버튼으로 이동했다. `output/playwright/foundations/`의 `before-table-keyboard.json`과 `after-table-keyboard.json`에서 확인할 수 있다.
2. **중첩 메뉴**. 390px에서 너비 288px인 메뉴의 하위 항목에 포커스를 두고 오른쪽 화살표를 눌렀다. 하위 메뉴의 오른쪽 끝이 Graphite에서 464px, 고정 Svelte에서 512px였다. 포커스는 이동했지만 두 구현 모두 화면을 벗어났다. 768·1280px에서는 넘치지 않았다. 두 예시의 자식 내용이 달라 하위 메뉴의 폭 자체를 비교하지 않았다. 화면 가장자리에서 위치를 보정한 뒤 390px의 하위 메뉴는 230~390px에 표시됐고 가로 넘침이 사라졌다. 이는 고정 Svelte의 제한을 보완한 부분이다. `output/playwright/foundations/`의 `before-menu-probe.json`과 `after-menu-probe.json`을 대조했다.
3. **UI shell**. [헤더 기준](header-reference.md)에 따른 개별 조합은 `output/playwright/carbon-header/results.json`에서 `global`, `nav`, `default`, `action`, `search`로 분리한다. 전역 아이콘·탐색·기본값은 React와, 패널용 문자열과 검색은 Svelte와 비교했다. 152개 상태의 수치 검사는 통과했다. 비교한 화면 전체에서 픽셀 차이가 있는 상태는 70개다. 지정한 조작 영역 안에 차이가 있는 상태는 검색에 포인터를 올리거나 검색어를 지운 8개다. Svelte의 아이콘 위치와 v11의 여백·호버 색상, 제품명 폭 차이가 남아 있다.

## 검증 한계

입력 중 키 처리는 브라우저에서 조합 이벤트와 키 코드를 재현했다. 실제 한글 입력기, 화면 읽기 프로그램과 실기기 터치 동작은 별도 검증이 필요하다. 비교 화면은 흰색 테마 기준이다. 어두운 테마와 RTL은 각 조작 검사가 다루는 조합에 한해서 확인한다.

## 이전 검사 기준을 바꾼 근거

- [코드 표시](../scripts/component-reference/carbon-core/index.html)에는 양쪽 문서에서 같은 IBM Plex Mono 400 파일을 제공했다. 그 전에는 React에서만 웹폰트를 불러와 숫자 123을 담은 영역이 세 너비 모두 71px와 69px로 달랐다. 원래 값은 `output/playwright/carbon-table/core-default.json`에 남겼다. 이전 비교 당시에는 소비자 기본 글꼴을 바꾸지 않았다.

- [Text 조작 검사](../scripts/component-tests/layout-primitives.mjs)는 기존 Svelte의 역할과 이벤트를 유지하고 비교용 복제본에만 v11 수치를 적용한다. Svelte가 공개한 34종 중 v11 JS와 배포 CSS가 다른 역할은 글꼴 4개(code 01·02, quotation 01·02)와 행간 2개(expressive heading 01, productive heading 07)다. 차이가 있는 역할의 목록도 검사한다. 592개 상태와 176개 경계를 다시 대조했다.

- AI label, Form, 헤더, ListBox에서 브라우저에 직접 flex-start와 flex-end를 지정한 대조 요소의 계산값이 flow-start와 flow-end로 반환됐다. 대응되는 값만 허용한다.
- Fluid 폼의 RTL 레이블은 [현행 폼 계약](components/form.md)에 따라 오른쪽에서 16px인지 확인한다. 왼쪽에서 16px인 조건은 LTR에서 유지한다.
- Text input은 100ms 고정 대기 대신 전환이 끝난 뒤 오류 색과 포커스 색을 비교한다.
- Toggletip은 인라인 논리 방향과 포털 물리 방향을 구분한다. 인라인 상하 정렬에서는 이름과 실제 가장자리 간격 4px을 함께 확인한다.
