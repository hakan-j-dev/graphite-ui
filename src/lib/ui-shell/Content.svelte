<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type ContentProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
    children?: Snippet;
    tagName?: "main" | "div";
    sideNav?: { expanded: boolean; persistent?: boolean };
  };
</script>

<script lang="ts">
  import ContentSurface from "./ContentSurface.svelte";
  import { contentCallerStyle } from "./content-style.js";
  import { navigationMotion } from "./ui-shell-motion.js";
  import {
    isSideNavCollapsed,
    isSideNavMobile,
    isSideNavRail,
    sideNavWidth,
  } from "./ui-shell-nav.js";
  const DEFAULT_SIDE_NAV_WIDTH = 256;
  let {
    tagName = "main",
    id,
    sideNav,
    children,
    class: className,
    style,
    ...rest
  }: ContentProps = $props();
  const transition = navigationMotion();
  const unsetLeftMargin = $derived(
    ($isSideNavCollapsed && !$isSideNavRail) || $isSideNavMobile,
  );
  // 원본 style directive가 소유한 두 속성은 호출자의 같은 선언을 대체한다.
  const contentStyle = $derived(
    [
      `--ui-shell-side-nav-width:${$sideNavWidth ?? DEFAULT_SIDE_NAV_WIDTH}px`,
      contentCallerStyle(style),
      unsetLeftMargin ? "margin-left:0" : "",
      $sideNavWidth === undefined
        ? ""
        : `--ccs-side-nav-width:${$sideNavWidth}px`,
    ]
      .filter(Boolean)
      .join(";"),
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<ContentSurface
  {tagName}
  id={id === undefined && tagName === "main" ? "main-content" : id}
  {...rest}
  {...sideNav && {
    "data-side-nav-expanded": sideNav.expanded || undefined,
    "data-side-nav-persistent": sideNav.persistent || undefined,
  }}
  style={sideNav
    ? `--side-nav-duration: ${transition.duration}; --side-nav-easing: ${transition.easing}; ${style ?? ""}`
    : contentStyle}
  class={[
    sideNav
      ? "[--content-side-nav-width:var(--ui-shell-side-nav-width,16rem)] lg:[transition:margin-inline-start_var(--side-nav-duration)_var(--side-nav-easing)] lg:data-side-nav-expanded:ms-(--content-side-nav-width) lg:data-side-nav-persistent:ms-(--content-side-nav-width) motion-reduce:[&.cf-ui-shell-content]:[transition:none]"
      : [
          "cf-carbon-content will-change-[margin-left]",
          !unsetLeftMargin &&
            "[[data-carbon-side-nav]~&]:ms-size-lg [[data-carbon-side-nav][data-expanded]~&]:ms-(--ui-shell-side-nav-width)",
        ],
    className,
  ]}
>
  {@render children?.()}
</ContentSurface>
