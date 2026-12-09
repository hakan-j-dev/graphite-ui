export function formLabelClasses(fluid: boolean) {
  return [
    "inline-block type-form-label text-text-secondary align-baseline [fieldset[disabled]_&]:text-text-disabled",
    fluid
      ? "absolute z-1 m-0 inset-bs-(--cds-fluid-form-label-offset) inset-s-05"
      : "mb-03",
  ];
}
