<script lang="ts">
  import { getContext, setContext, type Snippet } from "svelte";
  import {
    pageHeaderGrid,
    type PageHeaderContext,
    type PageHeaderProps,
  } from "./page-header.js";
  let {
    ref = $bindable<HTMLDivElement | null>(null),
    grid = false,
    fill = "background",
    containerTabs = false,
    children,
  }: {
    ref?: HTMLDivElement | null;
    grid?: PageHeaderProps["grid"];
    fill?: PageHeaderProps["fill"];
    containerTabs?: boolean;
    children?: Snippet;
  } = $props();
  const tabs = getContext<PageHeaderContext | undefined>(
    "carbon:PageHeader",
  )?.getTabs();
  if (tabs) setContext("carbon:Tabs", tabs);
  // 본문 안에 새로 놓은 Tabs는 바깥 헤더에 다시 등록하지 않는다.
  setContext("carbon:PageHeader", undefined);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  bind:this={ref}
  class={[
    "cf-page-header-body",
    grid && pageHeaderGrid,
    grid && (grid === "full-width" ? "max-w-full" : "max-w-grid"),
    grid &&
      !containerTabs &&
      "[&>.cf-tab-content]:ps-0 [&>.cf-tab-content]:pe-0",
    containerTabs && !grid && "ps-05 pe-05",
    containerTabs &&
      (fill === "background"
        ? "[&>.cf-tab-content]:bg-layer-01"
        : "[&>.cf-tab-content]:bg-background"),
  ]}
>
  {@render children?.()}
</div>
