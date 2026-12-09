<script lang="ts" module>
  import type { Snippet } from "svelte";
  export type TooltipFooterProps = {
    selectorPrimaryFocus?: string;
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { getContext, tick } from "svelte";
  import { readable } from "svelte/store";
  import type { CarbonTooltipContext } from "./tooltip-content.js";
  let {
    selectorPrimaryFocus = "a[href], button:not([disabled])",
    children,
  }: TooltipFooterProps = $props();
  let ref = $state<HTMLDivElement | null>(null);
  const context = getContext<CarbonTooltipContext | undefined>(
    "carbon:Tooltip",
  );
  const open = context?.tooltipOpen ?? readable(false);
  const hovered = context?.openedByHover ?? readable(false);
  $effect(() => {
    if (!$open || $hovered || !ref) return;
    const footer = ref;
    const selector = selectorPrimaryFocus;
    let cancelled = false;
    // 상위 Tooltip의 내용 참조가 연결된 뒤 이동해야 focusout이 내부 이동을 구분한다.
    void tick().then(() => {
      if (!cancelled && footer.isConnected)
        footer.querySelector<HTMLElement>(selector)?.focus();
    });
    return () => {
      cancelled = true;
    };
  });
</script>

<div
  bind:this={ref}
  class="cf-tooltip-footer mt-05 flex items-center justify-between"
>
  {@render children?.()}
</div>
