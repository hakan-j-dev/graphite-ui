<script lang="ts">
  import { setContext, type Snippet } from "svelte";
  let { children }: { children: Snippet } = $props();
  setContext("carbon:Form", { isFluid: true });
</script>

{@render children()}
