# 타일(Tile)

Tile은 내용을 담는 기본 면이며 ClickableTile은 이동·실행, RadioTile은 단일 선택, SelectableTile은 다중 선택, ExpandableTile은 내용 펼침을 맡는다. 공통 규격은 [기초 규격](../foundations.md), 입력의 선택 방식과 순서는 [패턴](../patterns.md)을 따른다.

## 원본과 이식 범위

2026-10-29에 [공식 사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/tile/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/tile/accessibility), [Svelte 안내](https://svelte.carbondesignsystem.com/components/Tile.md)와 고정 `carbon-components-svelte` 0.113.1의 Tile 계열 소스·타입을 직접 대조했다. 외형은 고정 `@carbon/styles` 1.118.0의 `tile/_tile.scss`를 따른다. Svelte CSS의 `fullHeight`·`noPadding` 확장도 유지한다.

공개 부품 7개의 고정판 계약을 실제 Svelte 5와 Tailwind로 이식했다. AI 장식, 모서리와 공식 feature flag는 npm `@carbon/react` 1.118.0의 고정 commit `44f90d8d6b24889af06cee1422ceb37f58e40bed`에 있는 `Tile.tsx`와 `RadioTile.tsx`, 같은 버전 SCSS를 추가로 대조한다. React 원본과 렌더링 기준은 [원본 보관](../../references/carbon-reference/upstream/README.md#타일-ai와-feature-flag)에 있다. 원본을 앱의 실행 의존성으로 연결하지 않는다. 공식 Tile 전체의 완료 상태는 [전체 이식 현황](../component-parity.md)에서 판단한다.

## 공용 API와 동작

- `Tile`은 `light`, `fullHeight`, `noPadding`, 기본 콘텐츠와 네이티브 div 속성을 받는다. 표면은 일반 내용이며 안쪽에 링크와 버튼을 둘 수 있다.
- `ClickableTile`은 바인딩 가능한 `clicked`, `disabled`, `href`, `ref`와 위 외형 속성을 받는다. 공용 `Link`를 사용한다. 포인터와 Enter·Space가 클릭을 한 번씩 실행하고 `clicked`를 바꾼다. `href`가 있는 링크의 Enter는 네이티브 클릭을 유지한다. 비활성 링크는 이동과 클릭 실행을 막는다.
- `RadioTile`은 `checked`, `value`, `name`, `required`, `tabindex`, `iconDescription`과 외형 속성을 받는다. 네이티브 radio와 label을 연결하고 `aria-describedby`·`aria-labelledby`는 입력에 전달한다. `TileGroup`은 `selected` 바인딩, `disabled`, `required`, `name`, `legendText`·`legendChildren`와 `onselect`를 제공한다. 이름을 생략한 그룹도 공통 이름을 가진다. 방향키는 네이티브 radio가 처리하며 Enter·Space는 그룹을 선택한다. 폼 초기화는 브라우저가 복원한 입력을 읽어 바인딩에 반영하고 선택 이벤트를 추가로 내지 않는다.
- `SelectableTile`은 `selected`·`ref` 바인딩, `value`, `name`, `title`, `tabindex`, `disabled`와 외형 속성을 받는다. 독립 타일의 `onselect`·`ondeselect`는 ID를, `SelectableTileGroup`의 같은 콜백은 값을 `CustomEvent.detail`로 전달한다. 그룹은 `selected` 배열 바인딩, `name`, `legendText`·`legendChildren`, `hideLegend`, `disabled`를 받는다. Shift 클릭·Shift+Enter는 마지막 조작을 기준으로 DOM 순서의 범위를 바꾸며 비활성 입력을 건너뛴다. 동적 값의 재등록과 외부 선택 배열을 연결한다. 제거한 타일의 값을 자동 삭제하지 않는 동작과 별도 폼 초기화 이벤트가 없는 점은 고정 원본을 따른다.
- `ExpandableTile`은 `expanded`·`ref` 바인딩, `above`·`below` snippet, `light`, `tileMaxHeight`, `tilePadding`, 펼침·접힘의 레이블·아이콘 설명, `tabindex`, `id`, `hasInteractiveContent`를 받는다. 기본은 버튼 전체로 조작한다. 상호작용 내용이 있으면 div 안의 별도 버튼으로 펼치며 안쪽 링크·버튼은 독립적으로 동작한다. 접힌 높이와 안쪽 간격을 실제 요소에서 측정하고 ResizeObserver를 정리한다. 접힌 본문은 숨겨 Tab 순서에서 빠진다.

호출자의 네이티브 `style`은 공용 모션·측정값과 함께 전달한다. 그룹 문맥에서는 개별 타일의 외부 `selected` 변경도 그룹이 소유한 선택값에 다시 맞춘다.

네이티브 이벤트는 각 원본의 입력·레이블·표면 위치에서 콜백으로 전달한다. 그룹의 사용자 선택 콜백은 바인딩을 바꾼 뒤 실행한다. 색상 레이어, 선택·비활성 테두리, 체크 표시, 포커스와 모션은 각 공용 부품에서 처리한다. RadioTile의 선택 아이콘은 접근성 트리에서 제외하며 라벨 콘텐츠가 입력의 이름을 제공한다.

## AI 장식과 모서리

다섯 타일은 `decorator`, 이전 이름인 `slug`와 `hasRoundedCorners`를 제공한다. 일반 타일의 장식은 snippet이며, `ClickableTile`의 `slug`는 boolean이고 `decorator`는 boolean 또는 snippet이다. 그룹과 업무 조합에 AI 전용 값이나 상태를 추가하지 않는다.

- `Tile`은 `slug`와 `decorator`를 모두 렌더링하며 AILabel의 크기를 강제하지 않는다.
- `ClickableTile`의 boolean 장식은 설명 팝업 없는 AI SVG다. snippet 장식은 링크 밖의 형제 영역에서 조작하고 크기를 강제하지 않는다. 링크 실행과 AI 설명의 행동은 각각 독립적이다.
- `SelectableTile`, `RadioTile`, `ExpandableTile`은 `slug ?? decorator`를 선택하며 AILabel을 `xs`로 정규화한다. 설명 콘텐츠 안의 AILabel은 바깥 타일의 크기 문맥을 벗어나 자체 크기를 사용한다. 일반 장식의 콘텐츠와 이벤트는 유지한다.
- snippet은 React element 타입을 제공하지 않으므로 정규화하는 세 타일은 장식 하위 트리에 크기 문맥을 준다. 따라서 AILabel을 일반 element로 감싼 snippet도 `xs`를 소비한다. React의 직접 element 검사와 다른 Svelte 연결 방식이며 본문 전체에는 이 문맥을 적용하지 않는다.
- 장식이 존재하고 `hasRoundedCorners`가 참일 때 원본 모서리를 적용한다. AI 배경은 실제 AILabel 관계나 이전 `slug`가 존재하는 표면에 적용하며 일반 장식 자체를 AI로 취급하지 않는다. 선택·호버 배경, 그림자와 포커스 오프셋은 원본 component token과 관계 선택자를 따른다.
- AI 장식이 있는 `ExpandableTile`은 독립 펼침 버튼을 사용한다. 접힌 상태에서도 설명창을 열 수 있도록 해당 상태의 넘침을 허용한다. RadioTile의 네이티브 입력과 label은 계속 인접한다.

`ClickableTile`의 원본은 `React.isValidElement`로 외부 장식을 구분한다. 직접 전달한 문자열은 렌더링하지 않고 텍스트 Fragment는 외부 wrapper와 텍스트를, 빈 Fragment는 빈 wrapper를 유지한다. Svelte의 공개 속성은 boolean 또는 snippet이며 snippet을 렌더 함수로 취급한다. 텍스트 snippet과 빈 snippet은 각각 위의 유효한 Fragment 경계에 대응한다. React의 scalar 문자열과 snippet을 같은 값으로 취급하거나 React element 정체성을 검사하는 구현이라고 주장하지 않는다. 이 세 원본 경계와 대응 snippet의 실제 크기·다음 Tab 이동을 별도로 대조한다.

## 원본 feature flag

React의 실행 flag와 Sass의 스타일 flag는 서로 독립적이므로 각각 `featureFlags`와 `styleFlags` 객체로 받는다. 전역 provider를 만들지 않으며 생략한 키의 기본값은 `false`다.

| 속성과 대상                             | 실제 원본 키                                                     | 영향                                                                                              |
| --------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `ClickableTile.featureFlags`            | `enable-v12-tile-default-icons`                                  | 기본 이동 아이콘과 비활성 오류 아이콘을 렌더링한다. `renderIcon`은 사용자 이동 아이콘을 제공한다. |
| `RadioTile.featureFlags`                | `enable-v12-tile-radio-icons`                                    | 체크 표시 대신 선택·미선택 radio SVG를 렌더링한다.                                                |
| 네 상호작용 타일의 `styleFlags`         | `enable-tile-contrast`, 이전 `enable-experimental-tile-contrast` | Clickable·Selectable·Radio의 테두리와 Expandable의 원본 해당 상태 테두리를 적용한다.              |
| `SelectableTile`·`RadioTile.styleFlags` | `enable-v12-tile-radio-icons`                                    | 미선택 표시의 노출 등 원본 Sass 조건을 적용한다. SVG 종류를 바꾸는 실행 flag와 구분한다.          |

`SelectableTile.selectionIcon`은 고정 Svelte의 `checkmark`를 기본값으로 유지하고, `checkbox`를 지정하면 고정 React의 지속 노출 체크박스 프로필을 제공하는 연결 속성이다. 이를 원본 feature flag로 만들지 않는다. 두 프로필은 같은 네이티브 체크 입력과 선택 계약을 사용한다. AI 장식 유무가 선택값을 바꾸지 않는다.

## 검증

`tile-ssr.test.mjs`는 고정 Svelte 원본과 기본·클릭·선택·펼침·그룹 27개 상태의 의미 구조, 콘텐츠와 네이티브 폼·ARIA 속성을 직접 대조한다. `tile-ai-ssr.test.mjs`는 실제 고정 React의 장식·아이콘·선택·비활성·flag·Fragment 115개 서버 계약과 기존 Svelte 선택 아이콘 프로필을 확인한다.

`npm run test:browser -- tile-ai tile service-tiles`은 실제 Chromium의 390·768·1280px와 white·g100에서 다음 동작을 확인한다. 원본 paint 대조는 [원본 보관](../../references/carbon-reference/upstream/README.md#타일-ai와-feature-flag)의 독립 브라우저 기준을 먼저 생성해 실행한다.

- 기본 치수·글자·여백, `noPadding`, 링크의 포인터·Enter·Space와 비활성
- 단일·다중 선택, 방향키·Enter·Space, Shift 범위와 비활성 항목 건너뛰기
- 외부 바인딩, 그룹 이름과 선택값 변경, 마운트·재마운트, FormData와 폼 초기화
- 전체 버튼·독립 버튼의 펼침·접힘과 내용 표시, 안쪽 링크의 독립 실행
- RTL 체크 위치, 강제 색상 포커스와 줄인 모션
- 다섯 leaf의 AI 열기·닫기·Escape·Space, 설명 행동과 타일 선택·이동·펼침의 독립성, 중첩 AI 크기 문맥 해제
- 일반 장식과 slug 우선순위, 비활성 타일의 독립 AI 설명, 접힌 타일에서 설명창의 넘침, 기존 ref와 RadioTile 입력·label 인접성
- 실행 flag와 스타일 flag의 독립 갱신, 기본·사용자·비활성 이동 아이콘, 네이티브 선택과 다음 Tab 이동
- 실제 원본의 77개 사례에서 초기·호버·포커스의 치수·글자·배경·선택·그림자·모서리·아이콘·포커스 선을 대조했다. 그려지지 않는 경계·outline과 Tailwind의 투명 0크기 그림자 슬롯은 paint 비교에서 정규화한다.
- Clickable 문자열·텍스트 Fragment·빈 Fragment의 wrapper와 텍스트 경계, 외부 장식이 차지하는 실제 높이와 키보드 순서

새 AI 30개 조합과 기존 공용 타일 6개, 실제 서비스 조합 6개에서 실행 오류와 콘솔 경고가 없었다. 세 구간 캡처를 검토했다. `service-tiles`는 실제 조합과 계정 만들기 UI를 독립 fixture에서 소비하며 조회·저장 API는 요청하지 않았다. CLI와 실제 브라우저 결과는 구분하며 VSCode 확장 진단, 물리 터치 기기와 화면 낭독기는 직접 검증하지 않았다. 전체 저장소의 format·verify는 통합 작업에서 별도로 확인한다.
