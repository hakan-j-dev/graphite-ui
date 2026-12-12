<script lang="ts">
  import { setContext, untrack, type Snippet } from "svelte";
  import { writable } from "svelte/store";
  import type { HTMLAttributes } from "svelte/elements";
  let {
    title = "",
    description = "",
    stickyHeader = false,
    useStaticWidth = false,
    aiEnabled = false,
    decorator,
    children,
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    title?: string;
    description?: string;
    stickyHeader?: boolean;
    useStaticWidth?: boolean;
    aiEnabled?: boolean;
    decorator?: Snippet;
    children?: Snippet;
  } = $props();
  const id = $props.id();
  const hasTitle = writable(untrack(() => Boolean(title)));
  const hasDescription = writable(untrack(() => Boolean(description)));
  $effect(() => {
    hasTitle.set(Boolean(title));
    hasDescription.set(Boolean(description));
  });
  setContext("carbon:TableContainer", {
    titleId: `${id}-title`,
    descriptionId: `${id}-description`,
    hasTitle,
    hasDescription,
  });
</script>

{#snippet heading()}
  {#if title}<h4 id={`${id}-title`} class="type-heading-03">{title}</h4>{/if}
  {#if description}<p
      id={`${id}-description`}
      class="type-body-compact-01 text-text-secondary md:max-inline-[50ch] lg:max-inline-[80ch]"
    >
      {description}
    </p>{/if}
{/snippet}

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...attributes}
  data-table-ai={aiEnabled || undefined}
  class={[
    "cf-data-table-container",
    "min-inline-0 relative pt-01",
    stickyHeader && "max-inline-full",
    useStaticWidth && "inline-auto",
    aiEnabled &&
      "border-0 data-table-ai:p-(--cds-data-table-ai-border-size) after:absolute after:-z-1 after:inset-0 after:block-full after:inline-full after:content-[''] after:pointer-events-none after:[background:var(--cds-data-table-ai-border-background)] [&_tbody]:relative [&_tbody]:before:absolute [&_tbody]:before:inset-0 [&_tbody]:before:block-full [&_tbody]:before:inline-full [&_tbody]:before:content-[''] [&_tbody]:before:pointer-events-none [&_tbody]:before:[background:var(--cds-data-table-ai-full-background)]",
    className,
  ]}
>
  {#if title || description || decorator}<div
      class={[
        "bg-layer px-05 pt-05 pb-06",
        decorator && "flex justify-between",
        decorator && !title && !description && "[&]:justify-end",
      ]}
    >
      {#if decorator && (title || description)}<div>
          {@render heading()}
        </div>{:else}{@render heading()}{/if}
      {#if decorator}<div>{@render decorator()}</div>{/if}
    </div>{/if}
  {@render children?.()}
</div>
