<script lang="ts">
  import type { Snippet } from "svelte";
  import InputDecorator from "../internal/InputDecorator.svelte";
  let {
    children,
    slug = false,
    combo = false,
  }: { children?: Snippet; slug?: boolean; combo?: boolean } = $props();
</script>

<!-- ComboBox의 일반 장식 span을 유지하고 직접 AI의 중립 span은 CSS로 연결한다. -->
<InputDecorator wrap={!slug}>
  {#if combo && !slug}<span data-list-box-decorator-proxy
      >{@render children?.()}</span
    >{:else}{@render children?.()}{/if}
</InputDecorator>
