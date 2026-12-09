<script lang="ts">
  import type { Snippet } from "svelte";
  let { children }: { children?: Snippet } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<ul class="cf-header-panel-links block-07 inline-full m-0 p-0 first:mt-05">
  {@render children?.()}
</ul>
