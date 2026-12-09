<script lang="ts">
  import ContextMenu from "graphite-ui/ContextMenu.svelte";
  import ContextMenuOption from "graphite-ui/ContextMenuOption.svelte";
  import ContextMenuGroup from "graphite-ui/ContextMenuGroup.svelte";
  import ContextMenuRadioGroup from "graphite-ui/ContextMenuRadioGroup.svelte";
  import ContextMenuDivider from "graphite-ui/ContextMenuDivider.svelte";
  import Button from "graphite-ui/Button.svelte";
  import Add from "carbon-icons-svelte/lib/Add.svelte";
  let a = $state<HTMLButtonElement | null>(null),
    b = $state<HTMLButtonElement | null>(null);
  let windowTarget = $state(false),
    single = $state(false),
    open = $state(false),
    x = $state(80),
    y = $state(240);
  let selectedIds = $state<readonly string[]>(["check-a"]),
    selectedId = $state("radio-a");
  let events = $state<string[]>([]),
    keepOpen = $state(false);
  let externalSelected = $state(false),
    externalRadio = $state(false);
  let openDetailTag = $state(""),
    keys = $state<string[]>([]);
  const target = $derived(windowTarget ? null : single ? a : [a, b]);
</script>

<section aria-label="ContextMenu 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">ContextMenu</h2>
  <div class="flex flex-wrap gap-05">
    <Button
      expressive
      layout="inline"
      onclick={() => {
        x = 80;
        y = 240;
        open = !open;
      }}>좌표로 열기</Button
    >
    <Button
      expressive
      layout="inline"
      onclick={() => (windowTarget = !windowTarget)}>윈도 대상 전환</Button
    >
    <Button expressive layout="inline" onclick={() => (single = !single)}
      >단일 대상 전환</Button
    >
    <Button expressive layout="inline" onclick={() => (keepOpen = !keepOpen)}
      >선택 후 유지 전환</Button
    >
  </div>
  <Button
    expressive
    layout="inline"
    onclick={() => {
      externalSelected = true;
      externalRadio = true;
    }}>외부 선택 설정</Button
  >
  <button
    bind:this={a}
    type="button"
    data-testid="context-target-a"
    class="bg-layer text-text-primary border border-border-strong p-07"
    ><Add data-testid="context-target-icon" />첫 대상에서 오른쪽 클릭</button
  >
  <button
    bind:this={b}
    type="button"
    data-testid="context-target-b"
    class="bg-layer text-text-primary border border-border-strong p-07"
    >둘째 대상에서 오른쪽 클릭</button
  >
  <output data-testid="context-events">{events.join(",")}</output>
  <output data-testid="context-checks">{JSON.stringify(selectedIds)}</output>
  <output data-testid="context-radio">{selectedId}</output>
  <output data-testid="context-detail">{openDetailTag}</output>
  <output data-testid="context-keys">{keys.join(",")}</output>
  <ContextMenu
    {target}
    bind:open
    bind:x
    bind:y
    labelText="문맥 작업"
    data-testid="context-menu"
    onopen={(event) => {
      events = [...events, "open"];
      openDetailTag = event.detail?.tagName ?? "none";
    }}
    onkeydown={(event) => {
      keys = [...keys, event.key];
    }}
    onclose={(event) => (events = [...events, event.detail.trigger])}
  >
    <ContextMenuOption
      labelText="Alpha"
      data-testid="context-alpha"
      onclick={(event) => {
        events = [...events, "alpha"];
        if (keepOpen) event.preventDefault();
      }}
    />
    <ContextMenuOption
      disabled
      labelText="비활성"
      data-testid="context-disabled"
    />
    <ContextMenuOption
      labelText="Beta"
      shortcutText="Ctrl+B"
      data-testid="context-beta"
    />
    <ContextMenuDivider />
    <ContextMenuGroup bind:selectedIds labelText="표시 옵션">
      <ContextMenuOption
        id="check-a"
        labelText="표시 A"
        data-testid="context-check-a"
        onclick={(event) => event.preventDefault()}
      />
      <ContextMenuOption
        id="external-check"
        selected={externalSelected}
        labelText="외부 표시"
      />
      <ContextMenuOption
        id="check-b"
        labelText="표시 B"
        data-testid="context-check-b"
        onclick={(event) => event.preventDefault()}
      />
    </ContextMenuGroup>
    <ContextMenuRadioGroup bind:selectedId labelText="정렬 옵션">
      <ContextMenuOption id="radio-a" labelText="정렬 A" />
      <ContextMenuOption
        id="radio-b"
        labelText="정렬 B"
        data-testid="context-radio-b"
        onclick={(event) => event.preventDefault()}
      />
      <ContextMenuOption
        id="external-radio"
        selected={externalRadio}
        labelText="외부 정렬"
      />
    </ContextMenuRadioGroup>
    <ContextMenuOption labelText="하위 메뉴" data-testid="context-submenu">
      <ContextMenuOption
        disabled
        labelText="하위 비활성 항목"
        data-testid="context-sub-disabled"
      />
      <ContextMenuOption
        labelText="하위 첫 항목"
        data-testid="context-sub-first"
      />
      <ContextMenuOption labelText="하위 마지막 항목" />
    </ContextMenuOption>
    <ContextMenuOption kind="danger" labelText="삭제" />
  </ContextMenu>
</section>
