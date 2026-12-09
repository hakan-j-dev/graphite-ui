<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type {
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
    HTMLAttributes,
  } from "svelte/elements";

  export type ContainedListItemProps = Omit<
    HTMLAnchorAttributes &
      HTMLButtonAttributes &
      HTMLAttributes<HTMLDivElement>,
    "children" | "disabled"
  > & {
    interactive?: boolean;
    disabled?: boolean;
    icon?: Component;
    iconContent?: Snippet;
    action?: Snippet;
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { motion, resolveDuration } from "@carbon/motion";

  let {
    interactive = false,
    disabled = false,
    href,
    icon: Icon,
    iconContent,
    action,
    children,
    target,
    onclick,
    class: className,
    ...rest
  }: ContainedListItemProps = $props();
  const tag = $derived(href ? "a" : interactive ? "button" : "div");
  const clickable = $derived(Boolean(href) || interactive);
  const disabledLink = $derived(tag === "a" && disabled);
</script>

<!-- Copyright IBM Corp. 2022, 2026. Apache-2.0: LICENSE -->
<li
  class="cf-contained-list-item relative list-item list-none not-first-of-type:mbs-(--cds-contained-list-item-overlap) not-last-of-type:before:absolute not-last-of-type:before:inset-be-0 not-last-of-type:before:inset-s-(--cf-contained-ruler-inset) not-last-of-type:before:inset-e-(--cf-contained-ruler-inset) not-last-of-type:before:block-px not-last-of-type:before:bg-border-subtle not-last-of-type:before:content-[''] forced-colors:before:z-1 forced-colors:before:bg-[CanvasText] forced-colors:before:pointer-events-none"
>
  <svelte:element
    this={tag}
    type={tag === "button" ? "button" : undefined}
    disabled={tag === "button" ? disabled : undefined}
    href={disabledLink ? undefined : href || undefined}
    rel={href && target === "_blank" ? "noopener noreferrer" : undefined}
    {target}
    {...rest}
    role={disabledLink ? "link" : rest.role}
    aria-disabled={disabledLink ? true : rest["aria-disabled"]}
    tabindex={disabledLink ? undefined : rest.tabindex}
    onclick={disabledLink
      ? (event: MouseEvent) => {
          event.preventDefault();
          event.stopPropagation();
        }
      : onclick}
    class={[
      "cf-contained-list-item-content box-border type-body-01 text-text-primary px-05 min-block-(--cf-contained-row-height,var(--cds-spacing-09)) py-[calc((var(--cf-contained-row-height,var(--cds-spacing-09))-1lh)/2)]",
      clickable &&
        "m-0 border-0 rounded-00 bg-transparent inline-block inline-full text-start align-baseline outline-none [transition:background-color_var(--cf-contained-duration)_var(--cf-contained-easing)] motion-reduce:transition-none focus:after:absolute focus:after:inset-0 focus:after:outline-2 focus:after:outline-solid focus:after:outline-focus focus:after:-outline-offset-2 focus:after:content-['']",
      clickable &&
        (disabledLink
          ? "text-text-disabled cursor-not-allowed"
          : "cursor-pointer enabled:hover:bg-layer-hover not-disabled:hover:bg-layer-hover not-disabled:active:bg-layer-active disabled:text-text-disabled disabled:cursor-not-allowed"),
      (Icon || iconContent) &&
        "grid grid-cols-[var(--cds-spacing-05)_1fr] gap-x-04",
      action && "pe-10",
      className,
    ]}
    style:--cf-contained-duration={resolveDuration("moderate-01")}
    style:--cf-contained-easing={motion("standard", "productive")}
  >
    {#if Icon || iconContent}
      <div class="inline-flex pt-01 text-icon-primary">
        {#if iconContent}{@render iconContent()}{:else if Icon}<Icon />{/if}
      </div>
    {/if}
    <div>{@render children?.()}</div>
  </svelte:element>
  {#if action}
    <div
      class="absolute inset-bs-0 inset-s-0 inset-e-0 flex justify-end pointer-events-none *:pointer-events-auto"
    >
      {@render action()}
    </div>
  {/if}
</li>
