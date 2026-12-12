<script lang="ts">
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import type { NotificationButtonProps } from "./notification.js";
  let {
    notificationType = "toast",
    icon: Icon = Close,
    title,
    iconDescription = "Close icon",
    class: className,
    style,
    ...rest
  }: NotificationButtonProps = $props();
  const transition = `--notification-duration:${resolveDuration("fast-02")};--notification-easing:${motion("standard", "productive")};`;
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<button
  type="button"
  aria-label={iconDescription}
  title={iconDescription}
  {...rest}
  class={[
    "cf-notification-button flex shrink-0 flex-col items-center justify-center inline-09 block-09 min-inline-09 p-0 border-0 rounded-00 bg-transparent text-icon-inverse cursor-pointer outline-none focus:outline-2 focus:outline-solid focus:outline-focus-inverse focus:-outline-offset-2 [transition:outline_var(--notification-duration)_var(--notification-easing),background-color_var(--notification-duration)_var(--notification-easing)] motion-reduce:transition-none forced-colors:focus:outline-current in-[.cf-notification-low-contrast]:text-icon-primary in-[.cf-notification-low-contrast]:focus:outline-focus",
    notificationType === "inline"
      ? "absolute inset-bs-0 inset-e-0 max-inline-09 md:static"
      : "min-block-09 ms-auto",
    className,
  ]}
  style={`${transition}${style ?? ""}`}
  >{#if Icon}<Icon
      size={20}
      {title}
      data-notification-close-icon
      class="size-icon-01 fill-current"
    />{/if}</button
>
