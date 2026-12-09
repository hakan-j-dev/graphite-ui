import type { Snippet } from "svelte";
import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";
import type { Instance } from "flatpickr/dist/types/instance";
import type { Options } from "flatpickr/dist/types/options";
import type { CustomLocale, key } from "flatpickr/dist/types/locale";
import type { Readable, Writable } from "svelte/store";
export type DatePickerType =
  "simple" | "single" | "range" | "month" | "year" | "week" | "multiple";
export type DatePickerDateRule =
  | string
  | Date
  | { from: string | Date; to: string | Date }
  | ((date: Date) => boolean);
export type DatePickerDetail = {
  selectedDates: Date[];
  dateStr: string | { from: string; to: string };
};
export type DatePickerProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onchange" | "onerror" | "onclose"
> & {
  datePickerType?: DatePickerType;
  value?: number | string;
  valueFrom?: string;
  valueTo?: string;
  dateFormat?: string;
  displayFormat?: string;
  maxDate?: string | Date | null;
  minDate?: string | Date | null;
  disabledDates?: readonly DatePickerDateRule[];
  enabledDates?: readonly DatePickerDateRule[];
  minRangeDays?: number;
  maxRangeDays?: number;
  initialMonth?: string | Date | null;
  locale?: CustomLocale | key;
  inline?: boolean;
  clearable?: boolean;
  clearButtonLabelText?: string;
  short?: boolean;
  light?: boolean;
  fluid?: boolean;
  portalMenu?: boolean;
  flatpickrProps?: Omit<Options, "mode" | "wrap">;
  calendar?: Instance | null;
  selectedDates?: readonly Date[];
  open?: boolean;
  children?: Snippet;
  onchange?: (event: CustomEvent<string | DatePickerDetail>) => void;
  onclear?: (event: CustomEvent<null>) => void;
  onclose?: (
    event: CustomEvent<
      DatePickerDetail & {
        trigger: "escape-key" | "outside-click" | "select" | "programmatic";
      }
    >,
  ) => void;
  onopen?: (event: CustomEvent<DatePickerDetail>) => void;
  onerror?: (event: CustomEvent<{ error: Error; value: string }>) => void;
};
export type DatePickerInputProps = Omit<
  HTMLInputAttributes,
  "size" | "children"
> & {
  size?: "sm" | "xl";
  helperText?: string;
  iconDescription?: string;
  labelText?: string;
  hideLabel?: boolean;
  invalid?: boolean;
  invalidText?: string;
  warn?: boolean;
  warnText?: string;
  ref?: HTMLInputElement | null;
  selectTextOnFocus?: boolean;
  labelChildren?: Snippet;
  decorator?: Snippet;
  slug?: Snippet;
};
export type CarbonDatePickerContext = {
  range: Readable<boolean>;
  multiple: Readable<boolean>;
  mode: Readable<DatePickerType>;
  inputValue: Writable<number | string>;
  inputValueFrom: Writable<string>;
  inputValueTo: Writable<string>;
  inputIds: Readable<readonly string[]>;
  hasCalendar: Readable<boolean>;
  dateFormat: Readable<string>;
  clearable: Readable<boolean>;
  clearButtonLabelText: Readable<string>;
  isFluid: Readable<boolean>;
  short: () => boolean;
  light: () => boolean;
  clear: () => void;
  add: (data: { id: string; labelText: string }) => void;
  remove: (id: string) => void;
  setReadonly: (id: string, value: boolean) => void;
  setDisabled: (id: string, value: boolean) => void;
  setValidation: (id: string, invalid: boolean, warn: boolean) => void;
  declareRef: (data: { id: string; ref: HTMLInputElement }) => void;
  updateValue: (data: { type: "input" | "change"; value: string }) => void;
  handleFormReset: () => void;
  blurInput: (target: EventTarget | null) => void;
  openCalendar: () => void;
  focusCalendar: () => boolean;
  escape: (event: KeyboardEvent) => void;
};
