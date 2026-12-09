<script lang="ts">
  import HeaderSearch from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/HeaderSearch.svelte";
  import SearchMenuGroup from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/SearchMenu/SearchMenuGroup.svelte";
  import SearchMenuItem from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/SearchMenu/SearchMenuItem.svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
  let value = $state(""),
    active = $state(false),
    selectedResultIndex = $state(0);
  let richValue = $state(""),
    richActive = $state(false);
  let events = $state<{ type: string; detail: unknown }[]>([]);
  const results = [
    {
      id: "one",
      href: "#one",
      text: "Alpha result",
      description: "DESCRIPTION",
    },
    { id: 0, href: "#two", text: "Beta result" },
  ];
</script>

<!-- 고정 원본은 실제 패키지를 직접 실행하고 새 공용 본체를 불러오지 않는다. -->
<div data-testid="original-basic">
  <HeaderSearch
    bind:value
    bind:active
    bind:selectedResultIndex
    {results}
    data-testid="original-basic-input"
    on:select={(event) =>
      (events = [...events, { type: "select", detail: event.detail }])}
    on:close={(event) =>
      (events = [...events, { type: "close", detail: event.detail }])}
  />
</div>
<div data-testid="original-rich">
  <HeaderSearch
    bind:value={richValue}
    bind:active={richActive}
    data-testid="original-rich-input"
    ><svelte:fragment slot="menu"
      ><SearchMenuGroup label="원본 그룹"
        ><button slot="action" type="button">원본 그룹 행동</button
        ><SearchMenuItem
          id="original-alpha"
          text="Alpha & <one>"
        /><SearchMenuItem
          id="original-beta"
          text="Beta release"
          disabled
        /><SearchMenuItem
          id="original-gamma"
          text="Gamma item"
        /></SearchMenuGroup
      ></svelte:fragment
    ><span slot="noResults">원본 결과 없음</span></HeaderSearch
  >
</div>
<output data-testid="original-state"
  >{JSON.stringify({
    value,
    active,
    selectedResultIndex,
    richValue,
    richActive,
    events,
  })}</output
>
