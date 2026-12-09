export const checkboxGroupContext = Symbol("careflow:CheckboxGroup");

export type CheckboxGroupContext = {
  readonly selected: readonly unknown[];
  readonly name: string | undefined;
  readonly required: boolean | undefined;
  readonly disabled: boolean;
  readonly readonly: boolean;
  readonly invalid: boolean;
  readonly warn: boolean;
  readonly orientation: "vertical" | "horizontal";
  readonly describedBy: string | undefined;
  update(value: unknown, checked: boolean): void;
};
