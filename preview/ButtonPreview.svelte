<script lang="ts">
  import Add from "carbon-icons-svelte/lib/Add.svelte";
  import Button, {
    type ButtonKind,
    type ButtonSize,
  } from "graphite-ui/Button.svelte";
  import ButtonSkeleton from "graphite-ui/ButtonSkeleton.svelte";
  import ButtonSet from "graphite-ui/ButtonSet.svelte";
  import ActionSet from "graphite-ui/ActionSet.svelte";
  import BadgeIndicator from "graphite-ui/BadgeIndicator.svelte";
  import Modal from "graphite-ui/Modal.svelte";
  import type { ActionSetSize } from "graphite-ui/button.js";
  import type {
    FloatingAlignment,
    FloatingDirection,
  } from "graphite-ui/floating-position.js";

  const kinds: ButtonKind[] = [
    "primary",
    "secondary",
    "tertiary",
    "ghost",
    "danger",
    "danger-tertiary",
    "danger-ghost",
  ];
  const sizes: ButtonSize[] = ["xs", "small", "field", "default", "lg", "xl"];
  let disabled = $state(false);
  let busy = $state(false);
  let clicks = $state(0);
  let submitted = $state(0);
  let selected = $state(false);
  let hiddenTooltip = $state(false);
  let portal = $state(false);
  let position = $state<FloatingDirection>("bottom");
  let alignment = $state<FloatingAlignment>("center");
  let actionSize = $state<ActionSetSize>("md");
  let actionCount = $state(3);
  let disableStacking = $state(false);
  let stacked = $state(false);
  let sticky = $state(false);
  let modalOpen = $state(false);
  let explicitActionSize = $state(false);
  let badgeCount = $state<number | string>(1000);
  let reference = $state<HTMLButtonElement | HTMLAnchorElement | null>(null);
  let badgeRef = $state<HTMLDivElement | null>(null);
  let events = $state<string[]>([]);
  function record(name: string) {
    events = [...events, name];
  }
</script>

<div class="flex flex-col gap-09">
  <section class="flex flex-col gap-05" aria-label="버튼 상태">
    <h2 class="type-heading-02">Button 전체 계약</h2>
    <div data-form-spacing="compact" class="flex flex-wrap items-start">
      <label><input type="checkbox" bind:checked={disabled} />비활성</label>
      <label><input type="checkbox" bind:checked={busy} />로딩</label>
      <label
        ><input type="checkbox" bind:checked={hiddenTooltip} />설명 숨김</label
      >
      <label><input type="checkbox" bind:checked={portal} />포털 설명</label>
      <label
        >설명 방향<select aria-label="설명 방향" bind:value={position}
          ><option>top</option><option>bottom</option><option>left</option
          ><option>right</option></select
        ></label
      >
      <label
        >설명 정렬<select aria-label="설명 정렬" bind:value={alignment}
          ><option>start</option><option>center</option><option>end</option
          ></select
        ></label
      >
    </div>
    <form
      id="button-preview-form"
      data-form-spacing="compact"
      onsubmit={(event) => {
        event.preventDefault();
        submitted++;
      }}
    >
      <div data-form-spacing="compact" class="flex flex-wrap items-start">
        <Button
          layout="inline"
          data-testid="button-main"
          bind:ref={reference}
          {disabled}
          loading={busy}
          loadingDescription="저장 중"
          icon={Add}
          onclick={() => {
            clicks++;
            busy = true;
          }}
          onfocus={() => record("focus")}
          onblur={() => record("blur")}
          onmousedown={() => record("mousedown")}
          onmouseenter={() => record("mouseenter")}
          onmouseleave={() => record("mouseleave")}
          onmouseover={() => record("mouseover")}
          onkeydown={(event) => record(event.key)}>작업 시작</Button
        >
        <Button layout="inline" type="submit" {disabled}>폼 제출</Button>
        <Button
          layout="inline"
          data-testid="button-link"
          href="#button-destination"
          target="_blank"
          {disabled}
          loading={busy}>이동</Button
        >
        <Button
          layout="inline"
          kind="ghost"
          data-testid="button-selected"
          icon={Add}
          iconDescription="선택 상태"
          isSelected={selected}
          onclick={() => (selected = !selected)}
          hideTooltip={hiddenTooltip}
          portalTooltip={portal}
          tooltipPosition={position}
          tooltipAlignment={alignment}
        />
        <Button
          layout="inline"
          kind="ghost"
          data-testid="button-neighbor"
          icon={Add}
          iconDescription="다른 설명"
        />
        <Button
          layout="inline"
          kind="tertiary"
          onclick={() => reference?.focus()}>참조 포커스</Button
        >
      </div>
    </form>
    <p data-testid="button-result">
      클릭 {clicks} · 제출 {submitted} · 참조 {badgeRef ? "연결됨" : "없음"}
    </p>
    <output data-testid="button-events">{events.join(" | ")}</output>
  </section>
  <section aria-label="종류와 크기" class="flex flex-col gap-05">
    <div class="flex flex-wrap items-start gap-03">
      {#each kinds as kind (kind)}<Button
          layout="inline"
          data-testid={`button-kind-${kind}`}
          {kind}
          {disabled}
          icon={Add}>{kind}</Button
        >{/each}
    </div>
    <div class="flex flex-wrap items-start gap-03">
      {#each sizes as size (size)}<Button
          layout="inline"
          data-testid={`button-size-${size}`}
          {size}
          icon={Add}>{size}</Button
        >{/each}
    </div>
    <div class="flex flex-wrap items-start gap-03">
      {#each sizes as size (size)}<Button
          layout="inline"
          data-testid={`button-icon-${size}`}
          {size}
          icon={Add}
          iconDescription={`${size} 아이콘`}
        />{/each}
    </div>
    <Button layout="block" data-testid="button-full">전체 너비</Button>
    <Button
      layout="inline"
      expressive
      data-testid="button-expressive"
      icon={Add}>표현형</Button
    >
    <Button layout="inline" data-testid="button-icon-slot"
      >아이콘 snippet{#snippet iconChildren(props)}<Add
          {...props}
          data-testid="button-custom-icon"
        />{/snippet}</Button
    >
    <Button layout="inline" as kind="secondary"
      >{#snippet children({ props })}<button
          {...props}
          data-testid="button-custom-element"
          onclick={() => record("custom")}>사용자 요소</button
        >{/snippet}</Button
    >
    <Button
      layout="inline"
      hasIconOnly
      kind="ghost"
      iconDescription="기존 헤더 설명"
      data-testid="button-explicit-icon"><Add /></Button
    >
    <Button
      layout="inline"
      data-testid="button-ghost-loading"
      kind="ghost"
      expressive
      loading={busy}>고정 너비</Button
    >
    <fieldset disabled class="border-0 p-0">
      <Button layout="inline" data-testid="button-fieldset">부모 비활성</Button>
    </fieldset>
    <Button layout="inline" onclick={() => (modalOpen = true)}
      >대화상자 열기</Button
    >
    <Modal
      bind:open={modalOpen}
      modalHeading="Button 대화상자"
      passiveModal
      nativeSurface
      automaticScrolling
      iconDescription="대화상자 닫기"
    >
      <Button
        layout="inline"
        icon={Add}
        iconDescription="모달 버튼"
        data-testid="button-modal"
      />
      <Button
        layout="inline"
        icon={Add}
        iconDescription="모달 인라인"
        portalTooltip={false}
        data-testid="button-modal-inline"
      />
    </Modal>
  </section>
  <section aria-label="배지와 스켈레톤" class="flex flex-col gap-05">
    <label
      >배지 수<input
        aria-label="배지 수"
        type="number"
        bind:value={badgeCount}
      /></label
    >
    <div class="flex items-start">
      <Button
        layout="inline"
        data-testid="button-badged"
        size="small"
        icon={Add}
        >알림{#snippet badge()}<BadgeIndicator
            count={badgeCount}
            bind:ref={badgeRef}
            data-testid="button-badge"
          />{/snippet}</Button
      >
    </div>
    <div class="flex flex-wrap items-start gap-03">
      {#each sizes as size (size)}<ButtonSkeleton
          data-testid={`button-skeleton-${size}`}
          {size}
        />{/each}
    </div>
    <ButtonSkeleton
      data-testid="button-skeleton-link"
      href="#button-destination"
      target="_blank"
      aria-label="예정된 이동"
    />
    <Button
      layout="inline"
      skeleton
      icon={Add}
      data-testid="button-skeleton-icon"
    />
  </section>
  <section
    aria-label="버튼 묶음"
    data-form-spacing="compact"
    class="flex flex-col"
  >
    <label><input type="checkbox" bind:checked={stacked} />세로 묶음</label>
    <ButtonSet {stacked} data-testid="button-set"
      ><Button layout="inline" kind="secondary">취소</Button><Button
        layout="inline"
        disabled>비활성 행동</Button
      ><Button layout="inline">확인</Button></ButtonSet
    >
    <div data-form-spacing="compact" class="flex flex-wrap items-start">
      <label
        >행동 크기<select aria-label="행동 크기" bind:value={actionSize}
          ><option>sm</option><option>md</option><option>lg</option><option
            >xl</option
          ><option>2xl</option></select
        ></label
      >
      <label
        >행동 수<select aria-label="행동 수" bind:value={actionCount}
          >{#each [1, 2, 3, 4] as count (count)}<option value={count}
              >{count}</option
            >{/each}</select
        ></label
      >
      <label
        ><input type="checkbox" bind:checked={disableStacking} />쌓기 해제</label
      >
    </div>
    <label><input type="checkbox" bind:checked={sticky} />하단 고정</label>
    <label
      ><input type="checkbox" bind:checked={explicitActionSize} />개별 크기</label
    >
    <ActionSet
      data-testid="button-actions"
      size={actionSize}
      {disableStacking}
      {sticky}
    >
      <Button layout="inline" size={explicitActionSize ? "xl" : undefined}
        >주 행동</Button
      >
      {#if actionCount > 1}<Button layout="inline" kind="ghost">이전</Button
        >{/if}
      {#if actionCount > 2}<Button layout="inline" kind="secondary"
          >취소 행동</Button
        >{/if}
      {#if actionCount > 3}<Button layout="inline" kind="tertiary"
          >추가 행동</Button
        >{/if}
    </ActionSet>
  </section>
</div>
