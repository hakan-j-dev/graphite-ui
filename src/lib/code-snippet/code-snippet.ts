// Copyright IBM Corp. 2016, 2026. Apache-2.0.
export type CodeSnippetType = "single" | "inline" | "multi";

export const codeSnippetFocus =
  "focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 [@media_screen_and_(prefers-contrast)]:focus:outline-dotted";
export const codeSnippetRootClass =
  "cf-code-snippet type-code-01 relative m-0 border-0 align-baseline bg-layer inline-full max-inline-(--cds-code-snippet-max-inline-size) min-inline-0 forced-colors:outline-1 forced-colors:outline-transparent [&:focus-within_.cf-code-container]:mask-none";
export const codeSnippetHorizontalMask =
  "mask-[linear-gradient(to_right,currentColor_calc(100%-var(--cds-spacing-07)),transparent_100%)] rtl:mask-[linear-gradient(to_left,currentColor_calc(100%-var(--cds-spacing-07)),transparent_100%)]";
export const codeSnippetMultiMask =
  "mask-intersect mask-[linear-gradient(to_right,currentColor_calc(100%-var(--cds-spacing-07)),transparent_100%),linear-gradient(var(--cf-code-fade-top)),linear-gradient(to_top,var(--cf-code-fade-bottom))] rtl:mask-[linear-gradient(to_left,currentColor_calc(100%-var(--cds-spacing-07)),transparent_100%),linear-gradient(var(--cf-code-fade-top)),linear-gradient(to_top,var(--cf-code-fade-bottom))]";

/** 고정 Svelte의 줄 수 계약은 글자 측정치와 별개인 16px 단위다. */
export const codeSnippetRowHeight = 16;

export function snippetHeight(
  type: CodeSnippetType,
  expanded: boolean,
  minCollapsed: number,
  maxCollapsed: number,
  minExpanded: number,
  maxExpanded: number,
) {
  if (type !== "multi") return { minHeight: undefined, maxHeight: undefined };
  const minimum = expanded ? minExpanded : minCollapsed;
  const maximum = expanded ? maxExpanded : maxCollapsed;
  return {
    minHeight: minimum > 0 ? `${minimum * codeSnippetRowHeight}px` : undefined,
    maxHeight:
      maximum > 0
        ? `${maximum * codeSnippetRowHeight}px`
        : expanded
          ? "none"
          : undefined,
  };
}

export function snippetCanExpand(
  contentHeight: number,
  maxCollapsed: number,
  maxExpanded: number,
) {
  return (
    maxCollapsed > 0 &&
    (maxExpanded <= 0 || maxExpanded > maxCollapsed) &&
    contentHeight > maxCollapsed * codeSnippetRowHeight
  );
}

export function snippetScrollState(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
) {
  const scrollable = scrollHeight > clientHeight;
  return {
    top: scrollable && scrollTop > 0,
    bottom: scrollable && scrollTop + clientHeight < scrollHeight - 1,
  };
}
