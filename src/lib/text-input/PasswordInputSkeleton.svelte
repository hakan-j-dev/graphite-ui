<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import TextInputSkeleton from "./TextInputSkeleton.svelte";
  let props: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    hideLabel?: boolean;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<TextInputSkeleton {...props} />
