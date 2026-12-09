<script lang="ts">
  import { onMount } from "svelte";
  import type { SelectProps } from "graphite-ui/Select.svelte";
  import type { AILabelProps } from "graphite-ui/ai-label.js";
  import SelectAIContractProbe from "./SelectAIContractProbe.svelte";
  type Settings = {
    mode?: string;
    controlProps?: SelectProps;
    aiProps?: AILabelProps;
  };
  let settings = $state<Settings>({});
  let revision = $state(0);
  onMount(() => {
    const target = window as typeof window & {
      renderSelectAI?: (settings: Settings) => void;
    };
    target.renderSelectAI = (next) => {
      settings = next;
      revision++;
    };
    return () => {
      delete target.renderSelectAI;
    };
  });
</script>

<!-- 원본 비교용 상태는 매번 새로 만들고 실제 입력의 상호작용 예시와 분리한다. -->
<div class="type-body-01 inline-full max-inline-full" data-select-ai-reference>
  {#key revision}<SelectAIContractProbe {...settings} />{/key}
</div>
