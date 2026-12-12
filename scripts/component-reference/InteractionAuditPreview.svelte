<script lang="ts">
  import {
    Button,
    NumberInput,
    Tabs,
    Tab,
    TabContent,
    TileGroup,
    RadioTile,
    SelectableTileGroup,
    SelectableTile,
    Modal,
    SideNav,
    SideNavItems,
    SideNavLink,
  } from "graphite-ui";
  import Add from "carbon-icons-svelte/lib/Add.svelte";
  let modal = $state(false);
  let nav = $state(false);
  const values = ["첫째", "둘째", "셋째", "비활성"];
</script>

<section data-form-spacing="compact">
  <div>
    <Button layout="inline" kind="ghost" icon={Add} data-testid="with-icon"
      >추가</Button
    >
    <Button layout="inline" kind="ghost" data-testid="no-icon">글자만</Button>
    <Button layout="inline" onclick={() => (modal = true)}>입력 열기</Button>
    <Button layout="inline" onclick={() => (nav = !nav)} data-testid="open-nav"
      >메뉴 열기</Button
    >
  </div>
  <div style="width:80px" data-testid="narrow">
    <NumberInput id="narrow-number" labelText="수량" light value={1} />
  </div>
  <Tabs type="container" fullWidth>
    <Tab label="항목 하나" /><Tab label="항목 둘" />
    {#snippet content()}<TabContent>첫 내용</TabContent><TabContent
        >둘째 내용</TabContent
      >{/snippet}
  </Tabs>
  <TileGroup legendText="단일 선택" name="audit-single">
    <div class="grid grid-cols-2 gap-03" data-testid="single">
      {#each values as value, i (value)}<RadioTile {value} disabled={i === 3}
          >{value}</RadioTile
        >{/each}
    </div>
  </TileGroup>
  <SelectableTileGroup legendText="다중 선택" name="audit-many">
    <div class="grid grid-cols-2 gap-03" data-testid="many">
      {#each values as value, i (value)}<SelectableTile
          {value}
          disabled={i === 3}>{value}</SelectableTile
        >{/each}
    </div>
  </SelectableTileGroup>
  <Modal bind:open={modal} modalHeading="입력" passiveModal>
    <input aria-label="첫 입력" data-modal-primary-focus /><input
      aria-label="다음 입력"
    />
  </Modal>
  <SideNav
    bind:isOpen={nav}
    expansionBreakpoint={1600}
    ariaLabel="탐색"
    id="audit-nav"
  >
    <SideNavItems><SideNavLink href="#first" text="처음" /></SideNavItems>
  </SideNav>
</section>
