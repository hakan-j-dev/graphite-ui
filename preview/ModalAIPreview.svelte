<script lang="ts">
  import ModalAIContractProbe from "./ModalAIContractProbe.svelte";
  import ModalAIScopeProbe from "./ModalAIScopeProbe.svelte";
  import type { ModalSize } from "graphite-ui/modal.js";
  let component = $state<"modal" | "composed">("modal"),
    mode = $state("ai"),
    open = $state(false),
    size = $state<ModalSize | "default">("sm");
  let passive = $state(false),
    danger = $state(false),
    footer = $state(true),
    scrolling = $state(false),
    long = $state(false);
  let events = $state<string[]>([]);
  const testCase = $derived({ component, mode, passive, danger, footer });
</script>

<section data-form-spacing="compact">
  <h2 class="type-heading-02">Modal AI 전체 계약</h2>
  <div data-form-spacing="compact">
    <label
      >구성<select aria-label="모달 구성" bind:value={component}
        ><option value="modal">Modal</option><option value="composed"
          >ComposedModal</option
        ></select
      ></label
    >
    <label
      >장식<select aria-label="모달 장식" bind:value={mode}
        >{#each ["none", "ai", "generic", "slug-ai", "slug-generic", "both", "nested", "body", "inline", "revert", "wrapper", "scope"] as value (value)}<option
            {value}>{value}</option
          >{/each}</select
      ></label
    >
    <label
      >크기<select aria-label="AI 모달 크기" bind:value={size}
        >{#each ["default", "xs", "sm", "md", "lg"] as value (value)}<option
            {value}>{value}</option
          >{/each}</select
      ></label
    >
    <label><input type="checkbox" bind:checked={passive} />수동형 AI 모달</label
    >
    <label><input type="checkbox" bind:checked={danger} />위험 AI 모달</label>
    <label><input type="checkbox" bind:checked={footer} />조합 푸터</label>
    <label
      ><input type="checkbox" bind:checked={scrolling} />스크롤 AI 본문</label
    >
    <label><input type="checkbox" bind:checked={long} />긴 AI 본문</label>
  </div>
  <button type="button" id="modal-ai-launcher" onclick={() => (open = true)}
    >AI 모달 열기</button
  >
  <output data-testid="modal-ai-state" class="block wrap-anywhere"
    >{JSON.stringify({ component, mode, open, events })}</output
  >
  {#key `${component}:${mode}:${passive}:${footer}`}
    {#if mode === "scope"}
      <ModalAIScopeProbe bind:open {component} />
    {:else}
      <ModalAIContractProbe
        {testCase}
        bind:open
        size={size === "default" ? undefined : size}
        {scrolling}
        {long}
        onevent={(event) => (events = [...events, event])}
      />
    {/if}
  {/key}
</section>
