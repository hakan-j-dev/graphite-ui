# Tabs

2026-10-28에 [공식 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/tabs/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/tabs/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/tabs/accessibility)과 [Svelte 문서](https://svelte.carbondesignsystem.com/components/Tabs.md)를 직접 확인했다. 공개 계약과 동작은 고정 `carbon-components-svelte` **0.113.1**의 Tabs·Tab·TabContent·TabsVertical·두 Skeleton과 등록·ID 선택·DOM 순서·수평 스크롤·roving focus·Tooltip handoff 원본을 기준으로 한다. 외형은 `@carbon/styles` **1.118.0**과 Svelte의 보완 CSS를 대조했다.

Tabs는 같은 맥락의 관련 정보를 여러 패널로 나눌 때 사용한다. 같은 콘텐츠의 형식·필터 전환은 [ContentSwitcher](content-switcher.md), 순서대로 완료하는 단계는 [ProgressIndicator](progress-indicator.md)를 따른다. 입력 순서와 단계 판단은 [입력 흐름](../patterns.md#입력-흐름-판단), 공통 크기와 글자 역할은 [기초 규격](../foundations.md)이 맡는다.

## 구현과 공개 계약

공개 부품 여섯 개는 `ui/Tabs.svelte`, `Tab.svelte`, `TabContent.svelte`, `TabsVertical.svelte`, `TabsSkeleton.svelte`, `TabsVerticalSkeleton.svelte`다. 내부 `TabsRoot.svelte`와 `TabsSkeletonFrame.svelte`는 중복 구조를 공유하며 `tabs.ts`가 등록·선택·키보드·스크롤과 공개 문맥 타입을 제공한다. 아이콘 전용 탭은 공용 `PortalTooltip`과 Tooltip handoff를 사용한다. 외부 Carbon Svelte 컴포넌트와 CSS를 실행 의존성으로 불러오지 않는다.

| 부품                 | 원본 계약                                                                                                                                                                                                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tabs                 | 바인딩 가능한 `selected=0`, `selectedId=undefined`. `activation="automatic"`, `type="default"`, `autoWidth=false`, `dismissible=false`, `fullWidth=false`, `iconOnly=false`, `iconSize="default"`, `size=undefined`. `children`과 패널용 `content` snippet을 제공한다.               |
| TabsVertical         | 같은 선택 바인딩과 `activation`, `children`·`content`. `size="xl"`. 수평 전용 너비·닫기·아이콘 전용 props는 제공하지 않는다.                                                                                                                                                         |
| Tab                  | `label=""`, `href="#"`, `disabled=false`, `tabindex="0"`, 자동 `id`, `secondaryLabel=""`, 선택적 `icon`, 바인딩 가능한 anchor `ref=null`, `tooltipDirection="bottom"`, `tooltipAlignment="center"`. 기본 snippet은 `{ selected }`를 받고 `secondaryChildren`은 보조 문구를 대체한다. |
| TabContent           | 자동 `id`, `lazy=false`, `unmountOnHide=false`, `flush=false`, `children`. 숨겨도 기본 콘텐츠는 유지하며 `lazy`는 첫 선택까지 마운트를 미룬다. `unmountOnHide`가 우선하여 숨길 때 콘텐츠를 해제한다.                                                                                 |
| TabsSkeleton         | `count=4`, `type="default"`, `size=undefined`. 수평 탭의 크기 상한을 동일하게 적용한다.                                                                                                                                                                                              |
| TabsVerticalSkeleton | `count=4`. 고정판에는 크기·방향 강제 props가 없다.                                                                                                                                                                                                                                   |

수평 `size`는 line의 상한을 `lg`, contained의 상한을 `xl`로 제한한다. 크기를 지정하지 않았을 때는 원본의 기본 높이와 보조 문구의 tall 분기를 유지한다. `iconOnly`는 레이블을 접근 가능한 이름과 툴팁으로 사용한다. 일반 탭의 icon은 오른쪽, 닫기 가능한 탭에서는 왼쪽에 놓이며 세로 탭의 icon도 앞에 놓는다.

Svelte 4의 슬롯·이벤트는 같은 의미의 Svelte 5 snippet·콜백으로 옮겼다. `onchange`는 `CustomEvent<number>`를, Tabs의 `ondismiss`는 `CustomEvent<{ id, label, disabled, hasSecondaryLabel, index }>`를 받는다. 닫기 요청만 알리고 배열에서 실제 항목을 제거하는 결정은 호출부가 맡는다.

`class`, `style`, `data-*`와 네이티브 이벤트는 Tabs의 navigation `div`, Tab의 `li`, TabContent의 panel `div`, Skeleton의 내부 탭 `div`에 전달한다. Tab의 `id`·`href`·`tabindex`는 anchor에 적용한다. `ref`도 같은 anchor다. Tab의 클릭 콜백은 원본처럼 선택 처리보다 먼저 호출한다. 기본 `#`는 선택만 처리하고, 다른 `href`는 네이티브 링크 이동을 유지한다.

## 선택과 동적 목록

`carbon:Tabs` 문맥과 공개 `CarbonTabsContext` 타입을 유지한다. 탭·패널 store와 ID·인덱스 조회, 선택·아이콘·너비·닫기 store, 등록·삭제·선택·닫기 함수를 제공한다. 수평 Tabs는 PageHeader의 `registerTabs`·`getBody`·`setType` 연결도 유지한다. [PageHeader와 필요한 레이아웃 부품](page-header.md)을 실제 Svelte로 이식했으며, 원본과의 배치 대조와 본문 패널·중첩 탭·동적 순서의 통합 검증을 마쳤다.

- `selectedId`가 지정되면 인덱스보다 우선한다. 안정적인 탭 ID를 주면 앞 항목의 추가·삭제나 DOM 순서 변경 뒤에도 같은 논리 탭을 유지하고 `selected`를 현재 인덱스로 맞춘다. 지정한 ID가 사라지면 이전 인덱스를 현재 목록 안으로 제한해 대체 항목을 선택한다.
- 지정한 ID나 인덱스가 비활성 탭을 가리키면 첫 활성 탭과 해당 패널을 선택한다. 탭이나 패널의 ID가 바뀌면 이전 등록을 같은 위치에서 교체하고, 제거되면 등록과 ARIA 참조를 비운다.
- Tab과 TabContent는 각 목록의 순서로 짝을 이룬다. `aria-controls`와 `aria-labelledby`는 그 관계를 양방향으로 제공한다. 탭과 패널을 함께 정렬해야 한다.
- 선택 인덱스가 바뀌면 `change`를 한 번 발생시키며, 같은 인덱스의 재선택은 새 change를 만들지 않는다. 초기 일반 선택은 이벤트를 발생시키지 않는다. `selectedId` 해석으로 초기 인덱스가 달라지는 경우는 원본 등록 이후의 선택 변경과 같다.
- 닫기 버튼과 Delete는 현재 등록 데이터로 `dismiss`를 알린다. 처리자가 포커스된 항목을 제거하면 같은 위치의 다음 탭, 없으면 마지막 탭으로 포커스를 복원한다. 호출자가 다른 요소로 포커스를 옮겼다면 그 포커스를 유지한다.

고정판은 자식 등록을 microtask로 묶는다. 서버 렌더에서 아직 선택이 해결되지 않은 모든 탭은 `aria-selected=false`이고 모든 패널은 숨겨진다. 기본 콘텐츠는 HTML에 포함되지만 lazy·unmountOnHide 콘텐츠는 포함되지 않는다. 기본값·인덱스·ID·비활성 ID·lazy·unmountOnHide의 실제 원본 SSR 7사례와 이식본을 대조해 같은 출력을 확인했다.

동일한 이벤트에서 없어진 탭을 재추가하면서 그 ID를 선택하면 배치 등록 전의 이전 목록으로 선택 ID가 먼저 보정되는 원본 한계도 유지한다. 원본에서 첫 탭 삭제 후 `items` 복원과 첫 ID 선택을 동시에 실행하면 둘째 ID가 유지됨을 직접 재현했다. 새로 등록한 항목을 외부에서 선택할 때는 등록이 끝난 다음 선택 값을 반영한다.

## 키보드·반응형·Tooltip

선택된 활성 탭만 Tab 키 정지가 되고 비활성 탭은 제외한다. 자동 활성화는 방향키 이동과 선택을 함께 처리한다. 수동 활성화는 포커스만 이동하고 Enter·Space로 선택한다. Home·End와 처음·끝 순환은 비활성 탭을 건너뛴다. 수평으로 넘치는 목록은 이동한 탭을 스크롤 영역에 넣으며 클릭용 이전·다음 버튼은 접근성 트리와 Tab 순서에서 제외한다.

세로 탭은 Carbon `md`에서 열 배치와 위·아래키를 사용하며 그 아래에서는 가로 행과 좌우키를 사용한다. 원본 CSS와 같은 전환점으로 표시와 키보드 방향을 맞춘다. 세로 레이블은 최대 두 줄, 작은 크기는 한 줄로 제한한다.

아이콘 전용 탭의 Tooltip은 포커스 시 즉시 열고, 호버 지연과 인접 탭 사이의 빠른 전환은 원본 handoff를 사용한다. 탭 묶음 안에서는 하나만 열린다. 툴팁은 수평 스크롤 컨테이너 밖으로 포털을 사용해 잘리지 않으며, 방향·정렬과 dialog·popover 내부 대상은 공용 PortalTooltip이 맡는다.

## 외형과 확인한 원본 차이

색상·글자·간격·모션은 Carbon 기초에 연결한 Tailwind 클래스로 정의한다. 세로 열의 고유 폭, 항목 사이 간격과 Skeleton 치수는 `references/carbon-reference/tabs-rules.mjs`로 원본에서 추출한다. 선택·비활성·호버·포커스, contained 배경·선택선, 닫기 버튼과 overflow fade를 함께 이식했다. 강제 색상에서는 시스템의 선택·비활성 색을 유지하며, 대비 선호에서는 점선 포커스를 제공한다. 동작 줄이기는 전환·Skeleton 모션과 부드러운 스크롤에 적용한다.

가로 contained 탭은 선택되지 않은 두 항목 사이에만 세로 구분선을 표시한다. 선택된 탭의 선은 순서와 관계없이 위쪽에 표시하며, 세로 배치에서는 논리 시작 쪽에 표시한다.

직접 재현한 아래 원본 불일치는 같은 공개 API의 의미를 유지하면서 정렬했다.

- 원본 세로 탭의 672px에서는 CSS가 열 배치지만 breakpoint observer가 가로 방향을 반환해 ArrowDown이 동작하지 않았다. 이식본은 CSS와 같은 `min-width:672px`로 판정한다. 671·672·673px를 각각 검증한다.
- 원본 RTL의 다음 버튼은 양수 scrollLeft로만 이동하므로, 너비 390px에서 목록이 넘쳐도 클릭 전후 scrollLeft가 0으로 남았다. 이식본은 RTL의 음수 scrollLeft를 논리 시작점 기준으로 계산하고 좌우키·버튼·fade 방향을 함께 맞춘다.

세로 레이블은 `@carbon/styles`의 두 줄 말줄임을 따르고 아이콘을 제외한 남은 너비를 사용한다. Svelte 보완 CSS의 최소 너비 100%를 같이 적용하면 앞 아이콘의 너비만큼 오른쪽이 잘리므로 그 추가 조건은 적용하지 않았다. 긴 레이블과 아이콘이 같은 항목 너비 안에 놓이는지 브라우저 치수와 화면으로 확인했다.

최신 Svelte 문서의 `navigation`, `dismissText`, TabContent의 자동 `{tabId}-panel` ID, 세로 탭과 Skeleton의 `orientation` 강제 API는 고정판에 없다. 최신 React의 button 기반 Tab·패널 자동 탭 정지도 고정판 anchor 계약과 구분한다. 후속 범위는 [전체 이식](../component-parity.md)에서 별도로 관리한다.

## 검증

독립 화면은 `src/lib/component-preview/TabsPreview.svelte`, 반복 조작은 `scripts/component-tests/tabs.mjs`다. 실행 중인 미리보기에서 `npm run test:browser -- tabs`로 검증한다.

2026-10-28 실제 Chromium에서 390·768·1280px × white·g100의 여섯 조합을 모두 통과했다. 기본 선택과 이벤트, ID 우선순위·잘못된 ID·앞 삽입·삭제·DOM 재정렬·빈 목록 복원, disabled, 자동·수동 활성화, Home·End·순환·닫기와 포커스 복원, 양방향 패널 ARIA, lazy·unmountOnHide·flush, 네이티브 속성·사용자 href·콜백·ref·snippet, 모든 크기·너비·종류·보조 문구·아이콘·Skeleton 개수를 확인했다. 아이콘 Tooltip의 포커스·호버·handoff와 스크롤 컨테이너 밖 표시도 통과했다.

추가로 671·672·673px에서 표시·ARIA·방향키가 일치함을 확인했고, RTL 선택·스크롤·끝 이동, 강제 색상·대비 선호·동작 줄이기와 Skeleton 모션 복원도 통과했다. 긴 세로 레이블과 아이콘, contained 보조 문구와 모바일 overflow는 캡처한 화면도 직접 확인했다. 페이지 가로 넘침과 브라우저 콘솔 오류·경고가 없었다. 원본 SSR 일곱 사례와 PageHeader 문맥 연결은 위의 별도 검증 근거를 따른다.

전체 Svelte·TypeScript 검사, 기초 검사, Tailwind 표기 검사와 해당 파일의 ESLint가 오류·경고 없이 통과했다. 물리 기기·화면 낭독기·VSCode 확장 진단은 이번 자동 브라우저 검증의 결과에 포함하지 않는다. 전체 저장소의 format·verify는 [통합 결과](../component-parity.md)에서 별도로 기록한다.

2026-10-29 PageHeader의 원본 배치 48사례와 여섯 조합의 실제 본문 연결 검증 후, 이 문서의 Tabs 여섯 조합도 다시 통과했다. 오류·경고는 0개다.
