<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export type ContainedListProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & {
    kind?: "on-page" | "disclosed";
    labelText?: string;
    size?: "sm" | "md" | "lg" | "xl";
    inset?: boolean;
    hideLabel?: boolean;
    labelChildren?: Snippet;
    action?: Snippet;
    children?: Snippet;
  };
</script>

<script lang="ts">
  const generatedId = $props.id();
  let {
    kind = "on-page",
    labelText = "",
    size = "lg",
    inset = false,
    hideLabel = false,
    id = generatedId,
    labelChildren,
    action,
    children,
    class: className,
    ...rest
  }: ContainedListProps = $props();
  const labelId = $derived(`label-${id}`);
  const rowSize = $derived(kind === "disclosed" ? "lg" : size);
  const heights = {
    sm: "[--cf-contained-row-height:var(--cds-spacing-07)]",
    md: "[--cf-contained-row-height:var(--cds-spacing-08)]",
    lg: "[--cf-contained-row-height:var(--cds-spacing-09)]",
    xl: "[--cf-contained-row-height:var(--cds-spacing-10)]",
  };
</script>

<!-- Copyright IBM Corp. 2022, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  class={[
    "cf-contained-list min-inline-0 inline-full",
    heights[rowSize],
    inset
      ? "[--cf-contained-ruler-inset:var(--cds-spacing-05)]"
      : "[--cf-contained-ruler-inset:0px]",
    kind === "on-page" && "[&+.cf-contained-list[data-kind=on-page]]:mt-05",
    className,
  ]}
  data-kind={kind}
  data-size={rowSize}
>
  {#if hideLabel && !action && (labelText || labelChildren)}
    <span id={labelId} class="sr-only">
      {#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}
    </span>
  {:else if labelText || labelChildren || action}
    <div
      class={[
        "cf-contained-list-header sticky inset-bs-0 z-1 flex box-border items-center px-05",
        kind === "on-page"
          ? "type-heading-compact-01 bg-layer-background text-text-primary border-be border-border-subtle block-(--cf-contained-row-height) max-block-09"
          : "type-label-01 bg-layer text-text-secondary block-07",
      ]}
    >
      {#if labelText || labelChildren}
        <div id={labelId} class={["inline-full", hideLabel && "sr-only"]}>
          {#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}
        </div>
      {/if}
      {#if action}
        <div
          class="absolute inset-bs-0 inset-s-0 inset-e-0 flex justify-end pointer-events-none *:pointer-events-auto"
        >
          {@render action()}
        </div>
      {/if}
    </div>
  {/if}
  <ul
    class="m-0 p-0"
    aria-labelledby={labelText || labelChildren ? labelId : undefined}
  >
    {@render children?.()}
  </ul>
</div>
