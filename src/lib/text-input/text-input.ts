import type { Snippet } from "svelte";
import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";

export type TextInputSize = "xs" | "sm" | "xl";
export type TextInputValue = string | number | null;
export type TextInputWrapperEvents = Pick<
  HTMLAttributes<HTMLDivElement>,
  "onclick" | "onmouseover" | "onmouseenter" | "onmouseleave"
>;
export type TextInputCommonProps = {
  size?: TextInputSize;
  value?: TextInputValue;
  light?: boolean;
  helperText?: string;
  labelText?: string;
  hideLabel?: boolean;
  invalid?: boolean;
  invalidText?: string;
  warn?: boolean;
  warnText?: string;
  ref?: HTMLInputElement | null;
  inline?: boolean;
  fluid?: boolean;
  selectTextOnFocus?: boolean;
  labelChildren?: Snippet;
};
export type TextInputProps = Omit<
  HTMLInputAttributes,
  | "size"
  | "value"
  | "children"
  | "oninput"
  | "onchange"
  | keyof TextInputWrapperEvents
> &
  TextInputWrapperEvents &
  TextInputCommonProps & {
    maxCount?: number;
    decorator?: Snippet;
    /** @deprecated decorator를 사용한다. */
    slug?: Snippet;
    oninput?: (event: CustomEvent<TextInputValue>) => void;
    onchange?: (event: CustomEvent<TextInputValue>) => void;
  };
export type PasswordInputProps = Omit<
  HTMLInputAttributes,
  "size" | "value" | "children" | "type" | keyof TextInputWrapperEvents
> &
  TextInputWrapperEvents &
  TextInputCommonProps & {
    type?: "text" | "password";
    hidePasswordLabel?: string;
    showPasswordLabel?: string;
    tooltipAlignment?: "start" | "center" | "end";
    tooltipPosition?: "top" | "right" | "bottom" | "left";
    portalTooltip?: boolean;
  };
export type TextInputRootProps = TextInputProps &
  Pick<
    PasswordInputProps,
    | "hidePasswordLabel"
    | "showPasswordLabel"
    | "tooltipAlignment"
    | "tooltipPosition"
    | "portalTooltip"
  > & {
    password?: boolean;
    passwordType?: "text" | "password";
    onnativeinput?: HTMLInputAttributes["oninput"];
    onnativechange?: HTMLInputAttributes["onchange"];
  };

export const textInputFocus =
  "focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 active:outline-2 active:outline-solid active:outline-focus active:-outline-offset-2 [@media_screen_and_(prefers-contrast)]:focus:outline-dotted [@media_screen_and_(prefers-contrast)]:active:outline-dotted forced-colors:focus:outline-[Highlight] forced-colors:active:outline-[Highlight]";
export const textInputMotion =
  "[transition:background-color_var(--input-motion-duration)_var(--input-motion-easing),outline_var(--input-motion-duration)_var(--input-motion-easing)] motion-reduce:transition-none";
export function textInputHeight(size?: TextInputSize) {
  return size === "xs"
    ? "block-size-xs"
    : size === "sm"
      ? "block-size-sm"
      : size === "xl"
        ? "block-size-lg"
        : "block-size-md";
}
export function textInputClasses({
  size,
  light = false,
  disabled = false,
  readonly = false,
  fluid = false,
  invalid = false,
  warn = false,
  password = false,
  paddingClass,
}: {
  size?: TextInputSize;
  light?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  fluid?: boolean;
  invalid?: boolean;
  warn?: boolean;
  password?: boolean;
  paddingClass?: string;
}) {
  const status = invalid || warn;
  return [
    "cf-text-input-field type-sans type-body-compact-01 box-border m-0 inline-full min-inline-0 rounded-00 border-0 ps-05 caret-text-primary outline-2 outline-solid -outline-offset-2 placeholder:text-text-placeholder placeholder:opacity-100 [&::-ms-reveal]:hidden [&::-ms-clear]:hidden disabled:cursor-not-allowed disabled:text-text-disabled disabled:[-webkit-text-fill-color:var(--cds-text-disabled)] disabled:placeholder:text-text-disabled disabled:outline-transparent",
    readonly ? "disabled:border-border-subtle" : "disabled:border-transparent",
    textInputMotion,
    fluid
      ? "block-10 min-block-10 pt-07 pb-(--cds-fluid-text-input-padding-block-end)"
      : [textInputHeight(size), "py-0"],
    disabled
      ? [
          "cursor-not-allowed text-text-disabled [-webkit-text-fill-color:var(--cds-text-disabled)] placeholder:text-text-disabled outline-transparent border-be border-transparent",
          readonly
            ? "[background:transparent] border-border-subtle"
            : light
              ? "bg-field-02"
              : "bg-field",
        ]
      : [
          readonly
            ? "[background:transparent] border-be border-border-subtle"
            : [
                light ? "bg-field-02" : "bg-field",
                fluid && status ? "border-0" : "border-be border-border-strong",
              ],
          fluid && readonly ? "text-text-secondary" : "text-text-primary",
          fluid && status
            ? "outline-none focus:outline-none active:outline-none"
            : [
                textInputFocus,
                invalid
                  ? "outline-support-error [@media_screen_and_(prefers-contrast)]:outline-dotted"
                  : "outline-transparent",
              ],
        ],
    paddingClass ??
      (password
        ? fluid
          ? "pe-08"
          : status || readonly
            ? size === "xs"
              ? "pe-[calc(var(--cds-size-xs)+var(--cds-spacing-06))]"
              : size === "sm"
                ? "pe-[calc(var(--cds-size-sm)+var(--cds-spacing-06))]"
                : size === "xl"
                  ? "pe-[calc(var(--cds-size-lg)+var(--cds-spacing-06))]"
                  : "pe-[calc(var(--cds-size-md)+var(--cds-spacing-06))]"
            : size === "xs"
              ? "pe-size-xs"
              : size === "sm"
                ? "pe-size-sm"
                : size === "xl"
                  ? "pe-size-lg"
                  : "pe-size-md"
        : (!fluid && status) || readonly
          ? "pe-08"
          : "pe-05"),
  ];
}
