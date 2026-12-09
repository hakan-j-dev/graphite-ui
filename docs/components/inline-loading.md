# 인라인 로딩(InlineLoading)

- 원본: `https://carbondesignsystem.com/components/inline-loading/usage/`(규격 `/style/`, 접근성 `/accessibility/`)
- 확인: 2026-10-21, `carbon-components-svelte` 0.113.1 기준. 사용 안내, 규격, 접근성을 확인했다.

공통 적용 규격은 [기초 규칙](../foundations.md)을 따른다. 아래 원본 기록과 현재 구현의 구분은 [문서 읽기 기준](README.md)에 있다.

## 언제 쓰나

- 즉시 끝나지 않고 짧게 처리되는 동작(생성, 수정, 삭제처럼 데이터 처리가 있는 것)이나 상태처럼 작은 데이터를 가져오거나 새로고침할 때. 표 안, 주 버튼이나 보조 버튼을 누른 뒤, 모달 안에서 쓴다.
- 쓰지 않을 때: 전체 페이지 로딩은 스켈레톤을 쓴다. 한 번에 두 개 이상의 항목이나 동작에 쓰지 않는다(처음 로딩과 새로고침은 예외).

## 상태와 동작

- 네 상태: 비활성(표시 없음), 활성(진행 중), 완료(성공, 1.5초 보인 뒤 선택 함수 `onSuccess` 실행: 데이터 다시 읽기, 모달 닫기, 폼 초기화. 함수가 없으면 계속 유지), 오류(비활성이 되고 인라인 알림이나 폼 오류가 나타남).
- 로딩 중에는 연관된 조작 요소를 비활성으로 둔다. 모달에서 제출하면 버튼이 로딩을 보이고 끝날 때까지 비활성이다.
- 로딩이 지나가는 자리에 있던 내용을 대신하면 같은 자리와 정렬로 나타난다. 동작을 시작한 버튼은 인라인 로딩으로 대체된다.

## Carbon 원본 규격과 문구

- 스피너와 체크 표시는 16px. 글자 14px(`body-compact-01`).
- 라벨은 선택이지만 권장한다. 상태를 설명한다("저장 중…" → 완료 후 "저장됨", 오류면 실패했음을 알림). 칸 안처럼 맥락이 분명하면 라벨 없이 쓸 수 있다.

## 접근성

- 키보드로 조작하지 않지만 활성 동안 관련 컴포넌트를 임시로 비활성으로 만들 수 있다. 라벨이 있으면 상태로 낭독되고 없으면 "loading"이라는 대체 글이 제공된다.

## 전체 공개 계약 이식

2026-10-28 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/inline-loading/guidelines)·[접근성](https://www.carbondesignsystem.com/building-blocks/core/components/inline-loading/accessibility), [Svelte 문서](https://svelte.carbondesignsystem.com/components/InlineLoading.md)와 고정 0.113.1의 `InlineLoading.svelte`·`delayed-setter.js`를 대조했다. 외형은 고정 v11의 `inline-loading` SCSS이며 설명은 원본 `label-02` 역할을 쓴다.

- `status="active"`, `description`, `iconDescription`, `successDelay=1500`, `delay=0`을 제공한다. `active`·`inactive`는 작은 Loading, `finished`는 CheckmarkFilled, `error`는 ErrorFilled를 사용한다. 완료·오류 아이콘의 기본 이름은 원본 상태 문자열이고 로딩 기본 이름은 Loading에 따른다.
- 오류에서는 `role="alert"`·`aria-live="assertive"`, 나머지 상태에서는 `status`·`polite`를 사용한다. 호출자가 전달한 네이티브 role·라이브 속성은 기본값보다 우선한다. 클릭·마우스 이벤트와 나머지 div 속성을 전달하며 `onsuccess`는 원본과 같은 `CustomEvent<null>`을 받는다.
- `active`에 들어갈 때마다 기존 표시를 숨기고 `delay` 뒤 다시 표시한다. 나머지 상태는 즉시 표시한다. 양수 지연 중의 active는 SSR에 표시하지 않는다.
- `finished` 진입과 그 상태에서의 `successDelay` 변경은 성공 예약을 다시 잡는다. 지연이 0 이하이면 즉시 알린다. 다른 상태로 전환하거나 컴포넌트가 제거되면 예약을 취소한다. 이벤트의 소비와 업무 결과 반영은 호출자가 결정한다.
- 온라인 문서의 후속 `size="sm"`은 고정 0.113.1에 없는 API다. 원본 기준과 후속 API를 구분하며, 이 부품의 전체 계약은 위 고정 버전에 대응한다.

## 검증

Loading과 같은 독립 예시와 반복 검사에서 2026-10-28 Chromium의 390·768·1280px, white·g100을 각각 조작했다. 네 상태·설명·아이콘 이름·명시적 role과 라이브 속성, Enter에 따른 완료 전환과 성공 이벤트, 재진입 지연·클릭 이벤트 전달·제거와 재마운트, 긴 문구 줄바꿈을 확인했다. 런타임 오류와 문서 가로 넘침은 없었다. RTL·고대비·동작 줄이기 확인은 Loading과 함께 수행했다. 물리 터치와 화면 낭독기 실사용은 포함하지 않으며 전체 저장소 검사와 구분한다.
