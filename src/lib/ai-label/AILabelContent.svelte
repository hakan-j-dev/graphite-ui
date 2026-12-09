<script lang="ts" module>
  export type { AILabelContentProps } from "./ai-label.js";
</script>

<script lang="ts">
  import { getContext } from "svelte";
  import PopoverSurface from "../popover/PopoverSurface.svelte";
  import {
    AI_LABEL_CONTEXT,
    type AILabelContext,
    type AILabelContentProps,
  } from "./ai-label.js";
  import {
    aiLabelBody,
    aiLabelSurface,
    aiLabelStaticPositions,
    aiLabelBridges,
    aiLabelCaretBase,
    aiLabelCaretSides,
    aiLabelStaticCarets,
  } from "./ai-label-styles.js";
  let { children, class: className }: AILabelContentProps = $props();
  const context = getContext<AILabelContext | undefined>(AI_LABEL_CONTEXT);
  let surfaceRef = $state<HTMLElement | null>(null);
  let caretRef = $state<HTMLSpanElement | null>(null);
  const side = $derived(
    (context?.align ?? "bottom").split("-")[0] as keyof typeof aiLabelBridges,
  );
  const end = $derived((context?.align ?? "bottom").endsWith("-end"));
  const bottomCaret = $derived(
    side === "top" || ((side === "left" || side === "right") && end),
  );
  const withActions = $derived(
    String(className ?? "").includes("-content--with-actions"),
  );
  const shown = $derived(!!context?.open);
  const automatic = $derived(!!context?.autoAlign);
  $effect(() => {
    context?.setContent(surfaceRef, caretRef);
    return () => context?.setContent(null, null);
  });
</script>

{#snippet caret()}
  <span
    bind:this={caretRef}
    aria-hidden="true"
    class={[
      aiLabelCaretBase,
      aiLabelCaretSides[side],
      shown && context?.caret ? "block" : "hidden",
      !automatic && aiLabelStaticCarets[side],
      bottomCaret
        ? "before:border-ai-popover-caret-bottom"
        : (side === "left" || side === "right") &&
            !end &&
            !context?.align.includes("-start")
          ? "before:border-ai-popover-caret-center"
          : "before:border-ai-border-start",
      bottomCaret
        ? withActions
          ? "before:bg-ai-popover-caret-bottom-background-actions"
          : "before:bg-ai-popover-caret-bottom-background"
        : "before:bg-background",
      (side === "left" || side === "right") && end
        ? "after:bg-transparent"
        : side === "top"
          ? "after:bg-ai-popover-caret-bottom-background"
          : "after:bg-background",
      side === "top" && withActions && !automatic && "after:hidden",
      side === "top"
        ? "after:[clip-path:polygon(0%_0%,50%_100%,100%_0%)]"
        : side === "bottom"
          ? "after:[clip-path:polygon(0%_100%,50%_0%,100%_100%)]"
          : side === "left"
            ? "after:[clip-path:polygon(0%_0%,100%_50%,0%_100%)]"
            : "after:[clip-path:polygon(0%_50%,100%_0%,100%_100%)]",
      context?.border && side === "bottom" && "after:inset-bs-px",
    ]}
  ></span>
{/snippet}

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<span
  id={context?.id}
  class={[
    "cf-ai-label-popover absolute z-6000 inset-0 pointer-events-none",
    context?.dropShadow && "filter-(--cds-popover-drop-shadow)",
    context?.isTabTip && "will-change-filter",
    context?.highContrast &&
      "[&_.cf-skeleton]:bg-background-inverse-hover [&_.cf-skeleton>span]:bg-background-inverse",
  ]}
>
  <PopoverSurface
    tag="span"
    native={false}
    bind:ref={surfaceRef}
    style={automatic ? "position:fixed;left:0px;top:0px;" : undefined}
    class={[
      context
        ? aiLabelSurface
        : "absolute hidden inline-max max-inline-(--cds-popover-svelte-max-width) rounded-02 bg-layer text-text-primary",
      context && aiLabelBridges[side],
      context && (shown ? "block" : "hidden"),
      context && !automatic && aiLabelStaticPositions[context.align],
      context &&
        !automatic &&
        !context.caret &&
        !context.isTabTip &&
        (side === "bottom"
          ? "[&.cf-ai-label-content]:-inset-be-1"
          : side === "top"
            ? "[&.cf-ai-label-content]:-inset-bs-1"
            : side === "right"
              ? "[&.cf-ai-label-content]:inset-s-[calc(100%+var(--cds-spacing-02))]"
              : "[&.cf-ai-label-content]:inset-e-[calc(100%+var(--cds-spacing-02))]"),
      context &&
        !automatic &&
        !context.caret &&
        !context.isTabTip &&
        (side === "top" || side === "bottom") &&
        (context.align.endsWith("-start")
          ? "[&.cf-ai-label-content]:inset-s-[calc(50%-var(--cds-popover-offset)-var(--cds-spacing-05))]"
          : context.align.endsWith("-end")
            ? "[&.cf-ai-label-content]:inset-e-[calc(50%-var(--cds-popover-offset)-var(--cds-spacing-05))]"
            : ""),
      context?.isTabTip && "[&.cf-ai-label-content]:rounded-00",
      context?.isTabTip &&
        !automatic &&
        (context.align.endsWith("-start")
          ? "[&.cf-ai-label-content]:inset-s-0 rtl:[&.cf-ai-label-content]:inset-e-0 rtl:[&.cf-ai-label-content]:inset-s-auto"
          : "[&.cf-ai-label-content]:inset-e-0 rtl:[&.cf-ai-label-content]:inset-s-0"),
      context?.border &&
        "outline outline-1 outline-border-subtle -outline-offset-1",
      className,
    ]}
    customCaret={automatic ? caret : undefined}
  >
    <div
      class={context
        ? aiLabelBody
        : "cf-toggletip-content type-body-01 [&_p]:type-body-01 grid max-inline-(--cds-toggletip-max-inline-size) p-05 gap-y-05 [--cds-button-focus-color:var(--cds-focus-inverse)] [--cds-link-text-color:var(--cds-link-inverse)] [--cds-link-hover-text-color:var(--cds-link-inverse-hover)] [--cds-link-visited-text-color:var(--cds-link-inverse-visited)] [--cds-link-focus-text-color:var(--cds-focus-inverse)]"}
    >
      {@render children?.()}
    </div>
  </PopoverSurface>
  {#if !automatic}{@render caret()}{/if}
</span>
