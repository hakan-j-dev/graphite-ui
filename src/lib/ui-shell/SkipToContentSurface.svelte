<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  let {
    children,
    class: className,
    ...attributes
  }: Omit<HTMLAnchorAttributes, "children"> & { children?: Snippet } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<a
  {...attributes}
  class={[
    "cf-ui-skip-to-content type-sans carbon-visually-hidden focus:z-9999 focus:flex focus:items-center focus:px-05 focus:[border:4px_solid_var(--cds-focus)] focus:bg-background focus:block-size-lg focus:[clip:auto] focus:text-text-secondary focus:inline-auto focus:inset-bs-0 focus:inset-s-0 focus:[outline:none]",
    className,
  ]}>{@render children?.()}</a
>
