# TreeView와 TreeViewNode

중첩된 데이터의 탐색·선택·체크를 표현한다. 공통 기초는 [기초 규격](../foundations.md), 전체 이식 범위는 [이식 현황](../migration.md)을 따른다.

## 원본과 구현 기준

2026-10-28에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/tree-view/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/tree-view/accessibility), [Svelte API](https://svelte.carbondesignsystem.com/components/TreeView.md)를 확인했다. 동작의 기준은 고정 `carbon-components-svelte` 0.113.1의 `TreeView`, `TreeViewNode`, `TreeViewNodeList`, `TreeViewNodeVirtual`과 체크·계층·가상화 보조 함수다. 온라인 React 기능 플래그를 Svelte 공개 API에 합치지 않는다.

외형은 고정 `@carbon/styles` 1.118.0의 `scss/components/treeview/_treeview.scss`다. 부모 라벨의 전용 행간은 원본에서 추출한 `type-tree-node-label`을 사용한다. 크기 이름은 Svelte의 `default`·`compact`를 유지하며 v11의 기본·작은 행에 대응한다.

`ui/TreeView.svelte`와 `TreeViewNode.svelte`는 Svelte 5 상태·바인딩·snippet과 네이티브 요소로 구현한다. 기존 Carbon 컴포넌트나 가공 CSS를 실행 의존성으로 가져오지 않는다. 상태 연산은 `tree-view.ts`, 자식과 공유하는 계약은 `tree-view-context.ts`에 둔다. 내부 재귀·가상 행은 같은 `TreeViewNode`를 사용하고 공개 기능은 원본대로 제공한다.

## 공개 계약

| 영역        | 지원 범위                                                                                                                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 데이터      | `nodes`, 문자열·숫자 `id`, `text`, `icon`, `disabled`, 링크 `href`·`target`, `hasChildren`, 중첩 `nodes`, 이벤트와 snippet으로 전달되는 추가 노드 데이터                                   |
| 상태 바인딩 | `activeId`, `selectedIds`, `expandedIds`, `checkedIds`, `indeterminateIds`, `scrollContainerRef`                                                                                           |
| 모양·이름   | `size="default\|compact"`, `labelText`, `hideLabel`, 루트 목록의 네이티브 속성과 `class`                                                                                                   |
| 강조 선택   | 단일 선택, `multiselect`, `multiselectMode="node\|shallow\|deep"`. 다중 선택은 Ctrl/Cmd 클릭, Shift 범위, Shift 위·아래, Ctrl+A와 Ctrl+Shift Home·End 지원                                 |
| 체크 선택   | `selectionMode="checkbox"`, `checkMode="node\|deep"`. 체크 모드에서는 강조 다중 선택 설정을 적용하지 않고, `indeterminateIds`를 체크값에서 계산                                            |
| 펼침        | `autoCollapse`, 중첩 펼침 상태 유지, 최초 펼침 후 자식 DOM 유지, 지연 불러올 가지의 `hasChildren`과 `childNodes`                                                                           |
| 가상화      | `virtualize`의 참·거짓·설정 객체, `maxVisibleRows`, 숫자 또는 CSS 길이 `containerHeight`, `overscan`. 화면 밖 노드로 키보드 이동하면 스크롤과 DOM 포커스를 함께 옮김                       |
| 콘텐츠      | `children({ node })`, `childNodes({ node })`, `labelChildren()`. 노드는 원본 데이터에 `expanded`, `leaf`, `selected`, `checked`, `indeterminate`를 합쳐 전달                               |
| 개별 알림   | `onselect`, `onfocus`, `ontoggle`, `oncheck`는 원본 이름의 `CustomEvent`와 현재 노드 상태를 전달                                                                                           |
| 변경 알림   | `onselectchange`, `ontogglechange`, `oncheckchange`는 각각 `select:change`, `toggle:change`, `check:change` 이벤트에 전체 ID와 `added`·`removed`를 전달. 체크 변경에는 부분 체크 ID도 포함 |

원본의 `on:select` 등은 같은 이벤트 내용을 받는 Svelte 5 콜백으로 옮겼다. `on:select:change`는 `onselectchange`처럼 연결한다. 외부 바인딩 변경도 변경 알림에 포함하고, 초기 상태를 같은 변경으로 중복 통지하지 않는다. `onkeydown`은 실제 키보드 이벤트를 전달한다.

`bind:this`로 다음 메서드를 사용한다.

- `expandAll()`, `collapseAll()`은 전체 펼침·접힘을 변경한다. 펼칠 자식이나 `hasChildren`이 없는 잎은 전체 펼침 목록에 넣지 않는다.
- `expandNodes(filterNode?)`, `collapseNodes(filterNode?)`는 원본의 필터 조건을 적용한다. 일부 부모를 접어도 자식의 기존 펼침 ID는 보존한다.
- `showNode(id, { expand?, select?, focus? })`는 기본적으로 조상을 펼치고 노드를 선택한 뒤 포커스한다. 세 동작은 각각 끌 수 있다.
- `getNode(id)`는 없으면 `null`, `getNodes(ids)`는 없는 ID를 제외한 원본 노드를 입력 순서로 반환한다.

`TreeViewNode`는 원본의 `leaf`, `id`, `text`, `disabled`, `level`, `posinset`, `setsize`, `href`, `target`, `icon`과 노드 snippet을 제공한다. 트리 문맥 안에서 사용하며 `computeTreeLeafDepth`, `findParentTreeNode`도 제공한다. 내부 `nodeData`·`virtual`은 루트의 재귀·가상 행 연결에 사용한다.

## 선택·키보드와 접근성

트리는 하나의 탭 정지를 제공한다. 위·아래 화살표와 Home·End는 표시된 노드 사이에서 포커스만 이동하고, 오른쪽은 펼침 또는 첫 자식, 왼쪽은 접힘 또는 부모 이동을 수행한다. 문자 탐색은 빠른 연속 입력과 같은 문자 반복을 구분한다. Enter는 가지를 펼치거나 접으며 선택하고, Space는 펼침 상태를 유지하며 선택한다. 링크의 Enter는 브라우저 이동을 보존한다.

강조 선택과 체크값은 별개다. 체크 모드에서 행 본문 클릭은 활성 노드를 바꾸고 체크박스 클릭 또는 Enter·Space만 체크값을 바꾼다. 링크 노드는 체크박스를 그리지 않는다. 깊은 체크·선택은 비활성 하위 트리를 건너뛰며, 자식을 해제할 때 조상의 체크 씨앗도 지워 다시 체크되지 않게 한다. `node` 체크 모드에서는 조상과 자식이 독립적이다.

루트 `tree`, 노드 `treeitem`, 자식 `group`, 단계·형제 위치·전체 형제 수, `aria-expanded`, `aria-current`, `aria-selected` 또는 삼중 `aria-checked`를 제공한다. 가상 행에도 원래 계층 정보가 남는다. 긴 라벨은 원본처럼 말줄임과 브라우저 기본 제목으로 전체 내용을 확인한다. 꺾쇠의 회전에는 원본 모션을 쓰고 동작 줄이기에서는 전환을 생략한다.

## 검증

2026-10-28 실제 Chromium의 390·768·1280px와 `white`·`g100`에서 재귀·가상화 두 모드를 각각 조작했다. [반복 가능한 브라우저 검사](../../scripts/component-tests/tree-view.mjs)는 `npm run preview` 실행 후 `node scripts/check-component-browser.mjs tree-view`로 실행한다.

- 기본·작은 행의 실제 높이, 밝은·어두운 색, 아이콘 유무, 긴 라벨, 비활성, 부모·잎, 세 단계 중첩, RTL의 가로 넘침을 확인했다.
- 방향키·Home·End·문자 탐색·Enter·Space, 다중 선택의 node·shallow·deep, Ctrl/Cmd·Shift 조합, 삼중 체크·개별 체크, 포인터 체크의 중복 이벤트 방지, 선택과 체크의 분리를 확인했다.
- 외부 활성·선택·펼침·체크 바인딩, 일곱 공개 메서드, 사용자 라벨·노드·지연 콘텐츠 snippet, 자식 데이터 갱신과 링크 Enter 이동을 확인했다.
- 500개 데이터에서 표시 구간만 렌더링되고 마지막 비활성 행을 건너뛰는지, 원래 형제 수·위치가 남는지, 목록 축소 뒤 스크롤이 보정되는지, 포커스된 행이 제거된 뒤 컨테이너에서 키보드 조작을 이어가는지 확인했다. 기본 설정·숫자 높이·CSS 높이도 조작했다.
- 중첩 트리에서 부모 포커스가 자식 라벨의 테두리까지 켜지지 않는지 확인했다. 실제 스크린샷으로 기본 데스크탑과 어두운 모바일의 라벨·체크·들여쓰기를 검토했다.
- 체크 상태는 고정 Svelte 원본과 5,632개 입력·변경 조합을 직접 비교해 일치했다. [독립 상태 검사](../../scripts/tests/tree-view.test.mjs)는 비활성 하위 트리·숫자 ID·부분 체크·자식 해제·선택 깊이·계층 위치를 재검증한다.

이 부품의 ESLint·Svelte 진단과 기초 검사에서 오류·경고가 없었다. 저장소 전체 검사 결과는 전체 이식 기록에서 관리한다. 실제 서비스 데이터 저장, 물리 기기, 화면 낭독기, 다른 브라우저의 검증은 포함하지 않는다.
