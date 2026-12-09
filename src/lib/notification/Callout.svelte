<script lang="ts" module>
  export type { CalloutProps } from "./actionable-notification.js";
</script>

<script lang="ts">
  import NotificationActionButton from "./NotificationActionButton.svelte";
  import NotificationIcon from "./NotificationIcon.svelte";
  import { notificationColors } from "./notification.js";
  import {
    actionableBase,
    type CalloutProps,
  } from "./actionable-notification.js";
  let {
    actionButtonLabel,
    children,
    onactionbuttonclick,
    title = "",
    titleId,
    subtitle = "",
    subtitleChildren,
    statusIconDescription,
    class: className,
    kind = "info",
    lowContrast = false,
    ...rest
  }: CalloutProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: references/carbon-reference/upstream/notification-react-1.118.0.tsx -->
<div
  {...rest}
  data-kind={kind}
  class={[
    actionableBase,
    "cf-callout cf-notification-hide-close",
    lowContrast
      ? "cf-notification-low-contrast text-text-primary before:absolute before:inset-0 before:border-y before:border-e before:border-s-0 before:content-[''] before:opacity-40 before:pointer-events-none [&_a:focus]:outline-2 [&_a:focus]:outline-solid [&_a:focus]:outline-focus"
      : "text-text-inverse [&_a]:text-link-inverse [&_a:focus]:outline [&_a:focus]:outline-focus-inverse",
    notificationColors[kind][lowContrast ? "low" : "high"],
    className,
  ]}
>
  <div
    class="flex grow min-inline-0 ms-[calc(var(--cds-spacing-05)-3px)] me-09 md:me-[calc(var(--cds-spacing-05)-3px)]"
  >
    <NotificationIcon
      {kind}
      notificationType="inline"
      iconDescription={statusIconDescription || `${kind} icon`}
    />
    <div
      class="flex flex-wrap min-inline-0 py-[calc(var(--cds-spacing-05)-1px)]"
    >
      {#if title}<div
          id={titleId}
          class="type-heading-compact-01 me-02 wrap-anywhere"
        >
          {title}
        </div>{/if}
      {#if subtitle || subtitleChildren}<div
          class="type-body-compact-01 wrap-anywhere"
        >
          {#if subtitleChildren}{@render subtitleChildren()}{:else}{subtitle}{/if}
        </div>{/if}
      {@render children?.()}
    </div>
  </div>
  <div class="flex">
    {#if actionButtonLabel}<NotificationActionButton
        onclick={onactionbuttonclick}
        aria-describedby={titleId}>{actionButtonLabel}</NotificationActionButton
      >{/if}
  </div>
</div>
