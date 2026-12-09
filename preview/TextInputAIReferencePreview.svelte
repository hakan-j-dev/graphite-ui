<script lang="ts">
  import { onMount } from "svelte";
  import TextInputAIContractProbe from "./TextInputAIContractProbe.svelte";
  type Settings = {
    component?: "input" | "area";
    mode?: string;
    inputProps?: Record<string, unknown>;
  };
  let settings = $state<Settings>({});
  let revision = $state(0);
  onMount(() => {
    const target = window as typeof window & {
      renderInputAI?: (props: Settings) => void;
    };
    target.renderInputAI = (props) => {
      settings = props;
      revision++;
    };
    return () => {
      delete target.renderInputAI;
    };
  });
</script>

<!-- 최초 상태의 원본과 비교할 때만 매 사례의 장식 상태를 새로 만든다. -->
<div class="inline-full max-inline-full" data-input-ai-reference>
  {#key revision}<TextInputAIContractProbe {...settings} />{/key}
</div>
