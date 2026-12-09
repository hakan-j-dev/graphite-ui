<script lang="ts">
  import { onDestroy } from "svelte";
  import Home from "carbon-icons-svelte/lib/Home.svelte";
  import Launch from "carbon-icons-svelte/lib/Launch.svelte";
  import Star from "carbon-icons-svelte/lib/Star.svelte";
  import HeaderNav from "graphite-ui/HeaderNav.svelte";
  import HeaderNavItem from "graphite-ui/HeaderNavItem.svelte";
  import HeaderNavMenu from "graphite-ui/HeaderNavMenu.svelte";
  import HeaderSideNavItems from "graphite-ui/HeaderSideNavItems.svelte";
  import SideNavMenu from "graphite-ui/SideNavMenu.svelte";
  import SideNavLink from "graphite-ui/SideNavLink.svelte";
  import SideNavMenuItem from "graphite-ui/SideNavMenuItem.svelte";
  import BadgeIndicator from "graphite-ui/BadgeIndicator.svelte";
  import {
    isSideNavCollapsed,
    isSideNavRail,
  } from "graphite-ui/ui-shell-nav.js";
  const initialItems = [
    { id: "alpha", text: "Alpha 항목" },
    { id: "beta", text: "Beta 항목" },
    { id: "gamma", text: "Gamma 항목" },
  ];
  let items = $state(initialItems),
    selected = $state("alpha"),
    expanded = $state(false),
    mobileExpanded = $state(false),
    sideExpanded = $state(false),
    nestedExpanded = $state(false),
    large = $state(false),
    icons = $state(true),
    iconSnippet = $state(false),
    labels = $state(false),
    badge = $state(true),
    divider = $state(true),
    rail = $state(false),
    collapsed = $state(false),
    show = $state(true);
  let headerRef = $state<HTMLAnchorElement | null>(null),
    mobileRef = $state<HTMLAnchorElement | null>(null),
    sideRef = $state<HTMLButtonElement | null>(null),
    linkRef = $state<HTMLAnchorElement | null>(null);
  let events = $state<{ type: string; detail: unknown }[]>([]);
  function record(type: string, detail: unknown = null) {
    events = [...events, { type, detail }];
  }
  function link(event: MouseEvent, id: string) {
    event.preventDefault();
    selected = id;
    record("item-click", id);
  }
  $effect(() => isSideNavRail.set(rail));
  $effect(() => isSideNavCollapsed.set(collapsed));
  onDestroy(() => {
    isSideNavRail.set(false);
    isSideNavCollapsed.set(false);
  });
</script>

{#snippet customIcon()}<Star
    size={16}
    data-testid="custom-nav-icon"
  />{/snippet}
{#snippet navBadge()}<BadgeIndicator
    count={3}
    data-testid="nav-badge"
  />{/snippet}

<section data-form-spacing="compact" class="flex min-inline-0 flex-col">
  <h2 class="type-heading-03">UI shell 탐색 전체 계약</h2>
  <div class="flex flex-wrap gap-05">
    {#each [{ label: "큰 행", value: large, set: (v: boolean) => (large = v) }, { label: "아이콘", value: icons, set: (v: boolean) => (icons = v) }, { label: "아이콘 snippet", value: iconSnippet, set: (v: boolean) => (iconSnippet = v) }, { label: "문구 snippet", value: labels, set: (v: boolean) => (labels = v) }, { label: "배지", value: badge, set: (v: boolean) => (badge = v) }, { label: "헤더 구분선", value: divider, set: (v: boolean) => (divider = v) }, { label: "레일", value: rail, set: (v: boolean) => (rail = v) }, { label: "접힌 레일", value: collapsed, set: (v: boolean) => (collapsed = v) }, { label: "탐색 표시", value: show, set: (v: boolean) => (show = v) }] as option (option.label)}
      <label
        ><input
          type="checkbox"
          checked={option.value}
          onchange={(e) => option.set(e.currentTarget.checked)}
        />{option.label}</label
      >
    {/each}
  </div>
  <div class="flex flex-wrap gap-03">
    <button type="button" onclick={() => (expanded = !expanded)}
      >헤더 외부 열기</button
    >
    <button type="button" onclick={() => (sideExpanded = !sideExpanded)}
      >왼쪽 외부 열기</button
    >
    <button
      type="button"
      onclick={() =>
        (items = [
          ...items,
          { id: `added-${items.length}`, text: "추가 항목" },
        ])}>항목 추가</button
    >
    <button type="button" onclick={() => (items = items.slice(1))}
      >첫 항목 제거</button
    >
    <button type="button" onclick={() => (items = [...items].reverse())}
      >항목 재정렬</button
    >
    <button type="button" onclick={() => (events = [])}>이벤트 비우기</button>
  </div>
  {#if show}
    <div
      class="flex block-size-lg bg-background border-b border-border-subtle"
      data-testid="header-frame"
    >
      <HeaderNav aria-label="헤더 탐색" data-testid="header-nav">
        <HeaderNavItem
          href="#home"
          text="홈"
          icon={icons ? Home : undefined}
          iconChildren={iconSnippet ? customIcon : undefined}
          onclick={(e) => link(e, "home")}
        />
        <HeaderNavMenu
          bind:expanded
          bind:ref={headerRef}
          href="#header-trigger"
          text="헤더 묶음"
          data-testid="header-trigger"
          title="네이티브 헤더"
          onclick={(e) => record("header-click", e.defaultPrevented)}
          onkeydown={(e) => record("header-key", e.key)}
          onclose={(e) => record("header-close", e.detail)}
        >
          {#each items as item (item.id)}
            <HeaderNavItem
              href={`#${item.id}`}
              text={item.text}
              icon={icons ? Launch : undefined}
              iconChildren={iconSnippet ? customIcon : undefined}
              isSelected={selected === item.id}
              data-testid={`header-${item.id}`}
              onclick={(e) => link(e, item.id)}
              >{#if labels}<span data-custom-label>Snippet {item.text}</span
                >{:else}{item.text}{/if}</HeaderNavItem
            >
          {/each}
        </HeaderNavMenu>
      </HeaderNav>
    </div>
    <div
      data-carbon-side-nav
      data-testid="side-frame"
      class="bg-background border border-border-subtle inline-full max-inline-(--cds-header-search-max-width)"
    >
      <HeaderSideNavItems hasDivider={divider} data-testid="mobile-header-nav">
        <HeaderNavItem
          href="#mobile-home"
          text="모바일 홈"
          onclick={(e) => link(e, "mobile-home")}
        />
        <HeaderNavMenu
          bind:expanded={mobileExpanded}
          bind:ref={mobileRef}
          text="모바일 헤더 묶음"
          data-testid="mobile-trigger"
          onclick={(e) => record("mobile-click", e.defaultPrevented)}
          onclose={(e) => record("mobile-close", e.detail)}
        >
          {#each items as item (item.id)}
            <HeaderNavItem
              href={`#mobile-${item.id}`}
              text={item.text}
              isSelected={selected === item.id}
              data-testid={`mobile-${item.id}`}
              onclick={(e) => link(e, item.id)}
              >{#if labels}<span data-custom-label>Snippet {item.text}</span
                >{:else}{item.text}{/if}</HeaderNavItem
            >
          {/each}
        </HeaderNavMenu>
      </HeaderSideNavItems>
      <ul class="list-none m-0 p-0">
        <SideNavLink
          href="#side-home"
          text="최상위 링크"
          {large}
          icon={icons ? Home : undefined}
          iconChildren={iconSnippet ? customIcon : undefined}
          badge={badge ? navBadge : undefined}
          bind:ref={linkRef}
          target="_blank"
          data-testid="side-top"
          onclick={(e) => link(e, "side-home")}
        />
        <SideNavLink text="주소 없는 링크" data-testid="side-no-href" />
        <SideNavMenu
          bind:expanded={sideExpanded}
          bind:ref={sideRef}
          text="왼쪽 묶음"
          {large}
          icon={icons ? Home : undefined}
          iconChildren={iconSnippet ? customIcon : undefined}
          badge={badge ? navBadge : undefined}
          data-testid="side-trigger"
          onclick={() => record("side-click", sideExpanded)}
        >
          <SideNavMenuItem
            href="#selected"
            text="선택한 하위"
            isSelected
            data-testid="side-current"
            onclick={(e) => link(e, "side-current")}
          />
          <SideNavMenuItem
            href="#second"
            text="다음 하위"
            data-testid="side-second"
            onclick={(e) => link(e, "side-second")}
          />
          <SideNavMenu
            bind:expanded={nestedExpanded}
            text="중첩 묶음"
            icon={icons ? Home : undefined}
            iconChildren={iconSnippet ? customIcon : undefined}
            data-testid="nested-trigger"
          >
            <SideNavMenuItem
              href="#nested"
              text="중첩 하위"
              data-testid="side-nested"
              onclick={(e) => link(e, "side-nested")}
            />
          </SideNavMenu>
        </SideNavMenu>
        <SideNavMenuItem
          text="별도 하위"
          target="_blank"
          data-testid="detached-child"
        />
      </ul>
    </div>
  {/if}
  <button type="button" data-testid="outside" onclick={() => record("outside")}
    >바깥 행동</button
  >
  <output
    data-testid="ui-shell-nav-state"
    class="type-code-01 block wrap-anywhere"
    >{JSON.stringify({
      expanded,
      mobileExpanded,
      sideExpanded,
      nestedExpanded,
      selected,
      rail,
      collapsed,
      headerRef: headerRef?.tagName,
      mobileRef: mobileRef?.tagName,
      sideRef: sideRef?.tagName,
      linkRef: linkRef?.tagName,
      items: items.map((i) => i.id),
    })}</output
  >
  <pre
    data-testid="ui-shell-nav-events"
    class="type-code-01 whitespace-pre-wrap wrap-anywhere">{JSON.stringify(
      events,
    )}</pre>
</section>
