<script lang="ts">
  const emptyFragmentText = "";
  import type { AILabelProps } from "graphite-ui/ai-label.js";
  import Select, { type SelectProps } from "graphite-ui/Select.svelte";
  import SelectItem from "graphite-ui/SelectItem.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";

  let {
    mode = "ai",
    controlProps = {},
    aiProps = {},
    selected = $bindable<string | number | undefined>("original"),
    onrevert,
    onaction,
    onremove,
  }: {
    mode?: string;
    controlProps?: SelectProps;
    aiProps?: AILabelProps;
    selected?: string | number;
    onrevert?: () => void;
    onaction?: () => void;
    onremove?: () => void;
  } = $props();
  const decoration = $derived(mode === "none" ? undefined : current);
  const previous = $derived(
    ["slug", "both", "slug-generic"].includes(mode) ? older : undefined,
  );
</script>

{#snippet current()}
  {#if mode === "generic" || mode === "slug-generic"}
    <span data-select-generic>일반 장식</span>
  {:else if mode === "generic-text"}
    일반 장식
  {:else if mode === "empty"}
    {emptyFragmentText}
  {:else}
    <AILabel
      size="lg"
      kind={mode === "inline-ai" ? "inline" : "default"}
      revertActive={mode === "revert"}
      aria-label="선택 AI 설명"
      onrevertclick={onrevert}
      {...aiProps}
    >
      <AILabelContent>
        <div>선택 설명</div>
        <AILabelActions>
          <button type="button" onclick={onaction}>선택 설명 행동</button>
          {#if onremove}
            <button type="button" onclick={onremove}>열린 선택 제거</button>
          {/if}
        </AILabelActions>
      </AILabelContent>
    </AILabel>
  {/if}
{/snippet}

{#snippet older()}
  {#if mode === "slug-generic"}
    <span data-select-generic>일반 장식</span>
  {:else}
    <AILabel size="xl" aria-label="이전 AI 설명">
      <AILabelContent>이전 설명</AILabelContent>
    </AILabel>
  {/if}
{/snippet}

<Select
  id="select-ai-contract"
  labelText="AI 선택"
  helperText="선택 도움말"
  {...controlProps}
  bind:selected
  decorator={decoration}
  slug={previous}
>
  <SelectItem value="original" text="AI 제안" />
  <SelectItem value="edited" text="직접 선택" />
</Select>
