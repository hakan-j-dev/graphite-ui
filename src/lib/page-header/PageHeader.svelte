<script lang="ts" module>
  export type { PageHeaderProps, PageHeaderContext } from "./page-header.js";
</script>

<script lang="ts">
  import { setContext } from "svelte";
  import Box from "../layout/Box.svelte";
  import Heading from "../layout/Heading.svelte";
  import Text from "../layout/Text.svelte";
  import PageHeaderBody from "./PageHeaderBody.svelte";
  import {
    pageHeaderGrid,
    type PageHeaderProps,
    type PageHeaderContext,
  } from "./page-header.js";
  import type { CarbonTabsContext } from "../tabs/tabs.js";
  let {
    title,
    eyebrow,
    eyebrowIcon: EyebrowIcon,
    subtitle,
    sticky = false,
    stickyOffset = 0,
    fill = "background",
    grid = false,
    size = "default",
    hideDivider = false,
    ref = $bindable<HTMLElement | null>(null),
    breadcrumb,
    breadcrumbEnd,
    titleStart,
    titleEnd,
    titleChildren,
    description,
    actions,
    meta,
    tabs,
    tabsEnd,
    children,
    class: className,
    ...attributes
  }: PageHeaderProps = $props();
  const headerAttributes = $derived.by(() => {
    const forwarded = { ...attributes };
    // 고정 선언의 Page 슬롯은 실제 템플릿에 출력 경로가 없어 네이티브 속성으로도 전달하지 않는다.
    delete forwarded.Page;
    return forwarded;
  });
  let tabsContext: CarbonTabsContext | undefined;
  let bodyRef = $state<HTMLDivElement | null>(null);
  let tabsType = $state<"default" | "container" | undefined>();
  const containerTabs = $derived(tabsType === "container");
  const descriptionHasPrevious = $derived(
    Boolean(
      eyebrow || title || titleChildren || titleStart || titleEnd || subtitle,
    ),
  );
  const context: PageHeaderContext = {
    registerTabs(context) {
      if (tabsContext) return undefined;
      tabsContext = context;
      return {
        getBody: () => bodyRef,
        setType: (type) => {
          tabsType = type;
        },
      };
    },
    getTabs: () => tabsContext,
  };
  setContext("carbon:PageHeader", context);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<Box
  {...headerAttributes}
  bind:ref
  tag="header"
  {fill}
  position={sticky ? "sticky" : undefined}
  top={sticky ? stickyOffset : undefined}
  class={[
    "cf-page-header z-2 py-(--ccs-page-header-padding-block)",
    size === "sm"
      ? "[--ccs-page-header-padding-block:var(--cds-page-header-small-padding-block)] [--ccs-page-header-row-gap:var(--cds-page-header-small-padding-block)]"
      : "[--ccs-page-header-padding-block:var(--cds-page-header-padding-block)] [--ccs-page-header-row-gap:var(--cds-page-header-padding-block)]",
    grid ? "ps-0 pe-0" : "ps-05 pe-05",
    !hideDivider && !containerTabs && "border-be border-border-subtle",
    fill !== "background" &&
      "[&_[data-contained=true]_.cf-tab[data-selected]:not([data-disabled])]:bg-background",
    className,
  ]}
>
  <div
    class={[
      "cf-page-header-content flex flex-col [&>*+*]:mbs-(--ccs-page-header-row-gap)",
      grid && pageHeaderGrid,
      grid && (grid === "full-width" ? "max-w-full" : "max-w-grid"),
    ]}
  >
    {#if breadcrumb || breadcrumbEnd}
      <div
        class="cf-page-header-breadcrumb-row flex items-center justify-between gap-05"
      >
        {@render breadcrumb?.()}
        {#if breadcrumbEnd}<div
            class="cf-page-header-breadcrumb-end ms-auto flex items-center"
          >
            {@render breadcrumbEnd()}
          </div>{/if}
      </div>
    {/if}
    <div
      class="cf-page-header-title-row flex flex-wrap items-start justify-between gap-05"
    >
      <div
        class={[
          "cf-page-header-title-group flex min-w-0 flex-col [&>*+*]:mbs-02",
          descriptionHasPrevious
            ? "[&>.cf-page-header-description]:mbs-04"
            : "[&>.cf-page-header-description]:mbs-03",
        ]}
      >
        {#if eyebrow}
          <Text
            tag="div"
            type="label-01"
            color="secondary"
            class="cf-page-header-eyebrow flex items-center gap-(--cds-page-header-eyebrow-gap) [&_svg]:h-05 [&_svg]:w-05 [&_svg]:shrink-0 [&_svg]:fill-current"
          >
            {#if EyebrowIcon}<EyebrowIcon />{/if}<span>{eyebrow}</span>
          </Text>
        {/if}
        {#if title || titleChildren || titleStart || titleEnd}
          <div
            class="cf-page-header-title-line flex flex-wrap items-center gap-03"
          >
            {#if titleStart}<div
                class="cf-page-header-title-start flex items-center gap-03"
              >
                {@render titleStart()}
              </div>{/if}
            {#if title || titleChildren}
              <Heading
                type={size === "sm"
                  ? "productive-heading-03"
                  : "productive-heading-04"}
                class="cf-page-header-title min-w-0"
              >
                {#if titleChildren}{@render titleChildren()}{:else}{title}{/if}
              </Heading>
            {/if}
            {#if titleEnd}<div
                class="cf-page-header-title-end flex items-center gap-03"
              >
                {@render titleEnd()}
              </div>{/if}
          </div>
        {/if}
        {#if subtitle}<Text
            type="body-short-01"
            color="secondary"
            class="cf-page-header-subtitle">{subtitle}</Text
          >{/if}
        {#if description}
          <Text
            tag="div"
            type="body-long-01"
            class="cf-page-header-description max-w-(--cds-page-header-description-max-inline-size)"
            >{@render description()}</Text
          >
        {/if}
      </div>
      {#if actions}
        <div
          class="cf-page-header-actions flex shrink-0 items-center [&_.cf-button-set_[data-carbon-button]]:flex-initial [&_.cf-button-set_[data-carbon-button]]:inline-auto"
        >
          {@render actions()}
        </div>
      {/if}
    </div>
    {#if meta}<div class="cf-page-header-meta">{@render meta()}</div>{/if}
    {#if tabs || tabsEnd}
      <div
        class={[
          "cf-page-header-tabs-row [&>.cf-tabs]:flex-auto [&>.cf-tabs]:min-w-0",
          tabsEnd && "flex items-center",
          !containerTabs && "-ms-05 -me-05",
          !hideDivider && !containerTabs
            ? "mbe-[calc(-1*var(--ccs-page-header-padding-block)-1px)]"
            : "-mbe-(--ccs-page-header-padding-block)",
        ]}
      >
        {@render tabs?.()}
        {#if tabsEnd}<div
            class={[
              "cf-page-header-tabs-end flex shrink-0 items-center gap-03",
              !containerTabs && "me-05",
            ]}
          >
            {@render tabsEnd()}
          </div>{/if}
      </div>
    {/if}
  </div>
</Box>
{#if children}<PageHeaderBody bind:ref={bodyRef} {grid} {fill} {containerTabs}
    >{@render children()}</PageHeaderBody
  >{/if}
