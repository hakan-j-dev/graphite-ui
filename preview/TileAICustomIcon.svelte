<script lang="ts">
  import type { SVGAttributes } from "svelte/elements";
  let attributes: SVGAttributes<SVGSVGElement> = $props();
</script>

<svg
  {...attributes}
  viewBox="0 0 16 16"
  width="16"
  height="16"
  data-tile-custom-icon="true"
>
  <circle cx="8" cy="8" r="4" />
</svg>
