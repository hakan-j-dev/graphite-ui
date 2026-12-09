<script lang="ts" module>
  export type { ListBoxMenuItemProps } from "./list-box.js";
</script>

<script lang="ts">
  import ListBoxMenuItemSurface from "./ListBoxMenuItemSurface.svelte";
  import type { ListBoxMenuItemProps } from "./list-box.js";
  let {
    active = false,
    highlighted = false,
    disabled = false,
    hasLeftIcon = false,
    hidden = false,
    id,
    children,
    ...attributes
  }: ListBoxMenuItemProps = $props();
</script>

<ListBoxMenuItemSurface
  {active}
  {highlighted}
  {disabled}
  {hasLeftIcon}
  {hidden}
  {id}
  {...attributes}>{@render children?.()}</ListBoxMenuItemSurface
>
