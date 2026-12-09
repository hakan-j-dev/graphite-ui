<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import TableAIDecorator from "./TableAIDecorator.svelte";
  import { tableAISlugCellClasses } from "./table-ai.js";
  let {
    slug,
    class: className,
  }: { slug?: Snippet; class?: HTMLAttributes<HTMLElement>["class"] } =
    $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<!-- 기존 slug 조합의 호환 이름이며 새 조합은 TableDecoratorRow를 사용한다. -->
<td
  data-table-ai-slug-cell={Boolean(slug) || undefined}
  class={[tableAISlugCellClasses, className]}
  ><TableAIDecorator elementOnly>{@render slug?.()}</TableAIDecorator></td
>
