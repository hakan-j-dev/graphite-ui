<script lang="ts">
  import Dropdown from "graphite-ui/Dropdown.svelte";
  import ComboBox from "graphite-ui/ComboBox.svelte";
  import MultiSelect from "graphite-ui/MultiSelect.svelte";
  const items = [
    { id: "a", text: "첫 항목" },
    { id: "b", text: "둘째 항목" },
  ];
  let variant = $state("dropdown");
  let portalMenu = $state(false);
  let mode = $state("sm");
  const size = $derived(mode === "sm" ? ("sm" as const) : ("lg" as const));
  const fluid = $derived(mode === "fluid" || mode === "condensed");
  const condensed = $derived(mode === "condensed");
</script>

<div data-form-spacing="compact">
  <label
    >선택 방식<select id="variant" bind:value={variant}>
      <option value="dropdown">단일</option><option value="combo"
        >자동 완성</option
      >
      <option value="multi">다중</option><option value="filter"
        >검색 다중</option
      >
    </select></label
  >
  <label
    >입력 높이<select id="height" bind:value={mode}>
      <option value="sm">작게</option><option value="lg">크게</option>
      <option value="fluid">유동</option><option value="condensed"
        >유동 좁게</option
      >
    </select></label
  >
  <label
    ><input type="checkbox" id="portaled" bind:checked={portalMenu} />포털 사용</label
  >
  {#key [variant, mode, portalMenu].join("-")}
    {#if variant === "dropdown"}
      <Dropdown
        {items}
        {size}
        {fluid}
        {condensed}
        {portalMenu}
        labelText="대상"
      />
    {:else if variant === "combo"}
      <ComboBox
        {items}
        {size}
        {fluid}
        {condensed}
        {portalMenu}
        labelText="대상"
      />
    {:else}
      <MultiSelect
        {items}
        {size}
        {fluid}
        {condensed}
        {portalMenu}
        filterable={variant === "filter"}
        labelText="대상"
      />
    {/if}
  {/key}
</div>
