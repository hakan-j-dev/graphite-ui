# Slider와 RangeSlider

2026-12-14 [공식 웹 재검토](../audit-web-inputs.md)를 적용했다. 아래의 과거 비교 기록과 구분한다.

2026-10-29에 [공식 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/slider/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/slider/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/slider/accessibility)과 [Svelte 문서](https://svelte.carbondesignsystem.com/components/Slider.md)를 직접 확인했다. RangeSlider도 같은 Svelte 문서에서 설명한다. 동작과 공개 계약은 고정 `carbon-components-svelte` **0.113.1**의 Slider·RangeSlider·두 Skeleton, `slider-value`, `resolve-slider-marks`, `numeric-format`, `field-status`, `reflect-default-value`, `dismiss` 원본을 기준으로 한다. 숨긴 숫자 입력의 값 Tooltip은 [React **1.118.0** Slider 원본](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Slider/Slider.tsx)의 `ThumbWrapper`와 Tooltip 계약을 적용한다. 외형은 같은 판 `@carbon/styles`의 Slider·Tooltip·TextInput·Form SCSS를 사용하며, v11에 없는 눈금과 세로 방향은 고정 Svelte CSS를 함께 확인했다.

Slider는 연속된 수치 범위에서 값 하나를 선택하고 RangeSlider는 아래 값과 위 값을 선택한다. 날짜를 선택하는 용도로 사용하지 않는다. 공통 규격은 [기초](../foundations.md), 선택 방식과 입력 배치는 [입력 흐름](../patterns.md)을 따른다.

## 구현과 공개 계약

`ui/Slider.svelte`, `RangeSlider.svelte`, `SliderSkeleton.svelte`, `RangeSliderSkeleton.svelte`가 실제 Svelte 5 구현이다. 계산·드래그 추적은 `slider.ts`, 눈금과 Skeleton 공통 마크업은 `SliderMarks.svelte`와 `SliderSkeletonFrame.svelte`에 둔다. 비공개 `SliderValueTooltip.svelte`가 기존 핸들에 공용 Tooltip의 이벤트와 값 설명을 연결한다. 기존 Carbon Svelte 구현이나 CSS를 실행 의존성으로 불러오지 않는다.

| 영역          | 계약                                                                                                                                                                                                                                                                                           |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 수치          | 바인딩 가능한 `value=0`, `min=0`, `max=100`, `step=1`, `stepMultiplier=10`. RangeSlider는 바인딩 가능한 `valueUpper=100`, `minGap=0`을 추가한다.                                                                                                                                               |
| 눈금          | `marks=false`는 눈금을 숨기고 `true`는 각 단계의 눈금을 만든다. `{ value, label? }` 배열은 지정한 위치와 레이블을 표시하며 범위 밖 값과 NaN은 제외한다. Slider의 `snapToMarks=false`를 켜면 포인터와 방향키가 눈금에 맞춰 이동한다. 고정판 RangeSlider의 눈금은 시각 표시이며 스냅 API는 없다. |
| 표시값        | `minLabel=""`, `maxLabel=""`, `formatValue`. 명시한 범위 레이블이 표시 함수보다 우선한다. 표시 함수는 양 끝 레이블과 `aria-valuetext`, 숨긴 입력의 값 Tooltip에 적용하며 모델과 숫자 입력은 숫자를 유지한다.                                                                                   |
| 레이아웃      | `orientation="horizontal\|vertical"`, `fullWidth=false`, `hideTextInput=false`, `light=false`. `fullWidth`는 컨테이너를 채우고 트랙의 기본 최대 너비를 푼다. 최소 트랙 너비는 유지한다.                                                                                                        |
| 입력과 폼     | `inputType="number"`, `required=false`, `name=""`, `selectTextOnFocus=false`. RangeSlider의 위 값은 `nameUpper=""`로 제출한다. 숨긴 입력도 폼 값을 제공하고 전체 비활성 입력은 제출에서 빠진다.                                                                                                |
| 상태          | `disabled=false`, `readonly=false`, `readonlyText="Read-only"`, `invalid=false`·`invalidText=""`, `warn=false`·`warnText=""`, `helperText=""`. 오류가 경고보다 우선한다. 비활성·읽기 전용에서는 오류와 경고를 숨긴다.                                                                          |
| 이름과 참조   | `id` 자동 생성, `labelText=""`, `hideLabel=false`, `labelChildren` snippet, 바인딩 가능한 트랙 `ref=null`. Slider의 `aria-label` 추가 속성은 숫자 입력에도 전달한다. RangeSlider는 두 입력과 핸들에 `ariaLabelInput="Lower bound"`, `ariaLabelInputUpper="Upper bound"`를 사용한다.            |
| 네이티브 속성 | `class`, `style`, `data-*`, 클릭·마우스 이벤트를 포함한 나머지 네이티브 속성은 바깥 `div`에 전달한다. `ref`는 숫자 입력이 아닌 트랙 요소다.                                                                                                                                                    |
| Skeleton      | 두 Skeleton은 `hideLabel=false`와 바깥 요소의 네이티브 속성·마우스 이벤트를 제공한다. 단일 Skeleton은 중앙 핸들 하나, 범위 Skeleton은 양 끝 핸들 둘을 표시하며 입력용 탭 정지를 만들지 않는다.                                                                                                 |

Svelte 4 슬롯은 Svelte 5 snippet으로, 전달·발생 이벤트는 같은 의미의 콜백으로 옮겼다.

| 콜백                | Slider                            | RangeSlider                                                                |
| ------------------- | --------------------------------- | -------------------------------------------------------------------------- |
| `oninput`           | `CustomEvent<number>`             | `CustomEvent<{ value, valueUpper }>`                                       |
| `onchange`          | `CustomEvent<number>`             | `CustomEvent<{ value, valueUpper }>`                                       |
| `onfocus`, `onblur` | 숫자 입력의 네이티브 `FocusEvent` | 숫자 입력의 `CustomEvent<{ value, valueUpper, handle: "lower"\|"upper" }>` |

포인터 이동 중에는 `input`, 마우스·터치 종료 또는 취소 때는 `change`가 발생한다. 키보드로 지원하는 키를 누르면 `input`과 `change`가 각각 발생하고, 숫자 입력의 변경 확정은 `change`만 발생한다. 외부 바인딩과 제약 변경에 따른 정규화는 사용자 이벤트를 새로 만들지 않는다.

## 동작과 접근성

- 방향키는 한 단계, Shift+방향키와 PageUp·PageDown은 `stepMultiplier` 단계만큼 이동한다. Home·End는 양 끝 값으로 이동한다. 이 키들은 페이지 스크롤을 막는다. 눈금 스냅에서는 큰 단계가 `stepMultiplier`개의 눈금을 건너뛴다.
- 고정판의 단계 계산을 유지한다. 포인터는 `min`에서 시작한 단계로 반올림하고, 일반 키보드 증감은 0을 기준으로 반올림한다. 숫자 입력을 직접 확정할 때는 단계에 강제로 맞추지 않고 허용 범위로 제한한다. locale 파싱 API는 없으며 표시 변환은 `formatValue`가 맡는다.
- RangeSlider의 트랙을 누르면 가까운 핸들을 고르고 같은 거리에서는 아래 핸들을 고른다. 핸들 자체를 잡았을 때는 잡은 지점과 값의 기준점 사이 거리를 보존해 시작 순간 값이 뛰지 않는다. 값이 서로 교차하지 않도록 제한하고 `minGap`이 전체 범위보다 커도 값을 바깥으로 밀어내지 않는다.
- 외부에서 `min`, `max`, 두 값과 `minGap`을 바꾸면 범위와 간격을 다시 맞춘다. 두 끝이 같을 때는 위치 비율을 0으로 처리한다. 눈금을 바꾼 것만으로 현재 값을 눈금에 맞추지는 않는다.
- 단일 Slider의 탭 순서는 핸들 → 숫자 입력이다. RangeSlider는 아래 입력 → 아래 핸들 → 위 핸들 → 위 입력이다. 비활성 핸들은 탭에서 제외한다. 읽기 전용에서 숫자 입력을 숨겼다면 핸들로 이동해 값을 확인할 수 있다. 읽기 전용 숫자 입력은 네이티브 포커스·선택 동작을 유지한다.
- 핸들은 `role="slider"`, 현재 값, 허용 범위, 방향과 상태 설명을 제공한다. RangeSlider의 ARIA 범위는 다른 핸들과 최소 간격을 반영한다. 숨긴 레이블도 이름 연결을 유지하고, 원본처럼 읽기 전용 설명을 별도 접근성 문구로 제공한다.
- 폼 초기화 때는 최근 바인딩 값을 유지하도록 각 입력의 `defaultValue`를 갱신한다. `selectTextOnFocus`는 원본의 네이티브 `select()`를 사용하므로 해당 동작을 지원하는 `inputType`에서 텍스트가 선택된다.

`hideTextInput=true`이면 각 핸들의 호버와 키보드 포커스에 현재 값 Tooltip이 열린다. 드래그·키보드·외부 바인딩으로 값이 바뀌면 설명도 함께 바뀌고, Escape와 포커스 이탈로 닫힌다. 설명 자체는 탭 순서에 들어가지 않으며 숨긴 네이티브 입력은 계속 숫자 폼 값을 제공한다. `hideTextInput=false`에서는 값 Tooltip과 그 래퍼를 만들지 않는다.

원래 핸들의 접근성 이름, `aria-valuenow`, `aria-valuetext`와 오류·도움말 연결을 유지한다. React의 범위 핸들은 Tooltip ID를 `aria-labelledby`에 추가해 아래·위 이름보다 현재 값을 우선 읽는다. 이식본은 고정 Svelte의 단일 레이블과 아래·위 핸들 이름을 유지하면서 시각 설명을 추가한다.

## 외형과 원본 차이

외형과 상태는 Carbon 토큰에 연결한 Tailwind 클래스로 정의한다. 트랙·핸들·Skeleton의 고유 치수는 `references/carbon-reference/slider-rules.mjs`가 원본 선택자에서 추출한다. CSS 기초를 재정의하거나 별도 호환 CSS를 추가하지 않는다. RangeSlider의 트랙 양옆 간격은 원본의 부모 gap과 자식 margin을 합친 총량을 유지하면서 해당 구간의 부모가 한 번만 배정한다. 핸들의 호버는 원본의 `any-hover:hover` 조건을 사용하고, 숫자 입력의 포커스·활성 외곽선은 `screen and (prefers-contrast)`에서 점선으로 표시한다. 핸들 크기 전환은 Carbon 시간·곡선을 유지하며 동작 줄이기에서는 전환과 Skeleton 애니메이션을 중단한다.

고정 Svelte 원본의 RTL에서는 범위 핸들만 논리 방향의 위치를 쓰고, 포인터 계산·채운 트랙·눈금은 물리적 왼쪽을 사용해 서로 어긋났다. 2026-10-28 독립 원본 화면에서 초기 20·80 상태의 트랙 왼쪽 70%를 누르면 값은 70·80으로 바뀌지만 두 핸들은 왼쪽에, 채운 트랙은 오른쪽에 남는 것을 재현했다. 이식본은 상속한 방향의 변경을 관찰해 수평 RTL의 최솟값을 오른쪽에 두고 포인터 보간, 핸들·눈금 위치, 채운 트랙과 좌우키를 함께 반전한다. LTR 증감과 세로의 아래→위 축은 유지한다.

범위 슬라이더는 숫자 입력을 보정하면 `correctionText`로 알린다. 숫자 입력을 범위로 보정한 결과가 기존 모델 값과 같아도 실제 입력 문자열을 다시 맞춘다. 이 처리로 최대값 상태에서 더 큰 숫자를 입력했을 때 모델만 그대로이고 입력 문구가 벗어난 상태로 남지 않는다.

수평 눈금 그룹은 트랙과 같은 시작 위치를 사용한다. 고정 Svelte CSS의 `top:50%`는 눈금 레이블용 아래 여백이 늘어나면 트랙보다 아래에 놓였으므로, 레이블 여백과 값은 유지하면서 실제 눈금 중심을 트랙 중심에 맞췄다.

값 Tooltip의 좌우 여백과 단일·범위 핸들별 간격은 원본 SCSS에서 추출한다. 수평 LTR·RTL의 본문과 caret은 실제 원본의 최종 CSS 배치를 유지한다. 원본의 범위 핸들 전용 본문 transform은 뒤에 적용되는 Popover top 규칙이 덮어쓰므로 단일·아래·위 본문 모두 핸들 중앙에 놓인다. RTL의 아래 핸들 caret 차이도 실제 원본과 대조했다. 기존 세로·RTL 핸들의 회전·반전 안에 본문을 넣지 않고 트랙 좌표에 연결하므로, 값 설명은 세로 방향에서도 똑바로 표시한다.

고정판의 세로 방향은 트랙 자체를 세로로 놓으며 최신 문서의 전체 레이아웃과 다르다. 최신 Svelte 문서의 `size`, `hideRangeLabels`, `markSnapDistance`, RangeSlider의 `snapToMarks`·`trackDrag`, 눈금 레이블의 추가 접근성 읽기와 세로 유동 높이는 이 고정판에 없다. 숨긴 입력의 값 Tooltip 이외에 최신 React의 계산·콜백·입력 API를 추가하지 않는다. 최신 추가 범위는 [전체 이식](../component-parity.md)에서 별도로 관리한다.

## 검증

독립 화면은 `src/lib/component-preview/SliderPreview.svelte`와 `SliderTooltipPreview.svelte`, 반복 조작은 `scripts/component-tests/slider.mjs`와 `slider-tooltip.mjs`다. 실행 중인 미리보기에서 `npm run test:browser -- slider-tooltip slider`로 검증한다. 원본의 최소 트랙 너비가 좁은 화면보다 큰 경우 검증 화면 안의 명시적 가로 스크롤 영역에서 전체 입력을 조작한다.

2026-10-29 Chromium에서 390·768·1280px의 white·g100 여섯 조합으로 방향키·큰 단계·양 끝 이동, 숫자 입력과 폼 초기화, 단일·범위 드래그, 잡은 지점 보존, 두 값의 간격 제한, 외부 값과 범위 변경, 눈금 스냅·동적 변경, 세로 방향, 숨긴 입력·레이블·스니펫, 참조, 오류·경고·읽기 전용·비활성과 Skeleton을 확인했다. RTL에서는 실제 드래그 값과 핸들·채운 트랙의 위치를 대조했다. 동작 줄이기와 강제 색상 선택·포커스, `prefers-contrast`의 more·less·custom에서 두 숫자 입력의 점선 포커스, 실제 핸들 호버와 합성 터치 이동·취소 경로도 통과했다. 페이지 오류는 없었다.

값 Tooltip도 같은 여섯 조합에서 호버·포커스·Escape·탭 이동, 드래그 중 값 갱신, 표시 함수와 숫자 폼 값, 외부 값 변경, 상태·방향·숨김 전환과 열린 설명의 제거를 확인했다. 실제 React 1.118.0과 고정 `styles.css`의 LTR·RTL 세 핸들을 렌더링해 본문 정렬·간격과 caret 배치를 대조했으며, 이를 별도 회귀 검사에 포함했다. 세로의 회전 없는 설명과 동작 줄이기·강제 색상에서도 페이지 오류가 없었다. 390px g100과 1280px white의 열린 설명을 시각적으로 확인했다.

`scripts/tests/slider-ssr.test.mjs`는 실제 Svelte 서버 렌더로 초기 범위의 기본값, 상한 초과, 소수 단계의 비정렬 값 보존, 같은 양 끝, 역전된 두 값과 최소 간격의 기존 8개 회귀와 값 Tooltip의 11개 상태를 확인한다. 숨긴 입력의 폼 값, 변환한 설명, 오류·도움말 연결과 초기 숨김을 검사하며, 숫자 입력을 표시하는 기존 8개 상태에는 Tooltip DOM이 없음을 확인한다. 별도 원본 SSR 대조에서도 기본 값·범위 정규화가 같음을 확인했다.

물리 기기의 터치, 화면 낭독기 낭독과 실제 업무 저장 API를 확인한 결과는 아니다. 저장소 전체 format·verify는 통합 결과에서 별도로 기록한다.
