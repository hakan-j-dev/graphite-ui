<script lang="ts">
  import Button, { type ButtonProps } from "../button/Button.svelte";
  let {
    kind = "ghost",
    size = "small",
    ref = $bindable<HTMLButtonElement | HTMLAnchorElement | null>(null),
    class: className,
    children,
    ...rest
  }: ButtonProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<Button
  layout="inline"
  {kind}
  {size}
  {...rest}
  bind:ref
  class={[
    "cf-notification-action-button",
    kind === "ghost" &&
      "[&.cf-notification-action-button]:block-size-sm mb-03 ms-08 md:my-03 md:ms-0 [:is(.cf-notification,.cf-actionable-notification):not(.cf-notification-low-contrast)_&.cf-button.cf-notification-action-button]:text-link-inverse [&.cf-button.cf-notification-action-button]:active:bg-background-inverse-hover [@media(any-hover:hover)]:[&.cf-button.cf-notification-action-button]:hover:bg-background-inverse-hover [&.cf-button.cf-notification-action-button]:focus:border-transparent [&.cf-button.cf-notification-action-button]:focus:shadow-none [&.cf-button.cf-notification-action-button]:focus:outline-2 [&.cf-button.cf-notification-action-button]:focus:outline-solid [&.cf-button.cf-notification-action-button]:focus:outline-focus-inverse [&.cf-button.cf-notification-action-button]:focus:-outline-offset-2 [.cf-notification-low-contrast_&.cf-button.cf-notification-action-button]:active:bg-(--cds-notification-action-hover,var(--cds-layer-hover)) [.cf-notification-low-contrast_&.cf-button.cf-notification-action-button]:[@media(any-hover:hover)]:hover:bg-(--cds-notification-action-hover,var(--cds-layer-hover)) [.cf-notification-low-contrast_&.cf-button.cf-notification-action-button]:focus:outline-focus in-[.cf-notification-hide-close]:me-03",
    className,
  ]}
  {children}
/>
