<script lang="ts">
  import DatePicker from "graphite-ui/DatePicker.svelte";
  import DatePickerInput from "graphite-ui/DatePickerInput.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import type { DatePickerType } from "graphite-ui/date-picker.js";
  let {
    type = "single",
    fluid = false,
    mode = "ai",
    props = {},
  }: {
    type?: DatePickerType;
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
    revertLabel="AI 날짜 복원"
    ><AILabelContent><p>AI 날짜 근거</p></AILabelContent></AILabel
  >{/snippet}
{#snippet older()}<AILabel
    size="lg"
    aiText="이전 AI"
    slugLabel="이전 설명"
    revertActive={mode === "slug-revert"}
    ><AILabelContent>이전 날짜 근거</AILabelContent></AILabel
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
  <DatePicker datePickerType={type} {fluid}>
    {#each ["first", ...(type === "range" ? ["second"] : [])] as position (position)}
      <DatePickerInput
        id={`date-ai-${position}`}
        name={`date-${position}`}
        labelText="AI 날짜"
        helperText="날짜 도움말"
        placeholder="mm/dd/yyyy"
        pattern="[0-9]+(?:/[0-9]+)*"
        data-native="날짜"
        {...props}
        decorator={decoration}
        slug={previous}
      />
    {/each}
  </DatePicker>
{/snippet}
{@render control()}
