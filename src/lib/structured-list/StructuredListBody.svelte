<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type StructuredListBodyProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & {
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { getContext } from "svelte";
  import { readable } from "svelte/store";
  import {
    structuredListContext,
    type CarbonStructuredListWrapperContext,
  } from "./structured-list-context.js";
  let {
    children,
    class: className,
    ...rest
  }: StructuredListBodyProps = $props();
  const context = getContext<CarbonStructuredListWrapperContext | undefined>(
    structuredListContext,
  );
  const selection = context?.selection ?? readable(false);
  const multiple = context?.multiple ?? readable(false);
</script>

<div
  role={$selection ? ($multiple ? "group" : "radiogroup") : "rowgroup"}
  {...rest}
  class={["cf-structured-list-tbody table-row-group align-middle", className]}
>
  {@render children?.()}
</div>
