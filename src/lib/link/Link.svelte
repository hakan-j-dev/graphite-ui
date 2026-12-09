<script lang="ts">
  import type { Component, Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  import { motion, resolveDuration } from "@carbon/motion";

  type Props = Omit<HTMLAnchorAttributes, "children"> & {
    size?: "sm" | "md" | "lg";
    inline?: boolean;
    icon?: Component;
    iconContent?: Snippet;
    disabled?: boolean;
    visited?: boolean;
    muted?: boolean;
    ref?: HTMLAnchorElement | null;
    children?: Snippet;
  };
  let {
    size = "md",
    inline = false,
    icon: Icon,
    iconContent,
    disabled = false,
    visited = false,
    muted = false,
    ref = $bindable(null),
    children,
    target,
    onclick,
    class: className,
    ...rest
  }: Props = $props();

  const typography = {
    sm: "type-helper-text-01",
    md: "type-body-compact-01",
    lg: "type-body-compact-02",
  };
  const linkAttributes = $derived({
    rel: target === "_blank" ? "noopener noreferrer" : undefined,
    ...rest,
  });
  const disabledAttributes = $derived({ ...rest, href: undefined });
  const classes = $derived([
    "cf-link m-0 border-0 p-0 align-baseline outline-none [transition:color_var(--cf-link-duration)_var(--cf-link-easing)] motion-reduce:transition-none",
    disabled ? typography.md : typography[size],
    inline ? "inline underline" : "inline-flex no-underline",
    disabled
      ? "cursor-not-allowed text-text-disabled"
      : [
          "focus:outline-1 focus:outline-solid focus:outline-offset-0 focus:underline active:outline-1 active:outline-solid active:outline-offset-0 active:underline [@media_screen_and_(prefers-contrast)]:focus:outline-dotted [@media_screen_and_(prefers-contrast)]:active:outline-dotted",
          "outline-(--cds-link-focus-text-color,var(--cds-focus)) [@media(any-hover:hover)]:[&:hover]:underline",
          muted
            ? "text-inherit active:text-inherit visited:text-inherit"
            : [
                "text-(--cds-link-text-color,var(--cds-link-primary)) [@media(any-hover:hover)]:[&:hover:where(:not(:active))]:text-(--cds-link-hover-text-color,var(--cds-link-primary-hover)) active:text-(--cds-link-text-color,var(--cds-link-primary)) [@media(any-hover:hover)]:[&:visited:hover:where(:not(:active))]:text-(--cds-link-hover-text-color,var(--cds-link-primary-hover)) [@media(any-hover:hover)]:[&:active:visited:hover]:text-(--cds-link-text-color,var(--cds-link-primary))",
                visited
                  ? "visited:text-(--cds-link-visited-text-color,var(--cds-link-visited))"
                  : "visited:text-(--cds-link-text-color,var(--cds-link-primary))",
              ],
        ],
    className,
  ]);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#snippet content()}
  {@render children?.()}
  {#if inline === false && (Icon || iconContent)}
    <span
      class={[
        "cf-link-icon inline-flex items-center ms-03 align-text-bottom",
        !disabled && size === "lg"
          ? "block-icon-02 [&>svg]:block-icon-02 [&>svg]:inline-icon-02"
          : "block-lh",
      ]}
    >
      {#if iconContent}{@render iconContent()}{:else if Icon}<Icon />{/if}
    </span>
  {/if}
{/snippet}

{#if disabled}
  <a
    {...disabledAttributes}
    bind:this={ref}
    {target}
    role="link"
    aria-disabled="true"
    class={classes}
    style:--cf-link-duration={resolveDuration("fast-01")}
    style:--cf-link-easing={motion("standard", "productive")}
    onclick={(event) => {
      event.preventDefault();
      event.stopPropagation();
    }}>{@render content()}</a
  >
{:else}
  <a
    {...linkAttributes}
    bind:this={ref}
    {target}
    class={classes}
    style:--cf-link-duration={resolveDuration("fast-01")}
    style:--cf-link-easing={motion("standard", "productive")}
    {onclick}>{@render content()}</a
  >
{/if}
