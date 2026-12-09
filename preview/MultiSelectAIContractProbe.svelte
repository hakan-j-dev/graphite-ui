<script lang="ts">
  import MultiSelect from "graphite-ui/MultiSelect.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import type { AILabelProps } from "graphite-ui/ai-label.js";
  let {
    component = "multi",
    mode = "ai",
    controlProps = {},
    aiProps = {},
    selectedIds = $bindable<readonly string[] | null>(null),
    value = $bindable(""),
    onrevert,
    onaction,
    onremove,
  }: {
    component?: "multi" | "filterable";
    mode?: string;
    controlProps?: Record<string, unknown>;
    aiProps?: AILabelProps;
    selectedIds?: readonly string[] | null;
    value?: string;
    onrevert?: () => void;
    onaction?: () => void;
    onremove?: () => void;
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
    onrevertclick={onrevert}
    {...aiProps}
    ><AILabelContent
      >목록 선택 설명{#if onaction || onremove}<AILabelActions
          >{#if onaction}<button type="button" onclick={onaction}
              >설명 행동</button
            >{/if}{#if onremove}<button type="button" onclick={onremove}
              >열린 다중 선택 제거</button
            >{/if}</AILabelActions
        >{/if}</AILabelContent
    ></AILabel
  >{/snippet}
{#snippet older()}<AILabel size="xl" aria-label="이전 AI 설명"
    ><AILabelContent>이전 설명</AILabelContent></AILabel
  >{/snippet}
{#snippet generic()}<span data-multi-select-generic>일반 장식</span>{/snippet}
{#snippet genericButton()}<button
    type="button"
    class="p-0 border-0 bg-transparent"
    data-multi-select-generic>일반 장식</button
  >{/snippet}
{#snippet genericText()}일반 장식{/snippet}
{#snippet empty()}{/snippet}
{#snippet wrapped()}<span data-multi-select-wrapped>{@render ai()}</span
  >{/snippet}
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
  <MultiSelect
    id="multi-select-ai-contract"
    {items}
    itemToString={(item) => item.text}
    labelText="AI 목록 선택"
    label="선택"
    placeholder="선택"
    helperText="선택 도움말"
    bind:selectedIds={
      () => selectedIds ?? (seedSelected ? ["original"] : []),
      (ids) => {
        selectedIds = ids;
      }
    }
    bind:value
    filterable={component === "filterable"}
    {...nativeControlProps}
    decorator={decoration}
    slug={previous}
  />
{/snippet}
{@render control()}
