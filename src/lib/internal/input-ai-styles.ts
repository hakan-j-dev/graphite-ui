// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 장식의 실제 DOM과 되돌리기 표시를 입력값과 독립적으로 대조한다.
const decoratorGradient =
  "[&:has(~[data-input-decorator]_.cf-ai-label):not(:has(~[data-input-decorator]_.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)]";
const slugGradient =
  "[&:has(~.cf-ai-label):not(:has(~.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)]";
const decoratorBorder =
  "[&:has(~[data-input-decorator]_.cf-ai-label):not(:has(~[data-input-decorator]_.cf-ai-label--revert))]:border-be-ai-border-strong";
const slugBorder =
  "[&:has(~.cf-ai-label):not(:has(~.cf-ai-label--revert))]:border-be-ai-border-strong";
const decoratorPadding = "[&:has(~[data-input-decorator]>*)]:pe-08";
const slugPadding = "[&:has(~.cf-ai-label)]:pe-08";
const decoratorStatusPadding = "[&:has(~[data-input-decorator]>*)]:pe-10";
const slugStatusPadding = "[&:has(~.cf-ai-label)]:pe-10";

export const textInputAIPositions =
  "[&>[data-input-decorator]>*]:absolute [&_.cf-ai-label]:absolute [&>[data-input-decorator]>*]:inset-bs-1/2 [&_.cf-ai-label]:inset-bs-1/2 [&>[data-input-decorator]>*]:inset-e-05 [&_.cf-ai-label]:inset-e-05 [&>[data-input-decorator]>*]:transform-[translateY(-50%)] [&_.cf-ai-label]:transform-[translateY(-50%)]";
export const textInputAIFluidPositions =
  "[&[data-input-fluid]>[data-input-decorator]>*]:inset-bs-(--cds-fluid-text-input-ai-label-block-offset) [&[data-input-fluid]_.cf-ai-label]:inset-bs-(--cds-fluid-text-input-ai-label-block-offset)";
export const textInputAIStatusPosition =
  "*:data-[text-input-status=invalid]:inset-e-08 *:data-[text-input-status=warn]:inset-e-08";
export const textInputGenericDecoration =
  "[&:not(:has(.cf-ai-label))>*]:block-05";

export const textAreaAIPositions =
  "[&>[data-input-decorator]>*]:absolute [&>.cf-ai-label]:absolute [&>[data-input-decorator]>*]:inset-bs-04 [&>.cf-ai-label]:inset-bs-04 [&>[data-input-decorator]>*]:inset-e-05 [&>.cf-ai-label]:inset-e-05 [&>[data-input-decorator]>.cf-ai-label--revert]:inset-bs-02 [&>.cf-ai-label--revert]:inset-bs-02 [&>[data-input-decorator]>.cf-ai-label--revert]:inset-e-03 [&>.cf-ai-label--revert]:inset-e-03 [&>[data-input-decorator]>.cf-ai-label--revert]:transform-[translate(0)] [&>.cf-ai-label--revert]:transform-[translate(0)]";
export const textAreaAIStatusPositions =
  "[&:is([data-invalid],[data-warn])>[data-input-decorator]>*]:inset-e-08 [&:is([data-invalid],[data-warn])>.cf-ai-label]:inset-e-08 [&:is([data-invalid],[data-warn])>[data-input-decorator]>.cf-ai-label--revert]:inset-e-07 [&:is([data-invalid],[data-warn])>.cf-ai-label--revert]:inset-e-07";
export const textAreaAIFluidStatusPositions =
  "[&:is([data-invalid],[data-warn])>[data-input-decorator]>*]:inset-e-05 [&:is([data-invalid],[data-warn])>.cf-ai-label]:inset-e-05 [&:is([data-invalid],[data-warn])>[data-input-decorator]>.cf-ai-label--revert]:inset-e-05 [&:is([data-invalid],[data-warn])>.cf-ai-label--revert]:inset-e-05";
const textAreaFluidDecorator =
  "[&:has([data-input-decorator]_.cf-ai-label):not(:has([data-input-decorator]_.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)] [&:has([data-input-decorator]_.cf-ai-label):not(:has([data-input-decorator]_.cf-ai-label--revert))]:border-be-ai-border-strong";
const textAreaFluidSlug =
  "[&:has(.cf-ai-label):not(:has(.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)] [&:has(.cf-ai-label):not(:has(.cf-ai-label--revert))]:border-be-ai-border-strong";

type InputAIState = {
  slug: boolean;
  status: boolean;
  fluid: boolean;
};

function fieldClasses({ slug, status }: InputAIState, fluidPadding: boolean) {
  return [
    slug ? slugGradient : decoratorGradient,
    slug ? slugBorder : decoratorBorder,
    fluidPadding
      ? "pe-08"
      : status
        ? slug
          ? slugStatusPadding
          : decoratorStatusPadding
        : slug
          ? slugPadding
          : decoratorPadding,
  ];
}

export function inputAIFieldClasses(state: InputAIState) {
  return fieldClasses(state, state.fluid);
}

export function textAreaAIFieldClasses(state: InputAIState) {
  // TextArea의 일반 장식 선택자가 상태용 여백·AI 경계 제거보다 우선한다.
  return fieldClasses({ ...state, status: false }, false);
}

export function textAreaAIWrapperClasses(slug: boolean) {
  return slug ? textAreaFluidSlug : textAreaFluidDecorator;
}
