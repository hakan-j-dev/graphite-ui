<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type TabProps = Omit<
    HTMLAttributes<HTMLLIElement>,
    "children" | "tabindex" | "id"
  > & {
    id?: string;
    label?: string;
    href?: string;
    disabled?: boolean;
    tabindex?: string | number;
    secondaryLabel?: string;
    icon?: Component<{ class?: string }>;
    ref?: HTMLAnchorElement | null;
    tooltipDirection?: "top" | "bottom";
    tooltipAlignment?: "start" | "center" | "end";
    secondaryChildren?: Snippet;
    children?: Snippet<[{ selected: boolean }]>;
  };
</script>

<script lang="ts">
  import { getContext, onDestroy, untrack } from "svelte";
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import PortalTooltip from "../tooltip/PortalTooltip.svelte";
  import { createTooltipHandoff } from "../tooltip/tooltip.js";
  import {
    tabsContext,
    tabsFocus,
    tabsMotion,
    tabsSizes,
    type TabsContext,
  } from "./tabs.js";
  const uniqueId = $props.id();
  let {
    label = "",
    href = "#",
    disabled = false,
    tabindex = "0",
    id = `tab-${uniqueId}`,
    secondaryLabel = "",
    icon: Icon,
    ref = $bindable<HTMLAnchorElement | null>(null),
    tooltipDirection = "bottom",
    tooltipAlignment = "center",
    children,
    secondaryChildren,
    onclick,
    onkeydown,
    class: className,
    ...rest
  }: TabProps = $props();
  const context = getContext<TabsContext>(tabsContext);
  const {
    selectedTab,
    activeTooltip,
    iconOnly,
    useAutoWidth,
    useFullWidth,
    useDismissible,
    hasSecondaryLabel,
    tabsById,
    contentByIndex,
    add,
    remove,
    update,
    dismiss,
  } = context;
  let hovered = $state(false);
  let focused = $state(false);
  const handoff = createTooltipHandoff({ activeTooltip, getId: () => id });
  const selected = $derived(!disabled && $selectedTab === id);
  const hasSelection = $derived($selectedTab !== undefined);
  const linkAttributes = $derived({ href, id });
  const isLink = $derived(Boolean(href && href !== "#"));
  const panelId = $derived($contentByIndex[$tabsById[id]?.index]);
  const contained = $derived(context.contained);
  const vertical = $derived(context.vertical);
  const size = $derived(context.size);
  const tooltipOpen = $derived(
    $iconOnly && !disabled && (hovered || focused) && $activeTooltip === id,
  );
  const registration = Symbol();
  function register() {
    add(
      {
        id,
        label,
        disabled,
        hasSecondaryLabel: Boolean(secondaryLabel || secondaryChildren),
      },
      registration,
    );
  }
  untrack(register);
  $effect.pre(register);
  onDestroy(() => {
    handoff.cancel();
    handoff.release();
    remove(id, registration);
  });
  function showTooltip() {
    handoff.scheduleEnter(() => {
      hovered = true;
    });
  }
  function hideTooltip() {
    handoff.scheduleLeave(() => {
      hovered = false;
      if (!focused) handoff.release();
    });
  }
  const itemClasses = $derived([
    "cf-tab group/tab relative m-0 flex border-0 p-0 [transition:background-color_var(--tabs-duration)_var(--tabs-easing)] motion-reduce:transition-none",
    $useFullWidth ? "min-inline-0 flex-1" : "flex-none",
    disabled ? "cursor-not-allowed" : "cursor-pointer",
    !contained && "[&+.cf-tab]:ms-(--cds-tabs-item-gap)",
    // 가로 탭의 구분선은 양쪽 모두 선택되지 않은 경계에만 둡니다.
    contained &&
      !selected &&
      (vertical
        ? "mobile:[&+.cf-tab:not([data-selected])]:shadow-[-1px_0_0_0_var(--cds-border-strong)] mobile:rtl:[&+.cf-tab:not([data-selected])]:shadow-[1px_0_0_0_var(--cds-border-strong)]"
        : "[&+.cf-tab:not([data-selected])]:shadow-[-1px_0_0_0_var(--cds-border-strong)] rtl:[&+.cf-tab:not([data-selected])]:shadow-[1px_0_0_0_var(--cds-border-strong)]"),
    contained &&
      !disabled &&
      (selected
        ? "bg-layer shadow-[inset_0_2px_0_0_var(--cds-border-interactive)]"
        : "bg-layer-accent hover:bg-layer-accent-hover"),
    contained && disabled && "bg-button-disabled",
    selected && !disabled && "forced-colors:bg-[SelectedItem]",
    size && !vertical && tabsSizes[size],
    $hasSecondaryLabel && size === undefined && "md:min-block-size-xl",
    vertical &&
      "md:inline-full md:flex-none md:border-be md:border-e md:border-border-subtle md:bg-layer md:last:border-be-0 md:[&+.cf-tab]:m-0",
    vertical &&
      (size === "sm"
        ? "block-size-sm"
        : size === "md"
          ? "block-size-md"
          : size === "lg"
            ? "block-size-lg"
            : "block-size-lg md:block-size-xl"),
    vertical &&
      (selected && !disabled
        ? "md:border-e-transparent md:shadow-[inset_3px_0_0_0_var(--cds-border-interactive)] md:rtl:shadow-[inset_-3px_0_0_0_var(--cds-border-interactive)]"
        : "md:shadow-[inset_3px_0_0_0_var(--cds-border-subtle)] md:rtl:shadow-[inset_-3px_0_0_0_var(--cds-border-subtle)]"),
    vertical &&
      !selected &&
      !disabled &&
      "md:hover:bg-layer-hover md:hover:shadow-[inset_3px_0_0_0_var(--cds-border-strong)] md:rtl:hover:shadow-[inset_-3px_0_0_0_var(--cds-border-strong)]",
    $useDismissible && [
      "items-center pe-03 focus-within:outline-2 focus-within:outline-solid focus-within:outline-focus focus-within:-outline-offset-2 [@media_screen_and_(prefers-contrast)]:focus-within:outline-dotted",
      !contained &&
        (disabled
          ? "border-be-2 border-border-disabled"
          : selected
            ? "border-be-2 border-border-interactive"
            : "border-be-2 border-border-subtle hover:border-border-strong"),
    ],
    className,
  ]);
  const iconDimensions = $derived(
    size === "sm"
      ? "inline-size-sm min-inline-size-sm block-size-sm"
      : size === "md"
        ? "inline-size-md min-inline-size-md block-size-md"
        : size === "xl"
          ? "inline-size-xl min-inline-size-xl block-size-xl"
          : size === "lg" || context.largeIcon || contained
            ? "inline-size-lg min-inline-size-lg block-size-lg"
            : "inline-size-md min-inline-size-md block-size-md",
  );
  const linkLayout = $derived(
    $iconOnly
      ? ["flex shrink-0 items-center justify-center p-0", iconDimensions]
      : vertical
        ? [
            "flex block-full border-0 py-03 md:inline-full md:py-04",
            $hasSecondaryLabel
              ? "flex-col items-start justify-center"
              : Icon
                ? "items-center md:items-start"
                : "items-center",
          ]
        : size
          ? [
              "flex block-full py-0",
              $hasSecondaryLabel
                ? "flex-col items-start justify-center"
                : "items-center",
            ]
          : $hasSecondaryLabel
            ? "flex block-full flex-col items-start justify-center py-03"
            : contained
              ? "flex block-size-lg items-center py-03"
              : [
                  "block-size-md pt-04 pb-03",
                  Icon || $useDismissible
                    ? "flex items-center"
                    : "inline-block",
                ],
  );
  const linkClasses = $derived([
    "cf-tab-link m-0 overflow-hidden border-0 bg-transparent text-start text-ellipsis whitespace-nowrap no-underline outline-2 outline-transparent -outline-offset-2",
    tabsMotion,
    selected && !disabled ? "type-heading-compact-01" : "type-body-compact-01",
    disabled
      ? [
          "pointer-events-none focus:outline-none active:outline-none forced-colors:text-[GrayText]",
          contained
            ? "text-text-on-color-disabled [&_svg]:fill-icon-on-color-disabled"
            : "text-text-disabled [&_svg]:fill-icon-disabled",
          vertical && "md:text-text-disabled md:[&_svg]:fill-icon-disabled",
        ]
      : [
          tabsFocus,
          "hover:text-text-primary hover:[&_svg]:fill-icon-primary",
          selected
            ? "text-text-primary [&_svg]:fill-icon-primary forced-colors:bg-[SelectedItem]"
            : "text-text-secondary [&_svg]:fill-icon-secondary",
        ],
    linkLayout,
    !$iconOnly && "px-05",
    !contained &&
      !$useDismissible &&
      (size
        ? disabled
          ? "shadow-[inset_0_-2px_0_0_var(--cds-border-disabled)]"
          : selected
            ? "shadow-[inset_0_-2px_0_0_var(--cds-border-interactive)]"
            : "shadow-[inset_0_-2px_0_0_var(--cds-border-subtle)] hover:shadow-[inset_0_-2px_0_0_var(--cds-border-strong)] focus:shadow-none active:shadow-none"
        : disabled
          ? "border-be-2 border-border-disabled"
          : selected
            ? "border-be-2 border-border-interactive"
            : "border-be-2 border-border-subtle hover:border-border-strong focus:border-transparent active:border-transparent"),
    !$iconOnly &&
      ($useFullWidth
        ? "inline-full"
        : $useAutoWidth
          ? "inline-auto"
          : "inline-auto"),
    $useDismissible && [
      "min-inline-0 focus:outline-none active:outline-none",
      contained ? "flex-auto pe-04" : "flex-initial inline-auto pe-03",
    ],
  ]);
  const labelClasses = $derived([
    "cf-tab-label after:invisible after:block after:block-0 after:overflow-hidden after:content-[attr(data-label)] after:type-heading-compact-01",
    ($useDismissible || $useFullWidth) &&
      "overflow-hidden text-ellipsis whitespace-nowrap",
    vertical &&
      "md:line-clamp-2 md:min-inline-0 md:flex-1 md:whitespace-normal",
    vertical && size === "sm" && "md:line-clamp-1",
  ]);
  const iconClasses = $derived([
    "cf-tab-icon flex shrink-0 items-center [&_svg]:inline-05 [&_svg]:block-05",
    vertical
      ? "order-first pe-03 md:block-lh"
      : contained
        ? "ms-auto ps-05"
        : "ps-03",
  ]);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<li
  role="presentation"
  {...rest}
  class={itemClasses}
  data-selected={selected || undefined}
  data-disabled={disabled || undefined}
  onclick={(event) => {
    onclick?.(event);
    if (disabled) {
      event.preventDefault();
      return;
    }
    if (!isLink) event.preventDefault();
    update(id);
  }}
  onkeydown={(event) => {
    onkeydown?.(event);
    if (disabled) return;
    if ($useDismissible && event.key === "Delete") void dismiss(id);
    else if (event.key === " ") {
      event.preventDefault();
      update(id);
    } else if (event.key === "Enter") {
      if (!isLink) event.preventDefault();
      update(id);
    }
  }}
>
  <a
    bind:this={ref}
    role="tab"
    tabindex={disabled || (hasSelection && !selected) ? -1 : Number(tabindex)}
    aria-selected={selected}
    aria-disabled={disabled}
    aria-controls={panelId}
    aria-label={$iconOnly ? label : undefined}
    {...linkAttributes}
    class={linkClasses}
    onmouseenter={$iconOnly ? showTooltip : undefined}
    onmouseleave={$iconOnly ? hideTooltip : undefined}
    onfocus={$iconOnly
      ? () => {
          focused = true;
          handoff.claim();
        }
      : undefined}
    onblur={$iconOnly
      ? () => {
          focused = false;
          if (!hovered) handoff.release();
        }
      : undefined}
  >
    {#if $iconOnly}
      <div
        class={[
          "cf-tab-icon-only flex items-center justify-center",
          context.largeIcon
            ? "[&_svg]:inline-icon-02 [&_svg]:block-icon-02"
            : "[&_svg]:inline-05 [&_svg]:block-05",
        ]}
      >
        {#if children}{@render children({ selected })}{:else if Icon}<Icon
          />{/if}
      </div>
      <span class="hidden">{label}</span>
    {:else if $hasSecondaryLabel}
      <div class="cf-tab-label-wrapper flex inline-full items-center">
        <span class={labelClasses} data-label={label || undefined}
          >{#if children}{@render children({
              selected,
            })}{:else}{label}{/if}</span
        >{#if Icon}<div class={iconClasses}><Icon /></div>{/if}
      </div>
      <div
        class="cf-tab-secondary min-block-05 type-label-01"
        title={secondaryLabel || undefined}
        aria-hidden={!secondaryLabel && !secondaryChildren ? true : undefined}
      >
        {#if secondaryChildren}{@render secondaryChildren()}{:else}{secondaryLabel}{/if}
      </div>
    {:else}
      {#if $useDismissible && Icon}<div
          class="cf-tab-icon-left flex shrink-0 items-center pe-03 [&_svg]:inline-05 [&_svg]:block-05"
        >
          <Icon />
        </div>{/if}
      <span class={labelClasses} data-label={label || undefined}
        >{#if children}{@render children({ selected })}{:else}{label}{/if}</span
      >
      {#if Icon && !$useDismissible}<div class={iconClasses}><Icon /></div>{/if}
    {/if}
  </a>
  {#if $useDismissible}
    <div
      class={[
        "cf-tab-close flex shrink-0 items-center",
        contained ? "ms-02" : "relative top-01",
      ]}
    >
      <button
        type="button"
        tabindex="-1"
        aria-label={label ? `Dismiss ${label}` : "Dismiss tab"}
        {disabled}
        class={[
          "cf-tab-close-button m-0 flex block-06 inline-06 items-center justify-center border-0 bg-transparent p-02 outline-none [&_svg]:inline-05 [&_svg]:block-05",
          disabled
            ? [
                "cursor-not-allowed",
                contained
                  ? "[&_svg]:fill-icon-on-color-disabled"
                  : "[&_svg]:fill-icon-disabled",
              ]
            : [
                "cursor-pointer [&_svg]:fill-icon-secondary hover:bg-layer-hover hover:[&_svg]:fill-icon-primary focus:[&_svg]:fill-icon-primary",
                tabsFocus,
              ],
        ]}
        onclick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (!disabled) void dismiss(id);
        }}><Close aria-hidden="true" /></button
      >
    </div>
  {/if}
  {#if $iconOnly}<PortalTooltip
      anchor={ref}
      direction={tooltipDirection}
      open={tooltipOpen}
      text={label}
      tooltipType="icon"
      intrinsicAlign={tooltipAlignment}
      gapTop={tooltipDirection === "top" ? 1 : 0}
      gapBottom={tooltipDirection === "bottom" ? 1 : 0}
    />{/if}
</li>
