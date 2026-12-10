# 모달(Modal)

현재 작업을 잠시 멈추고 짧은 입력·확인·안내에 집중해야 할 때 쓴다. 정보를 보여 주는 passive, 주 행동과 취소를 제공하는 transactional, 파괴적 행동의 danger를 구분한다. 긴 작업이나 반복 작업은 본문 화면에서 처리하고, 모달의 입력 순서와 보존은 [패턴](../patterns.md)을 따른다.

## 원본과 이식 범위

2026-10-29에 Carbon 공식 [사용 안내](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/modal/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/modal/accessibility)과 Svelte의 [Modal](https://svelte.carbondesignsystem.com/components/Modal.md)·[ComposedModal](https://svelte.carbondesignsystem.com/components/ComposedModal.md) 안내를 확인했다. 공개 계약은 고정 `carbon-components-svelte` 0.113.1의 소스·타입과 dialog lifecycle·focus·trap-focus·outside-dismiss·modal-store를 기준으로 한다. 외형과 모션은 `@carbon/styles` 1.118.0의 Modal·Dialog SCSS를 대조했다. 온라인 문서의 갱신일은 2026-09-30이며 고정 Svelte와 온라인 후속 API를 구분한다.

공용 `Modal`·`ComposedModal`·`ModalHeader`·`ModalBody`·`ModalFooter`는 Svelte 5와 Tailwind로 구현한다. 두 모달은 단일 `ModalRoot`의 표면·수명·포커스·스크롤 잠금과 같은 하위 부품을 공유한다. 원본의 div 표면과 서비스의 네이티브 dialog 표면은 같은 본체에서 선택하며, 소비자는 필요한 기본값을 어댑터로 연결할 수 있다. 별도 모달 본체를 복제하지 않는다. 원본 저작권과 Apache-2.0 라이선스는 코드에 표시한다.

공식 AI 변형은 고정 `@carbon/react` 1.118.0의 [Modal](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/Modal/Modal.tsx)·[ComposedModal](https://github.com/carbon-design-system/carbon/blob/44f90d8d6b24889af06cee1422ceb37f58e40bed/packages/react/src/components/ComposedModal/ComposedModal.tsx)과 같은 버전의 AI SCSS를 기준으로 구현한다. 온라인 Svelte 안내의 `lazy`·`loadingStatus`·닫기 툴팁과 바깥 클릭 기본값 변경은 고정판의 계약과 다르므로 현재 구현에 포함한 것으로 기록하지 않는다. 전체 진행은 [이식 현황](../component-parity.md)을 따른다. 공통 글자·색상·간격·크기·모션과 검증 기준은 [디자인 시스템](../README.md)과 [기초 규격](../foundations.md)에 있다.

## 공용 API와 콘텐츠

| 부품            | 공개 계약                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Modal`         | `bind:open`, `size`, `danger`, `alert`, `passiveModal`, `fullWidth`, `modalHeading`·`modalLabel`·`modalAriaLabel`, `iconDescription`, `hasForm`·`formId`·`hasScrollingContent`, 주·보조 행동의 문자열·로딩·비활성·아이콘, `shouldSubmitOnEnter`, `secondaryButtons`, `selectorPrimaryFocus`, `preventCloseOnClickOutside`, `hideCloseButton`, `id`, `bind:ref`, `heading`·`label`·`children` snippet |
| `ComposedModal` | `bind:open`, `size`, `danger`, `alert`, `fullWidth`, `preventCloseOnClickOutside`, `containerClass`, `selectorPrimaryFocus`, `bind:ref`와 `children`                                                                                                                                                                                                                                                 |
| `ModalHeader`   | `title`·`label`, `labelClass`·`titleClass`·`closeClass`·`closeIconClass`, `iconDescription`, `hideCloseButton`, `children`와 닫기 버튼의 네이티브 `onclick`                                                                                                                                                                                                                                          |
| `ModalBody`     | `hasForm`, `hasScrollingContent`, `bind:ref`와 `children`                                                                                                                                                                                                                                                                                                                                            |
| `ModalFooter`   | 주 행동의 문자열·아이콘·비활성·로딩·로딩 설명과 `primaryClass`, 보조 행동의 문자열·로딩·로딩 설명·배열과 `secondaryClass`, `danger`, `children`와 `onclickbuttonsecondary`                                                                                                                                                                                                                           |

`Modal`과 `ComposedModal`은 AI 변형의 `decorator`와 이전 이름인 `slug` snippet도 받는다. `slug`가 있으면 `decorator`보다 우선한다.

원본의 기본값을 유지한다. `open`·`danger`·`alert`·`passiveModal`·`fullWidth`·`hasForm`·`hasScrollingContent`·로딩·비활성·바깥 닫기 차단은 기본 false다. 행동 문자열은 기본 빈 문자열, 로딩 설명은 `Loading`, `shouldSubmitOnEnter`는 true, `selectorPrimaryFocus`는 `[data-modal-primary-focus]`다. `size` 생략은 기본 중간 크기이며 `xs`·`sm`·`lg`를 제공한다. 서비스에서 쓰는 `md`도 같은 기본 폭의 호환 이름으로 받는다.

네이티브 속성과 이벤트, 사용자 class·style은 각 부품의 div로 전달한다. `Modal`과 `ComposedModal`의 ref는 바깥 div이며, `containerClass`는 안쪽 표면에 적용한다. 루트의 `aria-label`은 바깥 div에서 제거하고 안쪽 대화상자 이름으로 사용한다. `Modal`은 `modalLabel → aria-label → modalAriaLabel → modalHeading` 순서를, `ComposedModal`은 명시적인 `aria-label` 뒤 머리글의 label·title 순서를 따른다. 제목 snippet의 표시에서 이름 문자열을 자동 추출하지 않으므로 `modalHeading`이나 명시적인 접근성 이름도 제공한다.

기본 역할은 dialog이며 `aria-modal=true`다. `alert`는 alertdialog와 본문 설명 ID를 연결하고, `Modal`의 `alert+passiveModal`은 alert를 사용한다. Header의 label·title ID와 Body의 ID·이름은 `carbon:ComposedModal` 문맥으로 연결한다. Body의 사용자 ID와 접근성 이름이 기본 연결보다 우선한다. 공개 문맥의 label·title·bodyId store, `closeModal`·`submit`·갱신 함수도 유지한다.

## 행동과 이벤트

- `onopen`은 열린 상태에서 초기 포커스를 옮기기 전에 발생한다. `onclose`는 `CustomEvent<{trigger}>`를 받으며 직접 닫기는 아직 열린 상태에서 취소 가능하게 알린다. `preventDefault()`로 닫기를 막는다. trigger는 `escape-key`·`outside-click`·`close-button`·`programmatic`이다. 외부에서 `open=false`로 바꾼 경우에는 닫힌 상태를 비취소 이벤트로 알린다.
- 주 행동은 `onsubmit` 뒤 `onclickbuttonprimary`를 각각 알리고 자동으로 닫지 않는다. `Modal`의 보조 행동도 `onclickbuttonsecondary({text})`만 알린다. `ModalFooter`의 단일 보조 행동은 취소 가능한 이벤트 뒤 닫으며, 배열 `secondaryButtons`는 자동으로 닫지 않는다.
- `secondaryButtons`는 단일 보조 문자열보다 우선한다. 각 항목의 text·kind·disabled·loading·loadingDescription을 유지하고 두 보조와 주 행동의 세 버튼 배치를 제공한다. 각 로딩은 독립적이며 주 행동 로딩·비활성은 Enter 제출도 막는다. 원본 로딩은 InlineLoading으로 설명을 표시한다.
- `shouldSubmitOnEnter`는 일반 입력의 Enter에서 주 행동을 알리며 IME 확정, button·link·textarea·select와 contenteditable의 키 동작을 가로채지 않는다. `formId`와 주 버튼이 있으면 해당 버튼을 클릭하고, 주 버튼이 없으면 원본 제출 이벤트로 돌아간다.
- `ontransitionend`는 실제 transform 전환 종료에서 `{open}`을 알린다. 원본 div 경로에서 타이머로 이벤트를 합성하지 않는다. 네이티브 click·keydown·mouseenter·mouseleave·mouseover 전달도 유지한다.

원본 div는 바깥 클릭으로 닫히며 `preventCloseOnClickOutside`로 막는다. 안에서 시작한 드래그는 닫기로 처리하지 않는다. 여러 모달의 문서 스크롤 잠금은 참조 개수로 관리하며 원본 div는 `open=false`에서 잠금을 해제한다.

## 포커스·스크롤과 외형

초기 포커스는 지정 선택자, 첫 활성 input·textarea·select, 확인의 주 행동 또는 danger의 보조 행동, 닫기 순서다. `selectorPrimaryFocus=null`이면 원본의 초기 이동을 생략한다. Tab·Shift+Tab은 보이는 조작 사이를 순환한다. div 표면은 닫힘 transform 전환이 끝나거나 취소되면 트리거에 포커스를 한 번 돌린다. 동작 줄이기나 사용자 스타일로 전환이 생략되면 닫힌 상태를 적용한 뒤 바로 복귀한다.

`hasScrollingContent`는 이름 있는 region과 스크롤 끝 마스크를 제공하고 머리글·푸터를 둔 채 본문만 스크롤한다. 포커스된 내용을 본문 안으로 드러낸다. 스크롤·포커스 action은 실제 키보드 스크롤과 Tab 진입을 함께 관리한다. 이 구현의 기본 tabindex는 마운트 후 0이 된다. 고정 원본은 서버 HTML에도 0을 출력하므로 마운트 전 HTML에는 차이가 있다. 역할·이름은 서버에도 출력하며 호출자가 지정한 네이티브 tabindex는 유지한다. 이 차이를 원본과 완전히 같은 SSR 결과라고 기록하지 않는다.

`ModalBody`는 Carbon 모달 본문에서 필드와 표면의 대비를 유지하도록 기본 `data-layer="2"`를 제공한다. 호출자가 지정한 `data-layer`가 우선한다.

네 크기의 반응형 폭·최대 높이, 머리글·본문의 여백과 글자 역할은 원본 SCSS를 따른다. `fullWidth`는 본문 여백을 제거한다. 본문 문구는 오른쪽 읽기 여백을 두고 입력·표 같은 콘텐츠는 배정 영역을 사용할 수 있다. 푸터는 모달이 영역을 정하고 ButtonGroup이 안쪽 버튼을 배치한다.

온라인 규격 도표의 닫기 아이콘은 16px이지만 고정 Svelte와 SCSS는 20px을 사용한다. 현재 공용·서비스 표면은 고정 원본의 아이콘 크기를 유지한다.

진입·퇴장은 `moderate-02`와 표현형 곡선, 원본의 위쪽 이동을 사용한다. 모션은 개별 translate 속성 대신 원본과 같은 CSS transform을 전환해 실제 종료 이벤트를 유지한다. 처음부터 열린 원본 div는 서버에서도 보이는 상태다. 동작 줄이기에서는 모션을 생략한다. 제목은 짧은 작업 이름, 버튼은 수행할 행동을 쓰고 label은 필요한 문맥만 알린다.

### 모바일 푸터

2026-12-10에 Carbon Web 모달 규격과 고정 SCSS를 확인했다. 같은 날 Antigravity에서 공식 Figma 커뮤니티 키트 `(Beta) Carbon Native Mobile - Carbon Design System`의 `🟢 Modal`을 열어 `_Modal footer item`의 `Actions` 값 1·2·3·4를 직접 확인했다. `mobile:`의 버튼 세로 배치는 `Actions` 3·4를 따른다. [Carbon Web 모달 규격](https://www.carbondesignsystem.com/building-blocks/core/components/modal/specifications), [Carbon Native Mobile 키트 안내](https://www.carbondesignsystem.com/getting-started/designing/design-resources#native-mobile)

| 행동     | `mobile:` (672px 미만)                        | `md:` 이상 (672px 이상)                                                    |
| -------- | --------------------------------------------- | -------------------------------------------------------------------------- |
| 1개      | 주 버튼이 전체 너비를 사용한다.               | 단일 버튼은 오른쪽 절반을 사용한다.                                        |
| 2개      | 보조·주 버튼이 한 행을 절반씩 사용한다.       | 표준 두 버튼 푸터는 한 행을 절반씩 사용한다.                               |
| 3개 이상 | 각 버튼이 전체 너비를 사용하는 세로 스택이다. | 보조 배열이 두 항목인 경우 오른쪽 75%를, 나머지는 전체 행을 균등 분할한다. |

모바일 푸터와 각 버튼의 최소 높이는 64px이며 긴 문구에 맞춰 늘어난다. 버튼의 위쪽 패딩은 원본과 같은 `spacing-05 - 2px`이고, 모바일의 아래쪽 패딩은 `spacing-05 - 1px`이다. 아이콘 없는 버튼의 좌우 패딩도 `spacing-05 - 1px`로 맞춘다. 아이콘과 로딩 표시가 있는 버튼은 기존 좌우 여백을 쓴다. 태블릿 이상은 고정 64px의 Web 푸터를 사용한다.

주 행동과 두 개 이상의 보조 배열을 함께 쓰면 위에서부터 주 행동, 배열의 두 번째 이후 보조 행동, 배열의 첫 항목 순으로 표시한다. 위쪽 액션 행은 투명 표면과 위쪽 구분선을 쓰고, 호버·활성 시 레이어 색을 사용한다. 일반 행동은 링크 색, danger 계열은 위험 행동 색, 비활성 행동은 비활성 글자색을 쓰며 아이콘은 글자색을 따른다. 맨 아래는 Carbon Secondary의 기본·호버·활성·비활성 외형을 사용한다. 슬롯으로만 구성한 푸터는 지정한 순서와 버튼 종류로 쌓는다.

CSS가 시각 순서를 정하며 DOM·Tab 순서, `data-button-kind`, 기존 Carbon 포커스 표시와 일반·danger 모달의 초기 포커스 계약을 유지한다. 첫 보조 행동의 클릭·닫기 계약은 `secondaryButtons`의 기존 규칙을 따른다.

### 고정 원본의 확인된 한계

- div 모달에서 바깥 닫기를 차단해도 배경 클릭은 포커스를 BODY로 보낼 수 있다. 이 상태의 Escape는 root-local handler에 도달하지 않는다. 원본에서 직접 재현한 동작을 보존하며 네이티브 서비스 표면의 배경 비활성과 구분한다.
- `formId`와 `shouldSubmitOnEnter=true`를 함께 쓰는 일반 입력은 직접 주 버튼 클릭 뒤 브라우저의 implicit submit이 이어질 수 있다. 고정 원본의 실제 Chromium에서 Enter 한 번에 submit·primary·form이 두 번 발생하는 것을 확인했다. 이 원본 동작을 보존하며 서비스는 아래의 단일 네이티브 폼 제출을 사용한다.
- Graphite UI 모달 안에서 열린 Dropdown의 첫 Escape는 메뉴만 닫고, 메뉴가 닫힌 상태에서 다음 Escape를 누르면 모달이 닫힌다.

## AI 장식과 설명

`decorator`에는 `AILabel` 또는 일반 콘텐츠를 전달한다. `Modal`은 머리글 안에, `ComposedModal`은 본문 구성 요소 앞에 원본 장식 래퍼를 둔다. `slug`는 래퍼 없이 같은 위치에 렌더링한다. AI 장식이 있거나 `slug`가 있으면 원본 AI 덮개·경계·그라데이션·그림자를 적용하며, 푸터 유무에 따라 아래쪽 그라데이션 시작점과 안쪽 그림자를 바꾼다. 일반 decorator만 있거나 본문에만 AI label이 있으면 표면을 바꾸지 않는다. 장식 여부와 AI 포함 여부는 같은 조상에서 함께 확인하며 서로 다른 조상의 상태를 결합하지 않는다. 스크롤 영역의 마스크와 decorator의 넘침 표시 제외도 원본 SCSS를 따른다.

장식의 AI label은 작은 크기로 정규화한다. React는 직접 전달한 element의 타입을 확인해 복제하지만 Svelte snippet은 그 정체성을 제공하지 않으므로 `ModalDecorator`의 문맥으로 장식 범위 AI label의 크기를 지정한다. 따라서 wrapper 안의 AI label도 작은 크기가 되는 차이가 있다. AI 설명 안에서는 문맥을 해제해 중첩 label의 명시 크기를 유지하고, 본문 AI label의 크기는 바꾸지 않는다. 일반 장식과 되돌리기의 위치, inline 표시는 각 원본 상태를 따른다.

AI 설명의 클릭·키보드·중첩·포커스는 공용 [AILabel](ai-label.md)을 사용한다. 기본 div 모달에서는 첫 Escape가 열린 설명만 닫고 조작으로 포커스를 돌리며 다음 Escape가 모달을 닫는다. 헤딩은 원본처럼 static으로 두고 장식·닫기는 모달 컨테이너 기준으로 배치해 `ComposedModal`의 앞선 장식을 가리지 않는다.

## 검증

`modal-ssr.test.mjs`로 Modal 26개와 ComposedModal 20개의 총 46개 상태에서 세 하위 부품을 포함한 서버 역할·이름·ID 연결·기본값·콘텐츠·네이티브 속성과 최초 가시 상태를 고정 Svelte 원본과 대조했다. 스크롤 Body의 마운트 전 tabindex 차이는 따로 확인했다. 실제 브라우저 조작은 `ModalPreview`와 `npm run test:browser -- modal`로 반복하며 원본 한계의 직접 비교는 `OriginalModalPreview`에서 확인한다.

Chromium의 390·768·1280px와 white·g100의 6개 조합, white의 671/672·1055/1056·1311/1312px 경계 6개를 실제 조작했고 오류·경고와 문서 가로 넘침이 없었다. 일반·danger·passive·alert, 네 크기와 fullWidth, 단일·배열 행동과 독립 로딩, snippet·ref·네이티브 전달, 취소 가능한 닫기와 이벤트 순서, 키보드·IME·폼 연결, 스크롤·마스크·포커스, RTL·고대비·동작 줄이기와 서비스 완료·입력 보존을 확인했다. 서비스의 role=radio 초기 포커스, summary 탭 순서, 비활성 닫기 아이콘과 touch·pen 유형의 포인터 이벤트도 확인했다. source·서비스의 대표 12개 캡처는 표면과 자식의 유한 전환이 끝난 상태에서 대조했다.

2026-12-10에 Antigravity에서 `npm run test:browser -- modal modal-ai action-sheet`를 실제 Chromium으로 실행했다. 390·768·1280px, 671/672px 경계, white·g100, RTL, 고대비, 동작 줄이기 조건에서 모든 조작 검사가 오류·경고 0개로 통과했다. 모바일 푸터는 1~4개 버튼 배치, 상하 패딩, 긴 한글 문구, 아이콘 여백, 호버·활성·비활성과 포커스를 확인했다.

`modal-ai-ssr.test.mjs`는 고정 React의 장식·이전 slug·inline·되돌리기·중첩·수동형·위험·푸터 없는 조합 25개의 서버 결과와 대조한다. 위의 snippet wrapper 크기 차이를 명시적으로 구분한다. `ModalAIPreview`와 `npm run test:browser -- modal-ai`로 세 너비·두 테마의 `Modal`·`ComposedModal`·서비스 표면 18개와 추가 변형 20개를 실제 조작했다. 일반 장식·본문 AI의 적용 범위, 크기 정규화, 설명 행동과 중첩 Escape, 조작 포커스와 복귀, 다섯 크기 이름, 푸터 유무, 긴 본문 스크롤, RTL·고대비·동작 줄이기를 확인했고 오류·경고와 문서 가로 넘침이 없었다. 바깥 본문의 AI와 안쪽 일반 장식을 조합한 실제 중첩 모달 세 종류에서도 표면과 native 덮개가 기본 상태를 유지했다. 대표 캡처를 직접 확인했으며 표면·그라데이션·그림자·장식 위치의 원본 추출 검사도 통과했다. React의 div·네이티브 표면은 각각 열어 머리글 위치와 Escape 차이를 별도로 확인했다.
