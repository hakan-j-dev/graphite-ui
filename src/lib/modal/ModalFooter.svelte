<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { ButtonIconProps } from "../button/Button.svelte";
  import type { ModalSecondaryButton } from "./modal.js";
  export type ModalFooterProps<Icon = Component<ButtonIconProps>> = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & {
    primaryButtonText?: string;
    primaryButtonIcon?: Icon;
    primaryButtonDisabled?: boolean;
    primaryButtonLoading?: boolean;
    primaryButtonLoadingDescription?: string;
    primaryClass?: string;
    secondaryButtonText?: string;
    secondaryButtonLoading?: boolean;
    secondaryButtonLoadingDescription?: string;
    secondaryButtons?: readonly ModalSecondaryButton[];
    secondaryClass?: string;
    danger?: boolean;
    children?: Snippet;
    onclickbuttonsecondary?: (event: CustomEvent<{ text: string }>) => void;
    alwaysPrimary?: boolean;
    closeSecondary?: boolean;
    formId?: string;
    retainButtonLabelWhileLoading?: boolean;
    secondaryButtonDisabled?: boolean;
  };
</script>

<script lang="ts">
  import { getContext } from "svelte";
  import Button, { type ButtonKind } from "../button/Button.svelte";
  import ButtonGroup from "../button/ButtonGroup.svelte";
  import InlineLoading from "../loading/InlineLoading.svelte";
  import {
    modalContextKey,
    modalFooterButtonClasses,
    type ModalContext,
  } from "./modal.js";
  let {
    primaryButtonText = "",
    primaryButtonIcon,
    primaryButtonDisabled = false,
    primaryButtonLoading = false,
    primaryButtonLoadingDescription = "Loading",
    primaryClass,
    secondaryButtonText = "",
    secondaryButtonLoading = false,
    secondaryButtonLoadingDescription = "Loading",
    secondaryButtons = [],
    secondaryClass,
    danger = false,
    children,
    onclickbuttonsecondary,
    alwaysPrimary = false,
    closeSecondary = true,
    formId,
    retainButtonLabelWhileLoading = false,
    secondaryButtonDisabled = false,
    class: className,
    ...rest
  }: ModalFooterProps = $props();
  const context = getContext<ModalContext>(modalContextKey);
  const THREE_BUTTONS = 3;
  const SINGLE_BUTTON = 1;

  const mobileButtonSizing =
    "mobile:*:[&.cf-button]:block-auto mobile:*:[&.cf-button]:min-block-10 mobile:*:[&.cf-button]:pb-[calc(var(--cds-spacing-05)-1px)] mobile:*:[&.cf-button]:wrap-anywhere mobile:*:[&.cf-button:not([data-has-icon],:has(.cf-button-icon))]:pe-[calc(var(--cds-spacing-05)-1px)] mobile:[&>button:not(.cf-button)]:min-block-10";
  let observedButtons = $state<number>();
  const hasPrimary = $derived(alwaysPrimary || Boolean(primaryButtonText));
  const generatedCount = $derived(
    (secondaryButtons.length || Number(Boolean(secondaryButtonText))) +
      Number(hasPrimary),
  );
  const count = $derived(observedButtons ?? generatedCount);
  const threeButtons = $derived(count === THREE_BUTTONS);
  const allocation = $derived(
    threeButtons
      ? "col-start-2 col-span-3"
      : count === SINGLE_BUTTON
        ? "col-start-3 col-span-2"
        : "col-span-4",
  );
  const alignment = $derived(
    threeButtons ? "[&.cf-button]:items-start" : "[&.cf-button]:items-baseline",
  );
  function observeButtons(node: HTMLElement) {
    const measure = () => {
      observedButtons = node.querySelectorAll(
        ":scope > .cf-button-group > :is(.cf-button,button)",
      ).length;
    };
    const observer = new MutationObserver(measure);
    observer.observe(node, { childList: true, subtree: true });
    measure();
    return { destroy: () => observer.disconnect() };
  }
  function secondary(text: string, cancelable: boolean) {
    const event = new CustomEvent("click:button--secondary", {
      detail: { text },
      cancelable,
    });
    onclickbuttonsecondary?.(event);
    if (cancelable && !event.defaultPrevented) context.closeModal();
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  data-modal-footer
  class={[
    "cf-modal__footer col-span-full row-start-3 grid grid-cols-4 block-10 mt-auto mobile:block-auto mobile:min-block-10",
    className,
  ]}
  use:observeButtons
>
  {#if generatedCount || children}
    <ButtonGroup
      layout="block"
      connected
      class={[allocation, mobileButtonSizing].filter(Boolean).join(" ")}
    >
      {#if secondaryButtons.length}
        {#each secondaryButtons as button (button.text)}
          <Button
            kind={(button.kind ?? "secondary") as ButtonKind}
            size="lg"
            class={[modalFooterButtonClasses, alignment]}
            data-modal-secondary
            disabled={button.disabled || button.loading}
            onclick={() => {
              if (!button.loading) secondary(button.text, false);
            }}
          >
            {#if button.loading}<InlineLoading
                status="active"
                description={button.loadingDescription ?? "Loading"}
              />{:else}{button.text}{/if}
          </Button>
        {/each}
      {:else if secondaryButtonText}
        <Button
          kind="secondary"
          size="lg"
          class={[modalFooterButtonClasses, alignment, secondaryClass]}
          data-modal-secondary
          disabled={secondaryButtonLoading || secondaryButtonDisabled}
          onclick={() => {
            if (!secondaryButtonLoading)
              secondary(secondaryButtonText, closeSecondary);
          }}
        >
          {#if secondaryButtonLoading}<InlineLoading
              status="active"
              description={secondaryButtonLoadingDescription}
            />{:else}{secondaryButtonText}{/if}
        </Button>
      {/if}
      {#if hasPrimary}
        <Button
          kind={danger ? "danger" : "primary"}
          size="lg"
          class={[modalFooterButtonClasses, alignment, primaryClass]}
          data-modal-primary
          disabled={primaryButtonDisabled || primaryButtonLoading}
          icon={primaryButtonLoading ? undefined : primaryButtonIcon}
          loading={retainButtonLabelWhileLoading && primaryButtonLoading}
          loadingDescription={primaryButtonLoadingDescription}
          type={formId ? "submit" : "button"}
          form={formId}
          onclick={() => {
            if (!primaryButtonLoading) context.submit();
          }}
        >
          {#if primaryButtonLoading && !retainButtonLabelWhileLoading}<InlineLoading
              status="active"
              description={primaryButtonLoadingDescription}
            />{:else}{primaryButtonText}{/if}
        </Button>
      {/if}
      {@render children?.()}
    </ButtonGroup>
  {/if}
</div>
