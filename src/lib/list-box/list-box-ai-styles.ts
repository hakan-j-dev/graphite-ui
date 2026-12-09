// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 목록 장식의 실제 DOM과 입력값을 분리하고 고정 SCSS의 위치·구분선을 따른다.
const decoratorCommon =
  "[&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:absolute [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:mt-(--cds-list-box-ai-block-margin) [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:transform-[translateY(-50%)] [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:absolute [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:mt-(--cds-list-box-ai-block-margin) [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:transform-[translateY(-50%)]";
const decoratorTop =
  "[&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:inset-bs-1/2 [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:inset-bs-1/2";
const decoratorFluidTop =
  "[&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:inset-bs-(--cds-fluid-list-box-ai-block-offset) [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:inset-bs-(--cds-fluid-list-box-ai-block-offset)";
const decoratorEnd =
  "[&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:inset-e-(--cds-list-box-ai-inline-offset) [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:inset-e-(--cds-list-box-ai-inline-offset)";
const decoratorSelectedEnd =
  "[&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:inset-e-(--cds-list-box-ai-selected-inline-offset) [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:inset-e-(--cds-list-box-ai-selected-inline-offset)";
const decoratorBefore =
  "[&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:before:-inset-s-(--cds-list-box-ai-divider-offset) [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:before:-inset-e-(--cds-list-box-ai-divider-offset) [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:before:inset-bs-px [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:before:-inset-s-(--cds-list-box-ai-divider-offset) [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:before:-inset-e-(--cds-list-box-ai-divider-offset) [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:before:inset-bs-px";
const decoratorBeforeShown =
  "[&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:before:block [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:before:block";
const decoratorBeforeScaffold =
  "[&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:before:absolute [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:before:bg-border-subtle-01 [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:before:block-05 [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:before:inline-px [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:before:content-[''] [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:before:absolute [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:before:bg-border-subtle-01 [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:before:block-05 [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:before:inline-px [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:before:content-['']";
const decoratorAfter =
  "[&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:after:absolute [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:after:bg-border-subtle-01 [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:after:block-05 [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:after:inline-px [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:after:content-[''] [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:after:block [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:after:inset-bs-px [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child))]:after:-inset-e-(--cds-list-box-ai-divider-offset) [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:after:absolute [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:after:bg-border-subtle-01 [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:after:block-05 [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:after:inline-px [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:after:content-[''] [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:after:block [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:after:inset-bs-px [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child]:after:-inset-e-(--cds-list-box-ai-divider-offset)";
const decoratorRevert =
  "[&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child)).cf-ai-label--revert]:before:inset-bs-03 [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child)).cf-ai-label--revert]:before:-inset-e-px [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child)).cf-ai-label--revert]:after:inset-bs-03 [&>[data-input-decorator]>:not([data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child)).cf-ai-label--revert]:after:-inset-e-px [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child.cf-ai-label--revert]:before:inset-bs-03 [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child.cf-ai-label--revert]:before:-inset-e-px [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child.cf-ai-label--revert]:after:inset-bs-03 [&>[data-input-decorator]>[data-list-box-decorator-proxy]>.cf-ai-label:only-child.cf-ai-label--revert]:after:-inset-e-px";
const slugCommon =
  "[&_.cf-ai-label]:absolute [&_.cf-ai-label]:mt-(--cds-list-box-ai-block-margin) [&_.cf-ai-label]:transform-[translateY(-50%)]";
const slugTop = "[&_.cf-ai-label]:inset-bs-1/2";
const slugFluidTop =
  "[&_.cf-ai-label]:inset-bs-(--cds-fluid-list-box-ai-block-offset)";
const slugEnd = "[&_.cf-ai-label]:inset-e-(--cds-list-box-ai-inline-offset)";
const slugSelectedEnd =
  "[&_.cf-ai-label]:inset-e-(--cds-list-box-ai-selected-inline-offset)";
const slugFluidStatusEnd = "[&_.cf-ai-label]:inset-e-08";
const slugFluidFilledStatusEnd = "[&_.cf-ai-label]:inset-e-10";
const slugBefore =
  "[&_.cf-ai-label]:before:-inset-s-(--cds-list-box-ai-divider-offset) [&_.cf-ai-label]:before:-inset-e-(--cds-list-box-ai-divider-offset) [&_.cf-ai-label]:before:inset-bs-px";
const slugBeforeShown = "[&_.cf-ai-label]:before:block";
const slugBeforeHidden = "[&_.cf-ai-label]:before:hidden";
const slugBeforeScaffold =
  "[&_.cf-ai-label]:before:absolute [&_.cf-ai-label]:before:bg-border-subtle-01 [&_.cf-ai-label]:before:block-05 [&_.cf-ai-label]:before:inline-px [&_.cf-ai-label]:before:content-['']";
const slugAfter =
  "[&_.cf-ai-label]:after:absolute [&_.cf-ai-label]:after:bg-border-subtle-01 [&_.cf-ai-label]:after:block-05 [&_.cf-ai-label]:after:inline-px [&_.cf-ai-label]:after:content-[''] [&_.cf-ai-label]:after:block [&_.cf-ai-label]:after:inset-bs-px [&_.cf-ai-label]:after:-inset-e-(--cds-list-box-ai-divider-offset)";
const slugRevert =
  "[&_.cf-ai-label--revert]:before:inset-bs-03 [&_.cf-ai-label--revert]:before:-inset-e-px [&_.cf-ai-label--revert]:after:inset-bs-03 [&_.cf-ai-label--revert]:after:-inset-e-px";
const decoratorProxy =
  "[&>[data-input-decorator]>[data-list-box-decorator-proxy]:has(>.cf-ai-label:only-child)]:contents";

export type ListBoxAIState = {
  slug: boolean;
  fluid: boolean;
  inline: boolean;
  status: false | "invalid" | "warn";
  filled: boolean;
  hasSelection: boolean;
};

export function listBoxAIPositionClasses(state: ListBoxAIState) {
  const slug = state.slug;
  return [
    slug ? slugCommon : decoratorCommon,
    !slug && decoratorProxy,
    state.fluid
      ? slug
        ? slugFluidTop
        : decoratorFluidTop
      : slug
        ? slugTop
        : decoratorTop,
    slug && state.fluid && state.status
      ? state.filled
        ? slugFluidFilledStatusEnd
        : slugFluidStatusEnd
      : state.hasSelection
        ? slug
          ? slugSelectedEnd
          : decoratorSelectedEnd
        : slug
          ? slugEnd
          : decoratorEnd,
    slug ? slugBefore : decoratorBefore,
    slug && (state.status === "warn" || (state.fluid && state.status))
      ? slugBeforeHidden
      : slug
        ? slugBeforeShown
        : decoratorBeforeShown,
    state.status && (slug ? slugBeforeScaffold : decoratorBeforeScaffold),
    slug ? slugAfter : decoratorAfter,
    slug ? slugRevert : decoratorRevert,
  ];
}
const decoratorGradient =
  "[&:has(>[data-input-decorator]_.cf-ai-label):not(:has(>[data-input-decorator]_.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)] [&:has(>[data-input-decorator]_.cf-ai-label):not(:has(>[data-input-decorator]_.cf-ai-label--revert))]:border-be-ai-border-strong";
const nestedDecoratorGradient =
  "[&:has(>*>[data-input-decorator]_.cf-ai-label):not(:has(>*>[data-input-decorator]_.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)] [&:has(>*>[data-input-decorator]_.cf-ai-label):not(:has(>*>[data-input-decorator]_.cf-ai-label--revert))]:border-be-ai-border-strong";
const slugGradient =
  "[&:has(.cf-ai-label):not(:has(.cf-ai-label--revert))]:[background-image:var(--cds-ai-input-gradient)] [&:has(.cf-ai-label):not(:has(.cf-ai-label--revert))]:border-be-ai-border-strong";
export function listBoxAIContainerClasses(
  slug: boolean,
  nestedDecorator = false,
) {
  return slug
    ? slugGradient
    : nestedDecorator
      ? nestedDecoratorGradient
      : decoratorGradient;
}

const decoratorField =
  "[&:has(~[data-input-decorator]_.cf-ai-label):not(:has(~[data-input-decorator]_.cf-ai-label--revert))]:bg-transparent [&:has(~[data-input-decorator]_.cf-ai-label):not(:has(~[data-input-decorator]_.cf-ai-label--revert))]:border-be-ai-border-strong";
const slugField =
  "[&:has(~.cf-ai-label,~*_.cf-ai-label):not(:has(~.cf-ai-label--revert,~*_.cf-ai-label--revert))]:bg-transparent [&:has(~.cf-ai-label,~*_.cf-ai-label):not(:has(~.cf-ai-label--revert,~*_.cf-ai-label--revert))]:border-be-ai-border-strong";
const decoratorClearRevertPadding =
  "[&:has(~[data-input-decorator]_.cf-ai-label--revert)]:pe-[calc(var(--cds-list-box-filled-status-padding)+var(--cds-spacing-05))]";
const slugClearRevertPadding =
  "[&:has(~.cf-ai-label--revert,~*_.cf-ai-label--revert)]:pe-[calc(var(--cds-list-box-filled-status-padding)+var(--cds-spacing-05))]";
export function dropdownAIFieldClasses(state: ListBoxAIState) {
  return [
    // Svelte의 선택 해제 API를 AI와 함께 쓸 때 두 행동이 긴 표시값에 가려지지 않게 한다.
    state.hasSelection
      ? state.status && !state.fluid
        ? "pe-(--cds-list-box-ai-filled-status-padding)"
        : "pe-(--cds-list-box-filled-status-padding)"
      : state.fluid && state.status
        ? "pe-10"
        : state.status
          ? "pe-12"
          : "pe-10",
    state.hasSelection &&
      (!state.status || state.fluid) &&
      (state.slug ? slugClearRevertPadding : decoratorClearRevertPadding),
    state.slug ? slugField : decoratorField,
    state.inline && "border-transparent",
  ];
}
export function comboBoxAIInputClasses(state: ListBoxAIState) {
  return [
    "border-be-transparent",
    state.fluid
      ? state.filled
        ? state.status
          ? "pe-(--cds-fluid-list-box-ai-filled-status-padding)"
          : "pe-12"
        : "pe-10"
      : state.filled
        ? state.status
          ? "pe-(--cds-list-box-ai-filled-status-padding)"
          : "pe-(--cds-list-box-filled-status-padding)"
        : state.status
          ? "pe-12"
          : "pe-10",
  ];
}
export function listBoxAIStatusClass(state: ListBoxAIState) {
  return state.fluid
    ? "inset-e-05"
    : state.hasSelection
      ? "inset-e-(--cds-list-box-ai-selected-status-offset)"
      : "inset-e-(--cds-list-box-ai-status-offset)";
}
