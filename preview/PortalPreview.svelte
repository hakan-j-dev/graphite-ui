<script lang="ts">
  import { tick } from "svelte";
  import Information from "carbon-icons-svelte/lib/Information.svelte";
  import Portal from "graphite-ui/Portal.svelte";
  import FloatingPortal from "graphite-ui/FloatingPortal.svelte";
  import Popover, { type PopoverAlignment } from "graphite-ui/Popover.svelte";
  import TooltipIcon from "graphite-ui/TooltipIcon.svelte";
  import PortalTooltip from "graphite-ui/PortalTooltip.svelte";
  import SourceModal from "graphite-ui/Modal.svelte";
  import Modal from "graphite-ui/Modal.svelte";
  import { observeModalClose } from "graphite-ui/portal.js";
  import type {
    FloatingAlignment,
    FloatingDirection,
  } from "graphite-ui/floating-position.js";
  const control =
    "type-body-compact-01 border border-border-strong bg-field text-text-primary px-03 py-02 focus:outline focus:outline-1 focus:outline-focus";
  const directions: FloatingDirection[] = ["top", "bottom", "left", "right"];
  const alignments: FloatingAlignment[] = ["start", "center", "end"];
  const popoverAlignments: PopoverAlignment[] = [
    "top",
    "top-left",
    "top-right",
    "bottom",
    "bottom-left",
    "bottom-right",
    "left",
    "left-top",
    "left-bottom",
    "right",
    "right-top",
    "right-bottom",
  ];
  let mounted = $state(true);
  let generation = $state(0);
  let portalOpen = $state(false);
  let destination = $state("a");
  let tag = $state<keyof HTMLElementTagNameMap>("div");
  let firstTarget = $state<HTMLElement | null>(null);
  let secondTarget = $state<HTMLElement | null>(null);
  let portalRef = $state<HTMLElement | null>(null);
  let portalText = $state("포털 안 입력");
  let floatingOpen = $state(false);
  let direction = $state<FloatingDirection>("bottom");
  let alignment = $state<FloatingAlignment>("center");
  let intrinsic = $state(false);
  let lock = $state<"none" | "after-flip" | "always">("none");
  let secondAnchor = $state(false);
  let customTarget = $state(false);
  let largeContent = $state(false);
  let anchorA = $state<HTMLButtonElement | null>(null);
  let anchorB = $state<HTMLButtonElement | null>(null);
  let floatingRef = $state<HTMLElement | null>(null);
  let gap = $state(0);
  let zIndex = $state(9200);
  let popoverOpen = $state(false);
  let popoverAlign = $state<PopoverAlignment>("bottom");
  let caret = $state(true);
  let light = $state(false);
  let highContrast = $state(false);
  let relative = $state(false);
  let outsideCloses = $state(false);
  let escapeCloses = $state(false);
  let customCaret = $state(false);
  let outsideEvents = $state<string[]>([]);
  let closeEvents = $state<string[]>([]);
  let tooltipOpen = $state(false);
  let tooltipPortal = $state(false);
  let tooltipDisabled = $state(false);
  let tooltipSize = $state(16);
  let customTooltip = $state(false);
  let tooltipText = $state("아이콘 설명");
  let tooltipEvents = $state<string[]>([]);
  let tooltipNativeEvents = $state<string[]>([]);
  let tooltipRef = $state<HTMLButtonElement | null>(null);
  let sourceModalOpen = $state(false),
    sourceTooltipOpen = $state(false);
  let modalOpen = $state(false);
  let modalTooltipOpen = $state(false);
  let modalPopoverOpen = $state(false);
  let modalTooltipRef = $state<HTMLButtonElement | null>(null);
  let host = $state<HTMLDivElement | null>(null);
  let hostAnchor = $state<HTMLButtonElement | null>(null);
  let hostTooltipOpen = $state(false);
  $effect(() =>
    hostAnchor
      ? observeModalClose(hostAnchor, () => {
          hostTooltipOpen = false;
        })
      : undefined,
  );
  const target = $derived(
    destination === "a"
      ? firstTarget
      : destination === "b"
        ? secondTarget
        : null,
  );
  function reset() {
    generation++;
    mounted = true;
    portalOpen = false;
    destination = "a";
    tag = "div";
    floatingOpen = false;
    direction = "bottom";
    alignment = "center";
    intrinsic = false;
    lock = "none";
    secondAnchor = false;
    customTarget = false;
    largeContent = false;
    gap = 0;
    zIndex = 9200;
    popoverOpen = false;
    popoverAlign = "bottom";
    caret = true;
    light = false;
    highContrast = false;
    relative = false;
    outsideCloses = false;
    escapeCloses = false;
    customCaret = false;
    outsideEvents = [];
    closeEvents = [];
    tooltipOpen = false;
    tooltipPortal = false;
    tooltipDisabled = false;
    tooltipSize = 16;
    customTooltip = false;
    tooltipText = "아이콘 설명";
    tooltipEvents = [];
    tooltipNativeEvents = [];
  }
  async function moveFocused() {
    portalRef?.querySelector("input")?.focus();
    destination = destination === "a" ? "b" : "a";
    await tick();
  }
</script>

<div class="flex flex-col gap-09">
  <div class="flex flex-wrap gap-03">
    <button class={control} onclick={reset}>포털 초기화</button>
    <button class={control} onclick={() => (mounted = !mounted)}
      >전체 포털 마운트 전환</button
    >
    <button class={control} onclick={() => (sourceModalOpen = true)}
      >공용 포털 Modal 열기</button
    >
    <button class={control} onclick={() => (modalOpen = true)}
      >포털 Modal 열기</button
    >
    <button class={control} onclick={() => host?.showPopover()}
      >네이티브 popover 열기</button
    >
  </div>
  <output class="type-code-01 break-all" data-testid="portal-state"
    >{JSON.stringify({
      mounted,
      portalOpen,
      destination,
      tag,
      portalTag: portalRef?.tagName ?? null,
      portalText,
      floatingOpen,
      floatingDirection: floatingRef?.dataset.floatingDirection ?? null,
      floatingTag: floatingRef?.tagName ?? null,
      popoverOpen,
      outsideEvents,
      closeEvents,
      tooltipOpen,
      tooltipEvents,
      tooltipNativeEvents,
      tooltipTag: tooltipRef?.tagName ?? null,
      modalTooltipOpen,
      sourceTooltipOpen,
      modalTooltipTag: modalTooltipRef?.tagName ?? null,
      hostTooltipOpen,
    })}</output
  >
  <section class="flex flex-col gap-05" aria-label="Portal 검증">
    <h2 class="type-heading-02">Portal의 이동과 포커스</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={portalOpen} />Portal 표시</label
      >
      <label class="type-label-01"
        >Portal 대상 <select
          aria-label="Portal 대상"
          class={control}
          bind:value={destination}
          ><option value="a">A</option><option value="b">B</option><option
            value="body">body</option
          ></select
        ></label
      >
      <label class="type-label-01"
        >Portal 태그 <select
          aria-label="Portal 태그"
          class={control}
          bind:value={tag}
          ><option value="div">div</option><option value="section"
            >section</option
          ><option value="span">span</option></select
        ></label
      >
      <button class={control} onclick={moveFocused}
        >포커스한 채 대상 이동</button
      >
    </div>
    <div class="grid grid-cols-2 gap-05">
      <div
        bind:this={firstTarget}
        data-testid="portal-target-a"
        class="border border-border-subtle p-05 min-block-size-xl"
      >
        <span class="type-label-01">대상 A</span>
      </div>
      <div
        bind:this={secondTarget}
        data-testid="portal-target-b"
        class="border border-border-subtle p-05 min-block-size-xl"
      >
        <span class="type-label-01">대상 B</span>
      </div>
    </div>
  </section>
  <section class="flex flex-col gap-05" aria-label="FloatingPortal 검증">
    <h2 class="type-heading-02">FloatingPortal의 위치와 관찰</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={floatingOpen} />FloatingPortal
        표시</label
      >
      <label class="type-label-01"
        >부유 방향 <select
          aria-label="부유 방향"
          class={control}
          bind:value={direction}
          >{#each directions as item (item)}<option value={item}>{item}</option
            >{/each}</select
        ></label
      >
      <label class="type-label-01"
        >부유 정렬 <select
          aria-label="부유 정렬"
          class={control}
          bind:value={alignment}
          >{#each alignments as item (item)}<option value={item}>{item}</option
            >{/each}</select
        ></label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={intrinsic} />내용 너비 사용</label
      >
      <label class="type-label-01"
        >방향 잠금 <select
          aria-label="방향 잠금"
          class={control}
          bind:value={lock}
          ><option>none</option><option>after-flip</option><option
            >always</option
          ></select
        ></label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={secondAnchor} />두 번째 앵커</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={customTarget} />부유 대상 A</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={largeContent} />긴 부유 콘텐츠</label
      >
      <label class="type-label-01"
        >부유 간격 <input
          class={control}
          aria-label="부유 간격"
          type="number"
          bind:value={gap}
        /></label
      >
      <label class="type-label-01"
        >부유 z-index <input
          class={control}
          aria-label="부유 z-index"
          type="number"
          bind:value={zIndex}
        /></label
      >
    </div>
    <div
      data-testid="portal-scroll"
      class="relative overflow-auto border border-border-strong block-[calc(var(--cds-spacing-10)*3)]"
    >
      <div
        class="p-09 block-[calc(var(--cds-spacing-10)*6)] inline-[calc(var(--cds-spacing-10)*7)]"
      >
        <div class="flex gap-05">
          <button
            bind:this={anchorA}
            class={control}
            onclick={() => (floatingOpen = !floatingOpen)}>기준 A</button
          >
          <button
            bind:this={anchorB}
            class={control}
            onclick={() => (floatingOpen = !floatingOpen)}>기준 B</button
          >
        </div>
      </div>
    </div>
  </section>
  <section class="flex flex-col gap-05" aria-label="Popover 검증">
    <h2 class="type-heading-02">Popover의 12개 정렬</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="type-label-01"
        >Popover 정렬 <select
          class={control}
          aria-label="Popover 정렬"
          bind:value={popoverAlign}
          >{#each popoverAlignments as item (item)}<option value={item}
              >{item}</option
            >{/each}</select
        ></label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={caret} />Popover caret</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={light} />Popover light</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={highContrast} />Popover high
        contrast</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={relative} />Popover relative</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={outsideCloses} />바깥 클릭 닫기</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={escapeCloses} />Escape 닫기</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={customCaret} />사용자 caret offset</label
      >
    </div>
    <div class="flex justify-center py-10">
      <div class="relative inline-flex" data-testid="popover-anchor-box">
        <button class={control} onclick={() => (popoverOpen = !popoverOpen)}
          >Popover 트리거</button
        >
        {#if mounted}<Popover
            bind:open={popoverOpen}
            align={popoverAlign}
            {caret}
            {light}
            {highContrast}
            {relative}
            closeOnOutsideClick={outsideCloses}
            closeOnEscape={escapeCloses}
            data-testid="controlled-popover"
            class="popover-native-class"
            style={customCaret
              ? "--cds-popover-caret-offset:var(--cds-spacing-03)"
              : undefined}
            onclickoutside={(event) =>
              (outsideEvents = [...outsideEvents, event.type])}
            onclose={(event) =>
              (closeEvents = [...closeEvents, event.detail.trigger])}
          >
            <div class="p-05 type-body-01">
              <button class={control} data-testid="popover-content-button"
                >Popover 내용</button
              >
            </div>
          </Popover>{/if}
      </div>
    </div>
  </section>
  <section class="flex flex-col gap-05" aria-label="TooltipIcon 검증">
    <h2 class="type-heading-02">TooltipIcon의 상태와 콘텐츠</h2>
    <div data-form-spacing="compact" class="flex flex-wrap">
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={tooltipPortal} />아이콘 툴팁 포털</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={tooltipDisabled} />아이콘 툴팁
        비활성</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={tooltipOpen} />아이콘 툴팁 외부
        열기</label
      >
      <label class="type-label-01"
        ><input type="checkbox" bind:checked={customTooltip} />아이콘 사용자
        콘텐츠</label
      >
      <label class="type-label-01"
        >아이콘 크기 <select
          aria-label="아이콘 크기"
          class={control}
          bind:value={tooltipSize}
          ><option value={16}>16</option><option value={20}>20</option><option
            value={24}>24</option
          ><option value={32}>32</option></select
        ></label
      >
      <label class="type-label-01"
        >아이콘 설명 <input
          aria-label="아이콘 설명"
          class={control}
          bind:value={tooltipText}
        /></label
      >
    </div>
    <div class="flex justify-center gap-07 py-10">
      {#if mounted}{#key generation}
          <TooltipIcon
            bind:open={tooltipOpen}
            bind:ref={tooltipRef}
            {tooltipText}
            icon={Information}
            size={tooltipSize}
            {direction}
            align={alignment}
            disabled={tooltipDisabled}
            portalTooltip={tooltipPortal}
            id="controlled-tooltip-description"
            aria-label="검증용 아이콘"
            data-testid="controlled-tooltip-icon"
            class="tooltip-native-class"
            onopen={(event) => (tooltipEvents = [...tooltipEvents, event.type])}
            onclose={(event) =>
              (tooltipEvents = [...tooltipEvents, event.type])}
            onclick={() =>
              (tooltipNativeEvents = [...tooltipNativeEvents, "click"])}
            onfocus={() =>
              (tooltipNativeEvents = [...tooltipNativeEvents, "focus"])}
            onblur={() =>
              (tooltipNativeEvents = [...tooltipNativeEvents, "blur"])}
            onmouseenter={() =>
              (tooltipNativeEvents = [...tooltipNativeEvents, "mouseenter"])}
            onmouseleave={() =>
              (tooltipNativeEvents = [...tooltipNativeEvents, "mouseleave"])}
            tooltipTextChildren={customTooltip ? tooltipContent : undefined}
            children={customTooltip ? iconContent : undefined}
          />
          <TooltipIcon
            tooltipText="옆 아이콘 설명"
            icon={Information}
            aria-label="인접 아이콘"
            id="adjacent-tooltip-description"
          />
        {/key}{/if}
      <button class={control}>툴팁 다음 조작</button>
    </div>
  </section>
</div>

{#if mounted}
  {#if portalOpen}<Portal
      {tag}
      {target}
      bind:ref={portalRef}
      class="portal-native-class"
      data-testid="controlled-portal"
      style="--portal-preview-marker:ready"
    >
      <label class="flex flex-col gap-02 type-label-01"
        >포털 입력 <input
          class={control}
          aria-label="포털 입력"
          bind:value={portalText}
          onkeydown={(event) => {
            if (event.key === "F2") {
              event.preventDefault();
              destination = destination === "a" ? "b" : "a";
            }
          }}
        /></label
      >
    </Portal>{/if}
  <FloatingPortal
    anchor={secondAnchor ? anchorB : anchorA}
    open={floatingOpen}
    {direction}
    intrinsicWidth={intrinsic}
    intrinsicAlign={alignment}
    lockDirection={lock}
    target={customTarget ? firstTarget : null}
    gapTop={gap}
    gapBottom={gap}
    horizontalGapLeft={gap}
    horizontalGapRight={gap}
    verticalAlignOffsetLeft={gap}
    verticalAlignOffsetRight={-gap}
    {zIndex}
    bind:ref={floatingRef}
    data-testid="controlled-floating"
    class="floating-native-class"
  >
    {#snippet children({ direction: actual })}
      <div
        class="bg-layer text-text-primary border border-border-strong p-05 type-body-compact-01 inline-max max-inline-(--cds-tooltip-icon-max-width)"
        data-testid="floating-content"
        data-direction={actual}
      >
        {largeContent
          ? "길어진 부유 콘텐츠가 위치와 크기를 다시 측정합니다. 줄바꿈이 반복되는 긴 문장입니다."
          : "부유 콘텐츠"}
        <button class={control}>부유 콘텐츠 조작</button>
      </div>
    {/snippet}
  </FloatingPortal>
{/if}
<Modal
  bind:open={modalOpen}
  modalHeading="포털 검증 Modal"
  passiveModal
  nativeSurface
  automaticScrolling
  iconDescription="대화상자 닫기"
>
  <div class="flex items-center gap-05">
    <TooltipIcon
      bind:open={modalTooltipOpen}
      bind:ref={modalTooltipRef}
      tooltipText="Modal 안 포털 설명"
      icon={Information}
      aria-label="Modal 아이콘"
      id="modal-tooltip-description"
    />
    <button class={control} onclick={() => (modalOpen = false)}
      >검증 Modal 닫기</button
    >
    <div class="relative">
      <button
        class={control}
        onclick={() => (modalPopoverOpen = !modalPopoverOpen)}
        >Modal Popover</button
      >
      <Popover
        bind:open={modalPopoverOpen}
        closeOnEscape
        align="bottom"
        caret
        data-testid="modal-popover"
      >
        <div class="p-05">
          <button class={control}>Modal Popover 내용</button>
        </div>
      </Popover>
    </div>
  </div>
</Modal>
<div
  bind:this={host}
  popover="manual"
  data-testid="native-popover-host"
  class="m-auto p-07 bg-layer text-text-primary border border-border-strong"
>
  <button
    bind:this={hostAnchor}
    class={control}
    onclick={() => (hostTooltipOpen = !hostTooltipOpen)}
    >네이티브 내부 앵커</button
  >
  <button class={control} onclick={() => host?.hidePopover()}
    >네이티브 popover 닫기</button
  >
  <PortalTooltip
    anchor={hostAnchor}
    open={hostTooltipOpen}
    text="네이티브 popover 포털"
    id="host-tooltip-description"
    tooltipType="icon"
  />
</div>
{#snippet tooltipContent()}<strong data-testid="custom-tooltip-content"
    >사용자 설명</strong
  >{/snippet}
{#snippet iconContent()}<span
    class="type-body-compact-01"
    data-testid="custom-icon-content">정보</span
  >{/snippet}

<SourceModal
  bind:open={sourceModalOpen}
  modalHeading="공용 포털 Modal"
  passiveModal
>
  <TooltipIcon
    bind:open={sourceTooltipOpen}
    tooltipText="공용 모달 설명"
    icon={Information}
    aria-label="공용 Modal 아이콘"
    id="source-modal-tooltip-description"
  />
  <button
    class={control}
    onclick={() => {
      sourceModalOpen = false;
    }}>공용 검증 Modal 닫기</button
  >
</SourceModal>
