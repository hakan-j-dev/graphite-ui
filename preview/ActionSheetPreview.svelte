<script lang="ts">
  import Edit from "carbon-icons-svelte/lib/Edit.svelte";
  import ActionSheet from "graphite-ui/ActionSheet.svelte";
  import ActionSheetHeader from "graphite-ui/ActionSheetHeader.svelte";
  import ActionSheetItem from "graphite-ui/ActionSheetItem.svelte";
  import type { ActionSheetCloseTrigger } from "graphite-ui/action-sheet.js";

  const parameters = new URLSearchParams(window.location.search);
  const longLabel =
    "내보낼 파일 이름이 길면 좁은 화면에서도 오른쪽 아이콘과 겹치지 않도록 여러 줄로 표시합니다.very-long-file-name-without-spaces";
  const extraItems = Array.from({ length: 24 }, (_, index) => index + 1);
  let open = $state(parameters.has("initial"));
  let mounted = $state(true);
  let nativeSurface = $state(parameters.has("native"));
  let longList = $state(false);
  let headerMode = $state("simple");
  let focusMode = $state("default");
  let cancelMode = $state("default");
  let description = $state("파일에 적용할 작업을 선택하세요.");
  let preventCloseOnClickOutside = $state(false);
  let preventClose = $state(false);
  let explicitName = $state(false);
  let useReturnFocus = $state(false);
  let returnFocus = $state<HTMLButtonElement>();
  let sheetRef = $state<HTMLDivElement | null>(null);
  let itemRef = $state<HTMLAnchorElement | HTMLButtonElement | null>(null);
  let events = $state<string[]>([]);

  function logClose(event: CustomEvent<{ trigger: ActionSheetCloseTrigger }>) {
    events.push(`close:${event.detail.trigger}:${event.cancelable}`);
    if (preventClose) event.preventDefault();
  }
</script>

<section aria-label="ActionSheet 미리보기" data-form-spacing="compact">
  <h2 class="type-heading-02">ActionSheet</h2>
  <div class="flex flex-wrap items-center gap-05">
    <label
      ><input type="checkbox" bind:checked={nativeSurface} /> 네이티브 표면</label
    >
    <label><input type="checkbox" bind:checked={longList} /> 긴 목록</label>
    <label
      ><input type="checkbox" bind:checked={preventCloseOnClickOutside} /> 바깥 닫기
      차단</label
    >
    <label
      ><input type="checkbox" bind:checked={preventClose} /> 닫기 이벤트 취소</label
    >
    <label
      ><input type="checkbox" bind:checked={explicitName} /> 명시 접근성 이름</label
    >
    <label
      ><input type="checkbox" bind:checked={useReturnFocus} /> 복귀 대상 지정</label
    >
  </div>
  <div class="flex flex-wrap items-center gap-05">
    <label>
      머리글
      <select aria-label="머리글" bind:value={headerMode}>
        <option value="simple">간편 머리글</option>
        <option value="snippet">머리글 스니펫</option>
        <option value="none">머리글 없음</option>
      </select>
    </label>
    <label>
      초기 포커스
      <select aria-label="초기 포커스" bind:value={focusMode}>
        <option value="default">기본</option>
        <option value="marked">기본 표식</option>
        <option value="selector">선택자</option>
        <option value="none">생략</option>
      </select>
    </label>
    <label>
      취소 행
      <select aria-label="취소 행" bind:value={cancelMode}>
        <option value="default">기본</option>
        <option value="custom">사용자 문구</option>
        <option value="hidden">숨김</option>
        <option value="empty">빈 문자열</option>
      </select>
    </label>
  </div>
  <div class="flex flex-wrap items-center gap-05">
    <button
      type="button"
      onclick={() => {
        events = [];
        mounted = true;
        open = true;
      }}>작업 선택 열기</button
    >
    <button type="button" bind:this={returnFocus}>지정된 복귀 대상</button>
  </div>
  <output data-testid="action-sheet-state" class="wrap-anywhere">
    {JSON.stringify({
      open,
      events,
      root: sheetRef?.tagName,
      item: itemRef?.tagName,
    })}
  </output>
  <div id="action-sheet-link-target">링크 도착 지점</div>
  {#if mounted}
    {#snippet customHeader()}
      <ActionSheetHeader
        data-testid="action-sheet-custom-header"
        title="파일 작업 메뉴"
        {description}
        titleClass="preview-sheet-title"
        descriptionClass="preview-sheet-description"
      />
    {/snippet}
    <ActionSheet
      bind:open
      bind:ref={sheetRef}
      id="action-sheet-example"
      {nativeSurface}
      {preventCloseOnClickOutside}
      returnFocus={useReturnFocus ? returnFocus : null}
      selectorPrimaryFocus={focusMode === "none"
        ? null
        : focusMode === "selector"
          ? "#action-sheet-first-link"
          : undefined}
      title={headerMode === "simple" ? "파일 작업 선택" : undefined}
      description={headerMode === "simple" ? description : undefined}
      header={headerMode === "snippet" ? customHeader : undefined}
      aria-label={explicitName || headerMode === "none"
        ? "파일 작업"
        : undefined}
      cancelText={cancelMode === "empty"
        ? ""
        : cancelMode === "custom"
          ? "취소"
          : undefined}
      hideCancelButton={cancelMode === "hidden"}
      containerClass="preview-sheet-container"
      onopen={() => events.push("open")}
      onclose={logClose}
      oncancel={() => events.push("cancel")}
      ontransitionend={(event) =>
        events.push(`transition:${event.detail.open}`)}
    >
      <ActionSheetItem disabled>비활성 버튼</ActionSheetItem>
      <ActionSheetItem
        href="#disabled-link"
        disabled
        onclick={() => events.push("disabled-link")}
      >
        비활성 링크
      </ActionSheetItem>
      <ActionSheetItem
        icon={Edit}
        onclick={() => events.push("edit")}
        data-testid="action-sheet-edit">이름 바꾸기</ActionSheetItem
      >
      <ActionSheetItem
        bind:ref={itemRef}
        id="action-sheet-first-link"
        href="#action-sheet-link-target"
        onclick={() => events.push("link")}>상세 정보 열기</ActionSheetItem
      >
      <ActionSheetItem
        kind="danger"
        data-action-sheet-primary-focus={focusMode === "marked" || undefined}
      >
        삭제
      </ActionSheetItem>
      <ActionSheetItem
        icon={Edit}
        data-testid="action-sheet-long-label"
        closeOnSelect={false}
        onclick={() => events.push("keep-open")}>{longLabel}</ActionSheetItem
      >
      <ActionSheetItem
        href="#prevented-link"
        onclick={(event) => {
          event.preventDefault();
          events.push("prevented");
        }}>기본 동작 취소</ActionSheetItem
      >
      <ActionSheetItem
        closeOnSelect={false}
        onclick={() =>
          (description = description ? "" : "파일에 적용할 작업을 선택하세요.")}
        >설명 전환</ActionSheetItem
      >
      <ActionSheetItem closeOnSelect={false} onclick={() => (open = false)}>
        프로그램에서 닫기
      </ActionSheetItem>
      <ActionSheetItem
        closeOnSelect={false}
        onclick={() => {
          open = false;
          mounted = false;
        }}>열린 시트 제거</ActionSheetItem
      >
      {#if longList}
        {#each extraItems as index (index)}
          <ActionSheetItem closeOnSelect={false}
            >추가 작업 {index}</ActionSheetItem
          >
        {/each}
      {/if}
    </ActionSheet>
  {/if}
</section>
