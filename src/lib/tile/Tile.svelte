<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { tileBase } from "./tile.js";
  import TileDecorator from "./TileDecorator.svelte";
  import { tileAISurface, tileAISlugPosition } from "./tile-ai-styles.js";
  import type { TileDecoration } from "./tile-ai.js";
  let {
    light = false,
    fullHeight = false,
    noPadding = false,
    decorator,
    slug,
    hasRoundedCorners = false,
    children,
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> &
    TileDecoration & {
      light?: boolean;
      fullHeight?: boolean;
      noPadding?: boolean;
      children?: Snippet;
    } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...attributes}
  data-tile-decorator={!!decorator || undefined}
  data-tile-slug={!!slug || undefined}
  class={[
    tileBase,
    tileAISurface,
    tileAISlugPosition,
    light ? "bg-layer-02" : "bg-layer",
    fullHeight && "block-full",
    noPadding ? "p-0" : "p-05",
    (slug || decorator) && hasRoundedCorners && "rounded-08",
    className,
  ]}
>
  {@render children?.()}
  {@render slug?.()}
  {#if decorator}<TileDecorator>{@render decorator()}</TileDecorator>{/if}
</div>
