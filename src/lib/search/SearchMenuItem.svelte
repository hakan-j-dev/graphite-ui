<script lang="ts" module>
  export type {
    SearchMenuItemProps,
    SearchMenuItemSlotProps,
    SearchMenuSelectDetail,
  } from "./search-menu.js";
</script>

<script lang="ts">
  import { getContext, onMount, untrack } from "svelte";
  import { readable } from "svelte/store";
  import { highlightSegments } from "./search-menu-fuzzy.js";
  import {
    scrollSearchOption,
    type SearchMenuItemProps,
    type CarbonSearchMenuContext,
    type CarbonSearchMenuGroupContext,
  } from "./search-menu.js";
  let {
    text,
    value,
    href,
    icon: Icon,
    iconRight: IconRight,
    disabled = false,
    persistent = false,
    filter,
    id,
    children,
    onselect,
    onclick,
    onmousedown,
    onmouseenter,
    onmouseleave,
    class: className,
    ...rest
  }: SearchMenuItemProps = $props();
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const menu = getContext<CarbonSearchMenuContext | undefined>(
    "carbon:SearchMenu",
  );
  const group = getContext<CarbonSearchMenuGroupContext | undefined>(
    "carbon:SearchMenuGroup",
  );
  if (!menu)
    throw new Error("SearchMenuItem must be used within a SearchMenu.");
  const { query, shouldFilter, match, highlightedId } = menu;
  const groupFilter = group?.filter ?? readable(undefined);
  let ref: HTMLElement | null = $state(null);
  let registered = false;
  const effectiveFilter = $derived(filter ?? $groupFilter ?? $shouldFilter);
  const matchResult = $derived.by(() => {
    const result = text ? $match(text, $query) : { matched: true, indices: [] };
    return {
      matched: Boolean(result?.matched),
      indices: result?.indices ?? [],
    };
  });
  const isFilterable = $derived(
    Boolean(text) && effectiveFilter && !persistent,
  );
  const shouldRender = $derived(
    !text || persistent || !effectiveFilter || matchResult.matched,
  );
  const highlighted = $derived($highlightedId === fieldId);
  const segments = $derived(
    text ? highlightSegments(text, matchResult.indices) : [],
  );
  function updateRegistration(
    render: boolean,
    filterable: boolean | undefined,
    inDividerGroup: boolean,
  ) {
    if (render) {
      registered = true;
      menu!.registerItem(fieldId, filterable, inDividerGroup);
      group?.registerItem(fieldId);
    } else if (registered) {
      registered = false;
      menu!.unregisterItem(fieldId);
      group?.unregisterItem(fieldId);
    }
  }
  $effect(() => {
    const render = shouldRender,
      filterable = isFilterable,
      inDivider = group?.divider ?? false;
    untrack(() => updateRegistration(render, filterable, inDivider));
  });
  onMount(() => () => updateRegistration(false, false, false));
  $effect(() => {
    if (shouldRender && highlighted && ref && !ref.matches(":hover"))
      scrollSearchOption(ref);
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<svelte:element
  this={href ? "a" : "div"}
  bind:this={ref}
  id={fieldId}
  href={href || undefined}
  hidden={shouldRender ? undefined : true}
  role="option"
  tabindex="-1"
  aria-selected={highlighted}
  aria-disabled={disabled || undefined}
  data-search-menu-filterable={isFilterable || undefined}
  {...rest}
  class={[
    "cf-search-menu-item type-body-compact-01 relative flex items-center min-block-size-md pe-05 in-[.cf-header-search]:ps-size-lg no-underline hidden:hidden in-data-[header-search-size=sm]:min-block-size-sm in-data-[header-search-size=lg]:min-block-size-md in-data-[header-search-size=xl]:min-block-size-lg",
    highlighted && "bg-layer-hover",
    disabled
      ? "text-text-disabled cursor-not-allowed hover:bg-transparent [&_.cf-search-menu-highlight]:text-text-disabled"
      : "text-text-secondary cursor-pointer hover:bg-layer-hover [&_.cf-search-menu-highlight]:text-text-primary",
    className,
  ]}
  onclick={(
    event: MouseEvent & { currentTarget: EventTarget & HTMLElement },
  ) => {
    onclick?.(event);
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const detail = {
      value: value ?? text ?? "",
      item: { text, value: value ?? text, href },
      event,
    };
    onselect?.(new CustomEvent("select", { detail }));
    menu.selectItem(detail);
  }}
  onmousedown={(
    event: MouseEvent & { currentTarget: EventTarget & HTMLElement },
  ) => {
    event.preventDefault();
    onmousedown?.(event);
  }}
  onmouseenter={(
    event: MouseEvent & { currentTarget: EventTarget & HTMLElement },
  ) => {
    onmouseenter?.(event);
    if (!disabled && shouldRender) menu.setActiveId(fieldId);
  }}
  onmouseleave={(
    event: MouseEvent & { currentTarget: EventTarget & HTMLElement },
  ) => {
    onmouseleave?.(event);
    if ($highlightedId === fieldId) menu.setActiveId(null);
  }}
>
  {#if Icon}<span
      class="absolute inset-bs-1/2 inset-s-05 -translate-y-1/2 flex items-center [&_svg]:fill-current"
      ><Icon /></span
    >{/if}
  <span
    class="cf-search-menu-item-label flex-auto overflow-hidden whitespace-nowrap text-ellipsis"
    >{#if children}{@render children({
        query: $query,
        matched: matchResult.matched,
        indices: matchResult.indices,
        segments,
      })}{:else}{#each segments as segment, index (index)}{#if segment.match}<strong
            class="cf-search-menu-highlight type-search-menu-highlight"
            >{segment.text}</strong
          >{:else}{segment.text}{/if}{/each}{/if}</span
  >
  {#if IconRight}<span
      class="absolute inset-bs-1/2 inset-e-05 -translate-y-1/2 flex items-center [&_svg]:fill-current"
      ><IconRight /></span
    >{/if}
</svelte:element>
