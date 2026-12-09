<script lang="ts" module>
  export type {
    PaginationProps,
    PaginationChange,
    PaginationState,
    PaginationPageSelect,
  } from "./pagination.js";
</script>

<script lang="ts">
  import { tick, untrack } from "svelte";
  import Button from "../button/Button.svelte";
  import Select from "../select/Select.svelte";
  import SelectItem from "../select/SelectItem.svelte";
  import CaretLeft from "carbon-icons-svelte/lib/CaretLeft.svelte";
  import CaretRight from "carbon-icons-svelte/lib/CaretRight.svelte";
  import {
    FIRST_PAGE,
    DEFAULT_PAGE_SIZE,
    DEFAULT_PAGE_SIZES,
    getWindowedPages,
    getFilteredPageSizes,
    defaultItemText,
    defaultItemRangeText,
    defaultPageText,
    defaultPageRangeText,
    defaultPageSelectLabelText,
    paginationButtonSizes,
    paginationSelectSizes,
    paginationSizeValues,
    paginationMotion,
    paginationSelectClasses,
    paginationFieldClasses,
    paginationButtonClasses,
    type PaginationProps,
  } from "./pagination.js";

  const generatedId = $props.id();
  let {
    page = $bindable(FIRST_PAGE),
    totalItems = 0,
    pageWindow = 1000,
    disabled = false,
    forwardText = "Next page",
    forwardTextTooltipPosition = "top",
    backwardText = "Previous page",
    backwardTextTooltipPosition = "top",
    itemsPerPageText = "Items per page:",
    itemText = defaultItemText,
    itemRangeText = defaultItemRangeText,
    pageInputDisabled = false,
    pageSizeInputDisabled = false,
    simple = false,
    pageSize = $bindable(DEFAULT_PAGE_SIZE),
    pageSizes = DEFAULT_PAGE_SIZES,
    dynamicPageSizes = false,
    pagesUnknown = false,
    forwardButtonDisabled,
    backButtonDisabled,
    pageText = defaultPageText,
    pageRangeText = defaultPageRangeText,
    pageSelectLabelText = defaultPageSelectLabelText,
    id = generatedId,
    size = "md",
    pageSelect,
    onchange,
    onupdate,
    onnextclick,
    onpreviousclick,
    class: className,
    style,
    ...rest
  }: PaginationProps = $props();
  let previousPage = untrack(() => page),
    previousSize = untrack(() => pageSize);
  let previousSizesKey: string | undefined;
  let backRef = $state<HTMLButtonElement | HTMLAnchorElement | null>(null);
  let forwardRef = $state<HTMLButtonElement | HTMLAnchorElement | null>(null);
  const effectivePageSizes = $derived(
    dynamicPageSizes ? getFilteredPageSizes(pageSizes, totalItems) : pageSizes,
  );
  const totalPages = $derived(
    Math.max(Math.ceil(totalItems / pageSize), FIRST_PAGE),
  );
  const selectItems = $derived(getWindowedPages(page, totalPages, pageWindow));
  const backDisabled = $derived(
    backButtonDisabled ?? (disabled || page === FIRST_PAGE),
  );
  const forwardDisabled = $derived(
    forwardButtonDisabled ??
      (disabled || (!pagesUnknown && page === totalPages)),
  );
  const itemsCountText = $derived(
    pagesUnknown
      ? itemText(pageSize * (page - FIRST_PAGE) + FIRST_PAGE, page * pageSize)
      : itemRangeText(
          Math.min(pageSize * (page - FIRST_PAGE) + FIRST_PAGE, totalItems),
          Math.min(page * pageSize, totalItems),
          totalItems,
        ),
  );
  // 서버 렌더에서도 고정 원본의 초기 상한 보정을 반영한다.
  untrack(() => {
    if (!pagesUnknown && page > totalPages) page = totalPages;
  });
  $effect.pre(() => {
    const key = effectivePageSizes.join(",");
    if (
      previousSizesKey !== undefined &&
      key !== previousSizesKey &&
      effectivePageSizes.length &&
      !effectivePageSizes.includes(pageSize)
    ) {
      pageSize = effectivePageSizes[0];
      page = FIRST_PAGE;
    }
    previousSizesKey = key;
    if (!pagesUnknown && page > totalPages) page = totalPages;
  });
  $effect(() => {
    const nextPage = page,
      nextSize = pageSize;
    untrack(() => {
      if (previousPage !== nextPage || previousSize !== nextSize) {
        onupdate?.(
          new CustomEvent("update", {
            detail: { pageSize: nextSize, page: nextPage },
          }),
        );
        previousPage = nextPage;
        previousSize = nextSize;
      }
    });
  });
  async function refocusIfDisabled(
    clicked: HTMLButtonElement | HTMLAnchorElement | null,
    other: HTMLButtonElement | HTMLAnchorElement | null,
  ) {
    const focused = document.activeElement === clicked;
    await tick();
    if (
      focused &&
      clicked instanceof HTMLButtonElement &&
      clicked.disabled &&
      other
    )
      other.focus();
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {id}
  {...rest}
  data-pagination-size={size}
  class={[
    "cf-pagination type-body-compact-01 box-border flex flex-row items-center justify-between min-block-(--pagination-control-size) bg-layer text-text-primary border-bs border-border-subtle inline-[calc(100%-var(--cds-pagination-inline-size-adjustment))] mobile:overflow-x-auto md:overflow-visible [.cf-data-table-container+&]:border-bs-0",
    simple &&
      "cf-pagination-simple [&]:bg-transparent [&]:border-bs-0 [&]:justify-end [&]:inline-auto",
    className,
  ]}
  style={(style ?? "") +
    ";" +
    paginationMotion +
    ";--pagination-control-size:" +
    paginationSizeValues[size]}
>
  {#if !simple}<div
      class="cf-pagination-left flex items-center block-full pe-05 md:px-05"
    >
      {#if !pageSizeInputDisabled}
        <label
          id={"pagination-" + id + "-sizes-label"}
          for={"pagination-" + id + "-sizes"}
          class="cf-pagination-text me-(--cds-pagination-text-inline-offset) whitespace-nowrap mobile:hidden"
          >{itemsPerPageText}</label
        >
        <div class="mobile:hidden">
          <div data-form-spacing="fluid" class={paginationFieldClasses}>
            <Select
              id={"pagination-" + id + "-sizes"}
              class={[
                paginationSelectClasses,
                "[&.cf-pagination-select]:border-e [&.cf-pagination-select]:border-border-subtle",
              ]}
              size={paginationSelectSizes[size]}
              hideLabel
              noLabel
              inline
              disabled={pageSizeInputDisabled || disabled}
              selected={pageSize}
              onupdate={(event) => {
                const nextSize = Number(event.detail);
                if (!nextSize) return;
                const firstIndex = (page - FIRST_PAGE) * pageSize;
                const nextPage = pagesUnknown
                  ? page
                  : Math.floor(firstIndex / nextSize) + FIRST_PAGE;
                pageSize = nextSize;
                page = nextPage;
                onchange?.(
                  new CustomEvent("change", {
                    detail: { pageSize: nextSize, page: nextPage },
                  }),
                );
              }}
              >{#each effectivePageSizes as option (option)}<SelectItem
                  value={option}
                  text={option.toString()}
                />{/each}</Select
            >
          </div>
        </div>
      {/if}
      <span
        class={[
          "cf-pagination-items-count whitespace-nowrap",
          !pageSizeInputDisabled &&
            "cf-pagination-text ms-05 me-(--cds-pagination-text-inline-offset) text-text-secondary",
        ]}>{itemsCountText}</span
      >
    </div>{/if}
  <div
    class={[
      "cf-pagination-right flex items-center block-full",
      !simple && "md:border-s md:border-border-subtle",
    ]}
  >
    {#if simple}<span class="cf-pagination-text mx-05 whitespace-nowrap"
        >{pageText(page)}{#if !pagesUnknown}
          {pageRangeText(page, totalPages)}{/if}</span
      >
    {:else if !pageInputDisabled}
      {#if pageSelect}<div class="contents mobile:hidden">
          {@render pageSelect({
            currentPage: page,
            totalPages,
            currentPageSize: pageSize,
            selectLabelText: pageSelectLabelText(totalPages),
          })}
        </div>
      {:else}<div class="mobile:hidden">
          <div data-form-spacing="fluid" class={paginationFieldClasses}>
            <Select
              id={"pagination-" + id + "-pages"}
              class={paginationSelectClasses}
              size={paginationSelectSizes[size]}
              labelText={pageSelectLabelText(totalPages)}
              inline
              hideLabel
              disabled={pageInputDisabled || disabled}
              selected={page}
              onupdate={(event) => {
                const next = Number(event.detail);
                page = next;
                onchange?.(
                  new CustomEvent("change", { detail: { page: next } }),
                );
              }}
              >{#each selectItems as pageNumber (pageNumber)}<option
                  class="bg-layer-hover text-text-primary"
                  value={pageNumber}>{pageNumber}</option
                >{/each}</Select
            >
          </div>
        </div>{/if}
      <span
        class="cf-pagination-text ms-(--cds-pagination-text-inline-offset) me-05 whitespace-nowrap mobile:hidden"
        >{#if pagesUnknown}{pageText(page)}{:else}{pageRangeText(
            page,
            totalPages,
          )}{/if}</span
      >
    {/if}
    <div
      class="cf-pagination-controls flex items-center block-full"
      data-control-layout="inline"
    >
      <Button
        bind:ref={backRef}
        kind="ghost"
        size={paginationButtonSizes[size]}
        layout="inline"
        tooltipAlignment="center"
        tooltipPosition={backwardTextTooltipPosition}
        portalTooltip
        icon={CaretLeft}
        iconDescription={backwardText}
        disabled={backDisabled}
        class={paginationButtonClasses}
        onclick={() => {
          page--;
          onpreviousclick?.(
            new CustomEvent("click:button--previous", { detail: { page } }),
          );
          onchange?.(new CustomEvent("change", { detail: { page } }));
          void refocusIfDisabled(backRef, forwardRef);
        }}
      />
      <Button
        bind:ref={forwardRef}
        kind="ghost"
        size={paginationButtonSizes[size]}
        layout="inline"
        tooltipAlignment="end"
        tooltipPosition={forwardTextTooltipPosition}
        portalTooltip
        icon={CaretRight}
        iconDescription={forwardText}
        disabled={forwardDisabled}
        class={paginationButtonClasses}
        onclick={() => {
          page++;
          onnextclick?.(
            new CustomEvent("click:button--next", { detail: { page } }),
          );
          onchange?.(new CustomEvent("change", { detail: { page } }));
          void refocusIfDisabled(forwardRef, backRef);
        }}
      />
    </div>
  </div>
</div>
