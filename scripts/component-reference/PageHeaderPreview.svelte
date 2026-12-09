<script lang="ts">
  import PageHeaderScenario from "./PageHeaderScenario.svelte";
</script>

<PageHeaderScenario
  comparison={new URLSearchParams(window.location.search).has("comparison")}
/>
