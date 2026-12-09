<script lang="ts" module>
  export type { ToastNotificationProps } from "./notification.js";
</script>

<script lang="ts">
  import NotificationRoot from "./NotificationRoot.svelte";
  import type { ToastNotificationProps } from "./notification.js";
  let { open = $bindable(true), ...rest }: ToastNotificationProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<NotificationRoot {...rest} bind:open notificationType="toast" />
