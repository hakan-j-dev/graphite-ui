<script lang="ts">
  import { getContext, onMount, setContext, tick, untrack } from "svelte";
  import { derived, get, writable } from "svelte/store";
  import { motion, resolveDuration } from "@carbon/motion";
  import ChevronLeft from "carbon-icons-svelte/lib/ChevronLeft.svelte";
  import ChevronRight from "carbon-icons-svelte/lib/ChevronRight.svelte";
  import {
    batchTabsUpdates,
    nextTabIndex,
    registerTabItem,
    removeTabItem,
    resolveTabSelection,
    resolveTabsSize,
    scrollTabIntoView,
    scrollTabs,
    syncTabsOrder,
    tabsContext,
    tabsFocus,
    tabsScrollState,
    type TabsContext,
    type TabsProps,
    type TabState,
    type TabPanelState,
    type PageHeaderTabsContext,
  } from "./tabs.js";

  const FIRST_TAB_INDEX = 0;
  const NO_TAB_INDEX = -1;
  const SCROLL_BACKWARD = -1;
  const SCROLL_FORWARD = 1;

  let {
    selected = $bindable(FIRST_TAB_INDEX),
    selectedId = $bindable<string | undefined>(undefined),
    activation = "automatic",
    type = "default",
    autoWidth = false,
    dismissible = false,
    fullWidth = false,
    iconOnly = false,
    iconSize = "default",
    size,
    vertical = false,
    children,
    content: contentChildren,
    onchange,
    ondismiss,
    class: className,
    ...rest
  }: TabsProps & { vertical?: boolean } = $props();
  const tabs = writable<readonly TabState[]>([]);
  const content = writable<readonly TabPanelState[]>([]);
  const tabsById = derived(tabs, (items) =>
    Object.fromEntries(items.map((tab) => [tab.id, tab])),
  );
  const contentById = derived(content, (items) =>
    Object.fromEntries(items.map((panel) => [panel.id, panel])),
  );
  const contentByIndex = derived(content, (items) =>
    Object.fromEntries(items.map((panel) => [panel.index, panel.id])),
  );
  const selectedTab = writable<string | undefined>(undefined);
  const selectedContent = writable<string | undefined>(undefined);
  const activeTooltip = writable<string | null>(null);
  const useAutoWidth = writable(untrack(() => autoWidth));
  const useFullWidth = writable(untrack(() => fullWidth));
  const useDismissible = writable(untrack(() => dismissible));
  const useIconOnly = writable(untrack(() => iconOnly));
  const hasSecondaryLabel = writable(false);
  const batchTabs = batchTabsUpdates(tabs, orderTabs);
  const batchContent = batchTabsUpdates(content, orderContent);
  let refTabList = $state<HTMLUListElement | null>(null);
  let refRoot = $state<HTMLDivElement | null>(null);
  let refNavigation = $state<HTMLDivElement | null>(null);
  let belowMd = $state(false);
  let backward = $state(false);
  let forward = $state(false);
  let focusedIndex = NO_TAB_INDEX;
  let previousIndex = NO_TAB_INDEX;
  const contained = $derived(vertical || type === "container");
  const resolvedSize = $derived(
    vertical ? (size ?? "xl") : resolveTabsSize(size, contained),
  );
  const resolved = $derived(resolveTabSelection($tabs, selectedId, selected));
  const selectedIndex = $derived(resolved?.index ?? selected);
  const column = $derived(vertical && !belowMd);
  const overflow = $derived(!column && (backward || forward));

  function updateOverflow() {
    if (!refTabList) return;
    const state = tabsScrollState(refTabList, vertical ? 0 : 1);
    backward = state.backward;
    forward = state.forward;
  }
  function orderTabs(items: readonly TabState[]) {
    return syncTabsOrder(refTabList, "[role=tab]", items);
  }
  function orderContent(items: readonly TabPanelState[]) {
    const body = pageHeader?.getBody();
    const root = body ?? (vertical ? refRoot : refNavigation?.parentElement);
    return syncTabsOrder(
      root,
      body ? ":scope > [role=tabpanel]" : "[role=tabpanel]",
      items,
    );
  }
  function update(id: string) {
    focusedIndex = NO_TAB_INDEX;
    if (selectedId !== undefined) selectedId = id;
    else {
      const tab = get(tabsById)[id];
      if (tab) selected = tab.index;
    }
  }
  async function dismiss(id: string) {
    if (vertical) return;
    const tab = get(tabsById)[id];
    if (!tab) return;
    const doc = refTabList?.ownerDocument;
    const hadFocus = Boolean(doc && refTabList?.contains(doc.activeElement));
    ondismiss?.(new CustomEvent("dismiss", { detail: tab }));
    if (!hadFocus) return;
    await tick();
    if (
      !doc ||
      !refTabList ||
      (doc.activeElement && doc.activeElement !== doc.body)
    )
      return;
    const items = refTabList.querySelectorAll<HTMLElement>("[role=tab]");
    const next = items[Math.min(tab.index, items.length - 1)];
    next?.focus({ preventScroll: true });
    scrollTabIntoView(refTabList, next);
  }
  const context: TabsContext = {
    tabs,
    tabsById,
    contentById,
    contentByIndex,
    selectedTab,
    selectedContent,
    activeTooltip,
    iconOnly: useIconOnly,
    useAutoWidth,
    useFullWidth,
    useDismissible,
    hasSecondaryLabel,
    add(data, registration) {
      batchTabs((items) => registerTabItem(items, data, registration));
    },
    remove(id, registration) {
      batchTabs((items) => removeTabItem(items, id, registration));
    },
    addContent(data, registration) {
      batchContent((items) => registerTabItem(items, data, registration));
    },
    removeContent(id, registration) {
      batchContent((items) => removeTabItem(items, id, registration));
    },
    update,
    dismiss,
    get vertical() {
      return vertical;
    },
    get contained() {
      return contained;
    },
    get size() {
      return resolvedSize;
    },
    get largeIcon() {
      return iconSize === "lg";
    },
  };
  setContext(tabsContext, context);
  const header = getContext<PageHeaderTabsContext | undefined>(
    "carbon:PageHeader",
  );
  const pageHeader = untrack(() =>
    vertical ? undefined : header?.registerTabs(context),
  );

  $effect.pre(() => {
    if (resolved) {
      selected = resolved.index;
      if (selectedId !== undefined && selectedId !== resolved.id) {
        // 같은 갱신에서 복원한 탭이 등록된 뒤에만 대체 선택을 확정한다.
        const requested = selectedId;
        void tick().then(() => {
          if (selectedId === requested && resolved) selectedId = resolved.id;
        });
      }
    }
    selectedTab.set(resolved?.id);
    selectedContent.set(resolved ? $contentByIndex[selectedIndex] : undefined);
    hasSecondaryLabel.set(
      contained && $tabs.some((item) => item.hasSecondaryLabel),
    );
    useAutoWidth.set(autoWidth);
    useFullWidth.set(fullWidth);
    useDismissible.set(dismissible);
    useIconOnly.set(iconOnly);
    pageHeader?.setType(type);
  });
  $effect(() => {
    const index = selectedIndex;
    focusedIndex = NO_TAB_INDEX;
    if (previousIndex > NO_TAB_INDEX && previousIndex !== index)
      onchange?.(new CustomEvent("change", { detail: index }));
    previousIndex = index;
  });
  $effect(() => {
    const items = $tabs;
    const mobile = belowMd;
    void tick().then(() => {
      if (items || mobile) updateOverflow();
    });
  });
  onMount(() => {
    const query = window.matchMedia("(min-width: 672px)");
    const breakpoint = () => {
      belowMd = !query.matches;
    };
    breakpoint();
    query.addEventListener("change", breakpoint);
    updateOverflow();
    const resize = new ResizeObserver(updateOverflow);
    if (refTabList) resize.observe(refTabList);
    const mutation = new MutationObserver(() => {
      tabs.update(orderTabs);
      content.update(orderContent);
      updateOverflow();
    });
    if (refNavigation)
      mutation.observe(
        vertical && refRoot
          ? refRoot
          : (refNavigation.parentElement ?? refNavigation),
        { childList: true, subtree: true },
      );
    return () => {
      query.removeEventListener("change", breakpoint);
      resize.disconnect();
      mutation.disconnect();
    };
  });
  async function handleKeydown(event: KeyboardEvent) {
    if (!refTabList) return;
    const items = [...refTabList.querySelectorAll<HTMLElement>("[role=tab]")];
    const active = items.indexOf(
      refTabList.ownerDocument.activeElement as HTMLElement,
    );
    const index = nextTabIndex(
      refTabList,
      event,
      active >= 0 ? active : focusedIndex >= 0 ? focusedIndex : selectedIndex,
      column,
    );
    if (index < 0) return;
    event.preventDefault();
    if (activation === "manual") focusedIndex = index;
    else {
      focusedIndex = NO_TAB_INDEX;
      const tab = $tabs[index];
      if (tab) update(tab.id);
    }
    await tick();
    const target =
      refTabList?.querySelectorAll<HTMLElement>("[role=tab]")[index];
    target?.focus({ preventScroll: !column });
    if (!column) scrollTabIntoView(refTabList, target);
  }
  const rootClasses = $derived([
    "cf-tabs relative flex inline-full min-inline-0 overflow-x-hidden type-body-compact-01 text-text-primary",
    vertical
      ? "min-block-0 md:shrink-0 md:inline-(--cds-tabs-vertical-inline-size) md:bg-layer"
      : contained
        ? "min-block-size-lg"
        : "min-block-size-md",
    resolvedSize === "sm" && "min-block-size-sm",
    resolvedSize === "md" && "min-block-size-md",
    resolvedSize === "lg" && "min-block-size-lg",
    resolvedSize === "xl" &&
      (vertical
        ? "min-block-size-lg md:min-block-size-xl"
        : "min-block-size-xl"),
    $hasSecondaryLabel && size === undefined && "md:min-block-size-xl",
    className,
  ]);
  const navClasses = $derived([
    "cf-tabs-nav m-0 flex min-inline-0 max-inline-full list-none overflow-x-auto overflow-y-hidden border-0 p-0 shadow-none scrollbar-none [&::-webkit-scrollbar]:hidden",
    fullWidth ? "inline-full" : "inline-auto",
    vertical && "md:inline-full md:flex-col md:overflow-visible",
  ]);
  const buttonClasses = $derived([
    "cf-tabs-overflow-button relative z-1 flex shrink-0 items-center justify-center border-0 p-0 cursor-pointer [&_svg]:relative [&_svg]:z-2 [&_svg]:fill-icon-primary",
    tabsFocus,
    contained
      ? "inline-09 bg-layer-accent hover:bg-layer-accent-hover active:bg-layer-accent-active"
      : "inline-08 bg-background hover:bg-background-hover active:bg-background-active",
  ]);
</script>

{#snippet navigation()}
  <div
    bind:this={refNavigation}
    role="navigation"
    {...rest}
    class={rootClasses}
    data-vertical={vertical || undefined}
    data-contained={contained || undefined}
    data-size={resolvedSize}
    data-tall={$hasSecondaryLabel || undefined}
    style:--tabs-duration={resolveDuration("fast-01")}
    style:--tabs-easing={motion("standard", "productive")}
  >
    {#if overflow && backward}
      <button
        type="button"
        tabindex="-1"
        aria-hidden="true"
        class={[buttonClasses, "cf-tabs-previous"]}
        onclick={() => scrollTabs(refTabList, SCROLL_BACKWARD)}
        ><ChevronLeft size={16} class="rtl:rotate-180" /></button
      >
      <div
        class={[
          "cf-tabs-overflow-fade pointer-events-none relative z-1 -me-03 inline-03 shrink-0",
          contained
            ? "bg-[linear-gradient(to_left,transparent,var(--cds-layer-accent))] rtl:bg-[linear-gradient(to_right,transparent,var(--cds-layer-accent))]"
            : "bg-[linear-gradient(to_left,transparent,var(--cds-background))] rtl:bg-[linear-gradient(to_right,transparent,var(--cds-background))]",
        ]}
      ></div>
    {/if}
    <ul
      bind:this={refTabList}
      role="tablist"
      aria-orientation={vertical
        ? column
          ? "vertical"
          : "horizontal"
        : undefined}
      class={navClasses}
      onscroll={updateOverflow}
      onkeydown={handleKeydown}
    >
      {@render children?.()}
    </ul>
    {#if overflow && forward}
      <div
        class={[
          "cf-tabs-overflow-fade pointer-events-none relative z-1 -ms-03 inline-03 shrink-0",
          contained
            ? "bg-[linear-gradient(to_right,transparent,var(--cds-layer-accent))] rtl:bg-[linear-gradient(to_left,transparent,var(--cds-layer-accent))]"
            : "bg-[linear-gradient(to_right,transparent,var(--cds-background))] rtl:bg-[linear-gradient(to_left,transparent,var(--cds-background))]",
        ]}
      ></div>
      <button
        type="button"
        tabindex="-1"
        aria-hidden="true"
        class={[buttonClasses, "cf-tabs-next"]}
        onclick={() => scrollTabs(refTabList, SCROLL_FORWARD)}
        ><ChevronRight size={16} class="rtl:rotate-180" /></button
      >
    {/if}
  </div>
{/snippet}

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if vertical}
  <div
    bind:this={refRoot}
    class="cf-tabs-vertical-container flex min-inline-0 flex-col md:flex-row md:items-stretch"
  >
    {@render navigation()}{@render contentChildren?.()}
  </div>
{:else}
  {@render navigation()}
  {@render contentChildren?.()}
{/if}
