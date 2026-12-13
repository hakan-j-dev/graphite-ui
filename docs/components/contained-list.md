# 포함 목록(ContainedList)

[2026-12-14 웹 기준 점검](../audit-web-content.md)에 현재 판정과 변경 근거를 정리했다. 아래 고정 구현 비교는 이전 이식 기록이다.

패널, 카드와 사이드바처럼 한 영역 안에서 같은 구조의 행을 묶을 때 쓴다. 열 머리글이 하나인 목록이며 행 안에 독립 행동을 넣을 수 있다. 여러 열의 비교가 필요하면 [구조 목록](structured-list.md), 길고 복잡한 데이터 조작이 필요하면 [데이터 테이블](data-table.md)을 검토한다. 지속되는 화면에는 `on-page`, 팝오버처럼 임시로 열리는 영역에는 `disclosed`를 사용한다.

## 원본과 이식 범위

2026-10-29에 Carbon 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/contained-list/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/contained-list/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/contained-list/accessibility)을 확인했다. 공개 계약은 고정 `carbon-components-svelte` 0.113.1의 `ContainedList`·`ContainedListItem` 소스와 타입, 외형과 상태는 `@carbon/styles` 1.118.0의 `_contained-list.scss`를 기준으로 한다. 두 부품은 Svelte 5와 Tailwind로 구현했으며 원본 저작권과 Apache-2.0 라이선스를 코드에 표시한다.

공통 글자·색상·간격과 검증 기준은 [디자인 시스템](../README.md)과 [기초 규격](../foundations.md)을 따른다. 원본 갱신과 참고 환경의 경계도 공통 기준을 따른다.

## 공용 API와 동작

| 부품                | 공개 속성과 콘텐츠                                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `ContainedList`     | `kind`, `labelText`, `size`, `inset`, `hideLabel`, `id`, `children`, `labelChildren`, `action`과 네이티브 div 속성·이벤트 |
| `ContainedListItem` | `interactive`, `disabled`, `href`, `target`, `icon`, `iconContent`, `action`, `children`과 네이티브 속성·이벤트           |

- 목록은 담는 영역을 채운다. 인접한 `on-page` 목록은 원본 간격을 두고, `disclosed` 목록은 붙여 쌓는다. `inset`은 행 구분선을 안쪽으로 들인다.
- 기본은 페이지 목록(`on-page`)과 `lg`(48px)다. 내용에 따라 행 높이가 늘어난다.
- `id`는 제목 ID를 만드는 데 쓰고 `ul`이 그 제목을 `aria-labelledby`로 참조한다. 제목이 없으면 연결 속성을 만들지 않는다. `hideLabel=true`이고 행동이 없으면 머리글 자리를 없애고 접근 가능한 제목을 유지한다. 행동이 있으면 머리글과 행동을 유지하며 제목만 시각적으로 숨긴다.
- 행 콘텐츠는 기본 `div`, `interactive`이면 네이티브 button, `href`가 있으면 링크다. `href`가 `interactive`보다 우선한다. 비활성 링크는 `aria-disabled`로 상태를 알리고 순차 포커스와 이동에서 제외한다. `_blank` 링크의 기본 `rel`과 호출자의 명시적인 네이티브 속성 재정의를 유지한다.
- `icon`과 `iconContent`를 제공하며 후자가 우선한다. `action`은 행 버튼 안에 중첩하지 않아 행 실행과 독립 행동의 탭 순서·클릭을 유지한다. 네이티브 속성과 이벤트는 행 콘텐츠로 전달한다.
- 행 글자는 `body-01`, `on-page` 제목은 `heading-compact-01`, `disclosed` 제목은 `label-01`이다. 배경·호버·누름·포커스·비활성과 모션은 원본을 따르고 동작 줄이기에서는 전환을 생략한다. 구분선의 음수 겹침은 참고 환경에서 추출한다.

[크기 표](https://www.carbondesignsystem.com/building-blocks/core/components/contained-list/specifications#size)에 따라 페이지 목록의 머리글은 최대 48px다. `xl` 행은 64px다. 펼침 목록은 크기 설정과 관계없이 머리글 32px, 행 48px을 적용한다.

제목은 목록의 공통점을 짧게 알리고 행은 같은 구조로 작성한다. 여러 줄의 짧은 내용은 허용하며 긴 문단은 피한다. 읽기 전용 행에는 탭 정지를 만들지 않고, 버튼은 Enter·Space, 링크는 네이티브 키보드 동작으로 실행한다. 행 전체의 실행 여부는 화면 설계에서 명확하게 정한다.

## 검증

`npm run test:browser -- contained-list`에서 Chromium의 390·768·1280px와 white·g100의 6개 조합으로 두 종류와 네 크기, 제목 숨김과 행동 snippet, 아이콘, 안쪽 구분선, 비활성 버튼, Enter·Space 실행, 독립 행동 클릭과 동적 항목을 확인했다. RTL, 고대비, 동작 줄이기와 마운트 해제·복원도 확인했다. `contained-list-ssr.test.mjs`는 제목과 행동의 8개 조합에서 목록·행의 의미 구조, 제목 연결, 네이티브 속성과 텍스트를 고정 원본의 서버 HTML과 대조한다.

`npm run test:browser -- order-schedule`은 실제 `OrderSchedule`과 서비스 CSS에 예시 API 응답을 연결한다. 같은 세 너비·두 테마의 6개 조합에서 출발·희망 수령시간 정렬, 키보드 선택 복원, 월 이동·오늘 복귀와 모바일 날짜 선택·빈 날짜 상세를 확인했다. 실제 서버 조회, 물리 기기와 화면 낭독기 검증은 포함하지 않는다.
