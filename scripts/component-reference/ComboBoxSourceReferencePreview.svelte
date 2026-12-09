<script lang="ts">
  import { onMount } from "svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
  import ComboBoxSourceContractProbe from "./ComboBoxSourceContractProbe.svelte";
  type Settings = { original?: boolean; settings?: Record<string, unknown> };
  let props = $state<Settings>({});
  let revision = $state(0);
  onMount(() => {
    const target = window as typeof window & {
      renderSourceCombo?: (settings: Settings) => void;
    };
    target.renderSourceCombo = (settings) => {
      props = settings;
      revision++;
    };
    return () => {
      delete target.renderSourceCombo;
    };
  });
</script>

<div class="p-05">
  <div class="inline-full max-inline-full" data-combo-source-reference>
    {#key revision}<ComboBoxSourceContractProbe {...props} />{/key}
  </div>
</div>
