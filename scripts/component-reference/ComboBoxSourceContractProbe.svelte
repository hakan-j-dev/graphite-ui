<script lang="ts">
  import { untrack } from "svelte";
  import Original from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/ComboBox/ComboBox.svelte";
  import ComboBox from "graphite-ui/ComboBox.svelte";
  let {
    original = false,
    settings = {},
  }: { original?: boolean; settings?: Record<string, unknown> } = $props();
  const items = [
    { id: "alpha", text: "Alpha" },
    { id: "beta", text: "Beta disabled", disabled: true },
    { id: "apricot", text: "Apricot" },
    { id: "gamma", text: "Gamma" },
  ];
  let selectedId = $state<string | undefined>(
    untrack(() => settings.selectedId as string | undefined),
  );
  let value = $state(untrack(() => String(settings.value ?? "")));
  let open = $state(untrack(() => !!settings.open));
  let typeahead = $state(untrack(() => !!settings.typeahead));
  let ref = $state<HTMLInputElement | null>(null);
  let component = $state<{
    clear: (options?: { focus?: boolean; open?: boolean }) => Promise<void>;
  }>();
  let events = $state<Record<string, unknown>[]>([]);
  let serialized = $state("");
  let preventReset = $state(false);
  const filter = (item: { text: string }, value: string) =>
    settings.filter === "contains"
      ? item.text.toLowerCase().includes(value.toLowerCase())
      : settings.filter === "prefix"
        ? item.text.toLowerCase().startsWith(value.toLowerCase())
        : true;
  function note(type: string, event?: Event, detail?: unknown) {
    events = [
      ...events,
      {
        type,
        value,
        selectedId,
        open,
        prevented: event?.defaultPrevented,
        stopped: event?.cancelBubble,
        detail,
      },
    ];
  }
  function input(event: Event) {
    if (settings.normalize)
      value = (event.currentTarget as HTMLInputElement).value.toUpperCase();
    note("input", event, (event.currentTarget as HTMLInputElement).value);
  }
  function select(
    event: CustomEvent<{ selectedId: string; selectedItem?: { id: string } }>,
  ) {
    note("select", undefined, {
      id: event.detail.selectedId,
      item: event.detail.selectedItem?.id,
    });
  }
  function close(event: CustomEvent<{ trigger: string }>) {
    note("close", undefined, event.detail.trigger);
  }
  function clear(event: CustomEvent<KeyboardEvent | MouseEvent>) {
    note("clear", undefined, event.detail.type);
  }
</script>

<div class="cf-form flex flex-col" data-form-spacing="standalone">
  <form
    id="source-combo-form"
    class="cf-form"
    data-form-spacing="standalone"
    onsubmit={(event) => {
      event.preventDefault();
      serialized = JSON.stringify([...new FormData(event.currentTarget)]);
    }}
    onreset={(event) => {
      if (preventReset) event.preventDefault();
    }}
  >
    {#if original}
      <Original
        {items}
        id="source-combo"
        name="choice"
        labelText="Source Combo"
        placeholder="선택"
        helperText="도움말"
        bind:selectedId
        bind:value
        bind:open
        bind:ref
        bind:this={component}
        {typeahead}
        autoHighlight={settings.firstMatch ? "first-match" : "none"}
        shouldFilterItem={settings.filter ? filter : undefined}
        filterMode={settings.hide ? "hide" : "remove"}
        allowCustomValue={!!settings.allowCustomValue}
        clearFilterOnOpen={!!settings.clearFilterOnOpen}
        selectTextOnFocus={!!settings.selectTextOnFocus}
        openOnClear={!!settings.openOnClear}
        readonly={!!settings.readonly}
        disabled={!!settings.disabled}
        virtualize={false}
        on:input={input}
        on:select={select}
        on:close={close}
        on:clear={clear}
        on:keydown={(event) => note("keydown", event, event.key)}
        on:keyup={(event) => note("keyup", event, event.key)}
        on:focus={(event) => note("focus", event)}
        on:blur={(event) => note("blur", event)}
        on:paste={(event) => note("paste", event)}
        ><svelte:fragment let:item let:index let:selected let:highlighted
          ><span
            data-source-item={item.id}
            data-index={index}
            data-selected={selected}
            data-highlighted={highlighted}>{item.text}</span
          ></svelte:fragment
        ></Original
      >
    {:else}
      <ComboBox
        {items}
        id="source-combo"
        name="choice"
        labelText="Source Combo"
        placeholder="선택"
        helperText="도움말"
        bind:selectedId
        bind:value
        bind:open
        bind:ref
        bind:this={component}
        {typeahead}
        autoHighlight={settings.firstMatch ? "first-match" : "none"}
        shouldFilterItem={settings.filter ? filter : undefined}
        filterMode={settings.hide ? "hide" : "remove"}
        allowCustomValue={!!settings.allowCustomValue}
        clearFilterOnOpen={!!settings.clearFilterOnOpen}
        selectTextOnFocus={!!settings.selectTextOnFocus}
        openOnClear={!!settings.openOnClear}
        readonly={!!settings.readonly}
        disabled={!!settings.disabled}
        virtualize={false}
        oninput={input}
        onselect={select}
        onclose={close}
        onclear={clear}
        onkeydown={(event) => note("keydown", event, event.key)}
        onkeyup={(event) => note("keyup", event, event.key)}
        onfocus={(event) => note("focus", event)}
        onblur={(event) => note("blur", event)}
        onpaste={(event) => note("paste", event)}
        >{#snippet children({ item, index, selected, highlighted })}<span
            data-source-item={item.id}
            data-index={index}
            data-selected={selected}
            data-highlighted={highlighted}>{item.text}</span
          >{/snippet}</ComboBox
      >
    {/if}
    <button id="source-submit" type="submit">제출</button><button
      id="source-reset"
      type="reset">reset</button
    >
  </form>
  <div class="flex flex-wrap gap-03" data-control-context="inline">
    <label
      ><input
        id="source-typeahead"
        type="checkbox"
        bind:checked={typeahead}
      />typeahead 전환</label
    >
    <button id="source-open" onclick={() => (open = true)}>외부 열기</button>
    <button id="source-close" onclick={() => (open = false)}>외부 닫기</button>
    <button id="source-alpha" onclick={() => (selectedId = "alpha")}
      >외부 Alpha</button
    >
    <button id="source-disabled-id" onclick={() => (selectedId = "beta")}
      >외부 disabled ID</button
    >
    <button id="source-unknown-id" onclick={() => (selectedId = "unknown")}
      >외부 unknown ID</button
    >
    <button id="source-value" onclick={() => (value = "Gamma")}
      >외부 value</button
    >
    <button id="source-clear" onclick={() => component?.clear()}
      >메서드 clear</button
    >
    <button
      id="source-clear-open"
      onclick={() => component?.clear({ open: true })}>clear open</button
    >
    <button id="source-reset-events" onclick={() => (events = [])}
      >이벤트 비우기</button
    >
  </div>
  <label
    ><input
      id="source-prevent-reset"
      type="checkbox"
      bind:checked={preventReset}
    />reset 취소</label
  >
  <output id="source-state" class="block wrap-anywhere"
    >{JSON.stringify({ selectedId, value, open, serialized })}</output
  >
  <pre
    id="source-events"
    class="whitespace-pre-wrap wrap-anywhere">{JSON.stringify(events)}</pre>
</div>
