# StructuredList

관련 정보를 여러 행과 열로 읽거나 한 행 이상의 값을 선택하는 공용 부품이다. 실제 항목, 정렬된 데이터와 선택 후의 업무 처리는 호출부가 맡는다. 공통 글자·색상·간격과 검증 기준은 [기초 규격](../foundations.md)과 [디자인 시스템](../README.md#검증)을 따른다.

## 원본과 범위

2026-10-28에 [공식 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/accessibility), [Svelte 문서](https://svelte.carbondesignsystem.com/components/StructuredList.md)를 직접 확인했다. 구현 계약은 고정 `carbon-components-svelte` 0.113.1의 `src/StructuredList/` 7개 소스와 타입, 문맥·아이콘·ID 의존성을 대조했다. 외형은 `@carbon/styles` 1.118.0의 `structured-list`, `mixins`, 포커스와 Skeleton 원본을 기준으로 한다. Svelte 배포 CSS에만 있는 입력 래퍼, 행의 `focus-within`, 선택 아이콘 관계 선택자와 정렬 버튼 분기도 함께 옮겼다.

2026-12-13에 [웹 규격](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/specifications)을 대조했다. 기본형과 선택형의 최소 너비는 31.25rem(500px)이다. 더 좁은 영역에서는 목록 안에서 가로로 스크롤한다. 일반 셀과 정렬 버튼의 좌우 여백은 16px이며 flush에서는 시작 여백을 없앤다.

구현은 `src/lib/structured-list/`다. 패키지 실행 컴포넌트나 배포 CSS를 불러오지 않는다. 셀의 전용 최대 너비는 원본 추출 속성으로 연결하며 간격과 상태는 Tailwind 조합으로 표현한다. 선택 행의 호버는 원본 `any-hover` 범위를 유지하고, 포커스의 대비 선호는 `more`·`less`·`custom`을 모두 포함한다.

최신 Svelte 문서의 wrapper `name`, Skeleton `condensed`·`flush`는 고정판에 없는 API다. 공식 지침의 왼쪽 radio 아이콘 feature flag도 고정 Svelte의 공개 API에 없다. 이 범위는 [전체 이식](../component-parity.md)의 버전 차이 대조에 남기며, 이번 고정판 구현에 포함됐다고 기록하지 않는다. 공식 지침은 선택형의 다중 선택과 flush 조합을 권장하지 않지만, 고정 Svelte가 제공하는 공개 API 자체는 축소하지 않는다.

## 공개 계약

| 부품                     | 구현한 계약                                                                                                                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `StructuredList`         | `selected` 바인딩, `condensed=false`, `flush=false`, `selection=false`, `multiple=false`, 기본 CheckmarkFilled인 `icon`, `children` snippet, 선택 `onchange` CustomEvent와 네이티브 div 속성·이벤트           |
| `StructuredListBody`     | 기본 `rowgroup`, 단일 선택 `radiogroup`, 다중 선택 `group`. 문맥의 변경을 반영하고 독립 사용 시 기본 역할을 제공                                                                                              |
| `StructuredListHead`     | 기본 `rowgroup`, 선택형에서는 표 역할 생략. 콘텐츠와 네이티브 div 속성·이벤트 전달                                                                                                                            |
| `StructuredListCell`     | `head=false`, `noWrap=false`, `sortable=false`, `sortDirection="none"`, `active=false`, `sortAlways=false`, `translateWithId`, `onsort`, 콘텐츠와 네이티브 속성·이벤트. 인스턴스 `translationIds` export 유지 |
| `StructuredListRow`      | `head=false`, `label=false`, `value`, 콘텐츠와 네이티브 속성·이벤트. 선택 label의 아이콘 셀과 선택형 머리글의 숨김 설명을 원본대로 제공                                                                       |
| `StructuredListInput`    | `checked=false`와 `ref` 바인딩, `title`, `value="value"`, 생성 `id`, `name=""`, `tabindex="0"`, 네이티브 input 속성·이벤트. 문맥이 없으면 독립 radio로 동작                                                   |
| `StructuredListSkeleton` | `rows=5`, `columns=3`, 네이티브 div 속성·이벤트. 행·열 변경과 원본 머리글 너비 반복, Skeleton 모션                                                                                                            |

각 파일은 해당 공개 Props 타입을 내보낸다. `StructuredList`는 원본 이름의 `carbon:StructuredListWrapper` 문맥과 `CarbonStructuredListWrapperContext` 타입을 유지한다. 공개 store와 `update`, 읽기 전용 모드·아이콘 store, 입력 그룹 이름을 함께 제공한다.

- 단일 선택의 입력은 같은 자동 생성 이름으로 묶는다. 다중 선택은 checkbox이며 기본 이름은 비어 있다. 폼 제출에 사용할 이름은 고정판 원본처럼 각 Input에 지정한다.
- `selected`는 단일 모드에서 문자열, 다중 모드에서 배열이다. 단일에서 다중으로 바뀌면 현재 값을 배열로 감싸고, 다중에서 단일로 바뀌면 첫 항목을 선택한다. 빈 단일 값은 빈 배열로 변환한다. 외부 값과 모드 전환은 선택 이벤트를 발생시키지 않고 사용자 선택은 `CustomEvent.detail`로 알린다.
- 자식 Input의 초기 `checked`는 문맥에 등록한다. 행의 `value`는 선택 배경을 위한 값이며 실제 선택 조작과 접근성 상태는 네이티브 input이 맡는다. 행을 삭제해도 호출자의 `selected`를 임의로 지우지 않는다.
- 선택 행은 label과 input을 연결해 행 클릭을 지원한다. 2026-12-13 웹 지침 대조에 따라 단일 선택에서 선택한 행을 다시 클릭하면 `selected`가 `undefined`가 된다. 기존 `onchange`에는 선택값만 전달하고 해제는 `onclear`로 알린다. Tab·Shift+Tab과 위아래 화살표는 선택을 유지하고 포커스만 옮긴다. Space·Enter로 선택한다. 선택한 행에서 Enter를 다시 누르면 마우스 클릭과 같이 해제한다. Row의 폐기된 인스턴스 `tabindex` export는 유지하지만 행에 탭 정지를 추가하지 않는다. 입력의 탭 순서는 Input의 `tabindex`로 정한다.
- 정렬은 `none → ascending → descending → none`이며 `sortAlways`는 마지막 단계를 `ascending`으로 돌린다. 비활성 정렬 열을 누르면 `ascending`부터 시작한다. `onsort`는 다음 방향만 알리며 배열 정렬과 활성 열 변경은 호출부가 반영한다. 선택형이 아닐 때 머리글에 `aria-sort`를 표시한다. 정렬 버튼의 `onclick`도 원본의 이벤트 순서대로 호출한다.

### 원본 폼 초기화의 한계

고정판 Input은 `form.reset()`을 선택 store나 `checked` 바인딩에 연결하지 않는다. 실제 원본을 동일한 Svelte 런타임에서 렌더링해 확인한 결과, `checked=true`여도 `defaultChecked=false`이며 reset은 DOM 입력을 선택 해제하고 `selected` 값과 이벤트는 유지한다. 이 원본 동작을 보존했다. 업무 폼에서 값까지 초기화하려면 호출부가 초기화할 `selected`를 함께 관리해야 한다. `required`, `disabled`, `name`과 폼 데이터 구성은 네이티브 input 규칙을 따른다.

## 검증

`StructuredListPreview.svelte`와 `npm run test:browser -- structured-list`로 Chromium의 390·768·1280px와 white·g100을 확인했다. 행 클릭, Space·Enter·방향키, 비활성 건너뛰기, 자동 그룹 이름, 단일·다중 전환과 외부 값, 이벤트 상세·중복 억제, checked·ref 바인딩, 초기 선택, 동적 행 추가·삭제·복원, 아이콘 교체, 네이티브 폼 데이터·필수 입력·reset, 정렬 순환·번역·역할, condensed·flush 간격과 Skeleton 변경을 조작했다.

RTL, 강제 색상, 동작 줄이기와 복귀, `prefers-contrast`의 세 활성 값도 확인했다. 페이지 가로 넘침과 브라우저 실행 오류·경고는 없었다. 모바일 어두운 테마의 선택 행과 긴 설명은 렌더링 결과로 확인했다. 서버 렌더링에서도 wrapper의 초기 선택과 자식의 초기 `checked`를 HTML에 반영함을 확인했다.

담당 파일 ESLint와 Svelte 검사는 오류·경고 없이 통과했다. 전체 저장소 통합 검사는 [전체 이식 진행](../component-parity.md)에 기록한다. 물리 기기·화면 낭독기·VSCode 확장 진단은 실행하지 않았다.
