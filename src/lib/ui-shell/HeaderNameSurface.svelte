<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  import { resolveDuration } from "@carbon/motion";
  let {
    children,
    ref = $bindable<HTMLAnchorElement | null>(null),
    class: className,
    ...rest
  }: Omit<HTMLAnchorAttributes, "children"> & {
    children?: Snippet;
    ref?: HTMLAnchorElement | null;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<a
  {...rest}
  bind:this={ref}
  class={[
    "cf-ui-header__name type-ui-shell-label flex items-center py-0 pl-05 pr-07 border-2 border-transparent block-full text-text-primary [outline:none] no-underline [transition:border-color_var(--header-name-duration)] select-none focus:border-focus mobile:px-05 [.cf-ui-header-menu-button~&]:ps-03 motion-reduce:[transition:none]",
    className,
  ]}
  style={`--header-name-duration: ${resolveDuration("fast-02")}; ${rest.style ?? ""}`}
>
  {@render children?.()}
</a>
