import type NotificationQueue from "graphite-ui/NotificationQueue.svelte";

export function checkNotificationQueue(queue: NotificationQueue) {
  const id = queue.add({ pauseOnFocus: true });
  return queue.update(id, { pauseOnFocus: false });
}
