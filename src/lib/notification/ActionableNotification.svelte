<script lang="ts" module>
  export type { ActionableNotificationProps } from "./actionable-notification.js";
</script>

<script lang="ts">
  import { tick } from "svelte";
  import Button from "../button/Button.svelte";
  import NotificationActionButton from "./NotificationActionButton.svelte";
  import NotificationButton from "./NotificationButton.svelte";
  import NotificationIcon from "./NotificationIcon.svelte";
  import { notificationColors } from "./notification.js";
  import {
    actionableBase,
    actionableTertiaryClass,
    actionableTertiaryInverseClass,
    type ActionableNotificationProps,
    type ActionableCloseEvent,
  } from "./actionable-notification.js";
  let {
    actionButtonLabel,
    "aria-label": ariaLabel,
    ariaLabel: deprecatedAriaLabel,
    caption = "",
    children,
    role = "alertdialog",
    onactionbuttonclick,
    onclose,
    onclosebuttonclick,
    inline = false,
    kind = "error",
    lowContrast = false,
    hideCloseButton = false,
    hasFocus = true,
    closeOnEscape = true,
    title = "",
    subtitle = "",
    subtitleChildren,
    statusIconDescription,
    open = $bindable(true),
    class: className,
    onkeydown,
    ...rest
  }: ActionableNotificationProps = $props();
  const FIRST_CONTROL_INDEX = 0;
  const generatedId = $props.id();
  const titleId = `${generatedId}-title`,
    subtitleId = `${generatedId}-subtitle`;
  let ref = $state<HTMLDivElement | null>(null);
  function close(event: ActionableCloseEvent) {
    onclosebuttonclick?.(event);
    if (onclose?.(event) !== false) open = false;
  }
  function controls() {
    return ref
      ? Array.from(
          ref.querySelectorAll<HTMLElement>(
            'a[href],button,input,select,textarea,[tabindex],[contenteditable="true"]',
          ),
        ).filter(
          (node) =>
            (node.tabIndex >= 0 ||
              (node.isContentEditable && !node.hasAttribute("tabindex"))) &&
            !node.matches(":disabled,[inert]") &&
            node.getClientRects().length > 0 &&
            getComputedStyle(node).visibility !== "hidden",
        )
      : [];
  }
  function keydown(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLDivElement },
  ) {
    onkeydown?.(event);
    if (event.defaultPrevented) return;
    if (
      event.key === "Escape" &&
      closeOnEscape &&
      ref?.contains(document.activeElement)
    ) {
      close(event);
      return;
    }
    if (event.key !== "Tab" || role !== "alertdialog") return;
    const elements = controls(),
      first = elements.at(FIRST_CONTROL_INDEX),
      last = elements.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
  $effect(() => {
    if (open && hasFocus && role === "alertdialog" && ref) {
      tick().then(() => {
        if (open && hasFocus && role === "alertdialog")
          ref
            ?.querySelector<HTMLButtonElement>("[data-actionable-action]")
            ?.focus();
      });
    }
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: references/carbon-reference/upstream/notification-react-1.118.0.tsx -->
{#if open}
  <div
    {...rest}
    bind:this={ref}
    {role}
    aria-labelledby={title ? titleId : subtitleId}
    data-inline={inline}
    data-kind={kind}
    class={[
      actionableBase,
      inline
        ? "cf-actionable-inline"
        : "cf-actionable-toast flex-wrap md:flex-wrap max-inline-[18rem] md:max-inline-[18rem] lg:max-inline-[18rem] max:max-inline-[18rem] [box-shadow:var(--cds-toast-notification-shadow)]",
      lowContrast
        ? [
            "cf-notification-low-contrast text-text-primary [&_a:focus]:outline-2 [&_a:focus]:outline-solid [&_a:focus]:outline-focus",
            inline &&
              "before:absolute before:inset-0 before:border-y before:border-e before:border-s-0 before:content-[''] before:opacity-40 before:pointer-events-none",
          ]
        : "text-text-inverse [&_a]:text-link-inverse [&_a:focus]:outline [&_a:focus]:outline-focus-inverse",
      notificationColors[kind][lowContrast ? "low" : "high"],
      hideCloseButton && "cf-notification-hide-close",
      className,
    ]}
    onkeydown={keydown}
  >
    <div class="contents">
      <div
        class={[
          "flex grow min-inline-0 ms-[calc(var(--cds-spacing-05)-3px)] me-09",
          inline && "md:me-[calc(var(--cds-spacing-05)-3px)]",
        ]}
      >
        <NotificationIcon
          {kind}
          notificationType={inline ? "inline" : "toast"}
          iconDescription={statusIconDescription || `${kind} icon`}
        />
        <div
          class={[
            "flex flex-wrap min-inline-0 pt-[calc(var(--cds-spacing-05)-1px)]",
            inline
              ? "pb-[calc(var(--cds-spacing-05)-1px)]"
              : "pb-[calc(var(--cds-spacing-06)-1px)]",
          ]}
        >
          <div
            class={[
              "type-body-compact-01 wrap-anywhere",
              inline ? "flex flex-wrap" : "block",
            ]}
          >
            {#if title}<div
                id={titleId}
                class={[
                  "type-heading-compact-01 wrap-anywhere",
                  inline && "me-02",
                ]}
              >
                {title}
              </div>{/if}
            {#if subtitle || subtitleChildren}<div
                id={subtitleId}
                class="type-body-compact-01 wrap-anywhere"
              >
                {#if subtitleChildren}{@render subtitleChildren()}{:else}{subtitle}{/if}
              </div>{/if}
            {#if caption}<div class="type-body-compact-01 pt-06">
                {caption}
              </div>{/if}
            {@render children?.()}
          </div>
        </div>
      </div>
      <div class="flex">
        {#if actionButtonLabel}
          {#if inline}<NotificationActionButton
              data-actionable-action
              onclick={onactionbuttonclick}
              >{actionButtonLabel}</NotificationActionButton
            >
          {:else}<Button
              layout="inline"
              kind="tertiary"
              size="small"
              data-actionable-action
              onclick={onactionbuttonclick}
              class={[
                actionableTertiaryClass,
                !lowContrast && actionableTertiaryInverseClass,
              ]}>{actionButtonLabel}</Button
            >{/if}
        {/if}
        {#if !hideCloseButton}<NotificationButton
            notificationType={inline ? "inline" : "toast"}
            iconDescription={deprecatedAriaLabel ||
              (ariaLabel ?? "close notification")}
            class={!inline
              ? "absolute inset-bs-0 inset-e-0 max-inline-09"
              : undefined}
            onclick={close}
          />{/if}
      </div>
    </div>
  </div>
{/if}
