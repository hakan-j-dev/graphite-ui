<script lang="ts">
  import { getContext, onMount } from "svelte";
  import type { CarbonSelectContext } from "graphite-ui/select-context.js";
  let { oncontext }: { oncontext: (context: CarbonSelectContext) => void } =
    $props();
  const context = getContext<CarbonSelectContext>("carbon:TimePickerSelect");
  onMount(() => oncontext(context));
</script>
