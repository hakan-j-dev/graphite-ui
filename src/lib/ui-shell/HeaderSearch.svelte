<script lang="ts" module>
  export type {
    HeaderSearchProps,
    HeaderSearchResult,
    HeaderSearchSelection,
  } from "./header-search.js";
  export type { CarbonSearchMenuContext } from "../search/search-menu.js";
</script>

<script
  lang="ts"
  generics="Result extends HeaderSearchResult = HeaderSearchResult"
>
  import { setContext, tick, onDestroy, untrack } from "svelte";
  import { writable } from "svelte/store";
  import { SvelteSet } from "svelte/reactivity";
  import HeaderIconTooltip from "./HeaderIconTooltip.svelte";
  import SearchIcon from "carbon-icons-svelte/lib/Search.svelte";
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import SkeletonText from "../skeleton/SkeletonText.svelte";
  import { isCompositionKey } from "../internal/composition.js";
  import { dismiss, isOutsideClick } from "../portal/portal.js";
  import { fuzzyMatch } from "../search/search-menu-fuzzy.js";
  import {
    moveSearchIndex,
    type CarbonSearchMenuContext,
    type SearchMenuSelectDetail,
  } from "../search/search-menu.js";
  import type {
    HeaderSearchProps,
    HeaderSearchResult,
  } from "./header-search.js";
  const buttonClass =
    "cf-header-search-button flex shrink-0 items-center justify-center inline-size-lg block-full in-[.cf-ui-header-utilities]:min-block-size-lg border border-transparent p-0 in-[.cf-ui-header-utilities]:pb-01 bg-transparent text-icon-primary cursor-pointer outline-none hover:bg-background-hover focus:border-focus focus:outline-1 focus:outline-solid focus:outline-focus focus:-outline-offset-2 active:bg-background-active";
  const INITIAL_RESULT_INDEX = 0;
  const NEXT_OPTION = 1;
  const PREVIOUS_OPTION = -1;
  let {
    value = $bindable(""),
    active = $bindable(false),
    ref = $bindable<HTMLInputElement | null>(null),
    results = [],
    selectedResultIndex = $bindable(INITIAL_RESULT_INDEX),
    icon: Icon = SearchIcon,
    placeholder = "Search...",
    labelText = "Search",
    closeButtonLabelText = "Clear search input",
    shouldFilter = true,
    match = fuzzyMatch,
    loading = false,
    skeletonCount = 4,
    size = "sm",
    selectTextOnFocus = false,
    debounce = 0,
    children,
    menu,
    noResults,
    loadingChildren,
    onactive,
    oninactive,
    onclear,
    onclose,
    onsearch,
    onselect,
    onsubmit,
    oninput,
    onfocus,
    onkeydown,
    class: className,
    ...rest
  }: HeaderSearchProps<Result> = $props();
  const id = $props.id();
  const inputId = `${id}-input`,
    labelId = `${id}-label`,
    menuId = `${id}-menu`;
  let openButton = $state<HTMLButtonElement | null>(null);
  let closeButton = $state<HTMLButtonElement | null>(null);
  let refSearch: HTMLDivElement | null = $state(null),
    menuRef: HTMLDivElement | null = $state(null);
  let menuDismissed = $state(false),
    skipSelectOnFocus = false;
  let previousActive = untrack(() => active);
  let dispatchTimer: ReturnType<typeof setTimeout> | undefined;
  const richMenu = $derived(Boolean(menu));
  const query = writable(untrack(() => String(value ?? ""))),
    sharedShouldFilter = writable(untrack(() => shouldFilter)),
    sharedMatch = writable(untrack(() => match)),
    highlightedId = writable<string | null>(null),
    hasPrimaryItems = writable(false);
  const itemIds = new SvelteSet<string>(),
    filterableIds = new SvelteSet<string>(),
    primaryItemIds = new SvelteSet<string>();
  $effect(() => {
    query.set(String(value ?? ""));
  });
  $effect(() => {
    sharedShouldFilter.set(shouldFilter);
  });
  $effect(() => {
    sharedMatch.set(match);
  });
  $effect(() => {
    hasPrimaryItems.set(primaryItemIds.size > 0);
  });
  function cancelSearch() {
    clearTimeout(dispatchTimer);
  }
  $effect(() => {
    void debounce;
    cancelSearch();
  });
  onDestroy(cancelSearch);
  function search(next: string) {
    cancelSearch();
    if (debounce > 0)
      dispatchTimer = setTimeout(
        () => onsearch?.(new CustomEvent("search", { detail: next })),
        debounce,
      );
  }
  const SKELETON_WIDTHS = ["75%", "90%", "65%", "80%"];
  const skeletonWidths = $derived(
    Array.from(
      { length: Math.max(0, skeletonCount) },
      (_, i) => SKELETON_WIDTHS[i % SKELETON_WIDTHS.length],
    ),
  );
  const itemCount = $derived(itemIds.size);
  const hasQuery = $derived(String(value ?? "").length > 0);
  const showNoResults = $derived(
    richMenu &&
      !loading &&
      hasQuery &&
      filterableIds.size === 0 &&
      itemCount === 0 &&
      (noResults ? true : undefined),
  );
  const richMenuVisible = $derived(
    richMenu &&
      active &&
      !menuDismissed &&
      (loading || itemCount > 0 || showNoResults),
  );
  const selectedResult = $derived(results[selectedResultIndex]);
  const selectedId = $derived(
    selectedResult
      ? `${id}-menuitem-${selectedResult.id ?? selectedResultIndex}`
      : undefined,
  );
  // 결과 URL은 호출자가 완성한 값을 전달한다.
  function resultLinkAttributes(result: Result) {
    return { href: result.href };
  }
  function close(trigger: "escape-key" | "outside-click" | "select") {
    onclose?.(new CustomEvent("close", { detail: { trigger } }));
  }
  function collapse() {
    active = false;
    void tick().then(() => {
      if (!active) openButton?.focus();
    });
  }
  function reset() {
    cancelSearch();
    collapse();
    value = "";
    selectedResultIndex = 0;
    menuDismissed = false;
    highlightedId.set(null);
  }
  function selectResult() {
    onselect?.(
      new CustomEvent("select", {
        detail: { value, selectedResultIndex, selectedResult },
      }),
    );
    reset();
    close("select");
  }
  setContext<CarbonSearchMenuContext>("carbon:SearchMenu", {
    query,
    shouldFilter: sharedShouldFilter,
    match: sharedMatch,
    highlightedId,
    hasPrimaryItems,
    setActiveId: (next) => highlightedId.set(next),
    selectItem: (detail: SearchMenuSelectDetail) => {
      value = detail.value ?? value;
      onselect?.(new CustomEvent("select", { detail }));
      reset();
      close("select");
    },
    registerItem: (itemId, filterable, inDividerGroup = false) => {
      itemIds.add(itemId);
      if (filterable) filterableIds.add(itemId);
      else filterableIds.delete(itemId);
      if (inDividerGroup) primaryItemIds.delete(itemId);
      else primaryItemIds.add(itemId);
    },
    unregisterItem: (itemId) => {
      itemIds.delete(itemId);
      filterableIds.delete(itemId);
      primaryItemIds.delete(itemId);
    },
  });
  function getOptionElements() {
    return Array.from(
      menuRef?.querySelectorAll<HTMLElement>('[role="option"]') ?? [],
    ).filter(
      (option) =>
        option.getAttribute("aria-disabled") !== "true" &&
        option.getClientRects().length > 0,
    );
  }
  function moveActive(step: number) {
    const options = getOptionElements();
    if (!options.length) {
      highlightedId.set(null);
      return;
    }
    const current = options.findIndex((option) => option.id === $highlightedId);
    highlightedId.set(
      options[moveSearchIndex(current, step, options.length)].id,
    );
  }
  function setActiveEdge(edge: "first" | "last") {
    const options = getOptionElements();
    if (!options.length) return;
    highlightedId.set(options[edge === "first" ? 0 : options.length - 1].id);
  }
  function handleRichKeydown(event: KeyboardEvent) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        menuDismissed = false;
        if (richMenuVisible) moveActive(NEXT_OPTION);
        break;
      case "ArrowUp":
        if (!richMenuVisible) return;
        event.preventDefault();
        moveActive(PREVIOUS_OPTION);
        break;
      case "Home":
        if (!richMenuVisible) return;
        event.preventDefault();
        setActiveEdge("first");
        break;
      case "End":
        if (!richMenuVisible) return;
        event.preventDefault();
        setActiveEdge("last");
        break;
      case "Enter": {
        const selected = $highlightedId
          ? getOptionElements().find((option) => option.id === $highlightedId)
          : null;
        if (richMenuVisible && selected) {
          event.preventDefault();
          selected.click();
        } else {
          cancelSearch();
          onsubmit?.(new CustomEvent("submit", { detail: { value } }));
        }
        break;
      }
      case "Escape":
        if (richMenuVisible) {
          menuDismissed = true;
          highlightedId.set(null);
        } else if (value === "") {
          collapse();
          close("escape-key");
        } else {
          cancelSearch();
          value = "";
        }
        break;
    }
  }
  function keyboard(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    onkeydown?.(event);
    if (isCompositionKey(event)) return;
    if (richMenu) {
      handleRichKeydown(event);
      return;
    }
    switch (event.key) {
      case "Enter":
        event.preventDefault();
        selectResult();
        break;
      case "ArrowDown":
        event.preventDefault();
        selectedResultIndex = moveSearchIndex(
          selectedResultIndex,
          NEXT_OPTION,
          results.length,
        );
        break;
      case "ArrowUp":
        event.preventDefault();
        selectedResultIndex = moveSearchIndex(
          selectedResultIndex,
          PREVIOUS_OPTION,
          results.length,
        );
        break;
      case "Escape":
        if (value === "") {
          collapse();
          close("escape-key");
        }
        cancelSearch();
        value = "";
        selectedResultIndex = 0;
        break;
    }
  }
  $effect(() => {
    if (ref) {
      if (active) ref.focus();
      else ref.blur();
    }
  });
  $effect(() => {
    if (active !== previousActive) {
      previousActive = active;
      if (active) onactive?.(new CustomEvent("active", { detail: null }));
      else oninactive?.(new CustomEvent("inactive", { detail: null }));
    }
  });
  function outside(event: Event) {
    if (active && isOutsideClick(event, refSearch)) {
      active = false;
      highlightedId.set(null);
      menuDismissed = false;
      close("outside-click");
    }
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  bind:this={refSearch}
  use:dismiss={{ enabled: active, type: "mouseup", handler: outside }}
  role="search"
  data-header-search-size={size}
  data-active={active || undefined}
  class={[
    "cf-header-search relative flex inline-full block-size-lg text-text-primary ms-03 [transition:max-width_var(--cds-header-search-duration)_var(--cds-header-search-easing),background_var(--cds-header-search-duration)_var(--cds-header-search-easing)] motion-reduce:transition-none",
    active
      ? "bg-layer max-inline-(--cds-header-search-max-width) mobile:in-[.cf-ui-header]:ms-0 mobile:in-[.cf-ui-header]:max-inline-full outline-2 outline-solid outline-focus -outline-offset-2"
      : "bg-background min-inline-size-lg max-inline-size-lg shrink-0",
  ]}
>
  <label for={inputId} id={labelId} class="sr-only">{labelText}</label>
  <div
    class="flex min-inline-0 grow border-be border-border-subtle"
    aria-owns={active ? menuId : undefined}
    aria-haspopup="menu"
  >
    <button
      type="button"
      bind:this={openButton}
      aria-label={labelText}
      aria-expanded={active}
      tabindex={active ? -1 : 0}
      class={[buttonClass, active && "pointer-events-none border-0"]}
      onclick={() => (active = true)}><Icon size={20} /></button
    >
    <HeaderIconTooltip
      anchor={active ? null : openButton}
      label={labelText}
      align="end"
    />
    <input
      bind:this={ref}
      type="text"
      autocomplete="off"
      {placeholder}
      tabindex={active ? 0 : -1}
      {...rest}
      id={inputId}
      role={richMenu ? "combobox" : undefined}
      aria-autocomplete="list"
      aria-controls={active ? menuId : undefined}
      aria-expanded={richMenu ? richMenuVisible : undefined}
      aria-activedescendant={active
        ? richMenu
          ? ($highlightedId ?? undefined)
          : selectedId
        : undefined}
      bind:value
      class={[
        "cf-header-search-input type-body-compact-02 inline-full block-size-lg min-inline-0 border-0 p-0 outline-none bg-transparent text-text-primary caret-text-primary [transition:opacity_var(--cds-header-search-duration)_var(--cds-header-search-easing)] motion-reduce:transition-none",
        !active && "opacity-0 pointer-events-none",
        className,
      ]}
      oninput={(event) => {
        oninput?.(event);
        if (richMenu) {
          menuDismissed = false;
          highlightedId.set(null);
        }
        search(value);
      }}
      onfocus={(event) => {
        onfocus?.(event);
        if (skipSelectOnFocus) {
          skipSelectOnFocus = false;
          return;
        }
        if (selectTextOnFocus) void tick().then(() => ref?.select());
      }}
      onkeydown={keyboard}
    />
    {#if active}<button
        type="button"
        bind:this={closeButton}
        aria-label={closeButtonLabelText}
        tabindex="0"
        class={buttonClass}
        onclick={() => {
          reset();
          onclear?.(new CustomEvent("clear", { detail: null }));
        }}><Close size={20} /></button
      >
      <HeaderIconTooltip
        anchor={closeButton}
        label={closeButtonLabelText}
        align="end"
      />
    {/if}
  </div>
  {#if richMenu && active}
    <div
      bind:this={menuRef}
      id={menuId}
      role="listbox"
      tabindex="-1"
      aria-label={labelText}
      aria-busy={loading || undefined}
      hidden={!richMenuVisible}
      class="cf-header-search-menu-rich absolute z-10000 inset-bs-size-lg inset-s-0 inset-e-0 max-block-(--cds-header-search-menu-max-height) overflow-y-auto bg-layer border border-border-subtle border-bs-0 py-03 shadow-(--cds-header-search-menu-shadow) hidden:hidden"
      onmousedown={() => {
        skipSelectOnFocus = true;
        ref?.focus();
      }}
    >
      {#if loading}{#if loadingChildren}{@render loadingChildren()}{:else}{#each skeletonWidths as width, index (index)}<div
              class="cf-search-menu-item type-body-compact-01 relative flex items-center min-block-size-md pe-05 ps-size-lg pointer-events-none cursor-default in-data-[header-search-size=sm]:min-block-size-sm in-data-[header-search-size=lg]:min-block-size-md in-data-[header-search-size=xl]:min-block-size-lg [&_.cf-skeleton-text]:m-0"
            >
              <SkeletonText {width} />
            </div>{/each}{/if}
      {:else}{@render menu?.()}{#if showNoResults}<div
            class="type-body-compact-01 text-text-secondary py-05 ps-size-lg"
          >
            {@render noResults?.()}
          </div>{/if}{/if}
    </div>
  {:else if active && results.length > 0}
    <ul
      aria-labelledby={labelId}
      role="menu"
      id={menuId}
      class="cf-header-search-results absolute z-10000 bg-layer border border-border-subtle border-bs-0 py-05 px-0 m-0 list-none inset-bs-size-lg inset-s-0 inset-e-0 shadow-(--cds-header-search-menu-shadow)"
    >
      {#each results as result, index (result.id ?? index)}<li role="none">
          <a
            tabindex="-1"
            id={`${id}-menuitem-${result.id ?? index}`}
            role="menuitem"
            {...resultLinkAttributes(result)}
            class={[
              "cf-header-search-result type-header-search-result block overflow-hidden no-underline whitespace-nowrap text-ellipsis cursor-pointer py-(--cds-header-search-result-padding-block) px-05 [transition:background-color_var(--cds-header-search-result-duration)_var(--cds-header-search-result-easing),color_var(--cds-header-search-result-duration)_var(--cds-header-search-result-easing)] motion-reduce:transition-none hover:bg-layer-hover hover:text-text-primary",
              selectedId === `${id}-menuitem-${result.id ?? index}`
                ? "bg-layer-hover text-text-primary"
                : "text-text-secondary",
            ]}
            onclick={async (event) => {
              event.preventDefault();
              selectedResultIndex = index;
              await tick();
              selectResult();
            }}
            >{#if children}{@render children({
                result,
                index,
                selected: selectedResultIndex === index,
              })}{:else}{result.text}{#if result.description}<span
                  class="type-header-search-description lowercase text-text-secondary"
                  >– {result.description}</span
                >{/if}{/if}</a
          >
        </li>{/each}
    </ul>
  {/if}
</div>
