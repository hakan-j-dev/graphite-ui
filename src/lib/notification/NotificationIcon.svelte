<script lang="ts">
  import {
    notificationIcons,
    type NotificationKind,
    type NotificationType,
  } from "./notification.js";
  let {
    kind = "error",
    notificationType = "toast",
    iconDescription,
  }: {
    kind?: NotificationKind;
    notificationType?: NotificationType;
    iconDescription?: string;
  } = $props();
  const Icon = $derived(notificationIcons[kind]);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<Icon
  size={20}
  aria-label={iconDescription}
  title={iconDescription}
  data-notification-icon
  class={[
    "cf-notification-icon shrink-0 me-05",
    notificationType === "inline"
      ? "mt-[calc(var(--cds-spacing-05)-2px)]"
      : "mt-05",
    (kind === "warning" || kind === "warning-alt") &&
      "**:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail) **:data-[icon-path=inner-path]:opacity-100",
  ]}
/>
