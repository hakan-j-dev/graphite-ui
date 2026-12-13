# 버튼(Button)

공통 구현은 [Button.svelte](../../src/lib/button/Button.svelte), [ButtonSet.svelte](../../src/lib/button/ButtonSet.svelte), [ButtonSkeleton.svelte](../../src/lib/button/ButtonSkeleton.svelte), [ActionSet.svelte](../../src/lib/button/ActionSet.svelte)와 [BadgeIndicator.svelte](../../src/lib/button/BadgeIndicator.svelte)다. 같은 너비 조합은 [ButtonGroup.svelte](../../src/lib/button/ButtonGroup.svelte)를 사용한다. 화면 폭에 따른 글자·아이콘 전환은 사용하는 화면이나 조합의 CSS가 맡는다. 너비 선택은 [배치 문맥](../foundations.md#조작의-너비와-배치-문맥)을 따른다.

## 원본과 이식 범위

- 확인일: 2026-10-28.
- Carbon v11의 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/button/accessibility)을 확인했다.
- 구조와 상태의 코드 기준은 참고 환경에 고정한 `@carbon/styles` 1.118.0의 `scss/components/button/`, `tooltip/`, `loading/`다. 버전과 출처는 [추출 기록](../../references/carbon-reference/carbon-tokens.json)에 있다. 원본의 [Apache-2.0 라이선스](../../references/carbon-reference/licenses/Apache-2.0.txt)를 유지한다.
- 기존 사용처와 동작은 `carbon-components-svelte` 0.113.1의 [Button 안내](https://svelte.carbondesignsystem.com/components/Button.md), [InlineLoading 안내](https://svelte.carbondesignsystem.com/components/InlineLoading.md)와 설치된 소스로 대조했다. 이식한 버튼은 해당 패키지를 실행 코드로 가져오지 않는다.
- Svelte 5의 기본 `button`과 `a`, snippet과 이벤트 속성으로 구현했다. 테마와 크기는 생성된 v11 토큰을 사용한다. 글꼴은 앱의 `type-sans`를 사용한다. 배치·종류·크기와 상호작용 상태는 이 토큰에 연결한 Tailwind 클래스 조합으로 정의하며 `<style>` 블록은 사용하지 않는다. 작성 경계는 [컴포넌트 작성](../README.md#구현)을 따른다.
- 로딩 SVG는 내부를 채우지 않는 원형 선이며, 일반 아이콘의 채움색은 해당 아이콘에만 적용한다. 로딩 회전은 Carbon 모션의 `slow-02`와 일정한 회전 속도를 사용한다. 동작 줄이기에서는 회전을 멈추며 처리 중 문구는 계속 전달한다.

앱 쉘 전역 행동의 의존 범위는 같은 커밋의 [Button·IconButton·Tooltip 원본 출처](../../references/carbon-reference/ui-shell-sources.json)과 실제 React 화면을 함께 대조했다. [IconButtonTooltip.svelte](../../src/lib/tooltip/IconButtonTooltip.svelte)는 IconButton의 설명 툴팁에 필요한 정적 방향·정렬과 트리거 이벤트만 이식했다. 이 내부 부품과 별개인 전체 공개 Svelte Tooltip과 Popover의 진행은 [Tooltip](tooltip.md)과 [Popover](popover.md)에서 관리한다.

Tooltip 화살표의 고정 px 치수는 컴포넌트 CSS 변수로 연결해 기존 단위와 위치 계산을 유지한다. 공통 Button과 Tooltip의 클래스 표기는 [자동 검사](../README.md#검증)에 포함한다.

공통 역할과 척도는 [기초 규칙](../foundations.md)을 따른다. 고정 Svelte Button의 공개 속성과 named slot, ButtonSet·ButtonSkeleton·ActionSet·BadgeIndicator를 같은 구현에 이식했다. 메뉴 버튼은 별도 공식 범주로 [전체 이식 목록](../component-parity.md)에서 관리한다. 원본의 기본값을 공용 Button에 적용하고 기존 화면의 표현형 글자는 사용처에서 명시한다.

[아이콘 설명 지침](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/accessibility)에 따라 아이콘 버튼의 이름은 포커스·호버에서 표시한다. 웹에서 모든 버튼에 공통인 방향은 확인하지 못했다. 기본 bottom은 패키지 배치값이다.

## 언제 쓰나

Ghost와 Danger Ghost도 같은 `size`의 다른 버튼과 높이가 같다. 가로폭은 원본 규격에 따라 아이콘 없는 일반 버튼보다 좁다. 일반 버튼의 오른쪽 여백은 `spacing-10`, Ghost의 양쪽 여백은 `spacing-05`이며 테두리 두께를 보정한다.

글자가 있는 버튼의 라벨은 왼쪽, 함께 쓰는 아이콘은 오른쪽에 둔다. 아이콘만 있는 버튼은 버튼 영역의 가로와 세로 중앙에 아이콘을 배치한다.

`@carbon/styles` 1.118.0의 `button/_mixins.scss`와 `_button.scss`에 따라 글자 옆 아이콘의 위 여백은 `xs`, `small`, `field`에서 0이고 더 큰 크기에서는 1px다. Ghost도 같은 규칙을 따른다. 일반 버튼의 포커스 그림자는 안쪽에 1px 포커스 색과 2px 배경색을 겹친다. 아이콘 전용 Ghost는 1px 포커스 색만 쓴다.

이동용 조작은 `href`를 전달해 실제 링크로 렌더링한다. 앱 내부 경로는 호출자가 `$app/paths`의 `resolve()`로 만든다. 일반 문장 속 링크까지 버튼 모양으로 바꾸는 규칙은 아니다.

## API와 현재 선택

| 속성                                       | 의미와 기본값                                                                                                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kind`                                     | `primary`, `secondary`, `tertiary`, `ghost`, `danger`, `danger-tertiary`, `danger-ghost`. 기본 `primary`                                                            |
| `size`                                     | 고정 Svelte의 `small`, `field`, `default`, `lg`, `xl`과 v11의 `xs`. 생략하면 ActionSet의 크기 또는 `default`                                                        |
| `expressive`                               | 원본 기본 `false`. 기존 업무 화면의 표현형 글자·아이콘은 사용처에서 `true`를 명시한다                                                                               |
| `children`, `icon`, `iconChildren`         | 본문 snippet, 아이콘 컴포넌트, 원본 icon slot에 대응하는 snippet. `iconChildren`에 원본처럼 class·style·aria-hidden 속성을 전달한다                                 |
| `iconDescription`                          | 글자 없는 아이콘 버튼의 읽기 이름과 설명                                                                                                                            |
| `isSelected`                               | 기본 `false`. Ghost 아이콘 버튼의 선택 배경과 `aria-pressed`                                                                                                        |
| `skeleton`                                 | 기본 `false`. ButtonSkeleton으로 전환하며 아이콘 전용 너비도 보존한다                                                                                               |
| `badge`                                    | 원본 badge slot에 대응하는 snippet. 배지가 있으면 `size`와 ActionSet 문맥보다 우선해 원본 배지 크기를 적용한다                                                      |
| `as`                                       | 기본 `false`. `children({ props })`에 계산한 네이티브 속성을 전달하며 호출자가 실제 요소를 렌더링한다. 이 경로의 이벤트 연결도 호출자가 맡는다                      |
| `hideTooltip`, `portalTooltip`             | 설명 숨김과 포털 선택. `portalTooltip` 생략 시 Modal 문맥에서 포털을 사용하고 명시적 `false`는 인라인 설명을 유지한다                                               |
| `tooltipPosition`, `tooltipAlignment`      | 기본 `bottom`, `center`. 네 방향과 시작·중앙·끝 정렬                                                                                                                |
| `hasIconOnly`                              | 기존 IconButton 조합을 보존하는 명시적 경로. children 아이콘과 `IconButtonTooltip`을 사용한다                                                                       |
| `tooltipHighContrast`, `tooltipDropShadow` | 명시적 IconButton 경로의 표시 옵션. 기본 `true`, `false`                                                                                                            |
| `type`, `form`, `tabindex`                 | 기본 `button`, 미지정, `0`. 네이티브 폼 제출 속성과 tabindex를 전달한다                                                                                             |
| `href`                                     | 활성 상태는 실제 링크, `disabled`는 href 없는 네이티브 버튼. 새 창 링크의 기본 rel은 `noopener noreferrer`                                                          |
| `disabled`                                 | 네이티브 비활성. `loading`과 함께 지정해도 비활성이 우선한다                                                                                                        |
| `loading`, `loadingDescription`            | 중복 실행을 막고 Loading으로 상태를 알린다. loading만 지정하면 포커스를 유지한다. 설명 생략 시 Loading 기본 설명을 쓰므로 업무 문구를 명시한다                      |
| `fullWidth`, `layout`                      | 원본 fullWidth 계약을 제공한다. 업무 화면은 [배치 문맥](../foundations.md#조작의-너비와-배치-문맥)에 따라 layout을 명시하며 ButtonGroup 안에서는 그룹 문맥을 따른다 |
| `ref`, HTML 속성·이벤트                    | 실제 button·a 참조, class·style, aria 속성, 이름·값, 네이티브 이벤트를 전달한다                                                                                     |

Svelte 5 변환에서 원본 default slot은 `children`, icon·badge slot은 `iconChildren`·`badge`로 대응한다. 원본 `on:event`는 `onevent` 속성이며 사용자 지정 요소의 `props` 계약은 유지한다.

```svelte
<script lang="ts">
  import Button from "graphite-ui/Button.svelte";
  import { resolve } from "$app/paths";
  import Add from "carbon-icons-svelte/lib/Add.svelte";
</script>

<Button
  layout="inline"
  type="submit"
  form="order-form"
  loading={saving}
  loadingDescription="주문 저장 중">저장</Button
>
<Button
  kind="ghost"
  icon={Add}
  iconDescription="식사 종류 추가"
  onclick={addMeal}
/>
<Button layout="inline" kind="tertiary" href={resolve("orders")}
  >주문 목록으로</Button
>
```

### 관련 버튼 묶음

`ButtonSet`은 원본의 가로·세로 묶음(`stacked`), 경계선, 비활성·포커스와 ref를 제공한다. `ActionSet`은 ButtonSet 위에서 `size`, `disableStacking`, `sticky`를 받고 실제 자식 개수 변화를 관찰한다. 작은 크기와 중간 크기 다수 행동의 쌓기, 종류별 순서와 폭, 자식 Button의 기본 크기를 원본처럼 결정한다. 자식의 명시적 size와 badge는 문맥보다 우선한다. 좁은 영역에서 쌓기를 해제할 경우의 배치 공간은 호출자가 확보한다.

`BadgeIndicator`는 양수 또는 비어 있지 않은 문자열 count를 표시한다. 숫자가 표시 한도를 넘으면 원본 축약을 사용하고 나머지는 점으로 표시한다. Button의 badge snippet 안에 배치해 위치 기준을 공유한다.

`ButtonGroup`은 필수 `layout`, `children`, 선택 `class`와 `connected`를 받는다. 자식 버튼은 묶음의 Svelte 문맥을 받아 같은 너비를 채우므로 각 버튼에 `layout`을 중복 전달하지 않는다. 조건부 버튼도 직접 자식으로 렌더링하며 별도 DOM 요소로 감싸지 않는다. 기본 간격은 `spacing-05`이고 `connected`는 Modal처럼 원본이 가장자리까지 이어지는 버튼을 요구할 때만 사용한다. 아이콘 버튼은 고유 크기를 유지하는 별도 조작으로 배치한다.

배치 문맥과 같은 너비 묶음은 공식 사용 안내의 유동 너비 규칙을 따른다. 버튼의 종류·높이·내부 여백·긴 문구 줄바꿈·키보드·로딩 동작은 공통 Button이 계속 맡으며, 그룹이 개별 버튼 스타일을 덮어쓰지 않는다.

## 상태와 접근성

- Tab·Enter·Space와 폼 제출은 네이티브 요소가 맡는다. 링크에는 버튼 역할을 덧붙이지 않는다.
- `loading`은 네이티브 disabled를 설정하지 않고 `aria-busy`·`aria-disabled`를 전달하며 클릭·키보드 실행과 링크 이동을 차단한다. 명시한 `disabled`는 네이티브 비활성이므로 기존 저장 화면에서는 처리 중 상태를 loading에만 전달한다.
- 처리 중 표시는 원본 Loading의 라이브 영역을 사용한다. 아이콘 버튼의 읽기 이름은 유지한다. 성공·실패의 업무 판단과 후속 알림은 호출자가 맡는다.
- 일반 아이콘 설명은 원본 Svelte의 인라인 설명, 공유 소유권과 선택적 PortalTooltip을 따른다. 포털 설명 위로 포인터를 옮겨도 계속 표시한다. Escape로 설명을 먼저 닫고 모달이 닫히거나 컴포넌트가 제거될 때도 정리한다. 명시한 `portalTooltip={false}`도 보존한다.
- 명시적인 `hasIconOnly`는 기존 React Button → IconButton → Tooltip 경로다. 포커스에서 즉시 표시하고 포인터 지연, Escape와 실행 시 닫기, 명시 방향·정렬을 유지한다.
- 긴 글자는 줄을 바꾸고 버튼 높이가 늘어난다. 색상·모션은 고정 원본 토큰을 쓰며 동작 줄이기에서는 전환과 스피너 회전을 멈춘다.

아이콘이 없는 Ghost도 평소에는 원본 여백을 쓴다. 처리 중에는 문구의 자리를 유지하고 그 위에 스피너를 표시해 버튼 너비를 유지한다.

## 검증

`ButtonPreview`와 `npm run test:browser -- button`으로 Chromium의 390·768·1280px, white·g100 조합을 확인했다. 버튼·아이콘·Skeleton의 모든 크기, 종류와 비활성, 선택 상태, 실제 폼 제출, 로딩 중 포커스·중복 실행·이동 차단, ref와 이벤트, 사용자 요소·아이콘 snippet, 배지 수와 위치, ButtonSet의 방향을 확인했다. ActionSet은 5개 크기와 1~4개 행동의 순서·쌓기·크기 문맥, 명시 크기의 우선순위, sticky와 disableStacking을 조작했다.

인라인 설명의 공유 소유권, hideTooltip과 읽기 이름, 포털 설명 12개 방향·정렬, Modal의 자동 포털·명시적 인라인 선택·닫힘 정리, 기존 IconButton 경로의 Escape 닫힘을 확인했다. 동작 줄이기와 RTL도 검사했고 브라우저 오류·경고는 0개였다. 밝은 데스크탑과 어두운 모바일 캡처에서 배지·스켈레톤·버튼 묶음의 배치를 확인했다.

`button-ssr.test.mjs`는 Button·ButtonSkeleton의 네이티브·접근성 속성 32개 상태와 BadgeIndicator의 숫자·문자열 8개 상태를 설치된 원본의 서버 HTML과 대조한다. 서비스 API 저장, 물리 기기와 화면 낭독기 사용 검증은 이 결과에 포함하지 않는다.

### 인증 대기 상태 검증

로그인·비밀번호 입력은 저장 중 `disabled={pending}`으로 잠근다. `npm run test:browser -- auth-pending`은 실제 LoginView·PasswordView로 390·768·1280px와 white·g100에서 제출 후 입력·로그아웃 잠금, 요청 종료 후 해제와 값 보존을 확인한다. 실제 인증 요청은 보내지 않는다.
