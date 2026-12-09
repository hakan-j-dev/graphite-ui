<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import FluidTextInputSkeleton from "../text-input/FluidTextInputSkeleton.svelte";
  let props: Omit<HTMLAttributes<HTMLDivElement>, "children"> = $props();
</script>

<!-- Copyright IBM Corp. 2022, 2026. Apache-2.0. -->
<FluidTextInputSkeleton {...props} />
