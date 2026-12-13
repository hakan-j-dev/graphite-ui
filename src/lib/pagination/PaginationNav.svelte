<script lang="ts" module>
  export type { PaginationNavProps } from "./pagination.js";
</script>

<script lang="ts">
  import Button from "../button/Button.svelte";
  import CaretLeft from "carbon-icons-svelte/lib/CaretLeft.svelte";
  import CaretRight from "carbon-icons-svelte/lib/CaretRight.svelte";
  import PaginationItem from "./PaginationItem.svelte";
  import PaginationOverflow from "./PaginationOverflow.svelte";
  import {
    FIRST_PAGE,
    PAGE_INDEX_OFFSET,
    MINIMUM_NAV_ITEMS,
    getPaginationNavWindow,
    edgeTooltipPosition,
    paginationButtonSizes,
    paginationSizeValues,
    paginationMotion,
    type PaginationNavProps,
  } from "./pagination.js";
  let {
    page = $bindable(FIRST_PAGE),
    total = 10,
    shown = 10,
    loop = false,
    forwardText = "Next page",
    backwardText = "Previous page",
    tooltipPosition = "bottom",
    size = "md",
    onchange,
    onnextclick,
    onpreviousclick,
    class: className,
    style,
    ...rest
  }: PaginationNavProps = $props();
  const window = $derived(getPaginationNavWindow(page, total, shown));
  function selectPage(next: number) {
    page = next;
    onchange?.(new CustomEvent("change", { detail: { page } }));
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<nav
  aria-label="pagination"
  {...rest}
  data-pagination-nav-size={size}
  class={["cf-pagination-nav type-pagination-nav-root", className]}
  style={(style ?? "") +
    ";" +
    paginationMotion +
    ";--pagination-control-size:" +
    paginationSizeValues[size]}
>
  <ul
    class="cf-pagination-nav-list flex items-center list-none m-0 p-0"
    data-control-layout="inline"
  >
    <li class="cf-pagination-nav-list-item p-0">
      <Button
        kind="ghost"
        size={paginationButtonSizes[size]}
        layout="inline"
        tooltipAlignment="center"
        tooltipPosition={edgeTooltipPosition(tooltipPosition, "start")}
        iconDescription={backwardText}
        disabled={!loop && page === FIRST_PAGE}
        icon={CaretLeft}
        class="cf-pagination-nav-direction rtl:[&_svg]:rotate-180 disabled:[&_svg]:fill-icon-disabled"
        onclick={() => {
          if (page <= FIRST_PAGE) {
            if (loop) page = total;
          } else page--;
          onpreviousclick?.(
            new CustomEvent("click:button--previous", { detail: { page } }),
          );
          onchange?.(new CustomEvent("change", { detail: { page } }));
        }}
      />
    </li>
    {#if window.fit > MINIMUM_NAV_ITEMS || (window.fit <= MINIMUM_NAV_ITEMS && page <= FIRST_PAGE)}
      <PaginationItem
        page={FIRST_PAGE}
        active={page === FIRST_PAGE}
        onclick={() => selectPage(FIRST_PAGE)}
        >{page === FIRST_PAGE ? "Active, Page" : "Page"}</PaginationItem
      >
    {/if}
    <PaginationOverflow
      fromIndex={window.startOffset}
      count={window.front}
      onselect={(event) => selectPage(event.detail.index)}
    />
    {#each window.items as item (item)}
      <PaginationItem
        page={item + PAGE_INDEX_OFFSET}
        active={page === item + PAGE_INDEX_OFFSET}
        onclick={() => selectPage(item + PAGE_INDEX_OFFSET)}
        >{page === item + PAGE_INDEX_OFFSET
          ? "Active, Page"
          : "Page"}</PaginationItem
      >
    {/each}
    <PaginationOverflow
      fromIndex={total - window.back - PAGE_INDEX_OFFSET}
      count={window.back}
      onselect={(event) => selectPage(event.detail.index)}
    />
    {#if total > FIRST_PAGE}<PaginationItem
        page={total}
        active={page === total}
        onclick={() => selectPage(total)}
        >{page === total ? "Active, Page" : "Page"}</PaginationItem
      >{/if}
    <li class="cf-pagination-nav-list-item p-0">
      <Button
        kind="ghost"
        size={paginationButtonSizes[size]}
        layout="inline"
        tooltipAlignment="center"
        tooltipPosition={edgeTooltipPosition(tooltipPosition, "end")}
        iconDescription={forwardText}
        disabled={!loop && page === total}
        icon={CaretRight}
        class="cf-pagination-nav-direction rtl:[&_svg]:rotate-180 disabled:[&_svg]:fill-icon-disabled"
        onclick={() => {
          if (page >= total) {
            if (loop) page = FIRST_PAGE;
          } else page++;
          onnextclick?.(
            new CustomEvent("click:button--next", { detail: { page } }),
          );
          onchange?.(new CustomEvent("change", { detail: { page } }));
        }}
      />
    </li>
  </ul>
  <div
    aria-live="polite"
    aria-atomic="true"
    class="cf-pagination-nav-accessibility-label sr-only"
  >
    Page {page} of {total}
  </div>
</nav>
