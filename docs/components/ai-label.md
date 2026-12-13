# AI label

[2026-12-14 웹 기준 점검](../audit-web-content.md)에 현재 판정과 변경 근거를 정리했다. 아래 고정 구현 비교는 이전 이식 기록이다.

2026-10-29에 Carbon 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/accessibility)을 확인했다. 고정 Svelte 0.113.1에는 이 계열이 없으므로 `@carbon/react` 1.118.0의 AILabel·Toggletip·Popover·IconButton을 대조했다. 해당 npm 버전의 commit과 원본은 [보관 기록](../../references/carbon-reference/upstream/README.md)에 있으며 원본 코드는 앱에서 import하지 않는다. 외형은 고정 `@carbon/styles` 1.118.0의 `ai-label`·`slug`·`popover`·`toggletip`·`button`을 Svelte 5와 Tailwind로 연결했다.

공통 글자·색상·간격·모션과 검증 기준은 [디자인 시스템](../README.md)과 [기초 규격](../foundations.md)을 따른다. 이 문서는 AILabel·AILabelContent·AILabelActions의 공개 계약을 맡는다. Modal·Tag 등 소비 컴포넌트의 AI 선택 조건은 각 부품 문서에서 구분한다.

## 용도와 조합

AI가 생성하거나 관여한 내용임을 알리고, 생성 방식과 사용자가 검토할 근거를 설명할 때 사용한다. 단순 장식이나 AI 기능을 실행하는 버튼으로 쓰지 않는다. `kind="default"`는 독립된 정사각 표시이고 `kind="inline"`은 문장이나 이름 옆의 표시다. 되돌리기는 수정 전 AI 입력을 복원하는 호출자의 행동이며 공용 부품이 실제 입력값을 소유하지 않는다.

본문은 다음처럼 `children` snippet으로 조합한다. 본문에서 사용할 링크·입력·행동의 내용과 처리 결과는 호출자가 정한다.

```svelte
<AILabel textLabel="AI가 생성한 내용">
  <AILabelContent>
    <p>생성 근거를 확인하고 적용 전에 검토해 주세요.</p>
    <AILabelActions>
      <Button kind="ghost" onclick={edit}>수정</Button>
      <Button onclick={apply}>적용</Button>
    </AILabelActions>
  </AILabelContent>
</AILabel>
```

## 공개 계약

| 영역                 | 속성과 기본값                                                                                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 표시                 | `aiText="AI"`, `kind="default"`, `size="xs"`. 크기는 `mini`·`2xs`·`xs`·`sm`·`md`·`lg`·`xl`의 일곱 가지                                                     |
| 설명과 이름          | `textLabel`, 이전 `aiTextLabel`, `aria-label="Show information"`, 이전 `slugLabel="Show information"`                                                      |
| 설명 상태            | `defaultOpen=false`. 원본처럼 최초 생성 때만 읽으며 열림 상태 바인딩은 제공하지 않음                                                                       |
| 위치                 | `align` 생략 시 `bottom`, `autoAlign=true`, `autoAlignBoundary`, `alignmentAxisOffset`. 작은 세 크기의 기본 정렬 이동은 원본대로 적용                      |
| Popover 선택         | `caret=true`, `border=false`, `dropShadow=false`, `highContrast=true`, `backgroundToken="layer"`, `isTabTip=false`                                         |
| 되돌리기             | `revertActive=false`, `revertLabel="Revert to AI input"`, 네이티브 `MouseEvent`를 받는 `onrevertclick`                                                     |
| 식별과 네이티브 속성 | 바인딩 가능한 `ref`와 `class`는 바깥 DIV. 호출자의 `id`·`style`·네이티브 속성과 이벤트, `as`는 내부 Toggletip root로 전달하며 되돌리기에서는 버튼으로 전달 |
| 본문과 작업          | `AILabelContent`·`AILabelActions`는 `class`와 `children`만 사용. 타입이 허용하는 다른 네이티브 속성은 고정 원본처럼 전달하지 않음                          |

원본의 `DeprecatedAlignment`·`NewAlignment`·`Alignment` 타입과 구체적인 `AILabel*` 타입을 제공한다. 논리적인 시작·끝 정렬과 이전의 `top-left`·`left-bottom` 같은 이름을 모두 받으며 이전 이름은 원본과 같은 정렬로 연결한다.

`aiTextLabel`이 있으면 현재 `textLabel`보다 우선한다. 별도 설명이 없을 때는 `slugLabel`이 `aria-label`보다 우선하며, 현재 접근 이름을 직접 지정하려면 `slugLabel=""`도 함께 지정한다. Inline은 원본처럼 빈 `aria-label`을 두고 보이는 AI 글자와 추가 설명으로 접근 이름을 만든다. Inline에서 작은 네 크기와 큰 두 크기가 같은 글자 규격으로 정규화되는 동작도 유지한다.

원본 AILabel에는 이름이 같은 `AILabelContent` prop도 선언돼 있지만 본문을 렌더링하지 않는다. 이식본도 이 prop을 받아 무시하며 실제 본문 경로는 위의 `children` 조합이다. 작업 영역을 넣었다고 `--with-actions` 표식을 자동으로 붙이지 않는다. 이 역시 고정 원본의 계약이며 호출자가 명시한 표식은 해당 caret 배경과 정적 배치의 이음 처리를 적용한다.

## 상호작용과 위치

Enter·Space·클릭은 설명을 열고 닫으며 열 때 포커스는 트리거에 남는다. 열린 본문에는 Tab으로 들어가고 마지막 조작에서 밖으로 나가면 닫힌다. Escape는 전파를 막고 설명만 닫아 트리거에 포커스를 돌린다. React 원본처럼 이 Escape 핸들러 자체는 `preventDefault()`를 호출하지 않는다. 본문에서 포커스가 사라져 `relatedTarget=null`이 되는 경우에는 내부 상태를 바로 닫지 않고, 창의 blur에서는 닫는다. 바깥 `pointerdown`은 문서의 capture 단계에서 닫으며 포인터 이벤트가 없는 환경은 `mousedown`을 사용한다.

`onrequestclose`는 원본 Popover의 알림이며 Toggletip 내부 상태의 setter가 아니다. 포인터 입력 없이 프로그램으로 바깥 `click`만 보낸 경우에는 이 알림만 실행된다. 키보드·포커스 콜백을 등록해도 Escape로 닫고 트리거로 복귀하며, 포커스가 나가면 닫힌다. 이 규칙은 기존 공용 [Toggletip](toggletip.md)의 Svelte 계약과 구분한다.

자동 배치는 내용을 원래 DOM 안에 두고 Floating UI의 `offset → flip → arrow → hide` 순서로 고정 배치한다. 원본의 후보 방향·경계와 가림 판정, 사용자 `--cds-popover-offset`·`--cds-popover-caret-height`를 유지하며 새 포털을 만들지 않는다. 자동 배치가 꺼지면 원본 SCSS의 정적 논리 방향과 caret 배치를 사용한다. 사용자 경계가 모든 후보보다 작은 경우에 공간을 새로 만드는 보정은 추가하지 않는다.

고정 v11의 정적 `caret=false`는 일반 정렬과 다른 추가 간격·시작/끝 우선순위를 가지며 RTL의 실제 배치도 그대로 유지한다. 상속한 `isTabTip`는 원본처럼 모서리와 정적 정렬을 바꾼다. 이 옵션에서도 `caret=true`이면 v11의 열림 선택자가 숨김 선택자보다 강해 실제 caret이 표시된다. 명칭만 보고 동작을 새로 정하지 않고 원본의 렌더링을 대조했다.

되돌리기는 공용 Ghost Button과 내부 IconButtonTooltip을 조합한다. 크기와 Undo 아이콘은 원본을 따르며 `onrevertclick`을 실행해도 `revertActive`나 업무 값을 자동으로 바꾸지 않는다. 네이티브 `onclick`에서 명시적으로 이벤트를 취소하지 않으면 되돌리기 콜백도 실행한다. `defaultOpen`은 이 되돌리기 Tooltip에서도 처음 생성할 때만 적용한다.

## 표면과 공유 구현

AI 표면의 그라데이션·그림자·고유 치수와 글자는 고정 SCSS에서 추출한다. `ai-gradient-rules.mjs`는 같은 원본 그라데이션을 소비자의 배경과 시작 위치로 읽고 `ai-label-rules.mjs`가 이 계열의 규격을 생성한다. 공통 토큰을 새 값으로 덮어쓰지 않는다. AI의 그라데이션과 글자 선택은 원본처럼 Popover의 일반 표면 선택보다 우선하며 `highContrast`는 내부 Skeleton 팔레트에도 반영한다.

기존 Popover와는 내부 `PopoverSurface`, Toggletip과는 닫기·포커스 판단, 작업 영역과는 `ToggletipFooter`, 되돌리기와는 Button·내부 Tooltip을 공유한다. 기존 Svelte Toggletip의 Escape 취소와 포털·바깥 클릭 정책은 유지하고 React AI의 정책은 그 호출부에서 선택한다. 소비자의 decorator가 강제한 크기·형태는 해당 AI 표시만 읽으며 그 설명 속의 중첩 AI 표시에는 전파하지 않는다.

## 검증

`AILabelPreview`와 `npm run test:browser -- ai-label`로 Chromium의 390·768·1280px × white·g100을 모두 확인했다. 일곱 크기와 Inline 정규화·이름 우선순위, 원본 그라데이션·본문·작업 치수, Tab·Enter·Space·Escape와 포커스, 원본 이벤트 대체, 창 blur·바깥 포인터·프로그램 click, 최초 열림과 재생성, 되돌리기·비활성·콜백 우선순위, 자동 방향 12개·이전 정적 방향 8개, 경계와 사용자 간격·caret, 긴 본문·RTL·동작 줄이기·Skeleton 대비를 검증했다. 여섯 조합에서 브라우저 오류와 경고가 없었다.

`ai-label-ssr.test.mjs`는 고정 React 런타임으로 생성한 최초 이름·네이티브 속성·본문의 27개 의미 구조와 대조한다. 기본 Button의 불필요한 선택 상태나 탭 속성을 되돌리기에 추가하지 않으며, 본문·작업의 선언만 된 네이티브 속성도 원본처럼 제외한다. 기준 생성 경로와 버전은 [원본 기록](../../references/carbon-reference/upstream/README.md)에 있다. 실제 업무 데이터의 AI 생성·복원, 물리 기기·화면 낭독기와 VSCode 확장 진단은 이 검사에 포함하지 않는다.

정적 배치는 일관된 기준 상자에서 방향 12개 × LTR·RTL × caret × Tab tip의 96개 위치·모서리·caret 치수를 실제 React CSS와 대조했다. `ai-label-react-1.118.0-static.json`의 원본 측정값을 같은 브라우저 검사에서 재현한다. 공유 표면·닫기 helper·Tooltip·Skeleton 표식 변경 뒤 기존 Portal/Popover·Toggletip·Button·Tooltip·Skeleton의 여섯 화면과 서버 의미 구조 회귀도 통과했다.
