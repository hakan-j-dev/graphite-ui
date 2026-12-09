<script lang="ts">
  import type { Snippet } from "svelte";
  let { children }: { children?: Snippet } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#if children}<li
    class="cf-header-panel-divider type-header-panel-divider mt-07 mx-05 text-text-secondary"
  >
    {@render children()}
  </li>{/if}
<li>
  <hr
    class="block block-px inline-(--cds-header-panel-divider-width) border-0 my-03 mx-05 bg-border-subtle"
  />
</li>
