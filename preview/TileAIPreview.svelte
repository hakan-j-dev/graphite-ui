<script lang="ts">
  import TileAIContractProbe, {
    type TileAIComponent,
    type TileAIContractCase,
  } from "./TileAIContractProbe.svelte";
  const encoded = new URLSearchParams(window.location.search).get("tileCase");
  const initial: Partial<TileAIContractCase> = encoded
    ? JSON.parse(encoded)
    : {};
  let component = $state<TileAIComponent>(initial.component ?? "tile"),
    mode = $state(initial.mode ?? "ai");
  let rounded = $state(initial.rounded ?? false),
    disabled = $state(initial.disabled ?? false),
    light = $state(initial.light ?? false);
  let selected = $state(initial.selected ?? false),
    checked = $state(initial.selected ?? false),
    expanded = $state(initial.expanded ?? false);
  let radioRuntime = $state(
      initial.featureFlags?.["enable-v12-tile-radio-icons"] ?? false,
    ),
    defaultRuntime = $state(
      initial.featureFlags?.["enable-v12-tile-default-icons"] ?? false,
    ),
    radioStyle = $state(
      initial.styleFlags?.["enable-v12-tile-radio-icons"] ?? false,
    ),
    contrastStyle = $state(
      initial.styleFlags?.["enable-tile-contrast"] ?? false,
    ),
    experimentalStyle = $state(
      initial.styleFlags?.["enable-experimental-tile-contrast"] ?? false,
    );
  let customIcon = $state(initial.customIcon ?? false),
    selectionIcon = $state<"checkmark" | "checkbox">("checkbox");
  let events = $state<string[]>([]);
  const modes = $derived(
    component === "clickable"
      ? [
          "none",
          "ai",
          "generic",
          "boolean",
          "scalar-text",
          "text-fragment",
          "empty-fragment",
          "slug-boolean",
          "both",
          "nested",
          "inline",
          "revert",
          "wrapper",
        ]
      : [
          "none",
          "ai",
          "generic",
          "slug-ai",
          "slug-generic",
          "both",
          "nested",
          "inline",
          "revert",
          "wrapper",
          ...(component === "tile" ? ["body", "generic-body-ai"] : []),
        ],
  );
  $effect(() => {
    if (!modes.includes(mode)) mode = "ai";
  });
  const testCase = $derived({
    component,
    mode,
    rounded,
    disabled,
    light,
    customIcon,
    featureFlags: {
      "enable-v12-tile-radio-icons": radioRuntime,
      "enable-v12-tile-default-icons": defaultRuntime,
    },
    styleFlags: {
      "enable-v12-tile-radio-icons": radioStyle,
      "enable-tile-contrast": contrastStyle,
      "enable-experimental-tile-contrast": experimentalStyle,
    },
  });
</script>

<section data-form-spacing="compact">
  <h2 class="type-heading-02">Tile AI와 독립 실행·스타일 flag</h2>
  <div data-form-spacing="compact">
    <label
      >부품<select aria-label="타일 부품" bind:value={component}
        >{#each ["tile", "clickable", "selectable", "radio", "expandable"] as value (value)}<option
            {value}>{value}</option
          >{/each}</select
      ></label
    >
    <label
      >장식<select aria-label="타일 장식" bind:value={mode}
        >{#each modes as value (value)}<option {value}>{value}</option
          >{/each}</select
      ></label
    >
    <label><input type="checkbox" bind:checked={rounded} />장식 모서리</label>
    <label><input type="checkbox" bind:checked={disabled} />타일 비활성</label>
    <label><input type="checkbox" bind:checked={light} />light</label>
    <label
      ><input type="checkbox" bind:checked={customIcon} />사용자 이동 아이콘</label
    >
    <label
      ><input type="checkbox" bind:checked={selected} />다중 선택 상태</label
    >
    <label><input type="checkbox" bind:checked />라디오 선택 상태</label>
    <label><input type="checkbox" bind:checked={expanded} />펼친 상태</label>
    <label
      ><input type="checkbox" bind:checked={radioRuntime} />radio 실행 flag</label
    >
    <label
      ><input type="checkbox" bind:checked={defaultRuntime} />기본 아이콘 실행
      flag</label
    >
    <label
      ><input type="checkbox" bind:checked={radioStyle} />radio 스타일 flag</label
    >
    <label
      ><input type="checkbox" bind:checked={contrastStyle} />대비 스타일 flag</label
    >
    <label
      ><input type="checkbox" bind:checked={experimentalStyle} />이전 대비
      스타일 flag</label
    >
    <label
      >다중 선택 아이콘<select
        aria-label="다중 선택 아이콘"
        bind:value={selectionIcon}
        ><option value="checkmark">고정 Svelte checkmark</option><option
          value="checkbox">고정 React checkbox</option
        ></select
      ></label
    >
  </div>
  <output class="block wrap-anywhere" data-testid="tile-ai-state"
    >{JSON.stringify({
      component,
      mode,
      selected,
      checked,
      expanded,
      events,
    })}</output
  >
  {#key `${component}:${mode}`}
    <TileAIContractProbe
      {testCase}
      bind:selected
      bind:checked
      bind:expanded
      {selectionIcon}
      onevent={(event) => (events = [...events, event])}
    />
  {/key}
  <button type="button" id="tile-ai-after">타일 다음 행동</button>
</section>
