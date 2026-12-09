// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Select는 실제로 렌더링된 장식의 관계를 기준으로 AI 외형을 정한다.
export const selectAIPositions =
  "[&>[data-select-decorator]>*]:absolute [&>[data-select-decorator]>*]:inset-bs-1/2 [&>[data-select-decorator]>*]:inset-e-(--cds-select-ai-inline-end) [&>[data-select-decorator]>*]:mt-(--cds-select-ai-margin-block-start) [&>[data-select-decorator]>*]:transform-[translateY(-50%)] [&>.cf-ai-label]:absolute [&>.cf-ai-label]:inset-bs-1/2 [&>.cf-ai-label]:inset-e-(--cds-select-ai-inline-end) [&>.cf-ai-label]:mt-(--cds-select-ai-margin-block-start) [&>.cf-ai-label]:transform-[translateY(-50%)] [&>[data-select-decorator]>*]:before:absolute [&>[data-select-decorator]>*]:before:content-[''] [&>[data-select-decorator]>*]:before:bg-border-subtle-01 [&>[data-select-decorator]>*]:before:block-05 [&>[data-select-decorator]>*]:before:inline-(--cds-select-ai-divider-width) [&>[data-select-decorator]>*]:after:absolute [&>[data-select-decorator]>*]:after:content-[''] [&>[data-select-decorator]>*]:after:bg-border-subtle-01 [&>[data-select-decorator]>*]:after:block-05 [&>[data-select-decorator]>*]:after:inline-(--cds-select-ai-divider-width) [&>.cf-ai-label]:before:absolute [&>.cf-ai-label]:before:content-[''] [&>.cf-ai-label]:before:bg-border-subtle-01 [&>.cf-ai-label]:before:block-05 [&>.cf-ai-label]:before:inline-(--cds-select-ai-divider-width) [&>.cf-ai-label]:after:absolute [&>.cf-ai-label]:after:content-[''] [&>.cf-ai-label]:after:bg-border-subtle-01 [&>.cf-ai-label]:after:block-05 [&>.cf-ai-label]:after:inline-(--cds-select-ai-divider-width) [&>[data-select-decorator]>*]:before:hidden [&>[data-select-decorator]>*]:before:inset-s-(--cds-select-ai-divider-inline-offset) [&>[data-select-decorator]>*]:after:block [&>[data-select-decorator]>*]:after:inset-bs-0 [&>[data-select-decorator]>*]:after:inset-e-(--cds-select-ai-divider-inline-offset) [&>.cf-ai-label]:before:hidden [&>.cf-ai-label]:before:inset-s-(--cds-select-ai-divider-inline-offset) [&>.cf-ai-label]:after:block [&>.cf-ai-label]:after:inset-bs-0 [&>.cf-ai-label]:after:inset-e-(--cds-select-ai-divider-inline-offset) [&.cf-select-input-wrapper[data-select-status]>[data-select-decorator]>*]:before:block [&.cf-select-input-wrapper[data-select-status]>.cf-ai-label]:before:block [&>[data-select-decorator]>.cf-ai-label--revert]:inset-e-(--cds-select-ai-revert-inline-end) [&>[data-select-decorator]>.cf-ai-label--revert]:before:inset-bs-03 [&>[data-select-decorator]>.cf-ai-label--revert]:before:inset-s-0 [&>[data-select-decorator]>.cf-ai-label--revert]:after:inset-bs-03 [&>[data-select-decorator]>.cf-ai-label--revert]:after:-inset-e-(--cds-select-ai-divider-width) [&>.cf-ai-label--revert]:inset-e-(--cds-select-ai-revert-inline-end) [&>.cf-ai-label--revert]:before:inset-bs-03 [&>.cf-ai-label--revert]:before:inset-s-0 [&>.cf-ai-label--revert]:after:inset-bs-03 [&>.cf-ai-label--revert]:after:-inset-e-(--cds-select-ai-divider-width)";

export const selectAIFluidPositions =
  "[&.cf-select-input-wrapper[data-select-fluid]>[data-select-decorator]>*]:inset-bs-(--cds-fluid-select-ai-block-start) [&.cf-select-input-wrapper[data-select-fluid]>[data-select-decorator]>*]:inset-e-09 [&.cf-select-input-wrapper[data-select-fluid]>.cf-ai-label]:inset-bs-(--cds-fluid-select-ai-block-start) [&.cf-select-input-wrapper[data-select-fluid]>.cf-ai-label]:inset-e-09 [&.cf-select-input-wrapper[data-select-fluid]>[data-select-decorator]>.cf-ai-label]:before:hidden [&.cf-select-input-wrapper[data-select-fluid]>.cf-ai-label]:before:hidden";

export const selectAIStatusPosition = "[&.cf-select-status-icon]:inset-e-11";

export function selectAIFieldClasses({
  slug,
  status,
  fluid,
  invalid,
}: {
  slug: boolean;
  status: boolean;
  fluid: boolean;
  invalid: boolean;
}) {
  return [
    slug
      ? "[&:has(~.cf-ai-label):not(:has(~.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)] [&:has(~.cf-ai-label):not(:has(~.cf-ai-label--revert))]:border-be-ai-border-strong"
      : "[&:has(~[data-select-decorator]_.cf-ai-label):not(:has(~[data-select-decorator]_.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)] [&:has(~[data-select-decorator]_.cf-ai-label):not(:has(~[data-select-decorator]_.cf-ai-label--revert))]:border-be-ai-border-strong",
    fluid && invalid
      ? slug
        ? "[&:has(~.cf-ai-label)]:pe-07"
        : "[&:has(~[data-select-decorator])]:pe-07"
      : slug
        ? status
          ? "[&:has(~.cf-ai-label)]:pe-12"
          : "[&:has(~.cf-ai-label)]:pe-10"
        : status
          ? "[&:has(~[data-select-decorator])]:pe-12"
          : "[&:has(~[data-select-decorator])]:pe-10",
  ];
}
