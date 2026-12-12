<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type ModalHeaderProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "title" | "onclick"
  > & {
    title?: string;
    label?: string;
    labelClass?: string;
    titleClass?: string;
    closeClass?: string;
    closeIconClass?: string;
    iconDescription?: string;
    hideCloseButton?: boolean;
    children?: Snippet;
    titleChildren?: Snippet;
    labelChildren?: Snippet;
    alwaysTitle?: boolean;
    closeFirst?: boolean;
    nativeHeading?: boolean;
    onclick?: (event: MouseEvent) => void;
  };
</script>

<script lang="ts">
  import { getContext, untrack } from "svelte";
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import ModalDecorator from "./ModalDecorator.svelte";
  import {
    modalCloseClasses,
    modalContextKey,
    type ModalContext,
  } from "./modal.js";
  let {
    title = "",
    label = "",
    labelClass = "",
    titleClass = "",
    closeClass = "",
    closeIconClass = "",
    iconDescription = "Close",
    hideCloseButton = false,
    children,
    titleChildren,
    labelChildren,
    alwaysTitle = false,
    closeFirst = false,
    nativeHeading = false,
    onclick,
    class: className,
    ...rest
  }: ModalHeaderProps = $props();
  const context = getContext<ModalContext>(modalContextKey);
  untrack(() => {
    context.updateLabel(label);
    context.updateTitle(title);
  });
  $effect(() => context.updateLabel(label));
  $effect(() => context.updateTitle(title));
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#snippet closeButton()}
  {#if !hideCloseButton}
    <button
      type="button"
      data-modal-close
      class={[modalCloseClasses, closeClass]}
      aria-label={iconDescription}
      disabled={context.closeDisabled}
      onclick={(event) => {
        onclick?.(event);
        context.closeModal();
      }}
      ><Close
        size={16}
        class={[
          "cf-modal__close-icon inline-icon-01 block-icon-01",
          context.closeDisabled ? "fill-icon-disabled" : "fill-icon-primary",
          closeIconClass,
        ]}
        aria-hidden="true"
      /></button
    >
  {/if}
{/snippet}
<div
  {...rest}
  class={[
    "cf-modal__header col-span-full row-start-1 mb-03 max-block-[50vh] overflow-y-auto scrollbar-explicit ps-05 pe-09 pt-05",
    !hideCloseButton &&
      (closeFirst
        ? "[&>.cf-ai-label]:absolute [&>.cf-ai-label]:inset-bs-(--cds-modal-ai-label-block-offset) [&>.cf-ai-label]:inset-e-size-lg"
        : "[&>.cf-ai-label:has(+[data-modal-close])]:absolute [&>.cf-ai-label:has(+[data-modal-close])]:inset-bs-(--cds-modal-ai-label-block-offset) [&>.cf-ai-label:has(+[data-modal-close])]:inset-e-size-lg"),
    className,
  ]}
>
  {#if closeFirst}{@render closeButton()}{/if}
  {#if label}
    <svelte:element
      this={nativeHeading ? "p" : "h2"}
      id={context.labelId}
      class={[
        "cf-modal__label type-label-01 mt-0 mb-02 text-text-secondary",
        labelClass,
      ]}
      >{#if labelChildren}{@render labelChildren()}{:else}{label}{/if}</svelte:element
    >
  {/if}
  {#if title || alwaysTitle}
    <svelte:element
      this={nativeHeading ? "h2" : "h3"}
      id={context.titleId}
      class={[
        "cf-modal__heading type-heading-03 m-0 text-text-primary pe-[max(0px,calc(20%-var(--cds-spacing-09)))]",
        titleClass,
      ]}
      >{#if titleChildren}{@render titleChildren()}{:else}{title}{/if}</svelte:element
    >
  {/if}
  {#if context.standalone && (context.slug || context.decorator)}
    <ModalDecorator wrap={!context.slug} header positioned={!hideCloseButton}>
      {@render (context.slug ?? context.decorator)?.()}
    </ModalDecorator>
  {/if}
  {@render children?.()}
  {#if !closeFirst}{@render closeButton()}{/if}
</div>
