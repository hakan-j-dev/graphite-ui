<script lang="ts">
  import Checkbox from "graphite-ui/Checkbox.svelte";
  import CheckboxGroup from "graphite-ui/CheckboxGroup.svelte";
  import RadioButton from "graphite-ui/RadioButton.svelte";
  import RadioButtonGroup from "graphite-ui/RadioButtonGroup.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import type { AILabelProps } from "graphite-ui/ai-label.js";
  let {
    component = "checkbox",
    mode = "ai",
    choiceProps = {},
    aiProps = {},
    nested = false,
    onremove,
  }: {
    component?: string;
    mode?: string;
    choiceProps?: Record<string, unknown>;
    aiProps?: AILabelProps;
    nested?: boolean;
    onremove?: () => void;
  } = $props();
  let checked = $state(false);
  let selected = $state<string | undefined>(undefined);
  let selectedChecks = $state<readonly string[]>([]);
  let changes = $state(0);
  const decoration = $derived(
    mode === "none"
      ? undefined
      : mode === "generic-text"
        ? genericText
        : mode === "generic"
          ? generic
          : mode === "empty"
            ? empty
            : ai,
  );
  const previous = $derived(
    mode === "slug-generic"
      ? generic
      : mode === "slug" || mode === "both"
        ? older
        : undefined,
  );
  const label = $derived(choiceProps.noLabel ? "" : "AI 선택");
  const legend = $derived(choiceProps.noLabel ? "" : "AI 선택 그룹");
  const controlProps = $derived(
    Object.fromEntries(
      Object.entries(choiceProps).filter(([key]) => key !== "noLabel"),
    ),
  );
</script>

{#snippet ai()}<AILabel
    size="xl"
    kind={mode === "inline-ai" ? "inline" : "default"}
    textLabel="생성"
    slugLabel="설명"
    {...aiProps}
  >
    <AILabelContent
      ><p>AI 선택 근거</p>
      {#if nested}<AILabel size="xl" slugLabel="중첩 설명"
          ><AILabelContent>중첩 본문</AILabelContent></AILabel
        >{/if}
      {#if onremove}<button type="button" onclick={onremove}
          >열린 선택 제거</button
        >{/if}</AILabelContent
    >
  </AILabel>{/snippet}
{#snippet older()}<AILabel size="lg" aiText="이전 AI" slugLabel="이전 설명"
    ><AILabelContent>이전 선택 근거</AILabelContent></AILabel
  >{/snippet}
{#snippet generic()}<span data-choice-generic>일반 장식</span>{/snippet}
{#snippet genericText()}일반 장식{/snippet}
{#snippet empty()}{/snippet}
{#if component === "checkbox"}
  <Checkbox
    {...controlProps}
    id="choice-ai-contract"
    name="choice"
    labelText={label}
    bind:checked
    decorator={decoration}
    slug={previous}
    oncheck={() => changes++}
  />
{:else if component === "radio"}
  <RadioButton
    {...controlProps}
    id="choice-ai-contract"
    name="choice"
    labelText={label}
    bind:checked
    decorator={decoration}
    slug={previous}
    onchange={() => changes++}
  />
{:else if component === "checkbox-group"}
  <CheckboxGroup
    {...controlProps}
    id="choice-ai-contract"
    name="choice"
    legendText={legend}
    bind:selected={selectedChecks}
    decorator={decoration}
    slug={previous}
    onchange={() => changes++}
  >
    <Checkbox id="choice-one" labelText="선택 하나" value="one" /><Checkbox
      id="choice-two"
      labelText="선택 둘"
      value="two"
    />
  </CheckboxGroup>
{:else}
  <RadioButtonGroup
    {...controlProps}
    id="choice-ai-contract"
    name="choice"
    legendText={legend}
    bind:selected
    decorator={decoration}
    slug={previous}
    onchange={() => changes++}
  >
    <RadioButton
      id="choice-one"
      labelText="선택 하나"
      value="one"
    /><RadioButton id="choice-two" labelText="선택 둘" value="two" />
  </RadioButtonGroup>
{/if}
<output data-testid="choice-ai-state"
  >{JSON.stringify({ checked, selected, selectedChecks, changes })}</output
>
