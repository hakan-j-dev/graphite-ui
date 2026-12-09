<script lang="ts">
  import Tile from "graphite-ui/Tile.svelte";
  import ClickableTile from "graphite-ui/ClickableTile.svelte";
  import SelectableTile from "graphite-ui/SelectableTile.svelte";
  import SelectableTileGroup from "graphite-ui/SelectableTileGroup.svelte";
  import RadioTile from "graphite-ui/RadioTile.svelte";
  import TileGroup from "graphite-ui/TileGroup.svelte";
  import ExpandableTile from "graphite-ui/ExpandableTile.svelte";
  import Button from "graphite-ui/Button.svelte";
  let light = $state(false),
    disabled = $state(false),
    fullHeight = $state(false),
    noPadding = $state(false);
  let clicked = $state(false),
    selected = $state(false),
    expanded = $state(false),
    interactiveExpanded = $state(false);
  let radio = $state<string | undefined>("b"),
    multi = $state<string[]>(["b"]);
  let groupName = $state("tile-radio-form"),
    radioValue = $state("c"),
    multiValue = $state("c");
  let ownedSelection = $state<string[]>([]),
    childSelected = $state(false);
  let mounted = $state(true),
    selects = $state(0),
    deselects = $state(0),
    changes = $state(0),
    linkClicks = $state(0);
</script>

<section aria-label="타일 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">
    Tile · Clickable · Radio · Selectable · Expandable
  </h2>
  <div class="flex flex-wrap gap-05">
    <label><input type="checkbox" bind:checked={light} />light</label>
    <label><input type="checkbox" bind:checked={disabled} />disabled</label>
    <label><input type="checkbox" bind:checked={fullHeight} />fullHeight</label>
    <label><input type="checkbox" bind:checked={noPadding} />noPadding</label>
  </div>
  <div class="flex flex-wrap gap-03">
    <Button
      layout="inline"
      expressive
      onclick={() => {
        radio = "c";
        multi = ["a", "c"];
      }}>외부 선택</Button
    >
    <Button
      layout="inline"
      expressive
      onclick={() => {
        radioValue = radioValue === "c" ? "changed" : "c";
        multiValue = multiValue === "c" ? "changed" : "c";
      }}>선택값 변경</Button
    >
    <Button
      layout="inline"
      expressive
      onclick={() => {
        groupName =
          groupName === "tile-radio-form" ? "renamed" : "tile-radio-form";
      }}>이름 변경</Button
    >
    <Button
      layout="inline"
      expressive
      onclick={() => {
        childSelected = true;
      }}>하위 선택 외부 변경</Button
    >
    <Button
      layout="inline"
      expressive
      onclick={() => {
        mounted = !mounted;
      }}>타일 마운트</Button
    >
  </div>
  <output data-testid="tile-state"
    >{JSON.stringify({
      clicked,
      selected,
      expanded,
      interactiveExpanded,
      radio,
      multi,
      selects,
      deselects,
      changes,
      linkClicks,
    })}</output
  >
  <Tile {light} {fullHeight} {noPadding} data-testid="tile-base"
    ><p>기본 타일에 있는 긴 내용은 자연스럽게 다음 줄로 이어집니다.</p>
    <a href="#tile-after">기본 타일의 링크</a></Tile
  >
  <ClickableTile
    {light}
    {fullHeight}
    {noPadding}
    {disabled}
    bind:clicked
    href="#tile-after"
    data-testid="tile-link"
    style="--tile-caller-value: preserved"
    onclick={(event) => {
      event.preventDefault();
      linkClicks++;
    }}>이동 타일</ClickableTile
  >
  <ClickableTile
    {light}
    {disabled}
    data-testid="tile-link-without-href"
    tabindex={0}>주소 없는 타일</ClickableTile
  >
  <SelectableTile
    {light}
    {fullHeight}
    {disabled}
    bind:selected
    id="tile-single"
    value="standalone"
    name="standalone"
    data-testid="tile-single-label"
    style="--tile-caller-value: preserved"
    onselect={() => selects++}
    ondeselect={() => deselects++}>독립 다중 선택 타일</SelectableTile
  >
  <form
    data-testid="tile-form"
    data-form-spacing="compact"
    onsubmit={(event) => event.preventDefault()}
  >
    <TileGroup
      name={groupName}
      bind:selected={radio}
      {disabled}
      required
      legendText="단일 선택 타일"
      onselect={() => changes++}
      data-testid="tile-radio-group"
    >
      <div class="grid grid-cols-2 gap-03">
        <RadioTile
          {light}
          id="tile-radio-a"
          value="a"
          data-testid="radio-a"
          style="--tile-caller-value: preserved">첫째</RadioTile
        >
        <RadioTile
          {light}
          id="tile-radio-b"
          value="b"
          data-testid="radio-b"
          aria-describedby="radio-helper">둘째</RadioTile
        >
        {#if mounted}<RadioTile
            {light}
            id="tile-radio-c"
            value={radioValue}
            data-testid="radio-c">동적 셋째</RadioTile
          >{/if}
        <RadioTile
          {light}
          id="tile-radio-disabled"
          value="disabled"
          disabled
          data-testid="radio-disabled">선택 불가</RadioTile
        >
      </div>
    </TileGroup>
    <p id="radio-helper">선택한 값은 네이티브 폼에 전송됩니다.</p>
    <SelectableTileGroup
      name="tile-multi-form"
      bind:selected={multi}
      {disabled}
      legendText="다중 선택 타일"
      data-testid="tile-multi-group"
      onselect={() => selects++}
      ondeselect={() => deselects++}
    >
      <div class="grid grid-cols-2 gap-03">
        <SelectableTile
          {light}
          id="tile-multi-a"
          value="a"
          data-testid="multi-a">첫째</SelectableTile
        >
        <SelectableTile
          {light}
          id="tile-multi-disabled"
          value="disabled"
          disabled
          data-testid="multi-disabled">선택 불가</SelectableTile
        >
        <SelectableTile
          {light}
          id="tile-multi-b"
          value="b"
          data-testid="multi-b">둘째</SelectableTile
        >
        {#if mounted}<SelectableTile
            {light}
            id="tile-multi-c"
            value={multiValue}
            data-testid="multi-c">동적 셋째</SelectableTile
          >{/if}
      </div>
    </SelectableTileGroup>
    <button type="reset" data-testid="tile-reset" class="inline-fit"
      >폼 초기화</button
    >
  </form>
  <div data-testid="tile-owned-selection" data-selected={childSelected}>
    <SelectableTileGroup
      bind:selected={ownedSelection}
      legendText="그룹 소유 선택"
    >
      <SelectableTile
        id="tile-owned-child"
        value="owned"
        bind:selected={childSelected}>하위 바인딩 타일</SelectableTile
      >
    </SelectableTileGroup>
  </div>
  <ExpandableTile
    {light}
    bind:expanded
    id="tile-expand"
    data-testid="tile-expand"
    style="--tile-caller-value: preserved"
    tileCollapsedLabel="펼치기"
    tileExpandedLabel="접기"
  >
    {#snippet above()}<span>접힌 내용</span>{/snippet}
    {#snippet below()}<p>
        펼친 타일의 긴 내용입니다. 내용이 바뀌어도 실제 높이를 측정합니다.
      </p>
      <p>둘째 문단</p>{/snippet}
  </ExpandableTile>
  <ExpandableTile
    {light}
    hasInteractiveContent
    bind:expanded={interactiveExpanded}
    id="tile-interactive"
    data-testid="tile-interactive"
  >
    {#snippet above()}<a
        href="#tile-after"
        data-testid="tile-interior-link"
        onclick={(event) => event.preventDefault()}>타일 안의 독립 링크</a
      >{/snippet}
    {#snippet below()}<button type="button" data-testid="tile-interior-button"
        >펼친 내용의 독립 버튼</button
      >{/snippet}
  </ExpandableTile>
  <button type="button" id="tile-after">타일 다음 행동</button>
</section>
