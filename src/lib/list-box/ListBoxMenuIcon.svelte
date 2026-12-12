<script lang="ts" module>
  export type {
    ListBoxMenuIconProps,
    ListBoxMenuIconTranslationId,
  } from "./list-box.js";
  const ids = { close: "close", open: "open" } as const;
  export { ids as translationIds };
</script>

<script lang="ts">
  export const translationIds = ids;
  import { getContext } from "svelte";
  import ListBoxMenuIconSurface from "./ListBoxMenuIconSurface.svelte";
  import {
    defaultListBoxAppearance,
    listBoxMotionStyle,
    LIST_BOX_APPEARANCE,
    type ListBoxAppearance,
    type ListBoxMenuIconProps,
  } from "./list-box.js";
  let {
    open = false,
    translateWithId,
    class: className,
    style,
    onclick,
    ...attributes
  }: ListBoxMenuIconProps = $props();
  const appearance =
    getContext<ListBoxAppearance>(LIST_BOX_APPEARANCE) ??
    defaultListBoxAppearance;
  const description = $derived(
    translateWithId?.(open ? "close" : "open") ??
      (open ? "Close menu" : "Open menu"),
  );
</script>

<ListBoxMenuIconSurface
  native
  {description}
  data-list-box-menu-icon
  class={[
    "cf-list-box-menu-icon absolute flex items-center justify-center border-0 bg-transparent p-0 outline-none [transition:transform_var(--list-box-duration)_var(--list-box-easing)] motion-reduce:transition-none",
    appearance.fluid
      ? "size-05 inset-be-[calc(var(--cds-spacing-05)-var(--cds-spacing-02))]"
      : "size-06",
    appearance.inline ? "inset-e-03" : "inset-e-04",
    open && "rotate-180",
    appearance.disabled
      ? "cursor-not-allowed text-icon-disabled"
      : appearance.readonly
        ? "cursor-default text-icon-disabled"
        : "cursor-pointer text-icon-primary",
    className,
  ]}
  {...attributes}
  style={`${listBoxMotionStyle};${style ?? ""}`}
  onclick={(event) => {
    event.preventDefault();
    onclick?.(event);
  }}
/>
