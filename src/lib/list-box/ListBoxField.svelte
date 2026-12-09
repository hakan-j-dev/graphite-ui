<script lang="ts" module>
  export type { ListBoxFieldProps } from "./list-box.js";
</script>

<script lang="ts">
  import { getContext } from "svelte";
  import ListBoxFieldSurface from "./ListBoxFieldSurface.svelte";
  import type {
    ListBoxFieldProps,
    MultiSelectListBoxContext,
  } from "./list-box.js";
  let {
    disabled = false,
    readonly = false,
    role = "combobox",
    tabindex = "-1",
    id,
    ref = $bindable<HTMLButtonElement | null>(null),
    children,
    ...attributes
  }: ListBoxFieldProps = $props();
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const context = getContext<MultiSelectListBoxContext | undefined>(
    "carbon:MultiSelect",
  );
  $effect(() => {
    if (context && ref) context.declareRef({ key: "field", ref });
  });
</script>

<ListBoxFieldSurface
  bind:ref
  type="button"
  id={fieldId}
  {role}
  aria-expanded={attributes["aria-expanded"]}
  aria-controls={attributes["aria-expanded"] ? `menu-${fieldId}` : undefined}
  aria-disabled={disabled}
  aria-readonly={readonly || undefined}
  tabindex={disabled ? "-1" : tabindex}
  {...attributes}>{@render children?.()}</ListBoxFieldSurface
>
