<script lang="ts">
  import { setContext, onDestroy, untrack, type Snippet } from "svelte";
  import { readonly, writable } from "svelte/store";
  import type { HTMLAttributes } from "svelte/elements";
  import type { TileGroupContext } from "./tile.js";
  import { formReset } from "../internal/form-reset.js";
  let {
    selected = $bindable<string | undefined>(undefined),
    disabled = false,
    required,
    name,
    legendText = "",
    legendChildren,
    children,
    onselect,
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLFieldSetElement>, "children" | "onselect"> & {
    selected?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    legendText?: string;
    legendChildren?: Snippet;
    children?: Snippet;
    onselect?: (event: CustomEvent<string>) => void;
  } = $props();
  const selectedValue = writable<string | undefined>(untrack(() => selected));
  const groupName = writable<string | undefined>(
    untrack(() => name || undefined),
  );
  const groupRequired = writable<boolean | undefined>(untrack(() => required));
  const generatedId = $props.id();
  const fallbackName = `${generatedId}-tile`;
  let fieldset = $state<HTMLFieldSetElement>();
  setContext<TileGroupContext>("carbon:TileGroup", {
    selectedValue,
    groupName: readonly(groupName),
    fallbackName,
    groupRequired: readonly(groupRequired),
    add({ checked, value }) {
      if (checked) selectedValue.set(value);
    },
    update(value) {
      selectedValue.set(value);
      onselect?.(new CustomEvent("select", { detail: value }));
    },
  });
  onDestroy(
    selectedValue.subscribe((value) => {
      selected = value;
    }),
  );
  $effect(() => {
    selectedValue.set(selected);
    groupName.set(name || undefined);
    groupRequired.set(required);
  });
  function reset() {
    const checked = fieldset?.querySelector<HTMLInputElement>(
      'input[type="radio"]:checked',
    );
    selectedValue.set(checked ? checked.value : undefined);
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<fieldset
  {...attributes}
  bind:this={fieldset}
  use:formReset={reset}
  {disabled}
  class={["cf-tile-group m-0 min-inline-0 border-0 p-0", className]}
>
  {#if legendText || legendChildren}<legend
      class="type-label-01 mb-03 p-0 text-text-secondary"
      >{#if legendChildren}{@render legendChildren()}{:else}{legendText}{/if}</legend
    >{/if}
  <div>{@render children?.()}</div>
</fieldset>
