<script lang="ts" module>
  export type { InlineNotificationProps } from "./notification.js";
</script>

<script lang="ts">
  import NotificationRoot from "./NotificationRoot.svelte";
  import type { InlineNotificationProps } from "./notification.js";
  let { open = $bindable(true), ...rest }: InlineNotificationProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<NotificationRoot {...rest} bind:open notificationType="inline" />
