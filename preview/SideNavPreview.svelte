<script lang="ts">
  import { shouldRenderHamburgerMenu } from "graphite-ui/ui-shell-nav.js";
  import { onMount } from "svelte";
  import SideNav from "graphite-ui/SideNav.svelte";
  import SideNavItems from "graphite-ui/SideNavItems.svelte";
  import SideNavLink from "graphite-ui/SideNavLink.svelte";
  import SideNavMenu from "graphite-ui/SideNavMenu.svelte";
  import SideNavMenuItem from "graphite-ui/SideNavMenuItem.svelte";
  import SideNavDivider from "graphite-ui/SideNavDivider.svelte";
  import Modal from "graphite-ui/Modal.svelte";
  import { hamburgerMenuRef } from "graphite-ui/ui-shell-nav.js";
  import { isSideNavCollapsed } from "graphite-ui/ui-shell-nav.js";
  import { isSideNavMobile } from "graphite-ui/ui-shell-nav.js";
  import { isSideNavRail } from "graphite-ui/ui-shell-nav.js";
  import { sideNavWidth } from "graphite-ui/ui-shell-nav.js";
  const EXTERNAL_WIDTH = 333;
  const NATIVE_STYLE =
    "--caller-value:preserved;/* 여러 줄 주석\n ' */--other-value:1;visibility:visible!important;--ccs-side-nav-width:999px!important";
  let isOpen = $state(false);
  let fixed = $state(false);
  let rail = $state(false);
  let border = $state(false);
  let resizable = $state(false);
  let mounted = $state(true);
  let modalOpen = $state(false);
  let width = $state(256);
  let minWidth = $state(200);
  let maxWidth = $state(480);
  let expansionBreakpoint = $state(1056);
  let classic = $state(false);
  let events = $state<{ type: string; width?: number }[]>([]);
  let nativeClicks = $state(0);
  let nativeKeys = $state(0);
  let launcher = $state<HTMLButtonElement | null>(null);
  onMount(() => {
    hamburgerMenuRef.set(launcher);
    return () => hamburgerMenuRef.set(null);
  });
</script>

<div
  class="fixed z-8000 inset-0 block-size-lg bg-layer flex items-center gap-03 border-b border-border-subtle"
>
  <button
    type="button"
    bind:this={launcher}
    data-testid="side-nav-launcher"
    onclick={() => (isOpen = !isOpen)}
    >{isOpen ? "탐색 닫기" : "탐색 열기"}</button
  >
  <button type="button" onclick={() => (mounted = !mounted)}
    >본체 마운트 전환</button
  >
  <button type="button" onclick={() => isSideNavMobile.set(!$isSideNavMobile)}
    >모바일 상태 반전</button
  >
</div>
<section class="mt-09" data-form-spacing="compact">
  <h2 class="type-heading-02">SideNav 전체 계약</h2>
  <div class="flex flex-wrap" data-form-spacing="compact">
    <label><input type="checkbox" bind:checked={fixed} />고정 탐색</label>
    <label><input type="checkbox" bind:checked={rail} />레일 탐색</label>
    <label><input type="checkbox" bind:checked={border} />패널 경계선</label>
    <label><input type="checkbox" bind:checked={resizable} />너비 조절</label>
    <label><input type="checkbox" bind:checked={classic} />고전 테마</label>
    <label>탐색 너비<input type="number" bind:value={width} /></label>
    <label>최소 너비<input type="number" bind:value={minWidth} /></label>
    <label>최대 너비<input type="number" bind:value={maxWidth} /></label>
    <label
      >확장 기준<select aria-label="확장 기준" bind:value={expansionBreakpoint}
        ><option value={1056}>lg</option><option value={672}>md</option></select
      ></label
    >
  </div>
  <output data-testid="side-nav-state" class="block wrap-anywhere"
    >{JSON.stringify({
      isOpen,
      width,
      mounted,
      nativeClicks,
      nativeKeys,
      rail: $isSideNavRail,
      mobile: $isSideNavMobile,
      collapsed: $isSideNavCollapsed,
      hamburger: $shouldRenderHamburgerMenu,
      storeWidth: $sideNavWidth,
    })}</output
  >
  <output data-testid="side-nav-events" class="block wrap-anywhere"
    >{JSON.stringify(events)}</output
  >
  <button type="button" id="outside-control">탐색 바깥 조작</button>
  <button
    type="button"
    onclick={() => {
      isSideNavCollapsed.set(false);
      isSideNavRail.set(true);
      sideNavWidth.set(EXTERNAL_WIDTH);
    }}>전역값 외부 변경</button
  >
  <button
    type="button"
    onclick={() => {
      isSideNavCollapsed.set(true);
      isSideNavRail.set(false);
      sideNavWidth.set(undefined);
    }}>전역값 초기화</button
  >
  <p>패널이 닫힌 상태에서 옵션을 바꾸고 고정 헤더의 탐색 버튼으로 엽니다.</p>
  {#each Array.from({ length: 20 }, (_, index) => index) as index (index)}<p>
      본문 스크롤 확인 {index}
    </p>{/each}
</section>
{#if mounted}
  <SideNav
    bind:isOpen
    {fixed}
    {rail}
    {border}
    {resizable}
    bind:width
    {minWidth}
    {maxWidth}
    {expansionBreakpoint}
    theme={classic ? "classic" : undefined}
    ariaLabel="전체 공용 탐색"
    id="source-side-nav"
    data-native="nav"
    class="preview-side-nav"
    style={NATIVE_STYLE}
    onopen={() => (events = [...events, { type: "open" }])}
    onclose={() => (events = [...events, { type: "close" }])}
    onclickoverlay={() => (events = [...events, { type: "overlay" }])}
    onresize={(event) =>
      (events = [...events, { type: "resize", width: event.detail.width }])}
    onclick={() => nativeClicks++}
    onkeydown={() => nativeKeys++}
  >
    <SideNavItems>
      <SideNavLink
        href="#first"
        id="side-nav-first"
        isSelected
        onclick={(event) => event.preventDefault()}>첫째 링크</SideNavLink
      >
      <SideNavDivider data-testid="source-side-nav-divider" />
      <li><button type="button" disabled>비활성 항목</button></li>
      <li hidden><a href="#hidden">숨김 링크</a></li>
      <li>
        <button type="button" onclick={() => (modalOpen = true)}
          >동시 모달 열기</button
        >
      </li>
      <SideNavMenu text="접이식 메뉴"
        ><SideNavMenuItem
          href="#nested"
          onclick={(event) => event.preventDefault()}>하위 링크</SideNavMenuItem
        ></SideNavMenu
      >
      <SideNavLink
        href="#last"
        id="side-nav-last"
        onclick={(event) => event.preventDefault()}>마지막 링크</SideNavLink
      >
    </SideNavItems>
  </SideNav>
{/if}
<Modal
  bind:open={modalOpen}
  modalHeading="탐색과 모달 잠금"
  primaryButtonText="모달 닫기"
  onsubmit={() => (modalOpen = false)}
>
  <button type="button" onclick={() => (isOpen = false)}
    >모달에서 탐색 닫기</button
  >
  <button type="button" onclick={() => (isOpen = true)}
    >모달에서 탐색 열기</button
  >
</Modal>
