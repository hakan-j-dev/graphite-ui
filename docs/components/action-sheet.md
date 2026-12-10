# ActionSheet

하단 대화상자에서 한 작업을 선택하게 할 때 사용한다. 각 행은 버튼이나 링크이며 긴 목록에서는 가운데 본문만 스크롤된다. 제목과 설명은 시트 상단에, 선택적 취소 행은 하단에 남는다.

## 사용 예시

```svelte
<script lang="ts">
  import { ActionSheet, ActionSheetHeader, ActionSheetItem } from "graphite-ui";

  let open = $state(false);
</script>

<button type="button" onclick={() => (open = true)}> 파일 작업 열기 </button>

<ActionSheet bind:open cancelText="취소">
  {#snippet header()}
    <ActionSheetHeader
      title="파일 작업"
      description="선택한 파일에 적용할 작업을 고르세요."
    />
  {/snippet}
  <ActionSheetItem href="/files/details">상세 보기</ActionSheetItem>
  <ActionSheetItem kind="danger">삭제</ActionSheetItem>
</ActionSheet>
```

루트에서 세 컴포넌트와 공개 타입을 가져올 수 있다. 직접 경로는 `graphite-ui/ActionSheet.svelte`, `graphite-ui/ActionSheetHeader.svelte`, `graphite-ui/ActionSheetItem.svelte`이며 타입은 `graphite-ui/action-sheet.js`에서도 가져올 수 있다. 스타일은 패키지의 `graphite-ui/styles.css`를 사용한다.

## 공개 계약

| 부품                | 속성과 동작                                                                                                                                                                                                                                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ActionSheet`       | `bind:open`의 기본값은 `false`다. `bind:ref`는 두 표면 모두 바깥 `div`를 가리킨다. `class`·`id`와 네이티브 속성은 바깥 `div`에, `containerClass`와 접근성 이름·설명은 대화상자 표면에 적용한다.                                                                                                                                 |
| 헤더 구성           | `header` 스니펫을 제공하면 해당 내용을 렌더링한다. 간편 구성은 `title`·`description` 중 값이 있을 때 헤더를 렌더링한다. 스니펫에서 `ActionSheetHeader` 하나를 사용하면 제목과 설명 ID가 자동 연결된다. `aria-label`이 제목보다 우선하며 설명은 `aria-describedby`로 연결된다. 제목 없이 구성할 때는 `aria-label`을 제공한다.    |
| 표면과 취소         | `nativeSurface` 기본값은 `false`다. `true`이면 마운트 후 브라우저의 `showModal()`로 연다. `cancelText` 기본값은 `"Cancel"`이며 빈 문자열 또는 `hideCancelButton`으로 취소 행을 숨긴다. `preventCloseOnClickOutside`는 바깥 클릭 닫기를 막는다.                                                                                  |
| 초기·복귀 포커스    | `selectorPrimaryFocus`의 기본값은 `[data-action-sheet-primary-focus]`다. 일치하는 활성 요소, 첫 활성 행, 취소 행 순으로 이동한다. `null`을 전달하면 컴포넌트의 초기 포커스 지정이 생략되며 네이티브 표면은 브라우저의 기본 초점 동작을 따른다. 닫힌 뒤 유효한 `returnFocus`, 열기 직전의 활성 요소 순으로 복귀한다.             |
| `ActionSheetHeader` | `title`, `description`, `titleClass`, `descriptionClass`, `children`과 네이티브 속성을 받을 수 있다. 제목은 `h2`, 설명은 `p`로 렌더링한다.                                                                                                                                                                                      |
| `ActionSheetItem`   | 기본 `kind`는 `"default"`이며 `"danger"`를 지원한다. `href`가 있으면 링크, 그 외에는 `type="button"`인 버튼이다. 비활성 버튼은 `disabled`를 적용하고 비활성 링크는 `href`와 탭 순서에서 제거한다. `icon`은 행의 끝에 장식으로 배치되며, `bind:ref`는 실제 행 요소를 가리킨다. `onclick`, `children`과 네이티브 속성을 전달한다. |
| 행 선택             | `onclick` 후 기본 동작이 취소되지 않았고 `closeOnSelect`가 `true`이면 `item-select` 닫기를 요청한다. `closeOnSelect`의 기본값은 `true`다. 링크의 기본 이동을 막으려면 행의 클릭 이벤트에서 `preventDefault()`를 호출한다.                                                                                                       |

`onopen`과 `oncancel`의 `detail`은 `null`이다. 취소 행을 누르면 `oncancel` 후 `onclose`가 호출된다. `onclose`에는 `detail.trigger`로 `escape-key`, `outside-click`, `cancel-button`, `item-select`, `programmatic` 중 하나를 전달한다. 사용자의 닫기 요청은 취소할 수 있으며 `preventDefault()`를 호출하면 열린 상태를 유지한다. 외부에서 `open`을 `false`로 바꾸면 취소할 수 없는 `programmatic` 알림을 전달한다. `ontransitionend`는 진입·퇴장 완료 시 `detail.open`을 받으며, 동작 줄이기 환경에서는 움직임 없이 완료된다.

`Tab`과 `Shift+Tab`은 시트의 활성 조작 사이를 순환한다. 행의 `ArrowUp`, `ArrowDown`, `Home`, `End`는 활성 액션과 취소 행 사이에서 이동한다. `Escape` 또는 바깥에서 시작하고 끝난 포인터 조작은 닫기를 요청한다. 열린 동안 공통 배경 스크롤 잠금을 사용한다.

## Carbon 원본과 웹 규격

2026-12-10에 Antigravity에서 공식 Figma 커뮤니티 키트 `(Beta) Carbon Native Mobile - Carbon Design System`의 `🟢 Action sheet`를 열어 `Action sheet header`와 `Action sheet row`(높이 48px, 네 가지 상태)를 직접 확인했다. [Carbon Native Mobile 키트 안내](https://www.carbondesignsystem.com/getting-started/designing/design-resources#native-mobile)

같은 날 `@carbon/react-native` 9.0.7의 ActionSheet 구현에서 하단 표면, 선택적 설명, 스크롤 액션 목록, 아이콘과 취소 행을 확인했다. iOS 시스템 표면과 커스텀 `ReactModal`을 선택하며 닫힘은 소비자의 항목 콜백에서 상태를 갱신한다. [React Native ActionSheet 소스](https://github.com/carbon-design-system/carbon-react-native/blob/main/src/components/ActionSheet/index.tsx)

웹 시트는 672px 미만에서 전체 너비이고 672px부터 최대 24rem으로 하단 중앙에 놓인다. 최대 높이는 `90dvh`다. 행은 최소 48px에서 시작해 긴 문구에 맞춰 늘어난다. 위험 행은 위험 텍스트 토큰을 쓰고 일반 행과 같은 표면을 공유한다. 진입과 퇴장은 `@carbon/motion`의 `moderate-02`와 expressive `entrance`·`exit` 곡선으로 아래에서 위로 열고 반대 방향으로 닫는다. SSR에서 처음부터 열린 기본 표면은 열린 위치에 렌더링된다.

## 검증

SSR 테스트는 열린·닫힌 마크업, 두 표면, 스니펫 ID와 명시 이름, 취소 행 생략, 행의 네이티브 속성을 확인한다. 로컬 브라우저 검증은 빌드 후 `npm run preview`를 켜고 `npm run test:browser -- action-sheet`를 실행한다.

2026-12-10에 Antigravity에서 `npm run test:browser -- modal modal-ai action-sheet`를 실제 Chromium으로 실행했다. 390·768·1280px, 671/672px 경계, white·g100, RTL, 고대비, 동작 줄이기 조건에서 모든 조작 검사가 오류·경고 0개로 통과했다. 시트의 표시, 포커스, 이벤트, 스크롤을 확인했다.
