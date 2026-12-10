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
  const SECONDARY_BUTTONS_IN_THREE_BUTTON_FOOTER = 2;
  const THREE_BUTTONS = 3;
  const SINGLE_BUTTON = 1;
  const FIRST_SECONDARY_BUTTON = 0;
  const mobileButtonSizing =
    "mobile:*:[&.cf-button]:block-auto mobile:*:[&.cf-button]:min-block-10 mobile:*:[&.cf-button]:pb-[calc(var(--cds-spacing-05)-1px)] mobile:*:[&.cf-button]:wrap-anywhere mobile:*:[&.cf-button:not([data-has-icon],:has(.cf-button-icon))]:pe-[calc(var(--cds-spacing-05)-1px)] mobile:[&>button:not(.cf-button)]:min-block-10";
  // 모바일 세로 푸터의 행 역할이 Button의 kind별 외형과 상태보다 우선한다.
  const mobileActionRow = [
    "mobile:[&.cf-button]:bg-transparent! mobile:[&.cf-button]:text-link-primary! mobile:[&.cf-button[data-button-kind^=danger]:not(:disabled,[data-button-disabled=true])]:text-button-danger-secondary! mobile:[&.cf-button:is(:disabled,[data-button-disabled=true])]:text-text-disabled!",
    "mobile:[@media(any-hover:hover)]:[&.cf-button:hover:not(:disabled,[data-button-disabled=true],:active)]:bg-layer-hover! mobile:[&.cf-button:active:not(:disabled,[data-button-disabled=true])]:bg-layer-active!",
    "mobile:[&.cf-button:not(:focus)]:border-x-transparent! mobile:[&.cf-button:not(:focus)]:border-b-transparent! mobile:[&.cf-button:not(:focus)]:border-t-border-subtle! mobile:[&_.cf-button-icon]:fill-current!",
  ];
  const mobileCancelRow = [
    "mobile:[&.cf-button]:bg-button-secondary! mobile:[&.cf-button]:text-text-on-color! mobile:[&.cf-button:not(:focus)]:border-transparent!",
    "mobile:[@media(any-hover:hover)]:[&.cf-button:hover:not(:disabled,[data-button-disabled=true],:active)]:bg-button-secondary-hover! mobile:[&.cf-button:active:not(:disabled,[data-button-disabled=true])]:bg-button-secondary-active!",
    "mobile:[&.cf-button:is(:disabled,[data-button-disabled=true])]:bg-button-disabled! mobile:[&.cf-button:is(:disabled,[data-button-disabled=true])]:text-text-on-color-disabled! mobile:[&.cf-button:is(:disabled,[data-button-disabled=true]):not(:focus)]:border-button-disabled! mobile:[&_.cf-button-icon]:fill-current!",
  ];
  let observedButtons = $state<{ web: number; mobile: number }>();
  const hasPrimary = $derived(alwaysPrimary || Boolean(primaryButtonText));
  const generatedCount = $derived(
    (secondaryButtons.length || Number(Boolean(secondaryButtonText))) +
      Number(hasPrimary),
  );
  const count = $derived(observedButtons?.web ?? generatedCount);
  const mobileStack = $derived(
    (observedButtons?.mobile ?? generatedCount) >= THREE_BUTTONS,
  );
  const standardMobileStack = $derived(
    hasPrimary &&
      secondaryButtons.length >= SECONDARY_BUTTONS_IN_THREE_BUTTON_FOOTER,
  );
  const threeButtons = $derived(
    secondaryButtons.length === SECONDARY_BUTTONS_IN_THREE_BUTTON_FOOTER,
  );
  const allocation = $derived(
    threeButtons
      ? count >= THREE_BUTTONS
        ? "col-start-2 col-span-3"
        : "col-start-3 col-span-2"
      : count === SINGLE_BUTTON
        ? "col-start-3 col-span-2"
        : "col-span-4",
  );
  const alignment = $derived(
    threeButtons ? "[&.cf-button]:items-start" : "[&.cf-button]:items-baseline",
  );
  function observeButtons(node: HTMLElement) {
    const measure = () => {
      const web = node.querySelectorAll(".cf-button").length;
      const customButtons = node.querySelectorAll(
        ":scope > .cf-button-group > button:not(.cf-button)",
      ).length;
      observedButtons = { web, mobile: web + customButtons };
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
      class={[
        allocation,
        "mobile:col-start-1 mobile:col-span-4",
        mobileButtonSizing,
        mobileStack &&
          "mobile:grid-flow-row mobile:grid-cols-1 mobile:auto-rows-auto",
        standardMobileStack && "mobile:*:order-2",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {#if secondaryButtons.length}
        {#each secondaryButtons as button, index (button.text)}
          <Button
            kind={(button.kind ?? "secondary") as ButtonKind}
            size="lg"
            class={[
              modalFooterButtonClasses,
              alignment,
              standardMobileStack &&
                (index === FIRST_SECONDARY_BUTTON
                  ? [
                      "mobile:[&.cf-button]:order-3",
                      button.kind &&
                        button.kind !== "secondary" &&
                        mobileCancelRow,
                    ]
                  : mobileActionRow),
            ]}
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
          class={[
            modalFooterButtonClasses,
            alignment,
            primaryClass,
            standardMobileStack && [
              "mobile:[&.cf-button]:order-1",
              mobileActionRow,
            ],
          ]}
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
