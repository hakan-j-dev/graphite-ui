<script lang="ts" module>
  export type { ListBoxProps } from "./list-box.js";
</script>

<script lang="ts">
  import ListBoxSurface from "./ListBoxSurface.svelte";
  import {
    defaultListBoxAppearance,
    type ListBoxAppearance,
    type ListBoxProps,
  } from "./list-box.js";
  let {
    size,
    type = "default",
    open = false,
    light = false,
    disabled = false,
    invalid = false,
    invalidText = "",
    invalidId,
    warn = false,
    warnText = "",
    warnId,
    children,
    ...attributes
  }: ListBoxProps = $props();
  const appearance: ListBoxAppearance = $derived({
    ...defaultListBoxAppearance,
    size: size ?? "md",
    inline: type === "inline",
    open,
    light,
    disabled,
    invalid,
    warn,
  });
</script>

<ListBoxSurface {appearance} tabindex={-1} {...attributes}
  >{@render children?.()}</ListBoxSurface
>
{#if invalid && invalidText}<div
    id={invalidId}
    class="type-helper-text-01 mt-02 text-text-error"
  >
    {invalidText}
  </div>{/if}
{#if !invalid && warn && warnText}<div
    id={warnId}
    class="type-helper-text-01 mt-02 text-text-primary"
  >
    {warnText}
  </div>{/if}
