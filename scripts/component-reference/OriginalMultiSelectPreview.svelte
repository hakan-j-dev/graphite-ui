<script lang="ts">
  import MultiSelectHarness from "../../preview/MultiSelectHarness.svelte";
  import OriginalMultiSelectBridge from "./OriginalMultiSelectBridge.svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
</script>

<MultiSelectHarness
  initialFilterable={new URLSearchParams(window.location.search).get(
    "initial-filterable",
  ) === "true"}
  Control={OriginalMultiSelectBridge}
  original
/>
