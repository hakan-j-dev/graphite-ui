<script lang="ts">
  import { onMount, setContext, untrack, type Snippet } from "svelte";
  import { writable } from "svelte/store";
  import type { HTMLAttributes } from "svelte/elements";
  import ButtonSet from "./ButtonSet.svelte";
  import {
    actionSetButtonSizes,
    type ActionSetSize,
    type ActionSetContext,
  } from "./button.js";
  const actionCounts = { single: 1, double: 2, triple: 3, quadruple: 4 };
  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    size?: ActionSetSize;
    disableStacking?: boolean;
    sticky?: boolean;
    children?: Snippet;
  };
  let {
    size = "md",
    disableStacking = false,
    sticky = false,
    children,
    class: className,
    ...rest
  }: Props = $props();
  const buttonSize = writable(untrack(() => actionSetButtonSizes[size]));
  setContext<ActionSetContext>("carbon:ActionSet", { size: buttonSize });
  $effect(() => buttonSize.set(actionSetButtonSizes[size]));
  let ref = $state<HTMLDivElement | null>(null);
  let actionCount = $state(0);
  const stacking = $derived(
    !disableStacking &&
      (size === "sm" || (size === "md" && actionCount > actionCounts.double)),
  );
  const quarter = $derived(
    !stacking &&
      (size === "xl" ||
        size === "2xl" ||
        actionCount >= actionCounts.quadruple ||
        (size === "lg" && actionCount === actionCounts.triple)),
  );
  onMount(() => {
    const node = ref;
    if (!node) return;
    const sync = () => {
      actionCount = node.children.length;
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(node, { childList: true });
    return () => observer.disconnect();
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<ButtonSet
  {...rest}
  bind:ref
  stacked={stacking}
  role="presentation"
  data-action-set
  data-action-size={size}
  data-action-count={actionCount}
  class={[
    "cf-action-set **:data-carbon-button:order-3 **:data-carbon-button:items-center **:data-carbon-button:m-0 **:data-carbon-button:type-body-compact-01 **:data-carbon-button:max-inline-none [&_[data-carbon-button][data-expressive=true]]:block-size-xl [&_[data-carbon-button][data-expressive=true]]:pt-05 [&_[data-carbon-button][data-expressive=true]]:pb-07",
    stacking
      ? "**:data-[button-kind=primary]:order-1 **:data-[button-kind=danger]:order-2 **:data-[button-kind=tertiary]:order-4 **:data-[button-kind=danger-tertiary]:order-4 **:data-[button-ghost=true]:order-5"
      : "**:data-[button-ghost=true]:order-1 **:data-[button-ghost=true]:ps-05 **:data-[button-kind=tertiary]:order-2 **:data-[button-kind=danger-tertiary]:order-2 **:data-[button-kind=danger]:order-4 **:data-[button-kind=primary]:order-5",
    !stacking &&
      actionCount === actionCounts.single &&
      size === "md" &&
      "**:data-carbon-button:flex-[0_0_100%]",
    !stacking &&
      actionCount === actionCounts.single &&
      "**:data-[button-ghost=true]:flex-[0_0_100%]",
    !stacking &&
      actionCount === actionCounts.single &&
      size === "lg" &&
      "**:data-[button-ghost=false]:flex-[0_50%]",
    !stacking &&
      actionCount === actionCounts.double &&
      size !== "md" &&
      size !== "lg" &&
      "**:data-[button-ghost=true]:flex-[75%]",
    !stacking &&
      actionCount === actionCounts.double &&
      (size === "md" || size === "lg") &&
      "**:data-carbon-button:flex-[0_50%]",
    !stacking &&
      actionCount === actionCounts.triple &&
      "**:data-[button-ghost=true]:flex-[50%]",
    !stacking &&
      actionCount >= actionCounts.quadruple &&
      "**:data-[button-ghost=true]:flex-[25%]",
    quarter &&
      "**:data-[button-ghost=false]:flex-[0_25%] **:data-[button-ghost=false]:max-inline-(--cds-action-set-quarter-max-inline-size)",
    sticky &&
      "sticky inset-be-0 z-1 bg-background border-bs border-border-subtle",
    className,
  ]}>{@render children?.()}</ButtonSet
>
