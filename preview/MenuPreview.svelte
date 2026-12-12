<script lang="ts">
  import { onMount } from "svelte";
  import Settings from "carbon-icons-svelte/lib/Settings.svelte";
  import Save from "carbon-icons-svelte/lib/Save.svelte";
  import Button from "graphite-ui/Button.svelte";
  import Menu from "graphite-ui/Menu.svelte";
  import MenuItem from "graphite-ui/MenuItem.svelte";
  import MenuItemGroup from "graphite-ui/MenuItemGroup.svelte";
  import MenuItemRadioGroup from "graphite-ui/MenuItemRadioGroup.svelte";
  import MenuDivider from "graphite-ui/MenuDivider.svelte";
  import OverflowMenu from "graphite-ui/OverflowMenu.svelte";
  import OverflowMenuItem from "graphite-ui/OverflowMenuItem.svelte";
  import MenuButton from "graphite-ui/MenuButton.svelte";
  import ComboButton from "graphite-ui/ComboButton.svelte";
  import type { MenuSize } from "graphite-ui/menu.js";
  let anchor = $state<HTMLButtonElement | HTMLAnchorElement | null>(null);
  let menuRef = $state<HTMLUListElement | null>(null);
  let itemRef = $state<HTMLLIElement | null>(null);
  let open = $state(false);
  let size = $state<MenuSize>("sm");
  let maxHeight = $state(false);
  let keepOpen = $state(false);
  let checkbox = $state(false);
  let selectedIds = $state<readonly string[]>(["menu-option-b"]);
  let selectedId = $state("menu-radio-a");
  let events = $state<string[]>([]);
  let closeReasons = $state<string[]>([]);
  let overflowOpen = $state(false);
  let portalMenu = $state(false);
  let flipped = $state(false);
  let direction = $state<"top" | "bottom">("bottom");
  let primaryFocus = $state(false);
  let overflowMenuRef = $state<HTMLUListElement | null>(null);
  let overflowButtonRef = $state<HTMLButtonElement | null>(null);
  let overflowItemRef = $state<HTMLButtonElement | HTMLAnchorElement | null>(
    null,
  );
  let cancelClose = $state(false);
  let overflowEvents = $state<string[]>([]);
  let loading = $state(false);
  let disabled = $state(false);
  let destinations = $state<string[]>([]);
  onMount(() => {
    const navigate = (event: Event) => {
      destinations = [
        ...destinations,
        (event as CustomEvent<{ url: string }>).detail.url,
      ];
    };
    window.addEventListener("preview:navigate", navigate);
    return () => window.removeEventListener("preview:navigate", navigate);
  });
</script>

<section data-form-spacing="compact" class="py-05">
  <h2 class="type-heading-03">메뉴와 트리거 전체 계약</h2>
  <div data-form-spacing="compact">
    <label
      >항목 크기<select aria-label="메뉴 크기" bind:value={size}
        ><option value="xs">xs</option><option value="sm">sm</option><option
          value="md">md</option
        ><option value="lg">lg</option></select
      ></label
    >
    <label><input type="checkbox" bind:checked={maxHeight} />최대 높이</label>
    <label><input type="checkbox" bind:checked={keepOpen} />선택 후 유지</label>
    <label><input type="checkbox" bind:checked={portalMenu} />더보기 포털</label
    >
    <label><input type="checkbox" bind:checked={flipped} />더보기 뒤집기</label>
    <label
      ><input type="checkbox" bind:checked={primaryFocus} />마지막 항목 첫
      포커스</label
    >
    <label
      ><input type="checkbox" bind:checked={cancelClose} />더보기 닫기 취소</label
    >
    <label><input type="checkbox" bind:checked={loading} />콤보 처리 중</label>
    <label><input type="checkbox" bind:checked={disabled} />트리거 비활성</label
    >
    <label
      >열리는 방향<select aria-label="열리는 방향" bind:value={direction}
        ><option value="bottom">bottom</option><option value="top">top</option
        ></select
      ></label
    >
  </div>
  <div data-testid="menu-trigger">
    <Button
      layout="inline"
      bind:ref={anchor}
      aria-haspopup="menu"
      aria-expanded={open}
      onclick={() => {
        open = !open;
      }}>전체 메뉴 열기</Button
    >
    <Menu
      {anchor}
      bind:open
      bind:ref={menuRef}
      labelText="전체 기능 메뉴"
      {size}
      intrinsicWidth
      intrinsicAlign="start"
      maxHeight={maxHeight ? 160 : undefined}
      data-testid="menu-main"
      class="custom-menu"
      onopen={() => {
        events = [...events, "open"];
      }}
      onclose={(event) => {
        closeReasons = [...closeReasons, event.detail.trigger];
      }}
    >
      <MenuItem
        labelText="Alpha"
        bind:ref={itemRef}
        icon={Save}
        shortcutText="⌘S"
        onclick={(event) => {
          events = [...events, "alpha"];
          if (keepOpen) event.preventDefault();
        }}
      />
      <MenuItem
        labelText="Blocked"
        disabled
        onclick={() => {
          events = [...events, "blocked"];
        }}
      />
      <MenuItem
        labelText="Beta"
        selectable
        bind:selected={checkbox}
        onclick={(event) => {
          events = [...events, "beta"];
          if (keepOpen) event.preventDefault();
        }}
      />
      <MenuItemGroup labelText="다중 보기" bind:selectedIds>
        <MenuItem
          id="menu-option-a"
          labelText="그룹 A"
          onclick={(event) => {
            if (keepOpen) event.preventDefault();
          }}
        />
        <MenuItem
          id="menu-option-b"
          labelText="그룹 B"
          onclick={(event) => {
            if (keepOpen) event.preventDefault();
          }}
        />
      </MenuItemGroup>
      <MenuItemRadioGroup labelText="단일 보기" bind:selectedId>
        <MenuItem
          id="menu-radio-a"
          labelText="라디오 A"
          onclick={(event) => {
            if (keepOpen) event.preventDefault();
          }}
        />
        <MenuItem
          id="menu-radio-b"
          labelText="라디오 B"
          onclick={(event) => {
            if (keepOpen) event.preventDefault();
          }}
        />
      </MenuItemRadioGroup>
      <MenuDivider />
      <MenuItem labelText="하위 메뉴">
        <MenuItem
          labelText="Sub Alpha"
          onclick={() => {
            events = [...events, "sub-alpha"];
          }}
        />
        <MenuItem labelText="Sub Blocked" disabled />
        <MenuItem
          labelText="Sub Beta"
          onclick={() => {
            events = [...events, "sub-beta"];
          }}
        />
      </MenuItem>
      <MenuItem
        kind="danger"
        labelText="Delete"
        onclick={() => {
          events = [...events, "delete"];
        }}
      />
      <MenuItem
        labelText="매우 긴 메뉴 이름이 여러 번 반복되는 전체 이름을 노출하는 항목"
      />
    </Menu>
  </div>
  <output class="block break-all" data-testid="menu-state"
    >{JSON.stringify({
      open,
      checkbox,
      selectedIds,
      selectedId,
      events,
      closeReasons,
      menuRef: menuRef?.getAttribute("data-testid"),
      itemRef: itemRef?.getAttribute("title"),
    })}</output
  >
  <div class="relative" data-testid="overflow-container">
    <OverflowMenu
      bind:open={overflowOpen}
      {disabled}
      bind:menuRef={overflowMenuRef}
      bind:buttonRef={overflowButtonRef}
      {portalMenu}
      {flipped}
      {direction}
      size={size === "lg"
        ? "xl"
        : size === "sm" || size === "xs"
          ? size
          : undefined}
      aria-label="더보기 기능"
      icon={Settings}
      menuOptionsClass="custom-overflow"
      onclose={(event) => {
        overflowEvents = [...overflowEvents, event.detail.trigger];
        if (cancelClose) event.preventDefault();
      }}
    >
      {#snippet menu()}<span>더보기</span>{/snippet}
      <OverflowMenuItem
        text="Alpha overflow"
        bind:ref={overflowItemRef}
        icon={Save}
        onclick={() => {
          overflowEvents = [...overflowEvents, "alpha"];
        }}
      />
      <OverflowMenuItem text="Blocked overflow" href="#blocked" disabled />
      <OverflowMenuItem
        text="Beta overflow"
        iconRight={Save}
        {primaryFocus}
        onclick={(event) => {
          overflowEvents = [...overflowEvents, "beta"];
          if (keepOpen) event.preventDefault();
        }}
      />
      <OverflowMenuItem
        text="External link"
        href="https://example.com/"
        target="_blank"
        onclick={(event) => {
          event.detail.preventDefault();
          overflowEvents = [...overflowEvents, "link"];
        }}
      />
      <OverflowMenuItem text="포커스 이동" onclick={() => anchor?.focus()} />
      <OverflowMenuItem text="Delete overflow" danger hasDivider />
    </OverflowMenu>
  </div>
  <output class="block break-all" data-testid="overflow-state"
    >{JSON.stringify({
      overflowOpen,
      overflowEvents,
      menuRef: overflowMenuRef?.getAttribute("id"),
      buttonRef: overflowButtonRef?.getAttribute("aria-label"),
      itemRef: overflowItemRef?.getAttribute("title"),
    })}</output
  >
  <div data-testid="menu-buttons" class="flex flex-wrap items-start gap-05">
    <MenuButton labelText="작업 메뉴" {size} {disabled} {direction}
      ><MenuItem
        labelText="실행"
        onclick={() => {
          events = [...events, "button"];
        }}
      /></MenuButton
    >
    <MenuButton
      labelText="아이콘 메뉴"
      iconOnly
      icon={Settings}
      {size}
      {disabled}><MenuItem labelText="설정" /></MenuButton
    >
    <ComboButton
      labelText="저장"
      {size}
      {disabled}
      {loading}
      loadingDescription="저장 중"
      onclick={() => {
        events = [...events, "combo"];
      }}
      onclicktrigger={() => {
        events = [...events, "combo-trigger"];
      }}
      ><MenuItem
        labelText="다른 이름으로 저장"
        onclick={() => {
          events = [...events, "save-as"];
        }}
      /></ComboButton
    >
  </div>
</section>
