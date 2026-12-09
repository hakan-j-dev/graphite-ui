<script lang="ts">
  import List from "carbon-icons-svelte/lib/List.svelte";
  import Grid from "carbon-icons-svelte/lib/Grid.svelte";
  import ContentSwitcher from "graphite-ui/ContentSwitcher.svelte";
  import Switch from "graphite-ui/Switch.svelte";
  import SwitchPanel from "graphite-ui/SwitchPanel.svelte";
  let selectedIndex = $state(0);
  let selectedId = $state<string | undefined>(undefined);
  let selectionMode = $state<"automatic" | "manual">("automatic");
  let lowContrast = $state(false);
  let size = $state<"sm" | "xl" | undefined>(undefined);
  let disabled = $state(false);
  let includeExtra = $state(false);
  let reversed = $state(false);
  let events = $state<number[]>([]);
  let clicked = $state(0);
  let rootRef = $state<HTMLDivElement | null>(null);
  let switchRef = $state<HTMLButtonElement | null>(null);
  let panelRef = $state<HTMLDivElement | null>(null);
  let explicitSelected = $state(false);
  const definitions = $derived([
    {
      id: "switch-all",
      text: "전체",
      disabled: false,
      lazy: false,
      unmount: false,
    },
    {
      id: "switch-unread",
      text: "읽지 않은 항목",
      disabled,
      lazy: true,
      unmount: false,
    },
    {
      id: "switch-read",
      text: "읽은 항목",
      disabled: false,
      lazy: false,
      unmount: true,
    },
    ...(includeExtra
      ? [
          {
            id: "switch-added",
            text: "추가된 항목",
            disabled: false,
            lazy: false,
            unmount: false,
          },
        ]
      : []),
  ]);
  const items = $derived(reversed ? [...definitions].reverse() : definitions);
</script>

<section data-form-spacing="compact" class="py-05">
  <h2 class="type-heading-03">콘텐츠 전환 전체 계약</h2>
  <div class="flex flex-wrap" data-form-spacing="compact">
    <label><input type="checkbox" bind:checked={lowContrast} />낮은 대비</label>
    <label
      ><input type="checkbox" bind:checked={disabled} />중간 항목 비활성</label
    >
    <label><input type="checkbox" bind:checked={includeExtra} />항목 추가</label
    >
    <label><input type="checkbox" bind:checked={reversed} />순서 반전</label>
    <label
      >선택 방식<select aria-label="선택 방식" bind:value={selectionMode}
        ><option value="automatic">automatic</option><option value="manual"
          >manual</option
        ></select
      ></label
    >
    <label
      >크기<select aria-label="전환기 크기" bind:value={size}
        ><option value={undefined}>기본</option><option value="sm">sm</option
        ><option value="xl">xl</option></select
      ></label
    >
  </div>
  <div class="flex flex-wrap gap-03">
    <button
      type="button"
      onclick={() => {
        selectedIndex = 99;
        selectedId = undefined;
      }}>범위 밖 선택</button
    >
    <button
      type="button"
      onclick={() => {
        selectedId = "switch-unread";
      }}>ID로 선택</button
    >
    <button
      type="button"
      onclick={() => {
        selectedId = "missing-id";
      }}>없는 ID 선택</button
    >
    <button
      type="button"
      onclick={() => {
        selectedId = undefined;
        selectedIndex = 0;
      }}>첫 항목 선택</button
    >
    <button
      type="button"
      onclick={() => {
        events = [];
        clicked = 0;
      }}>이벤트 비우기</button
    >
    <button type="button" onclick={() => switchRef?.focus()}
      >스위치 ref 포커스</button
    >
    <button type="button" onclick={() => panelRef?.focus()}
      >패널 ref 포커스</button
    >
  </div>
  <div data-testid="switcher-main">
    <ContentSwitcher
      layout="block"
      bind:selectedIndex
      bind:selectedId
      bind:ref={rootRef}
      {selectionMode}
      {lowContrast}
      {size}
      class="custom-switcher"
      aria-label="메시지 보기"
      data-native="switcher"
      onchange={(event) => {
        events = [...events, event.detail];
      }}
      onclick={() => {
        clicked++;
      }}
    >
      {#each items as item (item.id)}
        <Switch
          id={item.id}
          text={item.text}
          disabled={item.disabled}
          data-native="switch"
          class="custom-switch"
        >
          {#snippet children({ selected })}<span
              data-testid={`${item.id}-label`}
              >{item.text}{selected ? " 선택" : ""}</span
            >{/snippet}
        </Switch>
      {/each}
      {#snippet content()}
        {#each items as item (item.id)}
          <SwitchPanel
            id={`${item.id}-panel`}
            lazy={item.lazy}
            unmountOnHide={item.unmount}
            data-testid={`${item.id}-panel`}
            class="p-05 border border-border-subtle"
          >
            <label
              >{item.text} 내용<input
                aria-label={`${item.text} 입력`}
                value={item.id}
              /></label
            >
          </SwitchPanel>
        {/each}
      {/snippet}
    </ContentSwitcher>
  </div>
  <output class="block break-all" data-testid="switcher-state"
    >{JSON.stringify({
      selectedIndex,
      selectedId,
      events,
      clicked,
      ref: rootRef?.getAttribute("data-native"),
    })}</output
  >
  <div data-testid="switcher-icons" class="overflow-hidden">
    <ContentSwitcher
      layout="inline"
      aria-label="표시 형태"
      {size}
      {lowContrast}
    >
      <Switch
        text="목록"
        icon={List}
        tooltipAlignment="start"
        bind:ref={switchRef}
      />
      <Switch text="격자" icon={Grid} tooltipAlignment="end" />
      <Switch text="사용 불가" icon={List} disabled />
      {#snippet content()}<SwitchPanel bind:ref={panelRef}
          >아이콘 목록 내용</SwitchPanel
        ><SwitchPanel>아이콘 격자 내용</SwitchPanel><SwitchPanel
          >사용 불가 내용</SwitchPanel
        >{/snippet}
    </ContentSwitcher>
  </div>
  <div data-testid="switcher-selected">
    <button
      type="button"
      onclick={() => {
        explicitSelected = true;
      }}>하위 항목 선택</button
    >
    <button
      type="button"
      onclick={() => {
        explicitSelected = false;
      }}>선택 해제 시도</button
    >
    <ContentSwitcher layout="inline" aria-label="하위 항목 제어">
      <Switch text="첫 항목" />
      <Switch text="둘째 항목" bind:selected={explicitSelected} />
    </ContentSwitcher>
    <output data-testid="switcher-selected-state"
      >{String(explicitSelected)}</output
    >
  </div>
</section>
