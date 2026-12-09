<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  const MAX_VISIBLE_COUNT = 999;
  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    count?: number | string;
    ref?: HTMLDivElement | null;
  };
  let {
    count,
    ref = $bindable(null),
    class: className,
    ...rest
  }: Props = $props();
  const hasCount = $derived(
    typeof count === "number"
      ? count > 0
      : typeof count === "string" && count.length > 0,
  );
  const countLabel = $derived(
    typeof count === "number" && count > MAX_VISIBLE_COUNT
      ? `${MAX_VISIBLE_COUNT}+`
      : count,
  );
</script>

<!-- Copyright IBM Corp. 2025, 2026. Apache-2.0. -->
<div
  {...rest}
  bind:this={ref}
  data-badge-indicator
  class={[
    "cf-badge-indicator type-helper-text-01 absolute flex inset-bs-0 inset-e-0 py-0 px-02 pb-01 rounded-(--cds-badge-indicator-radius) bg-support-error text-text-on-color max-block-05 min-block-03 min-inline-03",
    hasCount ? "mt-02 me-02" : "mt-03 me-03",
    className,
  ]}
>
  {#if hasCount}{countLabel}{/if}
</div>
