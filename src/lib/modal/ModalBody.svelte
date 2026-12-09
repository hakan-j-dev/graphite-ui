<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type ModalBodyProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & {
    hasForm?: boolean;
    hasScrollingContent?: boolean;
    ref?: HTMLDivElement | null;
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { getContext, onMount, untrack } from "svelte";
  import { writable } from "svelte/store";
  import {
    modalContextKey,
    modalScrollBody,
    type ModalContext,
  } from "./modal.js";
  let {
    hasForm = false,
    hasScrollingContent = false,
    ref = $bindable<HTMLDivElement | null>(null),
    children,
    class: className,
    ...rest
  }: ModalBodyProps = $props();
  const context = getContext<ModalContext | undefined>(modalContextKey);
  const label = context?.label ?? writable<string | undefined>(undefined);
  const title = context?.title ?? writable<string | undefined>(undefined);
  const resolvedId = $derived(rest.id ?? context?.defaultBodyId);
  let automaticOverflow = $state(false);
  let automaticFade = $state(false);
  const scrolling = $derived(
    hasScrollingContent || (context?.automaticScrolling && automaticOverflow),
  );
  const fade = $derived(
    hasScrollingContent || (context?.automaticScrolling && automaticFade),
  );
  const regionLabelledby = $derived(
    !rest["aria-label"] && !rest["aria-labelledby"] && context
      ? $label
        ? context.labelId
        : $title
          ? context.titleId
          : undefined
      : undefined,
  );
  const labelledby = $derived(
    context?.standalone
      ? $label
        ? context.labelId
        : context.titleId
      : scrolling
        ? regionLabelledby
        : undefined,
  );
  untrack(() => context?.setBodyId(resolvedId));
  $effect(() => context?.setBodyId(resolvedId));
  onMount(() => () => context?.setBodyId(undefined));
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  bind:this={ref}
  id={resolvedId}
  data-modal-body
  data-layer="2"
  data-scrollable={scrolling || undefined}
  role={scrolling ? "region" : undefined}
  aria-label={scrolling && context?.standalone
    ? context.accessibleName
    : undefined}
  aria-labelledby={labelledby}
  {...rest}
  class={[
    "cf-modal__content type-body-01 relative col-span-full row-start-2 min-block-0 text-text-primary overflow-y-auto scrollbar-explicit focus:outline-none focus-visible:outline-2 focus-visible:outline-focus focus-visible:-outline-offset-2 focus-visible:outline-solid",
    context?.size === "sm"
      ? "[&>p]:lg:pe-[20%]"
      : context?.size !== "xs" &&
        "[&>p]:pe-[max(0px,calc(20%-var(--cds-spacing-07)))]",
    scrolling && "border-be-2 border-transparent [&>*:last-child]:mb-06",
    fade &&
      "mask-[linear-gradient(to_bottom,var(--cds-layer)_calc(100%-80px),transparent_calc(100%-48px),transparent_100%),linear-gradient(to_left,var(--cds-layer)_0,16px,transparent_16px),linear-gradient(to_right,var(--cds-layer)_0,2px,transparent_2px),linear-gradient(to_top,var(--cds-layer)_0,2px,transparent_2px)]",
    hasForm && "cf-modal__content--with-form",
    context?.fullWidth ? "p-0 m-0" : "px-05 pt-03 pb-09",
    className,
  ]}
  use:modalScrollBody={{
    scrolling: hasScrollingContent,
    automatic: context?.automaticScrolling ?? false,
    tabindex: rest.tabindex,
    measure: (nextScrolling, nextFade) => {
      automaticOverflow = nextScrolling;
      automaticFade = nextFade;
    },
  }}
>
  {@render children?.()}
</div>
{#if scrolling}<div
    class="cf-modal__overflow-indicator in-data-modal-decorator:hidden"
  ></div>{/if}
