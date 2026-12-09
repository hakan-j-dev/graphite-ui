# 토글(Toggle, ToggleSkeleton)

두 상태를 즉시 바꾸고 되돌릴 수 있는 설정에 사용한다. 라벨은 설정 대상을 고정해서 설명하고 상태 글자만 현재 상태를 나타낸다. 키보드로 Tab 이동 후 Space나 Enter로 바꾼다. 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/toggle/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/toggle/accessibility), [Svelte 문서](https://svelte.carbondesignsystem.com/components/Toggle.md)를 2026-10-28에 확인했다.

## 원본과 공개 계약

동작은 고정 `carbon-components-svelte` 0.113.1의 `src/Toggle/Toggle.svelte`, `ToggleSkeleton.svelte`, 타입과 `utils/field-status.js`·`form-reset.js`를 대조한다. 외형은 고정 `@carbon/styles` 1.118.0의 `components/toggle/_toggle.scss`와 Skeleton mixin을 따른다. 공식 React는 button을 사용하지만 고정 Svelte는 네이티브 checkbox에 `role="switch"`를 부여하므로 폼 제출과 reset도 이 Svelte 계약으로 구현한다.

`Toggle.svelte`의 공개 범위는 다음과 같다.

- `size="default" | "sm"`, `toggled=false`, `disabled=false`와 `ref=null`. `toggled`와 입력 DOM 참조는 바인딩한다.
- `labelA="Off"`, `labelB="On"`, `labelText=""`, `hideLabel=false`, 생성 ID. 상태 글자에는 문자열 또는 같은 이름의 snippet을 받으며 `labelChildren` snippet은 상단 라벨을 대체한다. 숨긴 라벨은 접근 이름에 남는다. 문자열 라벨과 snippet이 모두 없으면 입력에 `aria-label`을 전달하며 기본 이름은 `Toggle`이다.
- `readonly=false`, `readonlyText="Read-only"`, `warn=false`, `warnText=""`. 읽기 전용은 포커스를 유지하고 클릭·키보드 변경을 막는다. 비활성·읽기 전용에서는 경고를 숨긴다. 상태 설명 ID는 입력 ID가 바뀔 때 함께 갱신하며 호출자가 지정한 `aria-describedby`와 함께 switch에 연결한다.
- `name=undefined`, `value="on"`. 켜진 입력만 FormData에 들어가며 비활성 입력은 제외된다. 폼 초기화가 끝나면 DOM의 체크 상태를 바인딩에 반영하고, 읽기 전용은 현재 상태를 유지한다. 취소된 초기화와 해제된 입력의 대기 콜백은 반영하지 않는다.
- `ontoggle`은 `CustomEvent<{ toggled: boolean }>`이고 이후 네이티브 `onchange`가 전달된다. `onfocus`, `onblur`, `onkeyup`은 입력에 연결된다. `onclick`, `onmouseover`, `onmouseenter`, `onmouseleave`와 나머지 네이티브 속성은 바깥 div에 전달한다. 입력용으로 별도 선언하지 않은 속성을 임의로 input에 이동하지 않는다.

`ToggleSkeleton.svelte`는 `size`, `labelText`, `id`, `labelChildren`과 바깥 div의 네이티브 속성·포인터 이벤트를 제공한다. 원본의 네이티브 입력과 라벨 연결을 보존하고 외형은 v11의 원형·직사각형 Skeleton으로 표시한다. 작은 크기는 Svelte의 크기 선택에 맞춰 원본 작은 손잡이와 상태 글자 치수를 사용한다. 원형 shimmer는 원본 circular-skeleton의 두 배 너비와 동일 키프레임을 사용한다.

토글의 고유 손잡이·체크·위치·모서리와 Svelte 전용 경고 아이콘 여백은 `references/carbon-reference/toggle-rules.mjs`에서 추출한다. 색상·글자·간격·방향·빠른 퇴장 모션은 [기초 규격](../foundations.md)에 연결한다. 작은 켜짐 상태에는 v11의 체크 표시를 제공하고 RTL에서는 손잡이 이동 방향이 반대다. 동작 줄이기와 강제 색상에서도 상태와 포커스를 유지한다. 상단 라벨 간격을 줄이는 v12 기능 플래그는 현재 선택하지 않았다.

## 검증

`TogglePreview.svelte`와 `npm run test:browser -- toggle`에서 기본·작은 크기, 상태·snippet·이벤트·참조·동적 ID, 네이티브 폼·취소된 reset·읽기 전용 reset·disabled fieldset·재생성, 알림 조합을 확인한다. 390·768·1280px × white·g100, RTL·강제 색상·동작 줄이기를 실제 Chromium에서 검증했고 브라우저 오류·경고가 없었다. 좁은 어두운 화면과 넓은 밝은 화면의 스크린샷도 확인했다. 전체 포맷과 통합 검사도 통과했으며 결과는 [전체 이식 검증](../component-parity.md#통합-검증)에 기록한다.

`toggle-ssr.test.mjs`는 두 크기와 켜짐·비활성·읽기 전용·경고 조합, Skeleton을 포함한 34개 서버 렌더링의 입력 속성을 고정 원본과 비교했다. `field-status.test.mjs`는 공용 오류·경고·설명 우선순위 4,096조합과 ID 생성을 원본과 대조한다. 원본 치수 추출 형식과 중첩 객체의 잘못된 CSS 생성도 참고 환경 검사에 포함한다. 실제 화면 낭독기와 물리 터치는 별도 검증이다.

독립 검토에서 `fieldset[disabled]`의 네이티브 비활성이 조작만 막고 외형에 반영되지 않는 누락을 수정했다. 트랙·손잡이·체크·두 라벨과 커서에 v11 비활성 규격을 연결하고, 두 크기와 읽기 전용 조합에서도 `disabled` 속성을 직접 전달한 경우와 실제 계산 스타일이 같음을 확인했다. 읽기 전용 트랙의 외형 우선순위는 유지한다.

## 고정판 이후 별도 범위

현재 온라인 Svelte 문서에는 `size="md"`, `helperText`, `invalid`·`invalidText`, 외부 `form` 연결과 Skeleton의 `hideLabel`이 추가돼 있다. 고정판의 공개 계약과 구분하며 [전체 이식 진행](../component-parity.md)의 후속 범위로 유지한다.
