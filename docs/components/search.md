# 검색(Search)

2026-12-14 [공식 웹 재검토](../audit-web-inputs.md)를 적용했다. 아래의 과거 비교 기록과 구분한다.

- 원본: `https://carbondesignsystem.com/components/search/usage/`(규격 `/style/`, 접근성 `/accessibility/`)
- 확인: 2026-10-21, `carbon-components-svelte` 0.113.1 기준. 사용 안내, 규격, 접근성을 확인했다.

공통 적용 규격은 [기초 규칙](../foundations.md)을 따른다. 아래 원본 기록과 현재 구현의 구분은 [문서 읽기 기준](README.md)에 있다.

## 언제 쓰나

- 복잡하거나 양이 많은 데이터에서 키워드로 빨리 찾을 때. 사이트 전체(전역), 한 화면 안(페이지), 컴포넌트 안(데이터 테이블 등)에 쓴다.
- 쓰지 않을 때: 데이터가 적거나 한 화면에서 쉽게 찾을 수 있을 때.

## Carbon 원본 규격

- 스타일은 기본(라벨 없음, 컴포넌트 사이 여백이 필요한 전역과 페이지 수준)과 유동(`fluid`, 라벨이 칸 안에 쌓임, 표현적인 순간과 유동 폼, 좁은 영역).
- 기본 높이: `xs` 24px, `sm` 32px, `md` 40px(기본), `lg` 48px(전역에서 화면 안 내용을 찾을 때). 같은 배치 안에서는 같은 크기를 쓴다. 유동은 64px 하나.
- 글자는 `body-compact-01`(14px, 400), 유동의 라벨은 12px. 검색 아이콘과 닫기 아이콘 16px. 너비에는 최소와 최대가 없고 배치에 맞춘다.
- 사용자가 기대하는 곳에 두고 같은 줄의 다른 컴포넌트 컨테이너와 정렬한다.

## 문구

- 자리 표시 문구는 무엇을 찾을 수 있는지 짧게 알린다("네트워크나 기기 검색"). 입력한 검색어는 찾으려는 결과와 최대한 가깝게 짧게.

## 동작과 접근성

- 입력하면 닫기(X) 아이콘이 생겨 입력을 지울 수 있고, 이 아이콘이 다음 탭 정지가 된다(Space, Enter로 실행).
- Enter로 검색어를 제출하고 Esc로 입력을 지운다. 탭 순서에 들어 있고 포커스를 받으면 바로 입력한다.
- 결과와 안내 메시지가 낭독되도록 설계에서 주석을 단다.

## 전체 공개 계약 이식

2026-10-29에 위 공식 사용 안내·규격·접근성을 다시 확인하고, 고정 `carbon-components-svelte` 0.113.1의 `Search.svelte`, `SearchSkeleton.svelte`, `FluidSearchSkeleton.svelte`와 타입, 폼 초기화·입력 상태 유틸을 직접 대조했다. 외형은 `@carbon/styles` 1.118.0의 Search·Fluid search·Contained list SCSS를 따른다. 전체 공용 `Search`를 제공한다.

- 공용 `Search`는 `value`, `size`, `searchClass`, `skeleton`, `light`, `disabled`, `helperText`, `readonly`, `expandable`, `expanded`, `fluid`, `placeholder`, `autocomplete`, `autofocus`, `closeButtonLabelText`, `labelText`, `hideLabel`, `invalid`, `invalidText`, `warn`, `warnText`, `icon`, `id`, `ref`, `selectTextOnFocus`, `loading`, `debounce`와 `labelChildren` snippet을 제공한다. `value`, `expanded`, 입력 `ref`는 바인딩할 수 있다.
- Search와 SearchSkeleton의 기본 높이는 40px이다. 공개 속성 `xs`·`sm`·`lg`·`xl`은 각각 24·32·40·48px이다.
- 입력의 `class`와 나머지 네이티브 속성은 입력에 전달하고 `searchClass`는 검색 영역에 전달한다. 입력·변경·포커스·키보드·붙여넣기 콜백은 네이티브 이벤트다. `onsearch`는 검색어를, `onclear`·`onexpand`·`oncollapse`는 `null`을 `CustomEvent.detail`로 전달한다. 원본의 `onclick`은 지우기 버튼의 클릭이며, 서비스 래퍼가 기존 입력 클릭을 유지할 때는 명시적인 `onnativeclick` 연결을 사용한다.
- Enter는 예약 검색을 취소하고 즉시 `search`를 보낸다. `debounce=0`은 입력 때 검색 이벤트를 보내지 않으며, 양수이면 마지막 입력 뒤 검색한다. `value`는 지연 없이 바뀐다. Escape와 지우기는 값을 비우고 예약 검색을 취소한다. 컴포넌트가 제거되거나 지연값이 바뀌어도 예약 작업을 정리한다.
- 펼침형은 접힌 입력을 `inert`와 `tabindex=-1`로 제외하고 돋보기 버튼으로 연다. 열 때 입력으로 포커스를 보내며 빈 입력의 blur와 Escape는 접는다. 값이 있을 때 첫 Escape는 값을 지우고, 다음 Escape가 접는다. `@carbon/react` 1.118.0의 Search를 따라 Escape로 접을 때만 돋보기에 포커스를 돌린다. 돋보기는 `aria-controls`로 입력을 가리키고 접힌 상태를 `aria-expanded="false"`로 알린다. 펼침형에서는 Fluid를 사용하지 않는다.
- `selectTextOnFocus`와 공개 `focusWithoutSelect()` 메서드를 제공한다. 후자는 현재 선택 범위를 유지하며 새 전체 선택을 건너뛴다. 읽기 전용은 값을 제출하면서 편집·지우기를 막고 투명 배경과 `border-subtle` 경계를 사용한다. 비활성과 읽기 전용에서는 오류·경고를 숨긴다. 오류가 경고보다 우선하며 실제 설명 ID와 `aria-errormessage`를 연결한다. 로딩 중에도 입력할 수 있고 `aria-busy`와 작은 Loading을 표시한다.
- Fluid는 직접 속성과 `FluidForm` 문맥을 받는다. 내부 레이블, 두 줄 배치와 입력·지우기·아이콘 위치를 제공한다. 문자열 레이블 또는 snippet이 있으면 검색 영역의 이름으로 연결한다. `SearchSkeleton`은 네 크기와 레이블 숨김, `FluidSearchSkeleton`은 원본 Fluid 입력의 Skeleton 구조와 모션을 제공한다. 원본 Search의 `skeleton` 속성은 기본 SearchSkeleton으로 전환한다.
- 폼 초기화는 소유 폼의 네이티브 기본값을 바인딩에 반영한다. 초기화를 취소하면 입력과 바인딩을 모두 유지한다. 초기화가 실행되면 이전 검색어의 예약된 검색도 취소한다.
- ContainedList 안에서는 검색이 목록 헤더 아래에 고정되고, 원본의 배경·아래 경계와 입력 포커스 중 지우기 버튼의 호버 경계를 유지한다. 결과 목록·검색 범위·조회는 계속 호출자가 정한다.

### 검증

2026-10-25에 예시 주문을 이용한 독립 브라우저 화면에서 밝은·어두운 테마의 390·768·1280px를 확인했다. 입력 즉시 필터, 결과 없음, 지우기 클릭·Escape와 입력 포커스 복귀, 지우기 버튼의 탭 순서·Space·Enter와 모바일 긴 검색어를 확인했다. 실제 인증·서버 조회와 물리 기기 검증은 포함하지 않는다.

`SearchPreview`와 `npm run test:browser -- search`로 실제 Chromium에서 390·768·1280px, white·g100을 확인했다. 네 크기와 Skeleton, 네이티브 속성·바인딩·FormData, Enter·Escape·Tab·Space, 지연 검색의 실행·취소, 외부 값 변경, 읽기 전용·비활성·오류·경고 우선순위, 로딩 중 입력, 전체 선택과 선택 없이 포커스, Fluid 직접 지정·문맥·레이블 snippet, 폼 초기화, 펼침·접기와 이벤트, RTL과 페이지 가로 넘침을 확인했다. ContainedList 조합에서는 헤더 아래 고정 위치, 배경과 지우기 호버 경계도 대조한다.

`search-ssr.test.mjs`는 기본·숫자·빈 값, 필수·읽기 전용·비활성·로딩, 오류·경고·도움말·Fluid, 펼침과 외부 네이티브 속성을 포함한 21개 상태의 최초 입력 속성을 설치한 고정 원본과 대조한다. 실제 인증·주문·계정 서버 조회와 물리 기기·화면 낭독기 검증은 포함하지 않는다.

### 초기 원본 대조

2026-10-25에 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/search/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/search/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/search/accessibility)을 직접 확인했다. 고정한 `@carbon/styles` 1.118.0의 `scss/components/search/_search.scss`와 대조했으며 v12 기능 플래그를 사용하지 않는 기본 검색을 `src/lib/search/Search.svelte`에 이식했다. 원본 저작권과 Apache-2.0 라이선스를 코드에 표시한다.
