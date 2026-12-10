<script lang="ts">
  import { getContext } from "svelte";
  import {
    actionSheetContextKey,
    actionSheetFocusClasses,
    type ActionSheetContext,
    type ActionSheetItemProps,
  } from "./action-sheet.js";

  let {
    kind = "default",
    disabled = false,
    href,
    target,
    rel,
    type,
    icon: Icon,
    closeOnSelect = true,
    ref = $bindable<HTMLButtonElement | HTMLAnchorElement | null>(null),
    onclick,
    children,
    class: className,
    ...attributes
  }: ActionSheetItemProps = $props();

  const sheet = getContext<ActionSheetContext | undefined>(
    actionSheetContextKey,
  );
  const link = $derived(href !== undefined);
</script>

<svelte:element
  this={link ? "a" : "button"}
  {...attributes}
  bind:this={ref}
  type={link ? type : "button"}
  disabled={!link && disabled ? true : undefined}
  href={link && !disabled ? href : undefined}
  {target}
  rel={rel ?? (link && target === "_blank" ? "noopener noreferrer" : undefined)}
  role={link && disabled ? "link" : attributes.role}
  aria-disabled={link && disabled ? true : attributes["aria-disabled"]}
  tabindex={disabled ? undefined : attributes.tabindex}
  data-action-sheet-item
  class={[
    "flex min-block-09 inline-full min-inline-0 items-center justify-between gap-05 border-t border-border-subtle bg-transparent px-05 py-04 text-start type-body-compact-02 wrap-anywhere first:border-t-0",
    actionSheetFocusClasses,
    disabled
      ? "cursor-not-allowed text-text-disabled"
      : [
          link
            ? "cursor-pointer [@media(any-hover:hover)]:not-aria-disabled:hover:not-active:bg-layer-hover not-aria-disabled:active:bg-layer-active"
            : "cursor-pointer [@media(any-hover:hover)]:enabled:hover:not-active:bg-layer-hover enabled:active:bg-layer-active disabled:cursor-not-allowed disabled:text-text-disabled",
          kind === "danger"
            ? "text-button-danger-secondary"
            : "text-link-primary",
        ],
    className,
  ]}
  onclick={(event: MouseEvent) => {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onclick?.(
      event as Parameters<NonNullable<ActionSheetItemProps["onclick"]>>[0],
    );
    if (closeOnSelect && !event.defaultPrevented) sheet?.selectItem();
  }}
>
  <span class="min-inline-0">{@render children?.()}</span>
  {#if Icon}
    <Icon aria-hidden="true" class="shrink-0 size-05 fill-current" />
  {/if}
</svelte:element>
