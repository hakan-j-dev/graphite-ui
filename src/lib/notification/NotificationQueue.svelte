<script lang="ts" module>
  export type {
    NotificationData,
    NotificationQueuePosition,
    NotificationQueueProps,
  } from "./notification.js";
</script>

<script lang="ts">
  import ToastNotification from "./ToastNotification.svelte";
  import type {
    NotificationData,
    NotificationQueueProps,
  } from "./notification.js";
  let {
    position = "top-right",
    offsetTop = "3rem",
    offsetBottom = "1rem",
    offsetLeft = "1rem",
    offsetRight = "1rem",
    zIndex = 9000,
    maxNotifications = 3,
  }: NotificationQueueProps = $props();
  const NO_NOTIFICATION_INDEX = -1;
  const QUEUE_START = 0;
  let notifications = $state<(NotificationData & { id: string })[]>([]),
    idCounter = 0;
  export function add(notification: NotificationData) {
    const id = notification.id ?? `notification-${idCounter++}`;
    if (notifications.some((item) => item.id === id)) return id;
    const entry = { ...notification, id };
    if (position.startsWith("top")) {
      notifications = [entry, ...notifications];
      if (notifications.length > maxNotifications)
        notifications.splice(maxNotifications);
    } else {
      notifications = [...notifications, entry];
      if (notifications.length > maxNotifications)
        notifications.splice(
          QUEUE_START,
          notifications.length - maxNotifications,
        );
    }
    return id;
  }
  export function update(id: string, patch: Partial<NotificationData>) {
    const index = notifications.findIndex((item) => item.id === id);
    if (index === NO_NOTIFICATION_INDEX) return false;
    notifications[index] = { ...notifications[index], ...patch, id };
    return true;
  }
  export function remove(id: string) {
    const index = notifications.findIndex((item) => item.id === id);
    if (index === NO_NOTIFICATION_INDEX) return false;
    notifications.splice(index, 1);
    return true;
  }
  export function clear() {
    notifications = [];
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#if notifications.length}
  <div
    class="cf-notification-queue fixed flex flex-col gap-03"
    data-position={position}
    style:left={position.endsWith("left")
      ? offsetLeft
      : position.endsWith("center")
        ? "50%"
        : undefined}
    style:right={position.endsWith("right") ? offsetRight : undefined}
    style:top={position.startsWith("top") ? offsetTop : undefined}
    style:bottom={position.startsWith("top") ? undefined : offsetBottom}
    style:transform={position.endsWith("center")
      ? "translateX(-50%)"
      : undefined}
    style:z-index={zIndex}
  >
    {#each notifications as notification (notification.id)}<ToastNotification
        {...notification}
        onclose={() => remove(notification.id)}
      />{/each}
  </div>
{/if}
