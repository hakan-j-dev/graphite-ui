import type { Snippet } from "svelte";
import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";
import type { Readable } from "svelte/store";
export type TimePickerProps = Omit<
  HTMLInputAttributes,
  | "size"
  | "children"
  | "value"
  | "onclick"
  | "onmouseover"
  | "onmouseenter"
  | "onmouseleave"
> &
  Pick<
    HTMLAttributes<HTMLDivElement>,
    "onclick" | "onmouseover" | "onmouseenter" | "onmouseleave"
  > & {
    size?: "sm" | "xl";
    value?: number | string;
    light?: boolean;
    labelText?: string;
    hideLabel?: boolean;
    invalid?: boolean;
    invalidText?: string;
    warn?: boolean;
    warnText?: string;
    helperText?: string;
    ref?: HTMLInputElement | null;
    fluid?: boolean;
    selectTextOnFocus?: boolean;
    labelChildren?: Snippet;
    children?: Snippet;
  };
export type TimePickerSelectProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onchange" | "oninput" | "onfocus" | "onblur"
> & {
  value?: number | string;
  disabled?: boolean;
  readonly?: boolean;
  readonlyText?: string;
  iconDescription?: string;
  labelText?: string;
  name?: string;
  ref?: HTMLSelectElement | null;
  labelChildren?: Snippet;
  children?: Snippet;
  onchange?: (
    event: Event & { currentTarget: EventTarget & HTMLSelectElement },
  ) => void;
  oninput?: (
    event: Event & { currentTarget: EventTarget & HTMLSelectElement },
  ) => void;
  onfocus?: (
    event: FocusEvent & { currentTarget: EventTarget & HTMLSelectElement },
  ) => void;
  onblur?: (
    event: FocusEvent & { currentTarget: EventTarget & HTMLSelectElement },
  ) => void;
};
export type CarbonTimePickerContext = {
  readonly: Readable<boolean>;
  disabled: Readable<boolean>;
  readonly isFluid: boolean;
  readonly size: "sm" | "xl" | undefined;
  readonly light: boolean;
  registerSelect: () => () => void;
};
export type { CarbonSelectContext as CarbonTimePickerSelectContext } from "../select/select-context.js";
