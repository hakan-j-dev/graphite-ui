<script lang="ts">
  import { setContext } from "svelte";
  import TooltipDefinition from "graphite-ui/TooltipDefinition.svelte";
  setContext("carbon:Modal", true);
  let dialog: HTMLDialogElement;
</script>

<button onclick={() => dialog.showModal()}>설명 대화상자</button>
<dialog bind:this={dialog} class="bg-layer text-text-primary p-05">
  <TooltipDefinition
    tooltipText="대화상자 자동 포털"
    data-testid="definition-modal">대화상자 용어</TooltipDefinition
  >
  <button onclick={() => dialog.close()}>대화상자 닫기</button>
</dialog>
