<script lang="ts">
  import TextInput from "graphite-ui/TextInput.svelte";
  import TextArea from "graphite-ui/TextArea.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import type { AILabelProps } from "graphite-ui/ai-label.js";
  let {
    component = "input",
    mode = "ai",
    inputProps = {},
    aiProps = {},
    nested = false,
  }: {
    component?: "input" | "area";
    mode?: string;
    inputProps?: Record<string, unknown>;
    aiProps?: AILabelProps;
    nested?: boolean;
  } = $props();
</script>

{#snippet ai()}<AILabel
    size="xl"
    kind={mode === "inline-ai" ? "inline" : "default"}
    textLabel={mode === "inline-ai" ? "생성" : undefined}
    slugLabel="설명"
    revertActive={mode === "revert"}
    revertLabel="AI 입력 복원"
    {...aiProps}
    ><AILabelContent
      ><p>AI 입력 근거</p>
      {#if nested}<AILabel size="md" slugLabel="중첩 설명"
          ><AILabelContent>중첩 본문</AILabelContent></AILabel
        >{/if}</AILabelContent
    ></AILabel
  >{/snippet}
{#snippet older()}<AILabel size="lg" aiText="이전 AI" slugLabel="이전 설명"
    ><AILabelContent>이전 입력 근거</AILabelContent></AILabel
  >{/snippet}
{#snippet generic()}<span data-input-generic>일반 장식</span>{/snippet}
{#snippet genericText()}일반 장식{/snippet}
{#snippet empty()}{/snippet}
{#snippet wrapped()}<span data-input-wrapped>{@render ai()}</span>{/snippet}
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
      : mode === "slug" || mode === "both"
        ? older
        : undefined}
  {#if component === "area"}
    <TextArea
      id="input-ai-contract"
      labelText="AI 입력"
      helperText="입력 도움말"
      value="AI 제안"
      rows={4}
      {...inputProps}
      decorator={decoration}
      slug={previous}
    />
  {:else}
    <TextInput
      id="input-ai-contract"
      labelText="AI 입력"
      helperText="입력 도움말"
      value="AI 제안"
      {...inputProps}
      decorator={decoration}
      slug={previous}
    />
  {/if}
{/snippet}
{@render control()}
