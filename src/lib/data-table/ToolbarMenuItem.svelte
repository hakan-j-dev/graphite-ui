<script lang="ts">
  import type { ComponentProps } from "svelte";
  import OverflowMenuItem from "../menu/OverflowMenuItem.svelte";
  let attributes: ComponentProps<typeof OverflowMenuItem> = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<OverflowMenuItem {...attributes} />
