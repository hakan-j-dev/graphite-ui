<script lang="ts">
  import MultiSelectHarness from "./MultiSelectHarness.svelte";
</script>

<MultiSelectHarness
  initialFilterable={new URLSearchParams(window.location.search).get(
    "initial-filterable",
  ) === "true"}
/>
