<script lang="ts">
  import OverflowMenuHorizontal from "carbon-icons-svelte/lib/OverflowMenuHorizontal.svelte";
  import PaginationItem from "./PaginationItem.svelte";
  import {
    FIRST_PAGE,
    PAGE_INDEX_OFFSET,
    paginationNavPageClasses,
    paginationNavUnderlineClasses,
  } from "./pagination.js";
  let {
    fromIndex = 0,
    count = 0,
    onselect,
  }: {
    fromIndex?: number;
    count?: number;
    onselect?: (event: CustomEvent<{ index: number }>) => void;
  } = $props();
  let value = $state("");
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#if count > FIRST_PAGE}
  <li class="cf-pagination-nav-list-item p-0">
    <div class="cf-pagination-nav-select relative">
      <select
        aria-label="Select Page number"
        {value}
        class={[
          paginationNavPageClasses,
          "cf-pagination-nav-page-select max-block-(--pagination-control-size) indent-[calc(50%-var(--cds-pagination-nav-select-text-indent-offset))] [&:focus_option]:bg-layer [&:focus_option]:text-text-primary",
        ]}
        onkeydown={(event) => {
          if (
            event.defaultPrevented ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey ||
            !["ArrowUp", "ArrowDown"].includes(event.key)
          )
            return;
          const select = event.currentTarget;
          if (!select.showPicker) return;
          try {
            select.showPicker();
            event.preventDefault();
          } catch (error) {
            // 사용자 활성화가 없거나 다른 출처의 프레임이면 기본 선택 동작을 유지한다.
            if (!(error instanceof DOMException)) throw error;
          }
        }}
        onchange={(event) => {
          value = "";
          onselect?.(
            new CustomEvent("select", {
              detail: { index: Number(event.currentTarget.value) },
            }),
          );
        }}
      >
        <option value="" hidden></option>
        {#each Array.from({ length: count }, (_, index) => fromIndex + index + PAGE_INDEX_OFFSET) as option (option)}
          <option value={option} data-page={option}>{option}</option>
        {/each}
      </select>
      <div
        class={[
          "cf-pagination-nav-select-icon-wrapper pointer-events-none absolute inset-bs-0 block-full inline-full",
          paginationNavUnderlineClasses,
        ]}
      >
        <OverflowMenuHorizontal
          size={16}
          class="cf-pagination-nav-select-icon absolute inset-bs-[calc(50%-var(--cds-spacing-05)/4)] inset-s-[calc(50%-var(--cds-spacing-05)/2)] pointer-events-none fill-current rtl:rotate-180"
        />
      </div>
    </div>
  </li>
{:else if count === FIRST_PAGE}
  <PaginationItem
    page={fromIndex + PAGE_INDEX_OFFSET}
    onclick={() =>
      onselect?.(
        new CustomEvent("select", {
          detail: { index: fromIndex + PAGE_INDEX_OFFSET },
        }),
      )}>Page</PaginationItem
  >
{/if}
