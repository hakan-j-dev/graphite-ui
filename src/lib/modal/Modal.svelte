<script lang="ts" module>
  export type { ModalProps, CarbonModalContext } from "./modal.js";
</script>

<script lang="ts">
  import ModalRoot from "./ModalRoot.svelte";
  import ModalHeader from "./ModalHeader.svelte";
  import ModalBody from "./ModalBody.svelte";
  import ModalFooter from "./ModalFooter.svelte";
  import type { ModalProps } from "./modal.js";

  const generatedId = $props.id();
  let {
    open = $bindable(false),
    ref = $bindable<HTMLDivElement | null>(null),
    id = generatedId,
    modalHeading,
    modalLabel,
    modalAriaLabel,
    passiveModal = false,
    danger = false,
    iconDescription = "Close the modal",
    hideCloseButton = false,
    hasForm = false,
    formId,
    hasScrollingContent = false,
    primaryButtonText = "",
    primaryButtonIcon,
    primaryButtonDisabled = false,
    primaryButtonLoading = false,
    primaryButtonLoadingDescription = "Loading",
    shouldSubmitOnEnter = true,
    secondaryButtonText = "",
    secondaryButtonLoading = false,
    secondaryButtonLoadingDescription = "Loading",
    secondaryButtons = [],
    onclickbuttonsecondary,
    heading,
    label,
    children,
    nativeSurface = false,
    retainButtonLabelWhileLoading = false,
    secondaryButtonDisabled = false,
    ...props
  }: ModalProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<ModalRoot
  {...props}
  bind:open
  bind:ref
  {id}
  standalone
  {danger}
  {passiveModal}
  {modalHeading}
  {modalLabel}
  {modalAriaLabel}
  {shouldSubmitOnEnter}
  {primaryButtonDisabled}
  {primaryButtonLoading}
  {hasForm}
  {formId}
  {nativeSurface}
>
  <ModalHeader
    title={modalHeading}
    label={modalLabel}
    titleChildren={heading}
    labelChildren={label}
    alwaysTitle
    closeFirst={passiveModal}
    nativeHeading={nativeSurface}
    {iconDescription}
    {hideCloseButton}
  />
  <ModalBody {hasForm} {hasScrollingContent}>{@render children?.()}</ModalBody>
  {#if !passiveModal}
    <ModalFooter
      {danger}
      {primaryButtonText}
      {primaryButtonIcon}
      {primaryButtonDisabled}
      {primaryButtonLoading}
      {primaryButtonLoadingDescription}
      {secondaryButtonText}
      {secondaryButtonLoading}
      {secondaryButtonLoadingDescription}
      {secondaryButtons}
      {onclickbuttonsecondary}
      {formId}
      {retainButtonLabelWhileLoading}
      {secondaryButtonDisabled}
      alwaysPrimary
      closeSecondary={false}
    />
  {/if}
</ModalRoot>
