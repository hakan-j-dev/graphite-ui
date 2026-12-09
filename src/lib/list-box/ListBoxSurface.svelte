<script lang="ts">
  import { setContext, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { motion, resolveDuration } from "@carbon/motion";
  import { forwardListBoxEvents } from "./list-box-events.js";
  import {
    LIST_BOX_APPEARANCE,
    listBoxHeights,
    type ListBoxAppearance,
  } from "./list-box.js";
  let {
    appearance,
    source = true,
    ref = $bindable<HTMLDivElement | null>(null),
    children,
    class: className,
    style,
    onkeydown,
    onclick,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    appearance: ListBoxAppearance;
    source?: boolean;
    ref?: HTMLDivElement | null;
    children?: Snippet;
  } = $props();
  setContext<ListBoxAppearance>(LIST_BOX_APPEARANCE, {
    get size() {
      return appearance.size;
    },
    get inline() {
      return appearance.inline;
    },
    get open() {
      return appearance.open;
    },
    get disabled() {
      return appearance.disabled;
    },
    get invalid() {
      return appearance.invalid;
    },
    get warn() {
      return appearance.warn;
    },
    get light() {
      return appearance.light;
    },
    get fluid() {
      return appearance.fluid;
    },
    get tallItems() {
      return appearance.tallItems;
    },
    get direction() {
      return appearance.direction;
    },
    get combo() {
      return appearance.combo;
    },
    get readonly() {
      return appearance.readonly;
    },
  });
  const motionStyle = `--list-box-duration:${resolveDuration("fast-01")};--list-box-menu-duration:${resolveDuration("fast-02")};--list-box-easing:${motion("standard", "productive")}`;
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  bind:this={ref}
  data-list-box
  data-list-box-expanded={appearance.open || undefined}
  data-list-box-inline={appearance.inline || undefined}
  data-list-box-disabled={appearance.disabled || undefined}
  data-invalid={appearance.invalid || undefined}
  data-warn={(!appearance.invalid && appearance.warn) || undefined}
  data-list-box-combo={appearance.combo || undefined}
  class={[
    source && [
      "cf-list-box relative box-border min-inline-0 inline-full border-0 border-be text-text-primary [transition:all_var(--list-box-duration)_var(--list-box-easing)] motion-reduce:transition-none",
      listBoxHeights[appearance.size],
      appearance.fluid
        ? "block-size-xl min-block-size-xl max-block-size-xl"
        : "block-(--list-box-height) max-block-(--list-box-height)",
      appearance.inline
        ? "border-0 bg-transparent"
        : appearance.readonly
          ? "bg-transparent border-border-subtle"
          : [
              appearance.light ? "bg-field-02" : "bg-field",
              appearance.open
                ? appearance.light
                  ? "border-transparent"
                  : "border-border-subtle"
                : "border-border-strong",
            ],
      appearance.disabled
        ? "cursor-not-allowed border-transparent"
        : appearance.readonly
          ? "cursor-default"
          : "cursor-pointer",
      !appearance.disabled &&
        !appearance.readonly &&
        !appearance.open &&
        !appearance.combo &&
        (appearance.inline ? "hover:bg-layer-hover" : "hover:bg-field-hover"),
      appearance.fluid &&
        (appearance.invalid || appearance.warn) &&
        "border-transparent",
    ],
    className,
  ]}
  style={`${motionStyle};${style ?? ""}`}
  {...attributes}
  onkeydown={source ? undefined : onkeydown}
  onclick={source ? undefined : onclick}
  use:forwardListBoxEvents={source
    ? {
        keydown: (event) => {
          onkeydown?.(event);
          if (event.key === "Escape") event.stopPropagation();
        },
        click: (event) => {
          event.preventDefault();
          onclick?.(event);
        },
      }
    : {}}
>
  {@render children?.()}
</div>
