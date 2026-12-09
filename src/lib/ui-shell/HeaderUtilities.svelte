<script lang="ts" module>
  import type { Snippet } from "svelte";
  export type HeaderUtilitiesProps = { children?: Snippet };
</script>

<script lang="ts">
  import HeaderUtilitiesSurface from "./HeaderUtilitiesSurface.svelte";
  let { children }: HeaderUtilitiesProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<HeaderUtilitiesSurface>{@render children?.()}</HeaderUtilitiesSurface>
