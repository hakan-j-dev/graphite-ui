<script lang="ts">
  import { setContext, onDestroy, untrack, type Snippet } from "svelte";
  import { readonly, writable, get } from "svelte/store";
  import { SvelteSet } from "svelte/reactivity";
  import type { HTMLAttributes } from "svelte/elements";
  import type { SelectableTileGroupContext } from "./tile.js";
  let {
    selected = $bindable<string[]>([]),
    disabled = false,
    name,
    legendText = "",
    hideLegend = false,
    legendChildren,
    children,
    onselect,
    ondeselect,
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLFieldSetElement>, "children" | "onselect"> & {
    selected?: string[];
    disabled?: boolean;
    name?: string;
    legendText?: string;
    hideLegend?: boolean;
    legendChildren?: Snippet;
    children?: Snippet;
    onselect?: (event: CustomEvent<string>) => void;
    ondeselect?: (event: CustomEvent<string>) => void;
  } = $props();
  const NOT_FOUND_INDEX = -1;
  const selectedValues = writable(untrack(() => selected));
  const groupName = writable<string | undefined>(untrack(() => name));
  let fieldset = $state<HTMLFieldSetElement>();
  let rangeAnchorValue: string | null = null;
  let shiftMouseActive = false;
  function selectRange(value: string, isSelected: boolean) {
    const inputs = Array.from(
      fieldset?.querySelectorAll<HTMLInputElement>(".cf-tile-input") ?? [],
    );
    const anchor = inputs.findIndex(
      (input) => input.value === rangeAnchorValue,
    );
    const target = inputs.findIndex((input) => input.value === value);
    if (anchor === NOT_FOUND_INDEX || target === NOT_FOUND_INDEX) return false;
    const next = new SvelteSet(get(selectedValues));
    let changed = false;
    for (const input of inputs.slice(
      Math.min(anchor, target),
      Math.max(anchor, target) + 1,
    )) {
      if (input.disabled) continue;
      if (isSelected && !next.has(input.value)) {
        next.add(input.value);
        changed = true;
      } else if (!isSelected && next.has(input.value)) {
        next.delete(input.value);
        changed = true;
      }
    }
    if (changed) selectedValues.set([...next]);
    return true;
  }
  setContext<SelectableTileGroupContext>("carbon:SelectableTileGroup", {
    selectedValues,
    groupName: readonly(groupName),
    add({ selected: isSelected, value }) {
      if (isSelected && !get(selectedValues).includes(value))
        selectedValues.update((values) => [...values, value]);
    },
    remove(value) {
      if (get(selectedValues).includes(value))
        selectedValues.update((values) =>
          values.filter((item) => item !== value),
        );
    },
    update({ value, selected: isSelected, shiftKey }) {
      const ranged =
        shiftKey && rangeAnchorValue !== null && selectRange(value, isSelected);
      const values = get(selectedValues);
      if (ranged)
        (isSelected ? onselect : ondeselect)?.(
          new CustomEvent(isSelected ? "select" : "deselect", {
            detail: value,
          }),
        );
      else if (isSelected && !values.includes(value)) {
        selectedValues.set([...values, value]);
        onselect?.(new CustomEvent("select", { detail: value }));
      } else if (!isSelected && values.includes(value)) {
        selectedValues.set(values.filter((item) => item !== value));
        ondeselect?.(new CustomEvent("deselect", { detail: value }));
      }
      rangeAnchorValue = value;
    },
  });
  onDestroy(
    selectedValues.subscribe((value) => {
      selected = value;
    }),
  );
  $effect(() => {
    selectedValues.set(selected);
    groupName.set(name);
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<fieldset
  {...attributes}
  bind:this={fieldset}
  {disabled}
  class={["cf-tile-group m-0 min-inline-0 border-0 p-0", className]}
  onmousedowncapture={(event) => {
    shiftMouseActive = event.shiftKey;
  }}
  onmouseupcapture={() => {
    shiftMouseActive = false;
  }}
  onselectstartcapture={(event) => {
    if (shiftMouseActive) event.preventDefault();
  }}
>
  {#if legendText || legendChildren}<legend
      class={[
        "type-label-01 mb-03 p-0 text-text-secondary",
        hideLegend && "sr-only",
      ]}
      >{#if legendChildren}{@render legendChildren()}{:else}{legendText}{/if}</legend
    >{/if}
  <div>{@render children?.()}</div>
</fieldset>
