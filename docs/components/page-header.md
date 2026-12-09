# PageHeader와 레이아웃 의존 부품

2026-10-29에 공식 Svelte의 [PageHeader](https://svelte.carbondesignsystem.com/components/PageHeader.md), [Box](https://svelte.carbondesignsystem.com/components/Box.md), [Text](https://svelte.carbondesignsystem.com/components/Text.md), [Heading과 Section](https://svelte.carbondesignsystem.com/components/Heading.md) 문서를 직접 확인했다. 공개 계약과 동작은 고정 `carbon-components-svelte` **0.113.1**의 실제 Svelte·선언 파일과 보완 CSS를 기준으로 한다. 온라인 최신 계약과 고정판의 차이는 아래에서 구분한다.

## PageHeader

| 계약                                               | 동작                                                                                                                                              |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`, `eyebrow`, `eyebrowIcon`, `subtitle`      | 제목, 상위 문맥, 앞 아이콘과 보조 문구를 표시한다. 제목은 가장 가까운 Section의 의미 수준을 따른다.                                               |
| `size="default"` 또는 `"sm"`                       | 제목의 원본 글자 역할과 헤더 간격을 선택한다. 공통 수치는 [기초 규격](../foundations.md)을 따른다.                                                |
| `fill="background"` 또는 `"layer-01"`·`"layer-02"` | 원본 배경과 contained 탭의 연결 표면을 선택한다.                                                                                                  |
| `sticky=false`, `stickyOffset=0`                   | 가장 가까운 스크롤 영역에 고정한다. 숫자 0~13은 Box의 원본 위치 척도이며 문자열은 CSS 길이다. 화면 스크롤에 따른 축소나 별도의 애니메이션은 없다. |
| `grid=false`, `true`, `"full-width"`               | 제목과 본문에 원본 Grid 컨테이너의 정렬·여백·최대 너비를 함께 적용한다. `full-width`는 최대 너비를 해제한다.                                      |
| `hideDivider=false`                                | 아래 구분선 표시를 정한다. contained 탭은 선택된 탭과 본문 표면을 연결하므로 구분선을 표시하지 않는다.                                            |
| `ref`                                              | 바인딩 가능한 실제 `header` 요소다. 네이티브 속성·이벤트·class·style도 같은 요소에 전달한다.                                                      |

Svelte 4의 슬롯은 같은 이름의 Svelte 5 snippet으로 옮겼다. `breadcrumb`, `breadcrumbEnd`, `titleStart`, `titleChildren`, `titleEnd`, `description`, `actions`, `meta`, `tabs`, `tabsEnd`를 제공하며 기본 `children`은 헤더 뒤 본문에 놓인다. `titleChildren`은 문자열 `title`을 대체한다. 고정 선언에만 있는 `Page` 이름은 실제 원본 템플릿에 출력 경로가 없으므로 수용하되 렌더링하거나 네이티브 속성으로 전달하지 않는다.

`carbon:PageHeader`는 처음 등록한 Tabs 문맥 하나를 보관한다. Tabs는 본문 DOM의 직접 자식 패널과 짝을 맞추며 종류를 헤더에 전달한다. 본문은 같은 `carbon:Tabs`를 제공한 뒤 PageHeader 문맥을 지워, 패널 안에 새로 놓은 Tabs가 바깥 헤더에 등록되지 않게 한다. 첫 Tabs가 사라졌을 때 다른 Tabs를 자동으로 등록하는 정책은 추가하지 않는다. 선택·ID·동적 순서와 키보드의 계약은 [Tabs](tabs.md)를 따른다.

제목·설명·탭의 원본 배치는 유지하면서 간격은 부모 컨테이너에서 정한다. 원본의 열 gap과 설명 위 margin을 부모의 인접 자식 선택자에 합쳐 같은 좌표를 만든다. 탭 행이 헤더의 아래 여백·구분선과 이어지는 음수 여백은 유지한다. `--ccs-page-header-padding-block`과 `--ccs-page-header-row-gap`의 호출자 변경도 지원한다. 스타일은 Tailwind로 표현하며 별도 원본 CSS를 실행에 연결하지 않는다.

## Box와 Stack

Box는 `tag="div"`와 바인딩 가능한 `ref`, 네이티브 속성·이벤트·class·style을 제공한다. 링크의 `href`와 버튼의 `disabled` 등 동적 태그의 네이티브 속성도 고정 선언처럼 받는다.

- 배경 `fill`, 테두리 종류·선·두께·방향, `shadow`, 너비·최대·최소 너비와 `fullWidth`를 제공한다.
- 전체·가로·세로·물리 네 방향의 padding과 margin, 높이·최대·최소 높이, gap, 네 방향 위치를 제공한다. 숫자 너비와 테두리 두께는 px이고, 숫자 높이·간격·위치는 원본 척도다. 문자열 길이와 0, `height`·`minHeight="viewport"`의 원본 처리를 유지한다.
- `position="relative"|"sticky"`, `display="block"|"flex"|"inline-flex"|"grid"`, 열 수, 방향, 정렬, 줄바꿈, grow와 overflow를 제공한다. grid의 숫자 `columns`는 같은 비율의 열을 만든다.
- `hideBelow`·`hideAbove`는 원본의 여덟 표시 경계를 사용한다. 이 경계는 해당 공개 props의 동작이며 앱의 전역 화면 구간을 추가하지 않는다. 고정 CSS에 정의가 없는 `hideBelow="sm"`과 `hideAbove="max"`는 표시를 바꾸지 않는다.

숫자 전체 간격과 축 간격이 함께 있으면 원본 CSS의 생성 순서를 따른다. 큰 전체 값은 작은 축 값을 덮고, 물리 방향 값은 축 값보다 우선한다. 문자열·0의 인라인 우선권도 보존한다. 숫자를 임의 px로 바꾸거나 모든 경우에 축 값을 우선하는 새 규칙을 만들지 않는다.

Stack은 `gap=1`, `orientation="vertical"`, `align="stretch"`, `justify="start"`, `wrap="nowrap"`, `inline=false`, `tag="div"`, `ref=null`을 제공한다. gap은 0~13 또는 문자열이며 문자열은 호출자 style 뒤에 추가한다. `as=true`이면 자체 요소를 만들지 않고 `children({ props })`로 계산한 네이티브 속성·문자열 class·style을 전달한다. 실제 요소와 ref 연결은 호출자가 소유한다. 기본 모드의 children에는 원본처럼 슬롯 인자를 전달하지 않는다.

## Text, Heading과 Section

Text의 기본은 `tag="p"`, `type="body-long-01"`이다. 고정판의 공개 글자 역할과 `inherit`, 열 가지 `color`, 세 가지 `weight`, `italic`, 다섯 `family`, 줄바꿈·balance·pretty, 최대 너비와 전체 너비를 제공한다. 기본 글자 역할은 앱의 기존 서체 연결을 따르며 명시적으로 고른 `family`는 고정 원본의 각 글꼴 계열을 사용한다. 성공 색과 굵기·기울임·글꼴 선택은 원본에서 생성한 기초를 소비한다.

`lines`를 지정하면 말줄임을 적용한다. 한 줄의 `clamp="front"`는 원본의 RTL 앞부분 말줄임이며, 여러 줄은 끝부분 말줄임이다. 줄 수를 바꾸거나 해제할 때 클래스와 `--ccs-truncate-lines`를 함께 갱신한다. 호출자의 네이티브 속성과 style은 유지한다. 업무 본문을 임의로 말줄임하는 정책은 추가하지 않는다.

`balance`·`pretty`는 원본 CSS의 뒤쪽에서 적용되므로 `wrap="nowrap"`이나 한 줄 말줄임과 함께 지정해도 줄바꿈을 허용한다. 둘을 함께 지정하면 pretty가 우선한다. 이 조합을 강제로 한 줄에 고정하는 새 정책은 추가하지 않는다.

Heading의 의미 수준은 `carbon:Section`을 따르며 바깥 문맥이 없으면 h1이다. `type`은 시각적 역할만 바꾼다. 역할을 생략한 h1~h6은 고정 원본의 productive heading 역할을 큰 순서부터 사용한다. Section은 `level=1`, `tag="section"`이며 중첩 수준을 6까지 올린다. 명시한 수준이 1이면 부모에서 추론하고 다른 수준이면 직접 지정한다. 고정판은 최초 수준만 문맥에 넣으며 이후 `level` 변경으로 자식 문맥을 다시 정하지 않는다. Section은 원본처럼 나머지 네이티브 속성을 전달하지 않는다.

온라인 최신 Box의 `absolute`, Text의 새 글자 역할, Section의 변경된 기본값·네이티브 전달은 고정판과 구분한다. 이식 범위를 넓혀 최신 API를 자동으로 추가하지 않는다.

## 검증

`layout-primitives-ssr.test.mjs`는 실제 고정 Svelte와 Box·Text·Stack의 네이티브 속성, PageHeader 슬롯과 중첩 제목 구조를 대조한다. 링크·버튼의 네이티브 타입도 컴파일 예시에 포함한다. 독립 화면과 반복 조작은 `LayoutPrimitivesReferencePreview.svelte`, `PageHeaderPreview.svelte`, `scripts/component-tests/layout-primitives.mjs`, `page-header.mjs`다.

SSR 55사례와 Svelte·ESLint·기초·간격·너비·페이지·글자 검사가 통과했다. 2026-10-29 Chromium에서 PageHeader의 원본 배치 48사례와 **390·768·1280px 각각의 white·g100** 조작을 통과했다. 전체 슬롯·grid·크기·배경·호출자 간격과 sticky 위치, 헤더와 본문 패널의 ARIA·동적 순서·외부 ID 선택, 중첩 탭의 문맥 분리, 행동·키보드·RTL·ref 해제와 재마운트를 확인했다. 강제 색상·동작 줄이기와 오류·경고 0개도 확인했고 기존 Tabs 여섯 조합을 다시 통과했다.

두 비교 화면은 실제 서비스 CSS를 함께 불러온다. 헤더 배치 대조에는 같은 일반 콘텐츠를 넣고, 자식 ButtonSet의 v11 고유 너비와 비활성 Tabs 표면은 현재 공용 부품의 실제 조합에서 따로 확인한다. 이전 Svelte 전체 CSS의 전역 문단 스타일과 자식 부품의 v10 수치를 PageHeader 자체의 규격으로 승계하지 않는다.

Text의 공개 API·구조는 고정 Svelte와 대조하고 글자 외형은 채택한 v11 기초로 확인한다. 유동 역할 중 expressive-paragraph-01·expressive-heading-04·display-04는 이전 Svelte CSS와 구간 또는 행간이 다르다. `text-typography-reference.mjs`가 앱 생성기와 분리해 실제 고정 `@carbon/type`의 export·`fluid()`에서 34개 역할을 읽으며, 배치 검증의 별도 비교 요소에 이 기준을 적용한다. placeholder·disabled 등 공용 색상 역할은 같은 방식으로 실제 고정 `@carbon/themes`의 값을 읽고, Text 고유 success는 위에서 구분한 원본 값을 유지한다. 원본 컴포넌트와 현재 기초 수치는 변경하지 않는다.

Box·Text·Stack·제목 구조·PageHeader의 **정적 592사례**, 여덟 표시 경계와 Grid 최대 너비를 포함한 **176사례**, 대표 여섯 화면 조합의 실제 조작을 통과했다. 호출자 속성·style·네이티브 button·select·링크·ref, 동적 태그와 최초 Section 문맥, 말줄임·nowrap·balance·pretty 조합과 외부 갱신·해제, Stack as의 이벤트와 요소 소유권, 가로 넘침 없음을 확인했다. 전체 format·verify는 통합 검증에서 기록한다.
