// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 공용 ListBox와 Checkbox의 본체를 유지하며 MultiSelect의 조합 규격만 연결한다.
export function multiSelectCompositionClasses({
  filterable,
  selected,
  readonly,
  fluid,
}: {
  filterable: boolean;
  selected: boolean;
  readonly: boolean;
  fluid: boolean;
}) {
  return [
    "[&_.cf-tag]:shrink-0 [&_.cf-tag]:min-inline-0 [&_.cf-tag]:my-0 [&_.cf-tag]:ms-05 [&_.cf-tag]:me-03 rtl:[&_.cf-tag]:ms-03",
    filterable && "[&_.cf-tag]:me-0",
    fluid &&
      filterable &&
      "[&_.cf-tag]:mt-(--cds-multi-select-fluid-tag-margin-block-start)",
    readonly &&
      "[&_.cf-tag]:bg-transparent [&_.cf-tag]:text-text-primary [&_.cf-tag]:[box-shadow:0_0_0_1px_var(--cds-border-subtle)] [&_.cf-tag_svg]:fill-icon-disabled [&_.cf-tag_[role=button]]:cursor-default [&_.cf-tag_[role=button]]:hover:bg-transparent",
    selected && !filterable && "**:data-list-box-field:ps-0",
    readonly &&
      "**:data-list-box-field:cursor-default **:data-list-box-menu-icon:cursor-default [&_[data-list-box-menu-icon]_svg]:fill-icon-disabled",
  ];
}
export function multiSelectCheckboxClasses(wrap: boolean) {
  return [
    "flex flex-col flex-auto items-center block-full inline-full mb-[calc(var(--cds-spacing-02)-1px)] [&>label]:min-inline-auto [&>label]:text-inherit [&>label]:inline-block [&>label]:inline-full [&>label]:overflow-hidden [&>label]:ps-(--cds-multi-select-checkbox-padding-inline-start) [&>label]:text-ellipsis [&>label]:whitespace-nowrap [&>label>span:only-child]:block [&>label]:before:inset-bs-01 [&>label]:after:inset-bs-(--cds-multi-select-checkbox-check-block-offset) [&>input:indeterminate+label]:after:inset-bs-(--cds-multi-select-checkbox-mixed-block-offset)",
    wrap &&
      "[&>label]:whitespace-normal [&>label]:text-clip [&>label]:overflow-visible [&>label>span]:block [&>label>span]:whitespace-normal [&>label>span]:wrap-break-word [&>label>span]:overflow-visible",
  ];
}
export function multiSelectInputClasses({
  fluid,
  inline,
  selected,
  disabled,
  readonly,
  invalid,
  warn,
  light,
  filled,
}: {
  fluid: boolean;
  inline: boolean;
  selected: boolean;
  disabled: boolean;
  readonly: boolean;
  invalid: boolean;
  warn: boolean;
  light: boolean;
  filled: boolean;
}) {
  return [
    "cf-multi-select-input type-body-compact-01 relative box-border inline-full block-full min-inline-0 rounded-00 border-2 border-transparent bg-transparent bg-clip-padding-box text-text-primary text-ellipsis outline-none placeholder:text-text-placeholder forced-colors:[outline:1px_solid_ButtonText]",
    fluid
      ? "pt-[calc(var(--cds-spacing-07)+1px)] pb-[calc(var(--cds-spacing-04)+1px)] border-be"
      : "py-0",
    selected ? "ps-0" : "ps-05",
    filled
      ? invalid || warn
        ? "pe-(--cds-list-box-filled-status-padding)"
        : "pe-(--cds-list-box-filled-padding)"
      : invalid || warn
        ? "pe-10"
        : "pe-09",
    disabled
      ? "cursor-not-allowed text-text-disabled placeholder:text-text-disabled"
      : readonly
        ? "cursor-default"
        : "cursor-text",
    !disabled &&
      !readonly &&
      "[transition:background-color_var(--list-box-duration)_var(--list-box-easing)] motion-reduce:transition-none",
    !inline && light && "bg-field-02",
    inline && "bg-transparent border-be-0",
    readonly && "bg-transparent",
  ];
}
export function multiSelectOptionClasses({
  selected,
  selectAll,
  groupHeaderBefore,
  light,
}: {
  selected: boolean;
  selectAll: boolean;
  groupHeaderBefore: boolean;
  light: boolean;
}) {
  return [
    light
      ? "*:data-list-box-option:border-bs-border-subtle"
      : "*:data-list-box-option:border-bs-border-subtle-01",
    "in-data-[layer='2']:*:data-list-box-option:border-bs-border-subtle-02 in-data-[layer='3']:*:data-list-box-option:border-bs-border-subtle-03",
    selectAll && "[&:nth-child(2)>[data-list-box-option]]:border-bs-0",
    selectAll &&
      "[&:first-child>[data-list-box-option]]:mx-0 [&:first-child>[data-list-box-option]]:px-05 [&:first-child>[data-list-box-option]]:border-be [&:first-child>[data-list-box-option]]:border-be-border-subtle-01",
    groupHeaderBefore && "*:data-list-box-option:border-bs-transparent",
    selected &&
      "[&:first-child[data-list-box-highlighted]]:outline-none [&:first-child[data-list-box-highlighted]]:before:absolute [&:first-child[data-list-box-highlighted]]:before:inset-0 [&:first-child[data-list-box-highlighted]]:before:inline-full [&:first-child[data-list-box-highlighted]]:before:block-full [&:first-child[data-list-box-highlighted]]:before:border-2 [&:first-child[data-list-box-highlighted]]:before:border-bs [&:first-child[data-list-box-highlighted]]:before:border-focus [&:first-child[data-list-box-highlighted]]:before:content-['']",
  ];
}
export function multiSelectGroupHeaderClasses(inline: boolean) {
  return [
    "cf-multi-select-group-header type-label-01 cursor-default text-text-secondary pt-05 pb-03",
    inline ? "px-03" : "px-05",
  ];
}
