<script lang="ts">
  import type { Snippet } from "svelte";
  let { labelledBy, children }: { labelledBy?: string; children?: Snippet } =
    $props();
</script>

<!-- 원본 private 그룹은 레이블이 있을 때만 의미 있는 그룹 요소를 만든다. -->
{#if labelledBy}<div role="group" aria-labelledby={labelledBy}>
    {@render children?.()}
  </div>{:else}{@render children?.()}{/if}
