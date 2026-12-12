# Breadcrumb, BreadcrumbItem, BreadcrumbSkeleton

페이지의 계층과 상위 위치로 돌아가는 링크를 표현한다. 주 탐색을 보조하며, 사용자가 순서대로 완료해야 하는 업무 단계에는 ProgressIndicator를 검토한다. 공통 글자·간격·화면 구간과 검증은 [디자인 시스템](../README.md), 전체 API 이식 범위는 [전체 컴포넌트 이식](../component-parity.md)을 따른다.

## 원본과 구현 기준

2026-10-28에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb/accessibility), [Svelte API](https://svelte.carbondesignsystem.com/components/Breadcrumb.md)를 확인했다. 동작은 고정 `carbon-components-svelte` 0.113.1의 세 컴포넌트와 타입 선언, 외형은 고정 `@carbon/styles` 1.118.0의 `scss/components/breadcrumb/_breadcrumb.scss`를 기준으로 한다. Svelte가 추가한 고정 방향·사용자 구분자·선행 아이콘 규칙은 같은 고정판의 `css/white.css`를 대조한다.

현재 Core 지침은 한 줄을 유지하면서 넘치는 중간 항목을 OverflowMenu로 묶고, 표시한 현재 페이지는 링크로 만들지 않도록 권고한다. 고정 Svelte는 자동 세로·가로 전환과 가로 줄바꿈을 제공하며 `href`가 있는 현재 페이지도 링크로 유지한다. 2026-12-13에 확인한 웹 지침에 따라 현재 페이지는 `href`가 있어도 텍스트로 표시한다. 실제 화면에서 어떤 경로와 현재 위치를 표시하고 어디를 메뉴로 묶을지는 사용처가 결정하며, 공용 부품이 임의로 항목을 숨기지 않는다.

`ui/Breadcrumb*.svelte`와 `breadcrumb-context.ts`는 Svelte 5 snippet, 공용 `Link`, 네이티브 요소와 Tailwind 유틸리티를 사용한다. 기존 Carbon 컴포넌트나 가공 CSS를 실행 의존성으로 가져오지 않는다. Skeleton 너비는 고정 Styles, 작은 선행 아이콘 크기는 고정 Svelte CSS에서 추출한다.

## 공개 계약

| 부품                 | 지원 범위                                                                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Breadcrumb`         | `noTrailingSlash=false`, `skeleton=false`, `labelText="Breadcrumb"`, `size="md\|sm"`, `orientation`, `separator`, `children()`. `count`는 Skeleton 전환에 전달           |
| `BreadcrumbItem`     | `href`, `isCurrentPage=false`, `icon`, `iconContent()`, `children({ props })`, 명시적인 `aria-current`                                                                   |
| `BreadcrumbSkeleton` | `noTrailingSlash=false`, `count=3`, `size="md\|sm"`, `orientation`, `separator`                                                                                          |
| 네이티브 속성·알림   | Breadcrumb는 `nav`, 항목은 `li`, Skeleton은 `div`에 `class`·`style`·`data-*`와 DOM 속성을 전달. 원본의 click·mouseover·mouseenter·mouseleave를 포함한 네이티브 콜백 지원 |

`orientation`을 생략하면 원본 `md` 경계 전에는 항목을 세로로 쌓고 경계부터 줄바꿈 가능한 가로 행을 만든다. `horizontal`은 모든 너비에서 가로 행, `vertical`은 모든 너비에서 세로 열을 유지한다. 컴포넌트 너비로 별도 전환점을 만들지 않는다. Skeleton도 같은 규칙을 사용한다.

문자열 `separator`는 CSS 의사 요소로, 컴포넌트는 `aria-hidden` 구분자 요소로 표시한다. 문자열은 CSS 문자열로 인코딩해 따옴표와 역슬래시도 보존한다. `noTrailingSlash`는 두 방식 모두 마지막 구분자에만 적용한다. Skeleton은 문자열 구분자를 표시하지만 원본처럼 컴포넌트 구분자는 렌더링하지 않는다.

선행 아이콘은 `icon` 컴포넌트 또는 원본 `icon` 슬롯에 대응하는 `iconContent()` snippet으로 제공한다. `href`가 있고 현재 페이지가 아니면 공용 Link 안에서 아이콘과 본문을 함께 렌더링한다. `href`가 없으면 아이콘 다음에 사용자 콘텐츠를 렌더링한다.

## 사용자 링크와 현재 위치

`href`를 생략한 항목의 `children({ props })`는 네이티브 `<a>`, 라우터 링크나 현재 위치 텍스트에 펼칠 `class`와 `aria-current`를 받는다. `href`가 있는 경로에서는 원본처럼 사용자 링크용 `props`를 전달하지 않는다.

```svelte
<BreadcrumbItem isCurrentPage>
  {#snippet children({ props })}
    <span {...props}>현재 문서</span>
  {/snippet}
</BreadcrumbItem>
```

`isCurrentPage`는 기본적으로 `aria-current="page"`를 전달하고 현재 위치 외형을 적용한다. 명시적인 `aria-current`가 있으면 그 값이 우선한다. `aria-current="page"`만 지정해도 현재 위치 외형을 적용하며, 사용자 콘텐츠 안에 직접 지정한 현재 위치도 같은 규칙을 따른다. 현재 위치는 기본 텍스트 색과 커서를 사용하고 hover 밑줄을 제거한다. 사용자 콘텐츠에서도 현재 위치는 링크로 만들지 않는다.

탐색은 이름 있는 `nav`와 `ol`·`li` 구조를 유지한다. 링크는 네이티브 Tab·Shift+Tab·Enter를 사용하고 구분자는 포커스 대상이 아니다. Skeleton은 `aria-hidden`으로 탐색에서 제외하며, 원본 반복 모션과 동작 줄이기 설정을 따른다.

`BreadcrumbItem`의 새 문맥과 고정 `carbon:BreadcrumbItem` 문맥을 함께 제공한다. OverflowMenu는 경로 문맥에서 가로 생략 아이콘과 작은 조작 치수, 링크 색·밑줄·안쪽 포커스, 전용 caret과 위치를 적용한다. Tooltip은 기존 공용 설명 본체를 소비하며 hover·키보드 포커스에서 메뉴 이름을 보여 준다. 메뉴 열기·화살표·Home·End·Escape와 링크 이동은 [Menu](menu.md)의 전체 계약을 유지한다.

## 넘침과 좁은 화면 조합

2026-10-29에 공식 사용·규격·접근성과 React 1.118.0의 [경로 조합 원본](../../references/carbon-reference/upstream/breadcrumb-stories-react-1.118.0.tsx)을 대조했다. 기본 조합은 BreadcrumbItem 안에 OverflowMenu·OverflowMenuItem을 넣는다. 현재 위치를 표시하는 경우 텍스트로 제공한다. 공용 Breadcrumb가 항목을 자동으로 숨기거나 경로를 고르지는 않는다.

`BreadcrumbOverflowPreview.svelte`는 사용처가 경로를 고르는 예시다. 큰 화면은 처음 경로와 마지막 두 항목을 유지하고 중간을 메뉴로 묶으며, 작은 화면은 메뉴 뒤 한 항목을 표시한다. 이 조합에서는 원본의 `orientation="horizontal"`과 한 줄 유지를 선택한다. 기본 Breadcrumb의 세로 전환·줄바꿈 API도 계속 제공한다.

외형은 고정 v11 SCSS를 따른다. 설치된 Svelte 0.113.1의 실제 비교 화면에서는 기본 조작 너비와 작은 아이콘의 세로 보정이 이 SCSS와 다름을 확인했다. 경로의 고유 높이·밑줄·작은 아이콘 오프셋·caret은 `breadcrumb-overflow-rules.mjs`가 선택한 v11 원본에서 추출한다. 설명 wrapper나 선행 아이콘이 있어도 실제 트리거와 메뉴의 배치 좌표를 맞춘다.

원본의 비포털 메뉴 위치는 고정 물리 좌표와 간격을 사용하며 화면 가장자리를 자동 보정하지 않는다. 390px RTL에서 같은 고정 Svelte 조합의 메뉴 오른쪽이 화면 밖으로 나가는 것을 재현했다. 검증 예시의 RTL 화면은 호출자가 `portalMenu`와 `flipped` 끝 정렬을 선택한다. 채택한 v11 caret은 RTL의 고정 논리 위치를 우선하므로, 원본 포털 끝 정렬과 조합하면 caret과 트리거가 떨어질 수 있다. 이 한계는 선택한 v11 스타일과 포털의 조합이며 설치된 Svelte의 이전 CSS가 같은 caret 규칙을 가진다는 뜻은 아니다. 공용 메뉴에 별도 화면 밀어 넣기 정책을 추가하지 않는다.

## 검증

2026-10-28 실제 Chromium의 390·768·1280px와 `white`·`g100` 조합을 각각 조작했다. 자동 배치의 원본 경계 직전과 경계인 671·672px에서도 표시와 링크 이동을 확인했다. [검증 화면](../../preview/BreadcrumbPreview.svelte)은 `npm run preview` 후 `?component=breadcrumb`, [반복 가능한 검사](../../scripts/component-tests/breadcrumb.mjs)는 `node scripts/check-component-browser.mjs breadcrumb`로 실행한다.

- 기본·작은 글자, 자동·고정 방향, 문자열·컴포넌트 구분자, 마지막 구분자 제거, 두 링크 경로의 아이콘과 snippet을 확인했다.
- 네이티브·사용자 링크의 Tab 이동·포커스·Enter·클릭, 네이티브 속성·이벤트 전달, 이름 변경, 현재 위치·명시적 ARIA 우선순위·hover·active 외형을 확인했다. 사용자 요소가 직접 지정한 `aria-current`도 호버 색상 전환이 끝난 뒤 기본색·밑줄 없음·기본 커서를 유지하는지 확인했다.
- 두 Skeleton 사용 경로의 기본·사용자·빈 개수, 원본 너비와 높이, 방향·구분자·속성 전달, 반복 모션과 실행 중 동작 줄이기 변경을 확인했다.
- 긴 경로의 줄바꿈, RTL 읽기 방향, 고대비 포커스, 제거·재생성을 확인했다. 기본 데스크탑과 어두운 모바일의 실제 스크린샷으로 링크·구분자·아이콘·Skeleton 배치도 검토했다.

`breadcrumb-overflow.mjs`는 390·768·1280px × white·g100에서 중간 경로와 작은 화면 축약, 두 크기의 조작·밑줄·포커스, Tooltip 이름, 숨긴 경로 링크 이동과 Home·End·Escape, 현재 위치 텍스트, 포털 수명·제거와 RTL 끝 정렬을 확인한다. 실제 설치된 원본 비교 화면과 caret·메뉴 간격도 확인했다. 기존 `menu`와 `breadcrumb`의 전체 브라우저 회귀를 함께 통과했다.

관련 ESLint와 Svelte 진단은 오류·경고가 없었다. 기초·글자·정식 Tailwind 표기 검사를 별도로 확인하며 저장소 전체 결과는 전체 이식 기록에서 관리한다. 화면 낭독기, 물리 기기와 다른 브라우저의 검증은 포함하지 않는다.
