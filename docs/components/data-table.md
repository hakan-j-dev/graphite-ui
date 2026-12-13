# 데이터 테이블(DataTable)

[2026-12-14 웹 기준 점검](../audit-web-content.md)에 현재 판정과 변경 근거를 정리했다. 아래 고정 구현 비교는 이전 이식 기록이다.

여러 열의 데이터를 비교하고 정렬·검색·선택·확장과 일괄 행동을 제공할 때 쓴다. 표는 본문의 주된 영역에 충분한 폭으로 두고 표 안의 표나 좁은 컨테이너는 피한다. 스프레드시트의 대체가 필요하거나 셀 자체보다 복잡한 상호작용이 중심이면 다른 구성을 검토한다.

## 열 필터와 행 작업

[열 필터 예시](../../preview/TableActionsPreview.svelte)와 [원본 측정 결과](../data-table-audit.md)를 함께 참고한다. 다음 두 기능은 선택 사항이다.

- 열마다 `headers`의 해당 항목에 `actions` 스니펫을 지정한다. 직접 구성하는 경우 `TableHeader`의 `actions`를 쓴다. 버튼은 정렬 버튼 옆에 놓인다. 정렬 버튼 안에 들어가는 `cellHeader`에는 다른 버튼을 넣지 않는다. 필터 값, 대상 행, 페이지와 선택 초기화 시점은 호출자가 정한다.
- 행 끝에 작업을 넣으려면 `rowActions` 스니펫과 열 이름 `rowActionsLabel`을 지정한다. 스니펫은 `row`, `rowIndex`, `rowSelected`, `disabled`를 받는다. 일괄 작업 중에는 이 영역이 비활성화된다. 버튼 표시에도 `disabled`를 반영한다.

`TableHeader`의 번역 키 `translationIds`는 모듈과 인스턴스에서 모두 읽을 수 있다.

## 원본과 이식 범위

2026-10-29에 Carbon 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)와 [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility)을 확인했다. [규격](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/specifications)과 고정 `carbon-components-svelte` 0.113.1의 본체·타입·유틸리티, `@carbon/styles` 1.118.0의 기본·정렬·확장·행동·Skeleton SCSS를 기준으로 공용 표와 하위 부품을 구현한다. 원본 저작권과 Apache-2.0 라이선스는 코드에 표시한다.

공용 `DataTable`은 원본 API를 제공한다. 업무 입력·필터·선택의 추가 정책은 소비자가 조합한다. 공통 글자·색상·간격·모션과 검증 기준은 [디자인 시스템](../README.md)과 [기초 규격](../foundations.md)을 따른다.

AI 표시와 설명 조합은 고정 `@carbon/react` 1.118.0의 Table 부품과 같은 버전의 전체 SCSS를 과거 이식 시 비교했다. Svelte 본체와 하위 부품의 이식, React의 프레임워크 전용 API 적응과 공식 범주 전체 집계는 [전체 이식 현황](../component-parity.md)에서 구분한다.

## 공용 API와 동작

### 데이터와 표시

- `headers`는 원본 `key`, `value`, 중첩 키, `display`, 빈 머리글과 숨긴 열, 정렬·메뉴·정렬 방향·너비 설정을 제공한다. 셀과 이벤트에 전달하는 `cell`은 `key`, `value`, `display`와 `empty`·`columnMenu`·`columnAlign` 메타데이터를 유지한다.
- `rows`는 고유한 ID를 갖는 객체 목록이다. 공용 API와 선택·확장·문맥의 ID 타입은 행의 타입을 따르며 문자열로 제한하거나 변환하지 않는다. `rowClass`, 강조 행, zebra와 정적·고정 배치를 제공한다.
- [웹 크기 표](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)에 따라 `size`와 문맥의 기본값은 `md`다. 행은 xs·sm·md·lg·xl 순으로 24·32·40·48·64px다. `compact`, `short`, `medium`, `tall`은 각각 xs·sm·md·xl에 대응한다. `medium`의 이전 48px이 필요하면 `lg`를 지정한다. 기본 도구 막대 높이는 같은 순서로 24·32·48·48·48px이다. 웹은 md에 대응하는 도구 막대 크기를 명시하지 않는다.
- 네이티브 table·thead·tbody와 열 머리글을 사용하며 제목·설명은 접근성 이름에 연결한다. 제목과 설명이 없을 때 표 이름은 호출자가 제공한다. 읽기 전용 셀에는 별도 탭 정지를 추가하지 않는다. 머리글과 행은 같은 크기를 사용하며 여러 줄의 내용에는 큰 행을 선택한다.
- `stickyHeader`, 최대 높이, `scrollContainerRef`, 제목·설명·푸터와 네이티브 속성·이벤트를 제공한다. 본체의 속성은 바깥 컨테이너에, `tableProps`는 실제 table에 전달한다.

### 정렬·검색·페이지·가상화

- 열별·전체 정렬 함수, `bind:sortKey`, `bind:sortDirection`, `sortAlways`와 취소 가능한 `onsort`를 제공한다. 순서는 `none → ascending → descending → none`이며 `sortAlways`는 해제 단계를 생략한다. `onsort`에서 `preventDefault()`하면 내부 정렬 상태를 갱신하지 않는다.
- 정렬 버튼의 기본 접근 가능한 이름과 title은 실제 다음 동작을 안내한다. 내림차순 다음에 정렬을 해제하면 IBM React 1.118.0처럼 해제를 안내한다. 열별 설정이나 표 전체의 `sortAlways`가 해제 단계를 건너뛰면 오름차순으로 안내한다. 고정 Svelte는 두 경우 모두 오름차순을 안내했다. `tableHeaderTranslateWithId`를 지정하면 기존 두 번역 키로 오름차순·내림차순을 안내한다. 해제 문구는 `tableHeaderClearSortLabel`로 지정한다. 단독 `TableHeader`는 정렬 순서를 정하지 않는다.
- `filterRows`와 ToolbarSearch는 기본·사용자 검색과 `remove`·`hide` 전략을 제공한다. 기본 검색은 현재 표시하는 비어 있지 않은 열의 문자열·숫자와 중첩 키를 검사한다. `hide`는 행을 마운트한 채 숨기며 페이지 또는 가상화를 켜면 원본처럼 `remove`로 처리한다.
- `page`와 `pageSize`로 페이지 범위를 정한다. 가상화는 페이지를 적용하지 않고 일정 행 높이를 전제로 한다. 펼친 행과 가상화의 조합은 원본도 지원하지 않는다. 가상 목록의 `onscrollend`는 원본의 끝 32px 범위 진입과 재진입·목록 증가 조건으로 발생한다.
- `refreshRow(id)`와 `refreshCells()`는 반응 상태 밖의 원본 객체를 직접 바꾼 경우에도 그린 셀을 갱신한다. 공개 `carbon:DataTable` 문맥의 `tableRows`는 쓰기 가능한 store이며 `set`·`update`한 목록을 표시에 반영한다. `filterRows`는 원본 `rows` 속성을 기준으로 검색하고 그 결과를 store에 반영한다.

### 선택·확장과 이벤트

- `selectable`, `batchSelection`, `radio`, `allowDeselect`와 `bind:selectedRowIds`로 단일·다중 선택을 제공한다. `nonSelectableRowIds`는 선택에서 제외한다. Shift 범위는 정렬한 현재 목록 순서로 계산하며 필터에 가려진 행과 선택 제외 행을 건너뛴다.
- 전체 선택과 전체 확장은 필터에 포함된 목록을 대상으로 하며 목록 밖 ID를 보존한다. 원본 기본값은 일부 선택 상태에서 전체 해제다. 머리글 체크박스는 전체·일부·선택 없음의 세 상태를, 행 체크박스는 두 상태를 표현한다.
- `expandable`, `batchExpansion`, `bind:expandedRowIds`, `nonExpandableRowIds`로 행과 전체 확장을 제공한다. 접힌 상세 행은 `aria-controls` 연결을 유지하면서 화면과 접근성 트리에서 숨긴다. 선택과 확장을 함께 쓰면 확장 조작이 선택 앞에 온다. 확장 콜백에서 읽는 바인딩 값은 이미 갱신된 상태다.
- 원본 이벤트는 `onclick`, `onclickcell`, `onclickheader`, `onclickrow`, `onclickheaderselect`, `onclickrowselect`, `onclickheaderexpand`, `onclickrowexpand`, `onmouseenterrow`, `onmouseleaverow`, `onsort`, `onscrollend` 콜백으로 제공한다. `CustomEvent.detail`과 이벤트 이름을 유지한다.
- 빈 머리글은 클릭 이벤트를 내보내지 않는다. 일반 셀 안의 네이티브 input·label 클릭은 셀·행 이벤트를 원본 순서로 전달한다. 중첩 표 클릭은 클릭 대상에서 가장 가까운 표에서만 처리한다. 메뉴·선택 조작은 별도 조작으로 처리하며 행 클릭을 중복 알리지 않는다.

### 콘텐츠와 하위 부품

원본 슬롯은 `children`, `cell({row, cell, rowIndex, cellIndex, rowSelected, rowExpanded})`, `cellHeader({header})`, `expandedRow({row, rowSelected})`, `expandIcon({expanded, row, props})`, `footerCell({header, index})`, `titleChildren({props})`, `descriptionChildren({props})` snippet으로 제공한다.

`TableContainer`·`Table`·`TableHead`·`TableBody`·`TableFoot`·`TableRow`·`TableCell`·`TableHeader`를 직접 조합할 수 있다. 제목·설명의 접근성 이름 문맥과 네이티브 속성 전달을 유지한다. `DataTableSkeleton`은 열·행 수, 크기, 제목·툴바 표시와 zebra를 제공한다.

Toolbar는 표 크기 문맥을 읽고 Content·BatchActions·Search와 연결한다. BatchActions는 선택 개수·취소·비활성 영역과 취소 후 포커스, Search는 검색·펼침·지연·결과 ID·`clear()`를 제공한다. ToolbarMenu·ToolbarMenuItem은 원본 Menu 계열을 재사용한다. ToolbarDensity는 크기 바인딩과 변경 이벤트를, ToolbarColumnVisibility는 머리글 바인딩·숨긴 열 설정과 마지막 표시 열의 숨김 방지를 제공한다.

제목은 데이터의 공통점과 용도를 알리고 설명은 출처와 부연을 담는다. 열 제목과 행동 라벨은 짧게 쓴다. 행 호버는 비교 위치를 알리며 비활성·선택·포커스는 원본 역할을 따른다.

## AI 표시와 확장 행 조합

공식 AI 표시는 전체 표·행·열·개별 셀의 네 범위를 제공한다. `TableContainer.aiEnabled`는 전체 표 테두리와 본문의 그라데이션만 켜며 `decorator` snippet은 별도로 받는다. 제목이나 설명 없이 장식만 표시할 수 있고, 이 컨테이너는 자식 AI label 크기를 강제하지 않는다.

- `TableHeader`는 `slug ?? decorator`를 사용한다. 바로 조합한 AI label은 `mini`로 정규화하고 `kind`를 유지한다. 정렬 가능한 머리글은 설명 버튼을 정렬 버튼 밖의 형제로 두므로 설명을 열어도 정렬하지 않는다. 일반 요소도 유지하며, 정렬하지 않는 빈 머리글은 장식만 표시하지 않는다.
- `TableCell.hasAILabelHeader`는 해당 열의 셀 그라데이션만 선택한다. 개별 셀 AI는 호출자가 `AILabel kind="inline" size="md"`를 내용과 함께 조합하며 행·열의 AI 상태나 생성 근거 값을 자동으로 만들지 않는다.
- `TableDecoratorRow`의 `decorator`는 장식용 `td`다. AI label을 `mini`로 표시하며 일반 요소와 문자열은 표시하지 않는다. 이전 API `TableSlugRow.slug`는 일반 요소도 보존하며 문자열만 전달하면 보이는 내용과 최소 너비에서 제외한다. `TableRow`와 확장 부모 행은 실제 장식 셀 조합을 읽어 AI 표면을 표시한다. `TableRow.isSelected`는 합성 표의 선택 표면을 표시하며 실제 선택 값은 호출자가 관리한다.
- `TableExpandRow`는 호출자가 `isExpanded`·`isSelected`를 관리하고 `onexpand`에서 새 상태를 반영하는 제어형 `tr`다. `aria-label`·`aria-controls`·`expandHeader`와 선택적 아이콘 설명을 제공한다. 장식 셀은 `decorator` 명명 snippet에, 선택·값 셀은 기본 `children`에 넣어 AI 장식 → 펼침 → 선택 → 값 순서로 표시한다. React가 직접 자식 타입을 검사해 재배열하는 동작을 이 명시적인 snippet 구분으로 연결했다.
- `TableExpandedRow`는 `colSpan`과 내용을 받는 바로 다음 형제 `tr`다. 접히면 `inert`를 적용하고 상세 안에 있던 포커스를 펼침 버튼에 돌린다. 자식 영역의 포인터 진입·이탈은 부모의 호버 표면으로 연결한다. 직접 전달한 네이티브 `onmouseenter`·`onmouseleave`는 원본처럼 각 내부 처리를 대체한다. 확장·선택·호버의 셀 경계와 그림자는 전체 고정 스타일의 우선순위를 따른다.
- 선택 부품을 직접 조합하는 예시는 선택 `TableCell`의 `data-table-selection-cell` 구조 표식으로 선택 칸과 확장 본문의 간격을 연결한다. 이는 업무 데이터나 선택 상태가 아니며 기존 `DataTable`의 선택 API와 렌더러를 바꾸지 않는다.

React의 element 타입 검사와 `cloneElement`는 Svelte snippet의 요소 표시 범위와 크기 문맥으로 연결한다. 따라서 일반 snippet 자식은 마운트될 수 있고, 임의의 요소에 React 전용 `size` prop을 복제하거나 React 자식 타입의 동일성·생명주기를 제공한다고 주장하지 않는다. 장식 snippet에는 AI label이나 지원하는 일반 요소 하나를 직접 조합한다. 빈 snippet은 존재하는 조합으로 다루며 속성을 생략한 상태와 구분한다.

AI 설명 안의 내용·작업 콜백과 생성 근거는 호출자가 제공한다. 이 부품은 값 수정, 생성 이력이나 되돌리기 상태를 소유하지 않는다.

## 검증

`npm run test:browser -- data-table`은 실제 Chromium의 390·768·1280px와 white·g100의 6개 조합으로 공용 표를 검증한다. 정렬·선택·확장, 필터·페이지·가상화, 툴바와 메뉴, 가로 스크롤을 확인했다. 공개 `tableRows.set/update`와 원본 행 기준 검색 복원, 확장 콜백의 읽기·쓰기, snippet·클릭의 셀 메타데이터, 빈 머리글의 이벤트 억제, 실제 OverflowMenu와 일반 input·label의 이벤트 순서, boolean ID 선택도 확인했다.

`data-table-ssr.test.mjs`는 boolean 선택·라디오와 객체 ID를 포함한 17개 서버 표시·선택 상태, 정렬 비교 200개, 중첩 키 5개와 초기 문맥 3개를 고정 원본과 대조한다.

독립 검증은 실제 주문·계정 API 조회·저장, Firefox·Safari, 물리 기기와 화면 낭독기 검증을 포함하지 않는다. CLI 전체 검사와 VSCode 확장 진단도 별개다. AI 조합의 독립 범위는 아래 원본 대조에 따른다.

AI 조합은 `data-table-ai-ssr.test.mjs`에서 실제 고정 React의 51개 서버 의미 구조와 대조한다. 장식·이전 slug 우선순위, 일반 요소와 긴 문자열·빈 장식과 혼합 fragment, mini 크기, 네이티브 셀 순서와 확장 접근성 속성을 포함한다. `data-table-ai-static-reference.mjs`는 React와 전체 고정 Carbon 스타일을 실제 Chromium에서 렌더링한 두 테마의 140개 일반·확장 행, 크기·방향·선택·펼침·부모/자식 호버 상태를 보관한다. 원본 SCSS의 일부 규칙만 따로 렌더링하지 않는다.

`npm run test:browser -- data-table-ai`는 390·768·1280px와 white·g100의 여섯 조합에서 보관한 실제 표면과 그라데이션·셀 경계·그림자·여백·장식 크기를 대조한다. 네 AI 범위의 설명 열기·작업·닫기, 정렬 버튼 분리, 선택·펼침 독립 상태, 체크박스·라디오, 긴 문자열의 최소 너비와 제목 없는 전체 표, 강제 색상·동작 줄이기·열린 상태의 제거도 확인한다. 기본 `data-table`과 실제 서비스 컴포넌트의 `service-lists` 여섯 조합은 공유 Table 부품 변경의 회귀 범위다.

비첫 선택 행의 마지막 보정은 일반 행·확장 부모의 네 원본 벡터를 영구 기준에 추가한 뒤, 기존 첫 선택 확장 행 두 벡터와 함께 여섯 화면 조합의 18개 상태를 다시 대조했다. 이 실행에서 AI 설명·선택·펼침과 열린 상태의 제거도 다시 확인했다. 앞서 통과한 136개 원본의 328개 화면 대조와 기본 표·서비스 목록 12개 조합은 유지하며, 원본 재생성 전후의 기존 136개 측정값도 같았다.
