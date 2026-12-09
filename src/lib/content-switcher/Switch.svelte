<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  export type SwitchProps = Omit<HTMLButtonAttributes, "children" | "id"> & {
    text?: string;
    icon?: Component;
    selected?: boolean;
    disabled?: boolean;
    tooltipAlignment?: "start" | "center" | "end";
    id?: string;
    ref?: HTMLButtonElement | null;
    children?: Snippet<[{ selected: boolean }]>;
  };
  const lowTabClasses =
    "cf-content-switcher__tab type-body-compact-01 relative inline-flex min-inline-0 inline-full items-center overflow-hidden box-border m-0 border-0 [background:transparent] text-center no-underline whitespace-nowrap outline-none cursor-pointer first:rounded-s-04 last:rounded-e-04 first:[box-shadow:inset_1px_0_0_0_var(--cds-border-strong)] last:[box-shadow:inset_-1px_0_0_0_var(--cds-border-strong)] before:absolute before:inset-s-0 before:z-2 before:block before:block-05 before:inline-px before:content-[''] first:before:[background:transparent] after:absolute after:inset-bs-0 after:inset-s-0 after:block after:block-full after:inline-full after:rounded-04 after:bg-content-switcher-selected after:origin-bottom after:content-[''] focus:border-0 focus:before:[background:transparent] focus:after:[box-shadow:inset_0_0_0_2px_var(--cds-focus),inset_0_0_0_3px_var(--cds-focus-inset)] focus:[&+button]:before:[background:transparent] active:z-3 active:bg-content-switcher-background-hover [@media(any-hover:hover)]:hover:z-3 [@media(any-hover:hover)]:enabled:hover:bg-content-switcher-background-hover [@media(any-hover:hover)]:hover:before:[background:transparent] [@media(any-hover:hover)]:hover:[&+button]:before:[background:transparent] disabled:cursor-not-allowed disabled:border-border-disabled disabled:text-text-disabled disabled:before:bg-border-disabled disabled:after:hidden disabled:[box-shadow:none] [@media(any-hover:hover)]:disabled:hover:before:bg-border-disabled [@media(any-hover:hover)]:[&:not([aria-selected=true]):disabled:hover+button:disabled]:before:bg-border-disabled forced-colors:focus:[outline:2px_solid_Highlight]";
  const lowSelectedClasses =
    "z-3 text-text-primary active:text-text-primary before:[background:transparent] after:scale-y-100 [&+button]:before:[background:transparent] [@media(any-hover:hover)]:enabled:hover:[background:transparent] [@media(any-hover:hover)]:enabled:hover:text-text-primary disabled:rounded-04 disabled:bg-content-switcher-selected disabled:before:hidden disabled:[&+button]:before:[background:transparent] [@media(any-hover:hover)]:disabled:hover:[&+button]:before:[background:transparent] type-heading-compact-01 after:[box-shadow:inset_0_0_0_1px_var(--cds-border-inverse)] focus:after:[box-shadow:inset_0_0_0_2px_var(--cds-focus)] disabled:border disabled:border-border-disabled disabled:before:bg-transparent";
  const lowUnselectedClasses =
    "border-bs border-be border-border-strong text-text-secondary active:text-text-primary before:bg-border-strong after:scale-y-0 focus:before:inset-0 focus:before:rounded-04 focus:before:block-full focus:before:inline-full focus:before:[box-shadow:inset_0_0_0_2px_var(--cds-focus)] focus:after:scale-y-100 focus:after:[box-shadow:inset_0_0_0_2px_var(--cds-focus)] focus:before:bg-transparent focus:after:bg-content-switcher-background [@media(any-hover:hover)]:enabled:hover:text-text-primary [@media(any-hover:hover)]:enabled:focus:hover:after:rounded-00 [@media(any-hover:hover)]:enabled:focus:hover:after:bg-content-switcher-background-hover [@media(any-hover:hover)]:enabled:focus:hover:after:border-bs [@media(any-hover:hover)]:enabled:focus:hover:after:border-be [@media(any-hover:hover)]:enabled:focus:hover:after:border-border-strong [@media(any-hover:hover)]:enabled:focus:hover:after:[box-shadow:none]";
  const lowAdjoiningUnselectedClasses =
    "[@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:after:bg-content-switcher-background [@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:after:scale-y-100";
</script>

<script lang="ts">
  import { getContext, onMount, untrack } from "svelte";
  import { get } from "svelte/store";
  import PortalTooltip from "../tooltip/PortalTooltip.svelte";
  import { createTooltipHandoff } from "../tooltip/tooltip.js";
  import {
    contentSwitcherContext,
    type CarbonContentSwitcherContext,
  } from "./content-switcher.js";
  const uniqueId = $props.id();
  const TOOLTIP_TOP_GAP = 1;
  let {
    text = "Provide text",
    icon: Icon,
    selected = $bindable(false),
    disabled = false,
    tooltipAlignment = "center",
    id = `switch-${uniqueId}`,
    ref = $bindable<HTMLButtonElement | null>(null),
    children,
    onclick,
    onmouseenter,
    onmouseleave,
    onfocus,
    onblur,
    class: className,
    ...rest
  }: SwitchProps = $props();
  const context = getContext<CarbonContentSwitcherContext>(
    contentSwitcherContext,
  );
  const { currentId, activeTooltip, tabStopId, pairs } = context;
  let previousSelected = untrack(() => selected);
  let registeredId = untrack(() => id);
  untrack(() =>
    context.add({ id, text, selected, icon: Icon !== undefined, disabled }),
  );
  $effect(() => {
    const data = {
      id,
      text,
      selected: untrack(() => selected),
      icon: Icon !== undefined,
      disabled,
    };
    untrack(() => {
      if (registeredId !== data.id) context.remove(registeredId);
      registeredId = data.id;
      context.add(data);
    });
  });
  $effect(() => {
    if (selected !== previousSelected) {
      previousSelected = selected;
      if (selected) untrack(() => context.update(id));
      else if (get(currentId) === id) selected = previousSelected = true;
    }
  });
  const unsubscribe = currentId.subscribe((value) => {
    selected = previousSelected = value === untrack(() => id);
  });
  let hovered = $state(false);
  let focused = $state(false);
  const handoff = createTooltipHandoff({ activeTooltip, getId: () => id });
  const tooltipOpen = $derived(
    Icon !== undefined &&
      !disabled &&
      (hovered || focused) &&
      $activeTooltip === id,
  );
  onMount(() => () => {
    context.remove(registeredId);
    unsubscribe();
    handoff.cancel();
    handoff.release();
  });
  // 선택과 포커스에서는 원본처럼 테두리 폭을 0으로 만들어 배경이 전체 높이를 채운다.
  const tabClasses =
    "cf-content-switcher__tab type-body-compact-01 relative inline-flex min-inline-0 inline-full items-center overflow-hidden box-border m-0 border-0 [background:transparent] text-center no-underline whitespace-nowrap outline-none cursor-pointer first:rounded-s-04 last:rounded-e-04 first:[box-shadow:inset_1px_0_0_0_var(--cds-border-inverse)] last:[box-shadow:inset_-1px_0_0_0_var(--cds-border-inverse)] before:absolute before:inset-s-0 before:z-2 before:block before:block-05 before:inline-px before:content-[''] first:before:[background:transparent] after:absolute after:inset-bs-0 after:inset-s-0 after:block after:block-full after:inline-full after:rounded-04 after:bg-layer-selected-inverse after:origin-bottom after:content-[''] focus:border-0 focus:before:[background:transparent] focus:after:[box-shadow:inset_0_0_0_2px_var(--cds-focus),inset_0_0_0_3px_var(--cds-focus-inset)] focus:[&+button]:before:[background:transparent] active:z-3 active:bg-layer-hover [@media(any-hover:hover)]:hover:z-3 [@media(any-hover:hover)]:enabled:hover:bg-layer-hover [@media(any-hover:hover)]:hover:before:[background:transparent] [@media(any-hover:hover)]:hover:[&+button]:before:[background:transparent] disabled:cursor-not-allowed disabled:border-border-disabled disabled:text-text-disabled disabled:before:bg-border-disabled disabled:after:hidden disabled:[box-shadow:none] [@media(any-hover:hover)]:disabled:hover:before:bg-border-disabled [@media(any-hover:hover)]:[&:not([aria-selected=true]):disabled:hover+button:disabled]:before:bg-border-disabled forced-colors:focus:[outline:2px_solid_Highlight]";
  const selectedClasses =
    "z-3 text-text-inverse active:text-text-inverse before:[background:transparent] after:scale-y-100 [&+button]:before:[background:transparent] [@media(any-hover:hover)]:enabled:hover:[background:transparent] [@media(any-hover:hover)]:enabled:hover:text-text-inverse disabled:rounded-04 disabled:bg-button-disabled disabled:before:hidden disabled:[&+button]:before:[background:transparent] [@media(any-hover:hover)]:disabled:hover:[&+button]:before:[background:transparent]";
  const unselectedClasses =
    "border-bs border-be border-border-inverse text-text-secondary active:text-text-primary before:bg-border-subtle after:scale-y-0 focus:before:inset-0 focus:before:rounded-04 focus:before:block-full focus:before:inline-full focus:before:[box-shadow:inset_0_0_0_2px_var(--cds-focus)] focus:after:scale-y-100 focus:after:bg-focus-inset [@media(any-hover:hover)]:enabled:hover:text-text-primary [@media(any-hover:hover)]:enabled:focus:hover:after:rounded-00 [@media(any-hover:hover)]:enabled:focus:hover:after:bg-layer-hover [@media(any-hover:hover)]:enabled:focus:hover:after:border-bs [@media(any-hover:hover)]:enabled:focus:hover:after:border-be [@media(any-hover:hover)]:enabled:focus:hover:after:border-border-inverse [@media(any-hover:hover)]:enabled:focus:hover:after:[box-shadow:none]";
  // 이웃 호버가 둥근 선택/포커스 영역 아래의 구분선을 끊지 않도록 원본 관계 선택자를 유지한다.
  const adjoiningClasses =
    "[@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:before:z-0 [@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:before:rounded-00 [@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:before:block-full [@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:before:inline-full [@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:before:border-bs [@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:before:border-be [@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:before:border-border-inverse [@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:before:[box-shadow:inset_0_0_0_1px_var(--cds-layer-hover)]";
  const adjoiningUnselectedClasses =
    "[@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:after:bg-focus-inset [@media(any-hover:hover)]:[:focus:has(+button[aria-selected=false]:hover),button[aria-selected=false]:hover+button:focus,button:hover+button[aria-selected=true],[aria-selected=true]:has(+button:hover)]:after:scale-y-100";
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<button
  bind:this={ref}
  type="button"
  role="tab"
  tabindex={$tabStopId === id ? 0 : -1}
  aria-selected={selected}
  aria-label={Icon !== undefined ? text : undefined}
  aria-controls={$pairs.panelBySwitch[id]}
  {disabled}
  {id}
  {...rest}
  class={[
    context.lowContrast ? lowTabClasses : tabClasses,
    selected
      ? context.lowContrast
        ? lowSelectedClasses
        : selectedClasses
      : context.lowContrast
        ? lowUnselectedClasses
        : unselectedClasses,
    adjoiningClasses,
    !selected &&
      (context.lowContrast
        ? lowAdjoiningUnselectedClasses
        : adjoiningUnselectedClasses),
    !context.iconOnly && "justify-center px-05 py-03",
    context.iconOnly && [
      "flex-none items-center justify-center p-0 [&_svg]:relative [&_svg]:z-1 [&_svg]:shrink-0",
      context.size === "xl"
        ? "[&_svg]:inline-icon-02 [&_svg]:block-icon-02"
        : "[&_svg]:inline-05 [&_svg]:block-05",
      disabled
        ? "[&_svg]:fill-icon-disabled"
        : selected
          ? context.lowContrast
            ? "[&_svg]:fill-icon-primary"
            : "[&_svg]:fill-icon-inverse"
          : context.lowContrast
            ? "[&_svg]:fill-icon-secondary hover:[&_svg]:fill-icon-primary"
            : "[&_svg]:fill-icon-primary",
      context.size === "sm"
        ? "inline-size-sm"
        : context.size === "xl"
          ? "inline-size-lg"
          : "inline-size-md",
    ],
    className,
  ]}
  onclick={(event) => {
    onclick?.(event);
    if (!disabled) context.update(id);
  }}
  onmouseenter={(event) => {
    onmouseenter?.(event);
    if (Icon !== undefined)
      handoff.scheduleEnter(() => {
        hovered = true;
      });
  }}
  onmouseleave={(event) => {
    onmouseleave?.(event);
    if (Icon !== undefined)
      handoff.scheduleLeave(() => {
        hovered = false;
        if (!focused) handoff.release();
      });
  }}
  onfocus={(event) => {
    onfocus?.(event);
    if (Icon !== undefined) {
      focused = true;
      handoff.claim();
    }
  }}
  onblur={(event) => {
    onblur?.(event);
    if (Icon !== undefined) {
      focused = false;
      if (!hovered) handoff.release();
    }
  }}
>
  {#if Icon !== undefined}
    {#if children}{@render children({ selected })}{:else}<Icon />{/if}
  {:else}
    <span
      class="relative z-1 min-inline-0 max-inline-full overflow-hidden text-ellipsis whitespace-nowrap"
      title={text}
    >
      {#if children}{@render children({ selected })}{:else}{text}{/if}
    </span>
  {/if}
</button>
{#if Icon !== undefined}<PortalTooltip
    anchor={ref}
    direction="top"
    open={tooltipOpen}
    {text}
    tooltipType="icon"
    gapTop={TOOLTIP_TOP_GAP}
    intrinsicAlign={tooltipAlignment}
  />{/if}
