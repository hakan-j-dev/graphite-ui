<script lang="ts">
  import { onMount } from "svelte";
  import MultiSelectAIContractProbe from "./MultiSelectAIContractProbe.svelte";
  import type { AILabelProps } from "graphite-ui/ai-label.js";
  type Settings = {
    component?: "multi" | "filterable";
    mode?: string;
    controlProps?: Record<string, unknown>;
    aiProps?: AILabelProps;
  };
  let settings = $state<Settings>({});
  let revision = $state(0);
  onMount(() => {
    const target = window as typeof window & {
      renderMultiSelectAI?: (props: Settings) => void;
    };
    target.renderMultiSelectAI = (props) => {
      settings = props;
      revision++;
    };
    return () => {
      delete target.renderMultiSelectAI;
    };
  });
</script>

<!-- 매 사례의 최초 장식·선택 상태를 고정 React와 비교하는 독립 화면이다. -->
<div class="inline-full max-inline-full" data-multi-select-ai-reference>
  {#key revision}<MultiSelectAIContractProbe {...settings} />{/key}
</div>
