<script lang="ts" module>
  export type { TextProps, TextType } from "./text.js";
</script>

<script lang="ts">
  import {
    SINGLE_TEXT_LINE,
    textTypes,
    textColors,
    textWeights,
    textFamilies,
    type TextProps,
  } from "./text.js";
  let {
    type = "body-long-01",
    color,
    weight,
    italic = false,
    family,
    wrap,
    balance = false,
    pretty = false,
    maxWidth,
    fullWidth = false,
    lines,
    clamp = "end",
    tag = "p",
    children,
    class: className,
    ...attributes
  }: TextProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<svelte:element
  this={tag}
  {...attributes}
  style:max-width={typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth}
  style:--ccs-truncate-lines={lines !== undefined && lines > SINGLE_TEXT_LINE
    ? String(lines)
    : undefined}
  class={[
    "cf-text",
    type !== "inherit" && textTypes[type],
    color && textColors[color],
    weight && textWeights[weight],
    italic && "type-text-italic",
    family && textFamilies[family],
    wrap === "break-word" && "wrap-break-word",
    wrap === "nowrap" &&
      (balance || pretty ? "whitespace-normal" : "whitespace-nowrap"),
    balance && "text-balance",
    pretty && "text-pretty",
    fullWidth && "w-full",
    lines !== undefined &&
      (lines > SINGLE_TEXT_LINE
        ? "overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:var(--ccs-truncate-lines,2)] [line-clamp:var(--ccs-truncate-lines,2)] text-ellipsis"
        : [
            "inline-block w-full overflow-hidden text-ellipsis",
            balance || pretty ? "whitespace-normal" : "whitespace-nowrap",
            clamp === "front" && "[direction:rtl]",
          ]),
    className,
  ]}>{@render children?.()}</svelte:element
>
