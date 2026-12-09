<script lang="ts">
  import PageHeaderScenario from "./PageHeaderScenario.svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
</script>

<PageHeaderScenario
  original
  comparison={new URLSearchParams(window.location.search).has("comparison")}
/>
