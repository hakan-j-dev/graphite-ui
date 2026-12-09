# ProgressBar

시스템이 수행하는 작업의 진행량과 결과를 표시한다. 진행량을 알면 `value`와 `max`를 전달하고, 아직 알 수 없으면 `value`를 생략한다. 사용자가 직접 완료하는 단계의 표시는 ProgressIndicator의 역할이다. 공통 기초와 검증 기준은 [디자인 시스템](../README.md), 전체 이식 범위는 [전체 컴포넌트 이식](../component-parity.md)을 따른다.

## 원본과 구현 기준

2026-10-28에 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar/accessibility), [Svelte API](https://svelte.carbondesignsystem.com/components/ProgressBar.md)를 확인했다. 동작과 공개 계약은 고정 `carbon-components-svelte` 0.113.1의 `ProgressBar.svelte`와 타입 선언, 외형은 고정 `@carbon/styles` 1.118.0의 `scss/components/progress-bar/_progress-bar.scss`를 기준으로 한다.

온라인 Svelte 문서에는 `size="small|big"` 별칭과 `id`에서 파생하는 도움말 식별자가 추가되어 있지만 고정판에는 없다. 현재 구현은 고정판의 `sm|md`와 독립적인 도움말·상태 식별자를 유지한다. 고정 Svelte와 Styles에는 `ProgressBarSkeleton`이 없으므로 별도 부품을 만들지 않는다.

값 설명의 규칙은 Styles SCSS에 없고 고정 Svelte의 테마 CSS에만 있다. 해당 `value-text`의 보조 글자색과 물리적 `margin-left: auto`를 보존한다. LTR에서는 상태 아이콘이 라벨 옆에 남고 값 설명 앞에 여백이 생기며, RTL에서는 값 설명의 왼쪽에 여백이 남는다. 이를 논리적 시작 여백으로 바꾸지 않는다.

`ui/ProgressBar.svelte`는 Svelte 5 snippet과 네이티브 요소, Tailwind 유틸리티로 구현한다. 기존 Carbon 컴포넌트나 가공 CSS를 실행 의존성으로 가져오지 않는다. 불확정 진행의 키프레임은 `progress-bar-animation.ts`, 원본에서 추출한 반복 시간은 생성 기초 CSS에 둔다.

## 공개 계약

| 영역          | 지원 범위                                                                                                       |
| ------------- | --------------------------------------------------------------------------------------------------------------- |
| 진행 값       | `value?: number`, `max=100`. `value` 생략과 `active` 상태의 조합에서만 불확정 진행 표시                         |
| 배치          | `kind="default\|inline\|indented"`. 인라인은 도움말을 시각적으로 숨기고, 완료·오류에서는 트랙도 시각적으로 숨김 |
| 상태          | `status="active\|finished\|error"`. 완료·오류는 전체 폭과 상태 아이콘으로 결과 표시                             |
| 크기          | `size="md\|sm"`. 고정 원본의 기본·작은 트랙 높이와 최소 너비 유지                                               |
| 이름·설명     | `labelText`, `hideLabel`, `helperText`, `valueText`, `errorText="Error"`, `finishedText="Complete"`             |
| 콘텐츠        | `labelChildren()`과 `valueChildren()` snippet. 원본의 같은 이름 슬롯에 대응                                     |
| 네이티브 속성 | `id`는 진행 트랙의 식별자. `class`, `style`, `data-*`, `aria-*`와 DOM 이벤트는 외부 `div`에 전달                |

원본처럼 오류 상태의 막대는 전체 폭을 사용하지만 `aria-valuenow`에는 보정한 현재 값이 남는다. 완료 상태는 `max`로 보정한다. 음수·유한하지 않은 값은 0, 최댓값보다 큰 값은 최댓값으로 제한한다. `max`가 양의 유한수가 아니면 접근성 최댓값과 현재 값은 모두 0이다.

`valueText`는 라벨 행의 값 설명과 `aria-valuetext`에 함께 사용한다. 공백뿐이면 두 표현을 생략하되 `valueChildren`이 있으면 사용자 콘텐츠는 표시한다. 사용자 콘텐츠에 해당하는 낭독용 값은 호출자가 `valueText`로 전달한다. 빈 라벨도 API상 허용하지만 실제 사용처에서는 작업을 설명하는 이름을 제공한다.

## 상태·모션과 접근성

라벨은 `aria-labelledby`, 도움말과 오류·완료 설명은 `aria-describedby`로 진행 트랙에 연결한다. 라벨을 숨겨도 접근성 이름은 유지한다. 불확정 진행에는 수치 ARIA 속성을 넣지 않고, 결정 진행에는 최솟값·최댓값·현재 값을 제공한다. 진행 막대 자체에는 키보드 조작이나 탭 정지가 없다.

고정 Svelte 원본처럼 `active`에서만 `aria-busy`가 켜진다. 오류·완료 설명은 별도 숨김 요소에 남고, 상태가 변경될 때만 `aria-live="polite"` 영역이 갱신된다. 초기 오류·완료 상태를 중복 알리지 않는다. 온라인 React 접근성 문서의 도움말 라이브 영역과 구분하며, 고정 Svelte의 상태 알림 동작을 따른다.

결정 진행은 Carbon의 빠른 생산적 전환을 사용한다. 불확정 진행은 원본 gradient와 반복 키프레임을 사용하고 RTL에서 방향을 반전한다. 운영체제의 동작 줄이기에서는 전환과 반복을 멈추고, 설정을 해제하면 다시 실행한다. 고대비 모드에서는 원본의 시스템 색상으로 트랙과 막대를 구분한다.

## 검증

2026-10-28 실제 Chromium에서 390·768·1280px와 `white`·`g100` 조합을 각각 조작했다. [검증 화면](../../preview/ProgressBarPreview.svelte)은 `npm run preview` 실행 후 `?component=progress-bar`에서 연다. [반복 가능한 브라우저 검사](../../scripts/component-tests/progress-bar.mjs)는 `node scripts/check-component-browser.mjs progress-bar`로 실행한다.

- 세 배치와 두 크기, 세 상태, 결정·불확정 전환, 라벨 숨김, 긴 라벨의 말줄임과 도움말 줄바꿈을 확인했다. 모든 너비·테마에서 값 설명의 보조색과 LTR·RTL의 자동 여백, 라벨 옆 상태 아이콘 배치를 원본과 대조했다.
- 키보드로 외부 값을 갱신하고 포인터 이벤트 전달, 라벨·도움말·상태 연결, 두 snippet, 빈 설명 처리, 사용자 `class`·`style`·속성, 실행 중 식별자 변경을 확인했다.
- 음수·최댓값 초과·소수·0·NaN·Infinity, 잘못된 최댓값의 완료 처리, 초기 상태의 중복 알림 방지를 확인했다.
- 원본 반복 시간과 키프레임, 실행 중 RTL 전환, 동작 줄이기 변경, 고대비 표시와 제거·재생성을 확인했다. 실제 데스크탑·어두운 모바일 스크린샷으로 라벨·트랙·결과 아이콘도 검토했다.

이 부품과 프리뷰·브라우저 검사의 ESLint는 오류·경고가 없었고, Svelte 진단도 오류·경고가 없었다. 저장소 전체 검사 결과는 전체 이식 기록에서 관리한다. 화면 낭독기, 물리 기기와 다른 브라우저의 검증은 포함하지 않는다.
