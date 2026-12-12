# 페이지 나누기(Pagination)

## 원본과 이식 범위

2026-10-29에 Carbon 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/pagination/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/pagination/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/pagination/accessibility)과 [Svelte Pagination](https://svelte.carbondesignsystem.com/components/Pagination.md)·[PaginationNav](https://svelte.carbondesignsystem.com/components/PaginationNav.md)를 확인했다. 공식 페이지의 갱신 표기는 2026-09-30이다.

공개 계약과 동작은 설치된 `carbon-components-svelte` **0.113.1**의 세 공개 부품과 내부 PaginationItem·PaginationOverflow, 타입과 실제 렌더를 기준으로 한다. 외형은 고정 `@carbon/styles` **1.118.0**의 Pagination·PaginationNav SCSS, 작은 크기와 simple 조합은 고정 Svelte 배포 CSS를 함께 대조한다. 원본의 저작권과 Apache-2.0 라이선스를 표시하며 Svelte 5와 Tailwind로 구현한다.

원본 Main과 Skeleton의 `xs`·`sm`·`md`·`lg`, 기본 `md`를 보존한다. 공식 지침과 규격에 있는 Nav의 `sm`·`md`·`lg` 세 크기를 추가하되 고정 Svelte의 기본 `lg`를 유지한다. 온라인 설명의 기본 크기와 고정 API의 기본값은 구분한다.

Nav 화살표는 고정 Svelte의 Button 조합과 v11 React의 IconButton 조합이 다르다. Nav 내부의 비활성 SVG에는 공식 v11 외형의 `icon-disabled` 역할을 연결한다.

화면 전환은 채택한 [화면 구간 기준](../foundations.md#화면-구간과-반응형-전환)에 따라 고정 Svelte의 viewport `md` 경계를 사용한다. Core 1.118.0의 container query는 채택하지 않는다. 같은 viewport에서 칸이 좁아지면 자연스러운 넘침을 처리하며 조작 형태를 다시 바꾸지 않는다.

## 공개 계약

| 부품               | 속성과 콘텐츠                                                                                                                                                                                                                                               |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pagination         | `bind:page`(기본 1), `bind:pageSize`(기본 10), `totalItems`, `pageWindow`, `pageSizes`, `dynamicPageSizes`, `pagesUnknown`, `disabled`, `pageInputDisabled`, `pageSizeInputDisabled`, `simple`, `forwardButtonDisabled`, `backButtonDisabled`, `size`, `id` |
| Pagination 문구    | `forwardText`, `backwardText`, 각 `TextTooltipPosition`, `itemsPerPageText`, `itemText(min,max)`, `itemRangeText(min,max,total)`, `pageText(page)`, `pageRangeText(current,total)`, `pageSelectLabelText(total)`                                            |
| Pagination 콘텐츠  | `pageSelect({currentPage,totalPages,currentPageSize,selectLabelText})` snippet으로 기본 쪽 select를 바꾼다. 쪽 변경은 부모의 `bind:page`에 연결한다.                                                                                                        |
| PaginationNav      | `bind:page`(기본 1), `total`(기본 10), `shown`(기본 10), `loop`, `forwardText`, `backwardText`, `tooltipPosition`, `size`                                                                                                                                   |
| PaginationSkeleton | `size`와 바깥 div의 네이티브 속성·이벤트                                                                                                                                                                                                                    |

세 부품의 나머지 속성·class·style·네이티브 이벤트는 바깥 요소에 전달한다. Main은 div, Nav는 nav다. 원본에 없는 ref나 기본 콘텐츠 슬롯은 추가하지 않는다. 내부 Item·Overflow는 공개 export가 아니다. 최신 React의 0기반 Nav·`disableOverflow`·번역 API와 최신 Svelte에만 있는 쪽 번호 입력·전체 수 축소 보정은 고정 계약에 섞지 않는다.

원본 이벤트는 Svelte 5 콜백으로 옮기며 `CustomEvent.type`과 `detail`을 유지한다.

- 두 조작 부품의 `onchange`는 사용자 조작을 알린다. Main의 쪽 선택·화살표는 `{page}`, 크기 선택은 `{page,pageSize}`를 전달한다. Nav는 `{page}`를 전달한다.
- `onnextclick`과 `onpreviousclick`은 `click:button--next`·`click:button--previous` 이벤트를 먼저 전달하고 같은 조작의 `change`가 뒤따른다.
- Main의 `onupdate`는 반응형 page·pageSize 변화에 `{pageSize,page}`를 전달한다. 외부 바인딩과 상한 보정도 대상이며 사용자 `change`와 구분한다. 정상 초기화는 알리지 않는다. Nav에는 update가 없다.

## 선택과 표시

Main의 쪽 번호는 1부터 시작한다. 알려진 전체 수에서 현재 쪽이 상한을 넘으면 마지막 쪽으로 보정하며, 고정 원본에 없는 하한 보정은 추가하지 않는다. 크기를 바꾸면 현재 첫 항목의 위치를 보존하는 쪽으로 이동한다. `pagesUnknown`에서는 전체 쪽 상한과 다음 끝 비활성을 적용하지 않으며 크기 변경 때 현재 쪽을 유지한다.

`dynamicPageSizes`는 전달한 순서를 유지하고 전체 항목을 담을 수 있는 첫 크기까지만 남긴다. 유효한 크기 목록이 초기화 이후 바뀌어 현재 크기가 사라지면 첫 남은 크기와 1쪽으로 복구한다. 처음부터 목록에 없던 pageSize는 유지한다. `pageWindow`는 현재 쪽 주변의 native option 수를 제한하며 페이지마다 SelectItem을 등록하지 않는다.

`pageInputDisabled`와 `pageSizeInputDisabled`는 고정 원본처럼 해당 select 영역을 숨긴다. `simple`은 왼쪽 범위와 select 없이 현재 쪽 문구와 화살표만 표시한다. 수동 버튼 상태는 `override ?? 기본식`이므로 명시한 false는 전체 비활성이나 끝 경계의 기본값도 대체한다.

Nav는 `shown`에 최소 4를 적용해 처음·마지막 쪽과 현재 쪽 주변을 표시한다. 생략 목록은 Space와 위아래 화살표로 연다. `showPicker`를 사용할 수 없는 브라우저나 프레임은 네이티브 키 처리를 따른다. 생략한 쪽이 둘 이상이면 native select, 하나면 일반 번호 버튼, 없으면 아무것도 만들지 않는다. 중앙 번호 계산은 표시 창만 만들고 생략 목록은 원본처럼 모든 선택 가능한 option을 제공한다. `loop`는 양 끝을 순환한다. 전체 쪽 수가 줄어도 원본처럼 외부 page를 자동 보정하지 않는다.

## 키보드와 접근성

- Main의 두 select는 숨긴 레이블과 외부 레이블로 이름을 갖고 [Select](select.md)의 네이티브 동작을 사용한다. 쪽 select의 문자열은 숫자로 복원해 바인딩과 이벤트에 전달한다.
- 화살표와 Nav 번호는 네이티브 button의 Tab·Enter·Space를 사용한다. 별도 방향키 이동 체계를 만들지 않는다. Main의 클릭한 화살표가 포커스된 채 비활성으로 바뀌면 반대 화살표로 포커스를 옮긴다.
- Nav의 현재 쪽은 `aria-current="page"`와 이름의 `Active, Page`로 표시한다. `aria-live="polite"`·`aria-atomic="true"` 영역이 현재 쪽과 전체 수를 알린다. 활성 쪽을 다시 눌러도 원본처럼 change를 알린다.
- 화살표 설명은 공용 Button의 툴팁을 사용한다. Main은 포털로 잘림을 피하며 네 방향을 지원한다. Nav의 `inside`·`outside`는 양쪽 버튼에 반대 방향으로 연결한다. RTL에서는 방향 아이콘을 뒤집는다.
- 글자와 선택의 고유 치수·활성 밑줄·모션은 참고 SCSS에서 추출한 토큰과 역할을 사용한다. Skeleton은 공용 SkeletonText의 강제 색상·동작 줄이기를 재사용하며 입력 탭 정지를 만들지 않는다.

표와 인접한 Pagination의 위쪽 경계는 원본 규칙대로 제거한다.

## 검증

독립 화면은 `PaginationPreview.svelte`이며 `OriginalPaginationPreview.svelte`에서 고정 Svelte를 별도로 실행한다. `npm run test:browser -- pagination`은 저장한 실제 조작을 반복한다.

2026-10-29 Chromium의 **390·768·1280px 각각에서 white·g100**을 확인했다.

- 정상 초기화와 상한 보정, 쪽·크기 숫자 바인딩, 사용자 change와 외부 update, 화살표 click 이벤트 순서, 첫 항목 위치 보존과 동적 크기 목록의 선택 복구
- 자동 비활성과 명시한 false의 우선순위, simple·pagesUnknown·큰 전체 수와 제한한 option 창, 사용자 pageSelect의 인자와 부모 바인딩
- Nav의 번호와 생략 목록, 한 쪽·작은 목록·양 끝 비활성·loop, 활성 번호의 Space와 재선택, 현재 쪽 ARIA와 live 안내, 세 크기
- Main의 네 방향 포털 툴팁과 화면 여백 보정, Nav inside·outside의 실제 위치, 모바일에서 select와 사용자 pageSelect 숨김, 671·672·673px의 고정 viewport 전환
- 넓은 viewport의 좁은 칸에서도 select 표시 유지와 가로 스크롤 안의 페이지 이동, 긴 번역 문구, DataTable의 쪽 slice와 인접 경계, RTL·강제 색상·동작 줄이기, 제거·재생성
- Skeleton 네 크기와 네이티브 클릭, 입력 탭 정지 없음, 문서 가로 넘침과 브라우저 오류·경고 없음

고정 Svelte의 대표 상태 일곱 개에서 초기와 외부 변경 이후의 DOM 선택값·부모 바인딩·이벤트를 직접 대조했다. SSR은 기본값·공개 옵션·문구 함수·사용자 pageSelect·네이티브 속성·선택 의미와 부모 바인딩을 대조하며 고유 치수 추출 검사와 함께 통과했다. 모든 Main·Nav 크기와 두 테마의 실제 표시를 고정 Core SCSS의 전체 포함 순서와 대조했고 비활성 SVG를 포함한 캡처도 확인했다.

네이티브 select는 선택 API로 값과 이벤트를 검증했다. 운영체제 옵션 창에서 키보드로 선택을 확정하는 동작, 물리 기기·화면 낭독기와 실제 업무 API는 이 독립 검증에 포함하지 않는다. 전체 저장소의 format·verify는 통합 작업에서 별도로 실행한다.
