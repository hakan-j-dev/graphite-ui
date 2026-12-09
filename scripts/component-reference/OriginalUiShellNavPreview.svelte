<script lang="ts">
  import HeaderNav from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/HeaderNav.svelte";
  import HeaderNavItem from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/HeaderNavItem.svelte";
  import HeaderNavMenu from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/HeaderNavMenu.svelte";
  import HeaderSideNavItems from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/HeaderSideNavItems.svelte";
  import SideNavMenu from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/SideNavMenu.svelte";
  import SideNavLink from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/SideNavLink.svelte";
  import SideNavMenuItem from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/SideNavMenuItem.svelte";
  import Home from "carbon-icons-svelte/lib/Home.svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
  let expanded = $state(false),
    sideExpanded = $state(false),
    nestedExpanded = $state(false),
    selected = $state("alpha"),
    events = $state<{ type: string; detail: unknown }[]>([]);
  const record = (type: string, detail: unknown) =>
    (events = [...events, { type, detail }]);
</script>

<!-- 고정 패키지를 직접 실행해 키보드·포커스·중첩 깊이와 기본 외형을 대조한다. -->
<div style="height:3rem" data-testid="source-header">
  <HeaderNav aria-label="원본 헤더">
    <HeaderNavItem href="#source-home" text="원본 홈" />
    <HeaderNavMenu
      bind:expanded
      text="원본 헤더 묶음"
      data-testid="source-header-trigger"
      on:close={(e) => record("close", e.detail)}
    >
      <HeaderNavItem
        href="#alpha"
        text="Alpha 항목"
        isSelected={selected === "alpha"}
        data-testid="source-alpha"
        on:click={(e) => {
          e.preventDefault();
          selected = "alpha";
        }}
      />
      <HeaderNavItem
        href="#beta"
        text="Beta 항목"
        isSelected={selected === "beta"}
        data-testid="source-beta"
        on:click={(e) => {
          e.preventDefault();
          selected = "beta";
        }}
      />
      <HeaderNavItem
        href="#gamma"
        text="Gamma 항목"
        data-testid="source-gamma"
        on:click={(e) => e.preventDefault()}
      />
    </HeaderNavMenu>
  </HeaderNav>
</div>
<div
  class="bx--side-nav"
  style="position:relative;top:auto;left:auto;width:16rem;max-width:100%"
  data-testid="source-side"
>
  <HeaderSideNavItems hasDivider
    ><HeaderNavItem href="#mobile" text="모바일 헤더" /></HeaderSideNavItems
  >
  <ul class="bx--side-nav__items">
    <SideNavLink href="#home" text="최상위 링크" icon={Home} />
    <SideNavMenu
      bind:expanded={sideExpanded}
      text="원본 왼쪽 묶음"
      icon={Home}
      data-testid="source-side-trigger"
    >
      <SideNavMenuItem
        href="#selected"
        text="선택한 하위"
        isSelected
        data-testid="source-side-current"
      />
      <SideNavMenuItem
        href="#second"
        text="다음 하위"
        data-testid="source-side-second"
      />
      <SideNavMenu
        bind:expanded={nestedExpanded}
        text="원본 중첩 묶음"
        icon={Home}
        data-testid="source-nested-trigger"
        ><SideNavMenuItem
          href="#nested"
          text="중첩 하위"
          data-testid="source-side-nested"
        /></SideNavMenu
      >
    </SideNavMenu>
  </ul>
</div>
<button type="button" data-testid="source-outside">원본 바깥</button>
<output data-testid="source-nav-state"
  >{JSON.stringify({
    expanded,
    sideExpanded,
    nestedExpanded,
    selected,
    events,
  })}</output
>
