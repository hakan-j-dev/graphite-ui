<script lang="ts" module>
  import type {
    ClickableTileFeatureFlags,
    RadioTileFeatureFlags,
    TileSelectionStyleFlags,
  } from "graphite-ui/tile-ai.js";
  export type TileAIComponent =
    "tile" | "clickable" | "selectable" | "radio" | "expandable";
  export type TileAIContractCase = {
    component: TileAIComponent;
    mode: string;
    rounded?: boolean;
    disabled?: boolean;
    light?: boolean;
    selected?: boolean;
    expanded?: boolean;
    customIcon?: boolean;
    featureFlags?: ClickableTileFeatureFlags & RadioTileFeatureFlags;
    styleFlags?: TileSelectionStyleFlags;
  };
</script>

<script lang="ts">
  const emptyFragmentText = "";
  import type { Snippet } from "svelte";
  import Tile from "graphite-ui/Tile.svelte";
  import ClickableTile from "graphite-ui/ClickableTile.svelte";
  import SelectableTile from "graphite-ui/SelectableTile.svelte";
  import RadioTile from "graphite-ui/RadioTile.svelte";
  import TileGroup from "graphite-ui/TileGroup.svelte";
  import ExpandableTile from "graphite-ui/ExpandableTile.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  import TileAICustomIcon from "./TileAICustomIcon.svelte";
  let {
    testCase,
    selected = $bindable(false),
    checked = $bindable(false),
    expanded = $bindable(false),
    selectionIcon = "checkbox",
    onevent,
  }: {
    testCase: TileAIContractCase;
    selected?: boolean;
    checked?: boolean;
    expanded?: boolean;
    selectionIcon?: "checkmark" | "checkbox";
    onevent?: (event: string) => void;
  } = $props();
  let reverted = $state(false);
  let clickableRef = $state<HTMLAnchorElement | null>(null);
  let selectableRef = $state<HTMLInputElement | null>(null);
  let expandableRef = $state<HTMLElement | null>(null);
  const currentRef = $derived(
    testCase.component === "clickable"
      ? clickableRef
      : testCase.component === "selectable"
        ? selectableRef
        : testCase.component === "expandable"
          ? expandableRef
          : null,
  );
  const hasDecorator = $derived(
    !["none", "body", "slug-ai", "slug-generic", "slug-boolean"].includes(
      testCase.mode,
    ),
  );
  const hasSlug = $derived(
    ["slug-ai", "slug-generic", "slug-boolean", "both"].includes(testCase.mode),
  );
</script>

{#snippet ai(aiText: string, nested = false)}
  <AILabel
    size="xl"
    {aiText}
    slugLabel="생성 정보"
    kind={testCase.mode === "inline" ? "inline" : "default"}
    textLabel={testCase.mode === "inline" ? "추가 표시" : undefined}
    revertActive={testCase.mode === "revert" && !reverted}
    revertLabel="AI 입력 복원"
    onrevertclick={() => {
      reverted = true;
      onevent?.("revert");
    }}
  >
    <AILabelContent>
      <p>타일 AI 설명</p>
      {#if nested}<AILabel size="lg" aiText="N" slugLabel="중첩 정보"
          ><AILabelContent>중첩 설명</AILabelContent></AILabel
        >{/if}
      <AILabelActions
        ><button
          type="button"
          data-ai-action
          onclick={() => onevent?.("explanation-action")}>설명 행동</button
        ></AILabelActions
      >
    </AILabelContent>
  </AILabel>
{/snippet}
{#snippet generic()}<button
    type="button"
    data-tile-generic
    onclick={() => onevent?.("generic")}>일반 장식</button
  >{/snippet}
{#snippet decorator()}
  {#if testCase.mode === "text-fragment"}일반 텍스트 장식
  {:else if testCase.mode === "empty-fragment"}{emptyFragmentText}
  {:else if testCase.mode === "generic" || testCase.mode === "generic-body-ai"}{@render generic()}
  {:else if testCase.mode === "wrapper"}<span data-tile-wrapper
      >{@render ai("AI")}</span
    >
  {:else}{@render ai(
      testCase.mode === "both" ? "DECORATOR" : "AI",
      testCase.mode === "nested",
    )}{/if}
{/snippet}
{#snippet slug()}{#if testCase.mode === "slug-generic"}{@render generic()}{:else}{@render ai(
      "SLUG",
    )}{/if}{/snippet}
{#snippet body()}
  <div data-tile-body>
    <div>타일 본문</div>
    <div>둘째 내용</div>
    <div>셋째 내용</div>
    {#if testCase.mode === "body" || testCase.mode === "generic-body-ai"}{@render ai(
        "BODY",
      )}{/if}
  </div>
{/snippet}

<div data-testid="tile-ai-frame">
  {#if testCase.component === "tile"}
    <Tile
      light={testCase.light}
      hasRoundedCorners={testCase.rounded}
      decorator={hasDecorator ? decorator : undefined}
      slug={hasSlug ? slug : undefined}
      data-testid="tile-ai-instance">{@render body()}</Tile
    >
  {:else if testCase.component === "clickable"}
    <ClickableTile
      bind:ref={clickableRef}
      light={testCase.light}
      disabled={testCase.disabled}
      hasRoundedCorners={testCase.rounded}
      featureFlags={testCase.featureFlags}
      styleFlags={testCase.styleFlags}
      renderIcon={testCase.customIcon ? TileAICustomIcon : undefined}
      decorator={testCase.mode === "scalar-text"
        ? ("일반 텍스트 장식" as unknown as Snippet)
        : testCase.mode === "boolean"
          ? true
          : hasDecorator
            ? decorator
            : undefined}
      slug={hasSlug}
      href="#tile-ai-after"
      data-testid="tile-ai-instance"
      onclick={(event) => {
        event.preventDefault();
        onevent?.("tile-click");
      }}>{@render body()}</ClickableTile
    >
  {:else if testCase.component === "selectable"}
    <SelectableTile
      bind:ref={selectableRef}
      bind:selected
      {selectionIcon}
      id="tile-ai-selectable"
      name="tile-ai-multi"
      value="option"
      light={testCase.light}
      disabled={testCase.disabled}
      hasRoundedCorners={testCase.rounded}
      styleFlags={testCase.styleFlags}
      decorator={hasDecorator ? decorator : undefined}
      slug={hasSlug ? slug : undefined}
      data-testid="tile-ai-instance"
      onselect={() => onevent?.("select")}
      ondeselect={() => onevent?.("deselect")}>{@render body()}</SelectableTile
    >
  {:else if testCase.component === "radio"}
    <TileGroup
      name="tile-ai-radio"
      bind:selected={
        () => (checked ? "option" : undefined),
        (value) => {
          checked = value === "option";
        }
      }
    >
      <RadioTile
        id="tile-ai-radio"
        value="option"
        light={testCase.light}
        disabled={testCase.disabled}
        hasRoundedCorners={testCase.rounded}
        featureFlags={testCase.featureFlags}
        styleFlags={testCase.styleFlags}
        decorator={hasDecorator ? decorator : undefined}
        slug={hasSlug ? slug : undefined}
        data-testid="tile-ai-instance"
        onchange={() => onevent?.("radio-change")}>{@render body()}</RadioTile
      >
    </TileGroup>
  {:else}
    <ExpandableTile
      bind:ref={expandableRef}
      bind:expanded
      light={testCase.light}
      hasRoundedCorners={testCase.rounded}
      styleFlags={testCase.styleFlags}
      decorator={hasDecorator ? decorator : undefined}
      slug={hasSlug ? slug : undefined}
      data-testid="tile-ai-instance"
      onclick={() => onevent?.("expand-click")}
    >
      {#snippet above()}{@render body()}{/snippet}
      {#snippet below()}<div>펼친 내용</div>
        {#if hasDecorator || hasSlug}<button
            type="button"
            onclick={() => onevent?.("inside-action")}>독립 행동</button
          >{/if}{/snippet}
    </ExpandableTile>
  {/if}
</div>
<output data-testid="tile-ai-ref-state">{currentRef?.tagName ?? ""}</output>
{#if ["clickable", "selectable", "expandable"].includes(testCase.component)}<button
    type="button"
    onclick={() => currentRef?.focus()}>타일 ref 포커스</button
  >{/if}
