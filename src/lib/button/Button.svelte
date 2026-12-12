<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type {
    HTMLAttributes,
    HTMLButtonAttributes,
    HTMLAnchorAttributes,
  } from "svelte/elements";
  import type { ControlLayout } from "../internal/control-layout.js";
  import type { ButtonKind, ButtonSize } from "./button.js";
  import type {
    FloatingDirection,
    FloatingAlignment,
  } from "../portal/floating-position.js";
  export type { ButtonKind, ButtonSize } from "./button.js";
  const ICON_TOOLTIP_DELAY_MS = 100;
  type NativeAttributes = HTMLAttributes<HTMLElement> &
    Pick<
      HTMLButtonAttributes,
      | "form"
      | "formaction"
      | "formmethod"
      | "formenctype"
      | "formtarget"
      | "formnovalidate"
      | "name"
      | "value"
    > &
    Pick<
      HTMLAnchorAttributes,
      "target" | "rel" | "download" | "hreflang" | "referrerpolicy"
    >;
  export type ButtonIconProps = {
    class: string;
    style?: string;
    "aria-hidden": "true";
  };
  export type ButtonNativeProps = Omit<
    NativeAttributes,
    "children" | "tabindex"
  > & {
    type?: HTMLButtonAttributes["type"];
    tabindex?: number | null;
    disabled?: boolean;
    href?: string;
  };
  export type ButtonProps = Omit<NativeAttributes, "children" | "tabindex"> & {
    kind?: ButtonKind;
    size?: ButtonSize;
    expressive?: boolean;
    isSelected?: boolean;
    fullWidth?: boolean;
    icon?: Component<ButtonIconProps>;
    iconChildren?: Snippet<[ButtonIconProps]>;
    iconDescription?: string;
    tooltipAlignment?: FloatingAlignment;
    tooltipPosition?: FloatingDirection;
    hideTooltip?: boolean;
    as?: boolean;
    skeleton?: boolean;
    disabled?: boolean;
    href?: string;
    tabindex?: number | string | null;
    type?: HTMLButtonAttributes["type"];
    ref?: HTMLButtonElement | HTMLAnchorElement | null;
    portalTooltip?: boolean;
    loading?: boolean;
    loadingDescription?: string;
    badge?: Snippet;
    children?: Snippet<[{ props: ButtonNativeProps }]>;
    // 이미 사용하는 화면의 배치 문맥과 명시적 IconButton 조합을 유지한다.
    layout?: ControlLayout;
    hasIconOnly?: boolean;
    tooltipHighContrast?: boolean;
    tooltipDropShadow?: boolean;
  };
</script>

<script lang="ts">
  import { getContext, onDestroy } from "svelte";
  import { readable } from "svelte/store";
  import { motion, resolveDuration } from "@carbon/motion";
  import Loading from "../loading/Loading.svelte";
  import ButtonSkeleton from "./ButtonSkeleton.svelte";
  import PortalTooltip from "../tooltip/PortalTooltip.svelte";
  import IconButtonTooltip, {
    type TooltipTriggerHandlers,
  } from "../tooltip/IconButtonTooltip.svelte";
  import {
    buttonClasses,
    buttonIconClasses,
    type ActionSetContext,
  } from "./button.js";
  import {
    activeButtonTooltip,
    createTooltipHandoff,
    dismissTooltipOnEscape,
    iconTooltipPortalGaps,
    tooltipFade,
  } from "../tooltip/tooltip.js";
  import { observeModalClose } from "../portal/portal.js";
  import {
    textInputTooltipBodyClasses,
    textInputTooltipCaretClasses,
  } from "../text-input/text-input-tooltip.js";
  import { isInButtonGroup } from "../internal/control-layout.js";

  let {
    kind = "primary",
    size,
    expressive = false,
    isSelected = false,
    fullWidth = false,
    icon: Icon,
    iconChildren,
    iconDescription,
    tooltipAlignment = "center",
    tooltipPosition = "bottom",
    hideTooltip = false,
    as = false,
    skeleton = false,
    disabled = false,
    href,
    tabindex = "0",
    type = "button",
    ref = $bindable(null),
    portalTooltip,
    loading = false,
    loadingDescription,
    badge,
    children,
    layout,
    hasIconOnly = false,
    tooltipHighContrast = true,
    tooltipDropShadow = false,
    class: className,
    style,
    onclick,
    onfocus,
    onblur,
    onmouseenter,
    onmouseleave,
    onmousedown,
    onmousemove,
    ontouchstart,
    onkeydown,
    ...rest
  }: ButtonProps = $props();
  const insideModal = getContext("carbon:Modal");
  const actionSetSize =
    getContext<ActionSetContext | undefined>("carbon:ActionSet")?.size ??
    readable<ButtonSize | undefined>(undefined);
  const grouped = isInButtonGroup();
  const iconOnly = $derived(
    hasIconOnly || (!!(Icon || iconChildren) && !children),
  );
  const effectiveSize = $derived(
    badge ? "lg" : (size ?? $actionSetSize ?? "default"),
  );
  const unavailable = $derived(disabled || loading);
  const ghost = $derived(kind === "ghost" || kind === "danger-ghost");
  const textOnlyGhost = $derived(ghost && !iconOnly && !Icon && !iconChildren);
  const hasTooltipContent = $derived(iconOnly && !!iconDescription && !loading);
  const usePortal = $derived(
    !hasIconOnly &&
      hasTooltipContent &&
      !hideTooltip &&
      (portalTooltip ?? !!insideModal),
  );
  const hasInlineTooltip = $derived(
    !hasIconOnly && hasTooltipContent && !hideTooltip && !usePortal,
  );
  const identity = {};
  const handoff = createTooltipHandoff({
    activeTooltip: activeButtonTooltip,
    getId: () => identity,
  });
  let hovered = $state(false);
  let focused = $state(false);
  const hiddenByOther = $derived(
    $activeButtonTooltip !== null && $activeButtonTooltip !== identity,
  );
  const inlineOpen = $derived(
    hasInlineTooltip && !disabled && !hiddenByOther && (hovered || focused),
  );
  const portalOpen = $derived(
    usePortal &&
      !disabled &&
      (hovered || focused) &&
      $activeButtonTooltip === identity,
  );
  const gaps = $derived(
    iconTooltipPortalGaps(tooltipPosition, tooltipAlignment),
  );
  const motionStyle =
    "--button-transition-duration:" +
    resolveDuration("fast-01") +
    ";--button-transition-easing:" +
    motion("entrance", "productive") +
    ";";
  const classes = $derived([
    buttonClasses({
      kind,
      size: effectiveSize,
      expressive,
      iconOnly,
      selected: isSelected,
      fullWidth: fullWidth || (!iconOnly && (layout === "block" || grouped)),
    }),
    className,
  ]);
  const iconProps = $derived<ButtonIconProps>({
    class: buttonIconClasses(kind, iconOnly, effectiveSize)
      .flat()
      .filter(Boolean)
      .join(" "),
    style: iconOnly ? "margin-inline-start:0" : undefined,
    "aria-hidden": "true",
  });
  const buttonProps = $derived<ButtonNativeProps>({
    type: href && !disabled ? undefined : type,
    tabindex: tabindex == null ? undefined : Number(tabindex),
    disabled: disabled || undefined,
    href: href && !disabled ? href : undefined,
    rel:
      href && !disabled && rest.target === "_blank"
        ? "noopener noreferrer"
        : undefined,
    "aria-pressed":
      iconOnly && kind === "ghost" && !href ? isSelected : undefined,
    "aria-busy": loading || undefined,
    "aria-disabled": loading || undefined,
    ...rest,
    class: classes,
    style: motionStyle + (style ?? ""),
    "data-carbon-button": "",
    "data-button-kind": kind,
    "data-button-ghost": ghost,
    "data-button-disabled": unavailable,
    "data-size": effectiveSize,
    "data-icon-only": iconOnly || undefined,
    "data-has-icon": !!(Icon || iconChildren || loading) || undefined,
    "data-expressive": expressive,
    "data-control-layout": iconOnly
      ? "fixed"
      : grouped
        ? "group"
        : (layout ?? (fullWidth ? "block" : "inline")),
  });

  function dismiss() {
    handoff.cancel();
    hovered = false;
    focused = false;
    handoff.release();
  }
  function enter() {
    if (usePortal) {
      if (disabled) return;
      handoff.scheduleEnter(() => {
        hovered = true;
      });
    } else {
      hovered = true;
      if (hasInlineTooltip) handoff.claim();
    }
  }
  function leave() {
    if (usePortal)
      handoff.scheduleLeave(() => {
        hovered = false;
        if (!focused) handoff.release();
      });
    else {
      hovered = false;
      handoff.release();
    }
  }
  function focus() {
    if (usePortal && disabled) return;
    focused = true;
    if (usePortal) handoff.claim();
  }
  function blur() {
    focused = false;
    if (usePortal && !hovered) handoff.release();
  }
  function click(
    event: MouseEvent & {
      currentTarget: EventTarget & (HTMLButtonElement | HTMLAnchorElement);
    },
  ) {
    if (loading) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    onclick?.(event);
  }
  $effect(() => {
    if (usePortal && ref) return observeModalClose(ref, dismiss);
  });
  $effect(() => {
    if (portalOpen || inlineOpen) return dismissTooltipOnEscape(dismiss);
  });
  onDestroy(dismiss);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#snippet content()}
  {#if iconOnly && iconDescription && !loading && !hasIconOnly}
    {#if hasInlineTooltip}
      <span
        data-button-tooltip
        class={[
          textInputTooltipBodyClasses(
            tooltipPosition,
            tooltipAlignment,
            inlineOpen,
          ),
          "pointer-events-none",
        ]}
        use:tooltipFade={inlineOpen}>{iconDescription}</span
      >
      {#if inlineOpen}<span
          aria-hidden="true"
          class={textInputTooltipCaretClasses(tooltipPosition)}
        ></span>{/if}
    {:else}<span class="sr-only pointer-events-none">{iconDescription}</span
      >{/if}
  {/if}
  {#if textOnlyGhost}
    <!-- 로딩 중에도 라벨의 너비와 접근 가능한 이름을 유지한다. -->
    <span class:opacity-0={loading}
      >{@render children?.({ props: buttonProps })}</span
    >
  {:else}
    {@render children?.({ props: buttonProps })}
  {/if}
  {#if loading}
    <Loading
      small
      withOverlay={false}
      description={loadingDescription}
      class={[
        "shrink-0 [&.cf-loading]:inline-(--button-icon-size) [&.cf-loading]:block-(--button-icon-size) [&_.cf-loading__stroke]:stroke-current",
        iconOnly
          ? "static ms-0"
          : textOnlyGhost
            ? "absolute inset-s-1/2 inset-bs-1/2 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2"
            : ghost
              ? "static ms-03"
              : "absolute inset-e-05",
        iconOnly &&
          kind === "ghost" &&
          "[&_.cf-loading__stroke]:stroke-icon-primary in-[:disabled,[data-button-disabled=true]]:[&_.cf-loading__stroke]:stroke-icon-on-color-disabled",
      ]}
    />
  {:else if iconChildren}{@render iconChildren(iconProps)}
  {:else if Icon}<Icon {...iconProps} />
  {/if}
{/snippet}

{#snippet control(trigger?: TooltipTriggerHandlers)}
  {#if href && !disabled}
    <a
      {...buttonProps}
      bind:this={ref}
      aria-label={iconOnly
        ? (iconDescription ?? rest["aria-label"])
        : rest["aria-label"]}
      aria-labelledby={rest["aria-labelledby"] ?? trigger?.["aria-labelledby"]}
      onclick={(event) => {
        trigger?.onclick();
        click(event);
      }}
      onfocus={(event) => {
        onfocus?.(event);
        if (trigger) trigger.onfocus();
        else focus();
      }}
      onblur={(event) => {
        onblur?.(event);
        if (trigger) trigger.onblur();
        else blur();
      }}
      onmouseenter={(event) => {
        onmouseenter?.(event);
        if (trigger) trigger.onmouseenter();
        else enter();
      }}
      onmouseleave={(event) => {
        onmouseleave?.(event);
        if (trigger) trigger.onmouseleave();
        else leave();
      }}
      onmousedown={(event) => {
        trigger?.onmousedown();
        onmousedown?.(event);
      }}
      onmousemove={(event) => {
        trigger?.onmousemove(event);
        onmousemove?.(event);
      }}
      ontouchstart={(event) => {
        trigger?.ontouchstart();
        ontouchstart?.(event);
      }}
      onkeydown={(event) => {
        onkeydown?.(event);
        if (!event.cancelBubble) trigger?.onkeydown(event);
      }}>{@render content()}</a
    >
  {:else}
    <button
      {...buttonProps}
      bind:this={ref}
      aria-label={iconOnly
        ? (iconDescription ?? rest["aria-label"])
        : rest["aria-label"]}
      aria-labelledby={rest["aria-labelledby"] ?? trigger?.["aria-labelledby"]}
      onclick={(event) => {
        trigger?.onclick();
        click(event);
      }}
      onfocus={(event) => {
        onfocus?.(event);
        if (trigger) trigger.onfocus();
        else focus();
      }}
      onblur={(event) => {
        onblur?.(event);
        if (trigger) trigger.onblur();
        else blur();
      }}
      onmouseenter={(event) => {
        onmouseenter?.(event);
        if (trigger) trigger.onmouseenter();
        else enter();
      }}
      onmouseleave={(event) => {
        onmouseleave?.(event);
        if (trigger) trigger.onmouseleave();
        else leave();
      }}
      onmousedown={(event) => {
        trigger?.onmousedown();
        onmousedown?.(event);
      }}
      onmousemove={(event) => {
        trigger?.onmousemove(event);
        onmousemove?.(event);
      }}
      ontouchstart={(event) => {
        trigger?.ontouchstart();
        ontouchstart?.(event);
      }}
      onkeydown={(event) => {
        onkeydown?.(event);
        if (!event.cancelBubble) trigger?.onkeydown(event);
      }}>{@render content()}</button
    >
  {/if}
{/snippet}

{#snippet standard()}
  {#if hasIconOnly && !hideTooltip}
    <IconButtonTooltip
      label={iconDescription ?? rest["aria-label"] ?? ""}
      position={tooltipPosition}
      alignment={tooltipAlignment}
      enterDelayMs={ICON_TOOLTIP_DELAY_MS}
      leaveDelayMs={ICON_TOOLTIP_DELAY_MS}
      closeOnActivation
      highContrast={tooltipHighContrast}
      dropShadow={tooltipDropShadow}
      disabled={unavailable}
    >
      {#snippet children(trigger)}{@render control(trigger)}{/snippet}
    </IconButtonTooltip>
  {:else}{@render control()}{/if}
{/snippet}

{#if skeleton}
  <ButtonSkeleton
    {href}
    {size}
    {...rest}
    {onclick}
    {onfocus}
    {onblur}
    {onmouseenter}
    {onmouseleave}
    class={className}
    style={iconOnly ? "width:var(--cds-size-lg)" : style}
  />
{:else if as}{@render children?.({ props: buttonProps })}
{:else if badge}<div
    class="relative inline-flex **:data-badge-indicator:pointer-events-none"
    data-button-badge-wrapper
  >
    {@render standard()}{@render badge()}
  </div>
{:else}{@render standard()}{/if}
{#if usePortal && !skeleton && !as}
  <PortalTooltip
    anchor={ref}
    direction={tooltipPosition}
    open={portalOpen}
    onmouseenter={() => {
      handoff.cancel();
      hovered = true;
    }}
    onmouseleave={leave}
    text={iconDescription}
    tooltipType="icon"
    intrinsicAlign={tooltipAlignment}
    {...gaps}
  />
{/if}
