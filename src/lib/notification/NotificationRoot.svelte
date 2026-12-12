<script lang="ts">
  import { onDestroy, untrack } from "svelte";
  import NotificationIcon from "./NotificationIcon.svelte";
  import NotificationButton from "./NotificationButton.svelte";
  import { createNotificationTimeout } from "./notification-dismiss.js";
  import {
    notificationColors,
    type InlineNotificationProps,
    type ToastNotificationProps,
    type NotificationType,
  } from "./notification.js";
  let {
    notificationType = "inline",
    kind = "error",
    lowContrast = false,
    timeout = 0,
    pauseOnHover = false,
    pauseOnFocus,
    role = "alert",
    title = "",
    subtitle = "",
    caption = "",
    hideCloseButton = false,
    closeButtonDescription = "Close notification",
    open = $bindable(true),
    fullWidth = false,
    titleChildren,
    subtitleChildren,
    captionChildren,
    children,
    actions,
    onclose,
    onmouseenter,
    onmouseleave,
    onfocusin,
    onfocusout,
    class: className,
    style,
    ...rest
  }: InlineNotificationProps &
    ToastNotificationProps & { notificationType?: NotificationType } = $props();
  const dismiss = createNotificationTimeout();
  function close(fromTimeout = false) {
    dismiss.clear();
    const event = new CustomEvent("close", {
      detail: { timeout: fromTimeout },
      cancelable: true,
    });
    onclose?.(event);
    if (!event.defaultPrevented) open = false;
  }
  function resumeUnlessInside(
    event: MouseEvent | FocusEvent,
    enabled: boolean,
  ) {
    if (!enabled) return;
    const next = event.relatedTarget,
      current = event.currentTarget;
    if (!(current instanceof Node)) return;
    if (next instanceof Node && current.contains(next)) return;
    // 두 상태가 겹치면 마지막 일시 정지 사유가 사라질 때만 타이머를 재개한다.
    if (
      (pauseOnFocus ?? pauseOnHover) &&
      current.contains(document.activeElement)
    )
      return;
    if (
      event.type === "focusout" &&
      pauseOnHover &&
      current instanceof Element &&
      current.matches(":hover")
    )
      return;
    dismiss.resume();
  }
  $effect(() => {
    const active = open,
      duration = timeout;
    untrack(() => dismiss.sync(active, duration, () => close(true)));
    return dismiss.clear;
  });
  onDestroy(dismiss.clear);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#if open}
  <div
    {role}
    {...rest}
    data-kind={kind}
    data-low-contrast={lowContrast || undefined}
    data-notification-type={notificationType}
    class={[
      "cf-notification type-sans relative flex border-s-[3px] forced-colors:outline forced-colors:outline-current [&_a]:no-underline [&_a:hover]:underline",
      lowContrast
        ? "cf-notification-low-contrast text-text-primary [&_a:focus]:outline-2 [&_a:focus]:outline-solid [&_a:focus]:outline-focus"
        : "text-text-inverse [&_a]:text-link-inverse [&_a:focus]:outline [&_a:focus]:outline-link-inverse",
      hideCloseButton && "cf-notification-hide-close",
      notificationColors[kind][lowContrast ? "low" : "high"],
      notificationType === "inline"
        ? [
            "cf-inline-notification flex-wrap md:flex-nowrap inline-full max-inline-[18rem] md:max-inline-152 lg:max-inline-184 max:[&.cf-inline-notification]:max-inline-208 min-inline-[18rem] min-block-size-lg",
            lowContrast &&
              "before:absolute before:inset-0 before:border-y before:border-e before:border-s-0 before:content-[''] before:opacity-40 before:pointer-events-none",
          ]
        : [
            "cf-toast-notification ps-[calc(var(--cds-spacing-05)-3px)] [box-shadow:var(--cds-toast-notification-shadow)]",
            fullWidth ? "inline-full" : "inline-[18rem] max:inline-88",
          ],
      className,
    ]}
    {style}
    onmouseenter={(event) => {
      onmouseenter?.(event);
      if (pauseOnHover) dismiss.pause();
    }}
    onmouseleave={(event) => {
      onmouseleave?.(event);
      resumeUnlessInside(event, pauseOnHover);
    }}
    onfocusin={(event) => {
      onfocusin?.(event);
      if (pauseOnFocus ?? pauseOnHover) dismiss.pause();
    }}
    onfocusout={(event) => {
      onfocusout?.(event);
      resumeUnlessInside(event, pauseOnFocus ?? pauseOnHover);
    }}
  >
    {#if notificationType === "inline"}
      <div
        data-notification-details
        class="flex grow min-inline-0 ms-[calc(var(--cds-spacing-05)-3px)] me-09 md:me-[calc(var(--cds-spacing-05)-3px)]"
      >
        <NotificationIcon {kind} {notificationType} />
        <div
          class="flex flex-wrap min-inline-0 py-[calc(var(--cds-spacing-05)-1px)]"
        >
          {#if title || titleChildren}<p
              class="type-heading-compact-01 me-02 wrap-anywhere"
            >
              <strong
                >{#if titleChildren}{@render titleChildren()}{:else}{title}{/if}</strong
              >
            </p>{/if}
          {#if subtitle || subtitleChildren}<div
              class="type-body-compact-01 wrap-anywhere"
            >
              {#if subtitleChildren}{@render subtitleChildren()}{:else}{subtitle}{/if}
            </div>{/if}
          {@render children?.()}
        </div>
      </div>
      {@render actions?.()}
    {:else}
      <NotificationIcon {kind} {notificationType} />
      <div class="min-inline-0 mb-05 me-05">
        <h3 class="type-heading-compact-01 mt-05 wrap-anywhere">
          {#if titleChildren}{@render titleChildren()}{:else}{title}{/if}
        </h3>
        {#if subtitle || subtitleChildren}<div
            class="type-body-compact-01 mb-05 wrap-anywhere"
          >
            {#if subtitleChildren}{@render subtitleChildren()}{:else}{subtitle}{/if}
          </div>{/if}
        {#if caption || captionChildren}<div
            class="type-body-compact-01 pt-03 wrap-anywhere"
          >
            {#if captionChildren}{@render captionChildren()}{:else}{caption}{/if}
          </div>{/if}
        {@render children?.()}
      </div>
    {/if}
    {#if !hideCloseButton}<NotificationButton
        iconDescription={closeButtonDescription}
        {notificationType}
        onclick={() => close()}
      />{/if}
  </div>
{/if}
