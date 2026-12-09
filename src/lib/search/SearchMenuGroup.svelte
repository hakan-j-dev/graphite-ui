<script lang="ts" module>
  export type {
    SearchMenuGroupProps,
    CarbonSearchMenuGroupContext,
  } from "./search-menu.js";
</script>

<script lang="ts">
  import { getContext, setContext, untrack } from "svelte";
  import { writable } from "svelte/store";
  import { SvelteSet } from "svelte/reactivity";
  import type {
    CarbonSearchMenuContext,
    CarbonSearchMenuGroupContext,
    SearchMenuGroupProps,
  } from "./search-menu.js";
  let {
    label = "",
    filter,
    divider = false,
    children,
    action,
  }: SearchMenuGroupProps = $props();
  const { hasPrimaryItems } =
    getContext<CarbonSearchMenuContext | undefined>("carbon:SearchMenu") ?? {};
  if (!hasPrimaryItems)
    throw new Error("SearchMenuGroup must be used within a SearchMenu.");
  const sharedFilter = writable<boolean | undefined>(untrack(() => filter));
  $effect(() => sharedFilter.set(filter));
  const childIds = new SvelteSet<string>();
  const hasChildren = $derived(childIds.size > 0);
  const showHeader = $derived(hasChildren && (label || action));
  const showDivider = $derived(divider && hasChildren && $hasPrimaryItems);
  setContext<CarbonSearchMenuGroupContext>("carbon:SearchMenuGroup", {
    // 원본 문맥의 divider는 초기 값을 사용하고 filter만 store로 갱신한다.
    divider: untrack(() => divider),
    filter: sharedFilter,
    registerItem: (id) => {
      childIds.add(id);
    },
    unregisterItem: (id) => {
      childIds.delete(id);
    },
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  role="group"
  aria-label={label || undefined}
  data-search-menu-group
  class={[
    "cf-search-menu-group",
    !hasChildren && "hidden",
    showDivider && "border-bs border-border-subtle mt-03 pt-03",
  ]}
>
  {#if showHeader}<div
      class="cf-search-menu-group-header type-label-01 flex min-block-size-sm items-center justify-between pt-03 pb-02 pe-05 in-[.cf-header-search]:ps-size-lg in-data-[header-search-size=sm]:[.cf-search-menu-group:not(:first-child)_&]:mt-04 [.cf-search-menu-group:not(:first-child)_&]:mt-05"
    >
      {#if label}<span>{label}</span>{/if}{#if action}<span
          class="type-label-01 shrink-0 ms-05">{@render action()}</span
        >{/if}
    </div>{/if}
  {@render children?.()}
</div>
