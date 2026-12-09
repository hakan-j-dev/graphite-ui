// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// flatpickr가 옮긴 원래 입력과 대체 입력만 꾸미고 설명 안의 다른 입력은 제외한다.
export const datePickerAIFieldClasses = [
  "data-[date-picker-ai-mode=slug]:not-has-[>.cf-ai-label]:block",
  "data-[date-picker-ai-mode=slug]:not-has-[>.cf-ai-label]:[&>.flatpickr-wrapper]:block",
  "data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:*:data-date-picker-display:pe-10",
  "data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:*:data-date-picker-display:pe-10",
  "data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>input.cf-date-picker-input]:[background-image:var(--cds-ai-input-gradient)]",
  "data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>input.cf-date-picker-input]:border-be-ai-border-strong",
  "data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>input.cf-date-picker-input]:pe-10",
  "data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input]:[background-image:var(--cds-ai-input-gradient)]",
  "data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input]:border-be-ai-border-strong",
  "data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input]:pe-10",
  "data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:[&>input.cf-date-picker-input]:[background-image:var(--cds-ai-input-gradient)]",
  "data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:[&>input.cf-date-picker-input]:border-be-ai-border-strong",
  "data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:[&>input.cf-date-picker-input]:pe-10",
  "data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input]:[background-image:var(--cds-ai-input-gradient)]",
  "data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input]:border-be-ai-border-strong",
  "data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input]:pe-10",
];

export const datePickerAIFluidFieldClasses = [
  "data-date-picker-ai-fluid:[&>input.cf-date-picker-input]:pe-10",
  "data-date-picker-ai-fluid:[&>.flatpickr-wrapper>input.cf-date-picker-input]:pe-10",
  "data-date-picker-ai-fluid:data-date-picker-ai-warn:[&>input.cf-date-picker-input]:border-be-transparent",
  "data-date-picker-ai-fluid:data-date-picker-ai-warn:[&>.flatpickr-wrapper>input.cf-date-picker-input]:border-be-transparent",
  "data-date-picker-ai-fluid:data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>input.cf-date-picker-input[readonly]]:border-be-border-subtle",
  "data-date-picker-ai-fluid:data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input[readonly]]:border-be-border-subtle",
];

export const datePickerAIPositions = [
  "data-[date-picker-ai-mode=decorator]:[&>[data-input-decorator]>*]:absolute",
  "data-[date-picker-ai-mode=decorator]:[&>[data-input-decorator]>*]:inset-bs-1/2",
  "data-[date-picker-ai-mode=decorator]:[&>[data-input-decorator]>*]:inset-e-08",
  "data-[date-picker-ai-mode=decorator]:[&>[data-input-decorator]>*]:transform-[translateY(-50%)]",
  "data-date-picker-ai-fluid:data-[date-picker-ai-mode=decorator]:[&>[data-input-decorator]>*]:inset-bs-(--cds-date-picker-fluid-icon-offset)",
  "data-[date-picker-ai-mode=slug]:[&>.cf-ai-label]:absolute",
  "data-[date-picker-ai-mode=slug]:[&>.cf-ai-label]:inset-bs-1/2",
  "data-[date-picker-ai-mode=slug]:[&>.cf-ai-label]:inset-e-08",
  "data-[date-picker-ai-mode=slug]:[&>.cf-ai-label]:transform-[translateY(-50%)]",
  "data-date-picker-ai-fluid:data-[date-picker-ai-mode=slug]:[&>.cf-ai-label]:inset-bs-(--cds-date-picker-fluid-icon-offset)",
];

export const datePickerGenericDecoration =
  "[&:not(:has(.cf-ai-label))>*]:block-05";

// 기존 Svelte의 지우기·상태 아이콘과 AI 조작을 함께 표시하는 경우만 분리한다.
export const datePickerAIClearStatusClasses = [
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:[&>[data-input-decorator]>*]:inset-e-10",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>input.cf-date-picker-input]:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-06))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input]:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-06))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:not-has-[>[data-input-decorator]_.cf-ai-label--revert]:*:data-date-picker-display:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-06))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>input.cf-date-picker-input]:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-07)+var(--cds-spacing-03))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:has-[>[data-input-decorator]_.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input]:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-07)+var(--cds-spacing-03))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=decorator]:has-[>[data-input-decorator]_.cf-ai-label]:has-[>[data-input-decorator]_.cf-ai-label--revert]:*:data-date-picker-display:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-07)+var(--cds-spacing-03))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:[&>.cf-ai-label]:inset-e-10",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:[&>input.cf-date-picker-input]:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-06))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input]:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-06))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:not-has-[>.cf-ai-label--revert]:*:data-date-picker-display:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-06))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:has-[>.cf-ai-label--revert]:[&>input.cf-date-picker-input]:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-07)+var(--cds-spacing-03))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:has-[>.cf-ai-label--revert]:[&>.flatpickr-wrapper>input.cf-date-picker-input]:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-07)+var(--cds-spacing-03))]",
  "data-date-picker-ai-clear-status:data-[date-picker-ai-mode=slug]:has-[>.cf-ai-label]:has-[>.cf-ai-label--revert]:*:data-date-picker-display:pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-07)+var(--cds-spacing-03))]",
];
