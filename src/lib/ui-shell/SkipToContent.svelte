<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  export type SkipToContentProps = Omit<
    HTMLAnchorAttributes,
    "children" | "href" | "tabindex"
  > & {
    href?: string;
    tabindex?: number | string;
    children?: Snippet;
  };
</script>

<script lang="ts">
  import SkipToContentSurface from "./SkipToContentSurface.svelte";
  let {
    href = "#main-content",
    tabindex = "0",
    children,
    ...attributes
  }: SkipToContentProps = $props();
  const nativeAttributes = $derived<Omit<HTMLAnchorAttributes, "children">>({
    href,
    tabindex: tabindex == null ? undefined : Number(tabindex),
    ...attributes,
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<SkipToContentSurface {...nativeAttributes}>
  {#if children}{@render children()}{:else}Skip to main content{/if}
</SkipToContentSurface>
