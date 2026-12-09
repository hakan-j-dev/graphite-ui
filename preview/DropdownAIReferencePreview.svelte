<script lang="ts">
  import { onMount } from "svelte";
  import DropdownAIContractProbe from "./DropdownAIContractProbe.svelte";
  import type { AILabelProps } from "graphite-ui/ai-label.js";
  type Settings = {
    component?: "dropdown" | "combo";
    mode?: string;
    controlProps?: Record<string, unknown>;
    aiProps?: AILabelProps;
  };
  let settings = $state<Settings>({});
  let revision = $state(0);
  onMount(() => {
    const target = window as typeof window & {
      renderDropdownAI?: (props: Settings) => void;
    };
    target.renderDropdownAI = (props) => {
      settings = props;
      revision++;
    };
    return () => {
      delete target.renderDropdownAI;
    };
  });
</script>

<!-- 매 사례의 최초 장식·선택 상태를 고정 React와 비교하는 독립 화면이다. -->
<div class="inline-full max-inline-full" data-dropdown-ai-reference>
  {#key revision}<DropdownAIContractProbe {...settings} />{/key}
</div>
