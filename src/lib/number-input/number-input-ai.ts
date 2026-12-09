// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 장식 상태는 표시만 바꾸며 값 복원은 호출자의 bind:value가 맡는다.
export const numberInputAIWrapperClasses = [
  "[--number-input-ai-gap:clamp(var(--cds-number-input-ai-gap-min),calc(var(--number-input-height)-var(--cds-spacing-06)+1px),var(--cds-number-input-ai-gap-max))]",
  "[--number-input-icon-gap:clamp(var(--cds-spacing-03),calc(var(--number-input-height)-var(--cds-spacing-06)),var(--cds-spacing-05))]",
  "data-number-ai-fluid:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[background-image:var(--cds-ai-input-gradient)]",
  "data-number-ai-fluid:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:[background-image:var(--cds-ai-input-gradient)]",
];

export const numberInputAIFieldClasses = [
  "data-number-input-field:disabled:border-be-border-strong",
  "data-number-input-field:pe-[calc(2*var(--number-input-height)+var(--number-input-ai-gap)+2*var(--cds-spacing-05))]",
  "[div[data-number-ai-status]>&[data-number-input-field]]:pe-[calc(2*var(--number-input-height)+2*var(--number-input-ai-gap)+3*var(--cds-spacing-05)+var(--number-input-icon-gap))]",
  "[div[data-number-ai-fluid][data-number-ai-status]>&[data-number-input-field]]:pe-(--cds-fluid-number-input-ai-padding-inline-end)",
  "[&[data-number-input-field]:has(~[data-input-decorator]_.cf-ai-label):not(:has(~[data-input-decorator]_.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)]",
  "[&[data-number-input-field]:has(~[data-input-decorator]_.cf-ai-label):not(:has(~[data-input-decorator]_.cf-ai-label--revert))]:border-be-ai-border-strong",
  "[&[data-number-input-field]:has(~.cf-ai-label):not(:has(~.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)]",
  "[&[data-number-input-field]:has(~.cf-ai-label):not(:has(~.cf-ai-label--revert))]:border-be-ai-border-strong",
  "[div[data-number-ai-mode=slug]>&[data-number-input-field]:disabled]:[background-image:var(--cds-ai-input-gradient)]",
  "[div[data-number-ai-mode=slug]>&[data-number-input-field]:disabled]:border-be-ai-border-strong",
];

export const numberInputAIDecorationClasses = [
  "[&>[data-input-decorator]>*]:absolute [&>.cf-ai-label]:absolute",
  "[&>[data-input-decorator]>*]:inset-bs-1/2 [&>.cf-ai-label]:inset-bs-1/2",
  "[&>[data-input-decorator]>*]:inset-e-[calc(2*var(--number-input-height)+var(--number-input-ai-gap))] [&>.cf-ai-label]:inset-e-[calc(2*var(--number-input-height)+var(--number-input-ai-gap))]",
  "[&>[data-input-decorator]>*]:transform-[translateY(-50%)] [&>.cf-ai-label]:transform-[translateY(-50%)]",
  "data-number-ai-fluid:[&>[data-input-decorator]>*]:inset-bs-(--cds-fluid-number-input-ai-block-offset) data-number-ai-fluid:[&>.cf-ai-label]:inset-bs-(--cds-fluid-number-input-ai-block-offset)",
  "data-number-ai-fluid:data-number-ai-status:[&>[data-input-decorator]>*]:inset-e-(--cds-fluid-number-input-ai-status-inline-offset) data-number-ai-fluid:data-number-ai-status:[&>.cf-ai-label]:inset-e-(--cds-fluid-number-input-ai-status-inline-offset)",
  "[&>[data-input-decorator]>*]:before:absolute [&>.cf-ai-label]:before:absolute [&>[data-input-decorator]>*]:before:bg-border-subtle [&>.cf-ai-label]:before:bg-border-subtle [&>[data-input-decorator]>*]:before:block-05 [&>.cf-ai-label]:before:block-05 [&>[data-input-decorator]>*]:before:inline-px [&>.cf-ai-label]:before:inline-px",
  "[&>[data-input-decorator]>*]:before:hidden [&>.cf-ai-label]:before:hidden [&>[data-input-decorator]>*]:before:-inset-s-(--number-input-ai-gap) [&>.cf-ai-label]:before:-inset-s-(--number-input-ai-gap)",
  "data-number-ai-status:[&>[data-input-decorator]>*]:before:block data-number-ai-status:[&>.cf-ai-label]:before:block",
  "[&>[data-input-decorator]>.cf-ai-label--revert]:before:inset-bs-03 [&>.cf-ai-label--revert]:before:inset-bs-03 [&>[data-input-decorator]>.cf-ai-label--revert]:before:-inset-s-03 [&>.cf-ai-label--revert]:before:-inset-s-03",
  "data-number-ai-fluid:data-number-ai-status:[&>[data-input-decorator]>*]:before:hidden data-number-ai-fluid:data-number-ai-status:[&>.cf-ai-label]:before:hidden data-number-ai-fluid:[&>[data-input-decorator]>*]:before:hidden data-number-ai-fluid:[&>.cf-ai-label]:before:hidden",
];

export const numberInputAIStatusClasses = [
  "data-number-status:inset-e-[calc(2*var(--number-input-height)+2*var(--number-input-ai-gap)+var(--cds-spacing-05)+var(--number-input-icon-gap))]",
  "[div[data-number-ai-fluid]>&[data-number-status]]:inset-e-05",
];

export function numberInputAIControlsClasses(fluid: boolean) {
  return [
    "[&.cf-number-controls>.cf-number-divider]:hidden",
    "[&.cf-number-controls>button:first-of-type]:before:absolute [&.cf-number-controls>button:first-of-type]:before:inset-e-(--number-input-height) [&.cf-number-controls>button:first-of-type]:before:inline-px [&.cf-number-controls>button:first-of-type]:before:block-05 [&.cf-number-controls>button:first-of-type]:before:bg-border-subtle",
    "[&.cf-number-controls>button:first-of-type]:after:absolute [&.cf-number-controls>button:first-of-type]:after:inset-e-0 [&.cf-number-controls>button:first-of-type]:after:inline-px [&.cf-number-controls>button:first-of-type]:after:block-05 [&.cf-number-controls>button:first-of-type]:after:bg-border-subtle",
    "[&.cf-number-controls>button:focus]:before:hidden [&.cf-number-controls:focus-within>button]:after:hidden [&.cf-number-controls:hover>button]:after:hidden [&.cf-number-controls>button:hover]:before:hidden",
    !fluid &&
      "peer-not-focus:[&.cf-number-controls>button:hover]:shadow-[inset_0_-1px_var(--cds-ai-border-strong)]",
    !fluid &&
      "peer-focus:[&.cf-number-controls>button:first-of-type:hover]:shadow-none",
  ];
}
