<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import SideNavSurface from "./SideNavSurface.svelte";
  import { navigationMotion } from "./ui-shell-motion.js";

  let {
    expanded = false,
    persistent = false,
    onOverlayClick,
    ref = $bindable<HTMLElement>(),
    class: className,
    style,
    ...rest
  }: HTMLAttributes<HTMLElement> & {
    expanded?: boolean;
    persistent?: boolean;
    onOverlayClick?: (event: MouseEvent) => void;
    ref?: HTMLElement;
  } = $props();
  const transition = navigationMotion();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<SideNavSurface
  {...rest}
  bind:ref
  tabindex={rest.tabindex ?? -1}
  data-expanded={expanded || undefined}
  data-persistent={persistent || undefined}
  overlay={{
    class:
      "cf-ui-side-nav-overlay border-0 p-0 [transition:opacity_300ms_cubic-bezier(0.5,0,0.1,1),background-color_300ms_cubic-bezier(0.5,0,0.1,1)] lg:hidden",
    expanded,
    role: "presentation",
    onclick: onOverlayClick,
  }}
  class={[
    "cf-ui-side-nav type-sans overflow-hidden border-e-border-subtle data-expanded:border-e lg:data-persistent:border-e inline-0 max-inline-(--ui-shell-side-nav-width,16rem) inset-y-[var(--cds-size-lg)_0] [transition:inline-size_var(--side-nav-duration)_var(--side-nav-easing),transform_var(--side-nav-duration)_var(--side-nav-easing)] lg:data-persistent:inline-(--ui-shell-side-nav-width,16rem) data-expanded:inline-(--ui-shell-side-nav-width,16rem)",
    className,
  ]}
  style={`--side-nav-duration: ${transition.duration}; --side-nav-easing: ${transition.easing}; ${style ?? ""}`}
/>
