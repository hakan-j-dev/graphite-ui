<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import TableAIDecorator from "./TableAIDecorator.svelte";
  import { tableAICellClasses } from "./table-ai.js";
  let {
    decorator,
    class: className,
  }: { decorator?: Snippet; class?: HTMLAttributes<HTMLElement>["class"] } =
    $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<td
  data-table-ai-row-cell
  data-table-decorator-active={Boolean(decorator) || undefined}
  class={[tableAICellClasses, className]}
  ><TableAIDecorator aiOnly>{@render decorator?.()}</TableAIDecorator></td
>
