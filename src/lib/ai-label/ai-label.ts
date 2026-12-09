import type { Boundary, Placement } from "@floating-ui/dom";
import type { Snippet } from "svelte";
import type { HTMLAttributes, MouseEventHandler } from "svelte/elements";

export type AILabelSize = "mini" | "2xs" | "xs" | "sm" | "md" | "lg" | "xl";
export type AILabelDeprecatedAlignment =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "left-top"
  | "left-bottom"
  | "right-top"
  | "right-bottom";
export type AILabelAlignment = Placement | AILabelDeprecatedAlignment;
export type DeprecatedAlignment = AILabelDeprecatedAlignment;
export type NewAlignment = Placement;
export type Alignment = AILabelAlignment;
export type AILabelProps = Omit<
  HTMLAttributes<HTMLElement>,
  "children" | "ref"
> & {
  aiText?: string;
  aiTextLabel?: string;
  textLabel?: string;
  kind?: "default" | "inline";
  size?: AILabelSize;
  slugLabel?: string;
  align?: AILabelAlignment;
  autoAlign?: boolean;
  autoAlignBoundary?: Boundary;
  alignmentAxisOffset?: number;
  backgroundToken?: "layer" | "background";
  caret?: boolean;
  border?: boolean;
  dropShadow?: boolean;
  highContrast?: boolean;
  isTabTip?: boolean;
  defaultOpen?: boolean;
  as?: keyof HTMLElementTagNameMap;
  disabled?: boolean;
  revertActive?: boolean;
  revertLabel?: string;
  onrevertclick?: MouseEventHandler<HTMLButtonElement>;
  onrequestclose?: () => void;
  ref?: HTMLDivElement | null;
  children?: Snippet;
  // 원본에 선언됐으나 렌더링에 사용하지 않는 속성이다. 본문은 children으로 전달한다.
  AILabelContent?: Snippet;
};
export type AILabelContentProps = Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> & {
  children?: Snippet;
};
export type AILabelActionsProps = AILabelContentProps;

// 고정 React 원본의 선언 전용 prop을 네이티브 속성이나 본문으로 바꾸지 않는다.
export function omitAILabelDeclaredContent<
  T extends { AILabelContent?: Snippet },
>(props: T): Omit<T, "AILabelContent"> {
  const forwarded = { ...props };
  delete forwarded.AILabelContent;
  return forwarded;
}

export const AI_LABEL_CONTEXT = "careflow:AILabel";
export const AI_LABEL_SIZE_CONTEXT = "careflow:AILabelSize";
export type AILabelSizeContext = {
  size: AILabelSize | ((kind: "default" | "inline") => AILabelSize);
  kind?: "default" | "inline";
};
export type AILabelContext = {
  readonly id: string;
  readonly open: boolean;
  readonly autoAlign: boolean;
  readonly align: Placement;
  readonly caret: boolean;
  readonly isTabTip: boolean;
  readonly border: boolean;
  readonly dropShadow: boolean;
  readonly highContrast: boolean;
  readonly backgroundToken: "layer" | "background";
  setContent: (content: HTMLElement | null, caret: HTMLElement | null) => void;
};

const deprecated: Record<AILabelDeprecatedAlignment, Placement> = {
  "top-left": "top-start",
  "top-right": "top-end",
  "bottom-left": "bottom-start",
  "bottom-right": "bottom-end",
  "left-top": "left-start",
  "left-bottom": "left-end",
  "right-top": "right-start",
  "right-bottom": "right-end",
};
export function normalizeAILabelAlignment(align: AILabelAlignment): Placement {
  return (
    deprecated[align as AILabelDeprecatedAlignment] ?? (align as Placement)
  );
}
