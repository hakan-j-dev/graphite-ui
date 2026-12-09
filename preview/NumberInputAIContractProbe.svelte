<script lang="ts">
  import NumberInput from "graphite-ui/NumberInput.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  let {
    fluid = false,
    mode = "ai",
    props = {},
  }: {
    fluid?: boolean;
    mode?: string;
    props?: Record<string, unknown>;
  } = $props();
</script>

{#snippet ai()}<AILabel
    size="xl"
    kind={mode === "inline-ai" ? "inline" : "default"}
    textLabel={mode === "inline-ai" ? "생성" : undefined}
    slugLabel="설명"
    revertActive={mode === "revert"}
    revertLabel="AI 숫자 복원"
    ><AILabelContent><p>AI 숫자 근거</p></AILabelContent></AILabel
  >{/snippet}
{#snippet older()}<AILabel
    size="lg"
    aiText="이전 AI"
    slugLabel="이전 설명"
    revertActive={mode === "slug-revert"}
    ><AILabelContent>이전 숫자 근거</AILabelContent></AILabel
  >{/snippet}
{#snippet generic()}<span data-input-generic>일반 장식</span>{/snippet}
{#snippet genericText()}일반 장식{/snippet}
{#snippet empty()}{/snippet}
{#snippet wrapped()}<span>{@render ai()}</span>{/snippet}
{#snippet control()}
  {@const decoration =
    mode === "none"
      ? undefined
      : mode === "generic"
        ? generic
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
      : mode === "slug" || mode === "both" || mode === "slug-revert"
        ? older
        : undefined}
  <NumberInput
    {fluid}
    id="number-ai-first"
    name="number-first"
    labelText="AI 숫자"
    helperText={fluid ? "" : "숫자 도움말"}
    value={7}
    pattern="[0-9]+"
    data-native="숫자"
    {...props}
    decorator={decoration}
    slug={previous}
  />
{/snippet}
{@render control()}
