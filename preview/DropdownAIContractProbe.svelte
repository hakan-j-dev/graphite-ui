<script lang="ts">
  import Dropdown from "graphite-ui/Dropdown.svelte";
  import ComboBox from "graphite-ui/ComboBox.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import type { AILabelProps } from "graphite-ui/ai-label.js";
  let {
    component = "dropdown",
    mode = "ai",
    controlProps = {},
    aiProps = {},
  }: {
    component?: "dropdown" | "combo";
    mode?: string;
    controlProps?: Record<string, unknown>;
    aiProps?: AILabelProps;
  } = $props();
  const { selected: seedSelected, ...nativeControlProps } =
    $derived(controlProps);
  const items = [
    { id: "original", text: "AI 제안" },
    { id: "edited", text: "직접 선택" },
  ];
</script>

{#snippet ai()}<AILabel
    size="lg"
    kind={mode === "inline-ai" ? "inline" : "default"}
    revertActive={mode === "revert"}
    aria-label="목록 AI 설명"
    {...aiProps}><AILabelContent>목록 선택 설명</AILabelContent></AILabel
  >{/snippet}
{#snippet older()}<AILabel size="xl" aria-label="이전 AI 설명"
    ><AILabelContent>이전 설명</AILabelContent></AILabel
  >{/snippet}
{#snippet generic()}<span data-dropdown-generic>일반 장식</span>{/snippet}
{#snippet genericButton()}<button
    type="button"
    data-dropdown-generic
    class="p-0 border-0 bg-transparent">일반 장식</button
  >{/snippet}
{#snippet genericText()}일반 장식{/snippet}
{#snippet empty()}{/snippet}
{#snippet wrapped()}<span data-dropdown-wrapped>{@render ai()}</span>{/snippet}
{#snippet control()}
  {@const decoration =
    mode === "none"
      ? undefined
      : mode === "generic" || mode === "slug-generic"
        ? generic
        : mode === "generic-button"
          ? genericButton
          : mode === "generic-text"
            ? genericText
            : mode === "empty"
              ? empty
              : mode === "wrapped"
                ? wrapped
                : ai}
  {@const previous =
    mode === "slug-generic"
      ? generic
      : mode === "slug" || mode === "both"
        ? older
        : undefined}
  {#if component === "combo"}
    <ComboBox
      id="dropdown-ai-contract"
      {items}
      itemToString={(item) => item.text}
      labelText="AI 목록 선택"
      placeholder="선택"
      helperText="선택 도움말"
      selectedId={seedSelected ? "original" : undefined}
      value={seedSelected ? "AI 제안" : ""}
      {...nativeControlProps}
      decorator={decoration}
      slug={previous}
    />
  {:else}
    <Dropdown
      id="dropdown-ai-contract"
      {items}
      itemToString={(item) => item.text}
      labelText="AI 목록 선택"
      label="선택"
      helperText="선택 도움말"
      selectedId={seedSelected ? "original" : undefined}
      {...nativeControlProps}
      decorator={decoration}
      slug={previous}
    />
  {/if}
{/snippet}
{@render control()}
