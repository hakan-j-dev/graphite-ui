<script lang="ts">
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
  import Header from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/Header.svelte";
  import HeaderUtilities from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/HeaderUtilities.svelte";
  import SkipToContent from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/SkipToContent.svelte";
  import Content from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/Content.svelte";
  import SideNav from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/SideNav.svelte";
  import SideNavItems from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/SideNavItems.svelte";
  import SideNavLink from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/SideNavLink.svelte";
  import Information from "carbon-icons-svelte/lib/Information.svelte";
  import Add from "carbon-icons-svelte/lib/Add.svelte";
  import {
    isHeaderRendered,
    shouldRenderHamburgerMenu,
    hamburgerMenuRef,
    isSideNavCollapsed,
    isSideNavMobile,
    isSideNavRail,
    sideNavWidth,
  } from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/nav-store.js";
  let open = $state(true),
    expandedByDefault = $state(true),
    persistent = $state(false),
    mounted = $state(true),
    navMounted = $state(true),
    classic = $state(false),
    rail = $state(false),
    resizable = $state(false),
    customIcons = $state(false),
    inlineMargin = $state(false);
  let breakpoint = $state(1056),
    width = $state(312),
    clicks = $state(0);
  let nameRef = $state<HTMLAnchorElement | null>(null);
</script>

<!-- 고정 원본의 실제 nav-store export를 사용하며 그 패키지의 누락된 타입 선언과 구분한다. -->
<aside
  data-form-spacing="compact"
  class="fixed z-9000 inset-e-03 inset-be-03 inline-160 max-inline-[calc(100vw-var(--cds-spacing-05))] max-block-1/2 overflow-auto bg-layer p-03 border border-border-subtle"
>
  <label><input type="checkbox" bind:checked={mounted} />헤더 마운트</label>
  <label><input type="checkbox" bind:checked={navMounted} />탐색 마운트</label>
  <label
    ><input type="checkbox" bind:checked={expandedByDefault} />기본 펼침</label
  >
  <label><input type="checkbox" bind:checked={persistent} />상시 메뉴</label>
  <label><input type="checkbox" bind:checked={classic} />고전 헤더</label>
  <label><input type="checkbox" bind:checked={rail} />레일</label>
  <label><input type="checkbox" bind:checked={resizable} />조절 너비</label>
  <label><input type="checkbox" bind:checked={customIcons} />사용 아이콘</label>
  <label
    ><input type="checkbox" bind:checked={inlineMargin} />호출자 시작 여백</label
  >
  <label
    >확장 기준<select aria-label="확장 기준" bind:value={breakpoint}
      ><option value={1056}>1056</option><option value={672}>672</option><option
        value={1312}>1312</option
      ></select
    ></label
  >
  <button type="button" onclick={() => (open = !open)}>외부 열림 전환</button>
  <output data-testid="header-content-state"
    >{JSON.stringify({
      open,
      mounted,
      navMounted,
      header: $isHeaderRendered,
      hamburger: $shouldRenderHamburgerMenu,
      ref: nameRef?.id ?? null,
      menuRef: $hamburgerMenuRef?.tagName ?? null,
      collapsed: $isSideNavCollapsed,
      mobile: $isSideNavMobile,
      rail: $isSideNavRail,
      storeWidth: $sideNavWidth ?? null,
      clicks,
    })}</output
  >
</aside>
{#if mounted}
  <Header
    bind:isSideNavOpen={open}
    {expandedByDefault}
    persistentHamburgerMenu={persistent}
    expansionBreakpoint={breakpoint}
    companyName="헤더 회사"
    platformName="기본 제품"
    href="#brand"
    id="header-brand"
    bind:ref={nameRef}
    title="이름 링크"
    aria-label="이름 링크"
    data-native="anchor"
    class="preview-header-name"
    style="--caller-value:kept"
    theme={classic ? "classic" : undefined}
    iconMenu={customIcons ? Information : undefined}
    iconClose={customIcons ? Add : undefined}
    onclick={(event) => {
      event.preventDefault();
      clicks++;
    }}
  >
    {#snippet company()}<span data-company>회사&nbsp;</span>{/snippet}
    {#snippet platform()}<span data-platform>제품</span>{/snippet}
    {#snippet skipToContent()}<SkipToContent
        data-testid="header-skip"
        href="#header-content-main"
        data-native="skip"
        title="본문 건너뛰기"
      />{/snippet}
    <HeaderUtilities
      ><span data-testid="header-child" class="me-05 text-text-primary"
        >도구</span
      ></HeaderUtilities
    >
  </Header>
{/if}
{#if navMounted}
  <SideNav
    bind:isOpen={open}
    expansionBreakpoint={breakpoint}
    {rail}
    {resizable}
    bind:width
    id="header-content-nav"
    ariaLabel="헤더 탐색"
  >
    <SideNavItems
      ><SideNavLink href="#one">첫 메뉴</SideNavLink><SideNavLink href="#two"
        >둘째 메뉴</SideNavLink
      ></SideNavItems
    >
  </SideNav>
{/if}
<Content
  id="header-content-main"
  tabindex={-1}
  aria-label="공용 본문"
  data-native="main"
  class="preview-content"
  style={`--caller-value:kept;margin-left:var(--cds-spacing-13);--ccs-side-nav-width:999px;${inlineMargin ? "margin-inline-start:var(--cds-spacing-05)" : ""}`}
>
  <p data-testid="header-content-text">본문과 메뉴의 연결을 확인합니다.</p>
</Content>
