<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import {
    paginationNavPageClasses,
    paginationNavUnderlineClasses,
    paginationNavActiveClasses,
  } from "./pagination.js";
  let {
    page = 1,
    active = false,
    children,
    onclick,
  }: {
    page?: number;
    active?: boolean;
    children?: Snippet;
    onclick?: HTMLButtonAttributes["onclick"];
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<li class="cf-pagination-nav-list-item p-0">
  <button
    type="button"
    data-page={page}
    aria-current={active ? "page" : undefined}
    class={[
      paginationNavPageClasses,
      paginationNavUnderlineClasses,
      active && paginationNavActiveClasses,
    ]}
    {onclick}
  >
    <span class="sr-only">{@render children?.()}</span>
    {page}
  </button>
</li>
