<script lang="ts" module>
  export type {
    BoxProps,
    SpacingScale,
    SpacingValue,
    OffsetValue,
  } from "./box.js";
</script>

<script lang="ts">
  import {
    BOX_OFFSET_MINIMUM,
    boxAlign,
    boxAlignSelf,
    boxAxisValue,
    boxBorder,
    boxBorderSide,
    boxColumns,
    boxCssLength,
    boxDirection,
    boxDisplay,
    boxFill,
    boxHideAbove,
    boxHideBelow,
    boxJustify,
    boxOverflow,
    boxOverflowX,
    boxOverflowY,
    boxPosition,
    boxScaleClass,
    boxScaleStyle,
    boxSideStyle,
    boxWrap,
    toHTMLElement,
    type BoxProps,
  } from "./box.js";
  let {
    fill,
    padding,
    paddingX,
    paddingY,
    paddingTop,
    paddingRight,
    paddingBottom,
    paddingLeft,
    margin,
    marginX,
    marginY,
    marginTop,
    marginRight,
    marginBottom,
    marginLeft,
    border,
    borderStyle = "solid",
    borderWidth,
    borderSide = "all",
    shadow = false,
    width,
    maxWidth,
    minWidth,
    fullWidth = false,
    height,
    minHeight,
    maxHeight,
    position,
    display,
    direction,
    gap,
    columns,
    align,
    justify,
    wrap,
    alignSelf,
    grow = false,
    overflow,
    overflowX,
    overflowY,
    top,
    bottom,
    left,
    right,
    hideBelow,
    hideAbove,
    tag = "div",
    ref = $bindable<HTMLElement | null>(null),
    children,
    class: className,
    ...attributes
  }: BoxProps = $props();
  const paddingSplit = $derived(
    [
      paddingX,
      paddingY,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft,
    ].some((value) => value != null),
  );
  const marginSplit = $derived(
    [marginX, marginY, marginTop, marginRight, marginBottom, marginLeft].some(
      (value) => value != null,
    ),
  );
  const classes = $derived([
    "cf-box",
    fill && boxFill[fill],
    border && [
      "border",
      boxBorder[border],
      borderStyle === "dashed" ? "border-dashed" : "border-solid",
      boxBorderSide[borderSide],
    ],
    shadow && "shadow-(--cds-box-shadow)",
    fullWidth && "w-full",
    position && boxPosition[position],
    display && boxDisplay[display],
    direction && boxDirection[direction],
    align && boxAlign[align],
    justify && boxJustify[justify],
    wrap && boxWrap[wrap],
    alignSelf && boxAlignSelf[alignSelf],
    grow && "grow",
    overflow && boxOverflow[overflow],
    overflowX && boxOverflowX[overflowX],
    overflowY && boxOverflowY[overflowY],
    hideBelow && boxHideBelow[hideBelow],
    hideAbove && boxHideAbove[hideAbove],
    boxScaleClass("p", padding),
    boxScaleClass("px", boxAxisValue(paddingX, padding)),
    boxScaleClass("py", boxAxisValue(paddingY, padding)),
    boxScaleClass("pt", paddingTop),
    boxScaleClass("pr", paddingRight),
    boxScaleClass("pb", paddingBottom),
    boxScaleClass("pl", paddingLeft),
    boxScaleClass("m", margin),
    boxScaleClass("mx", boxAxisValue(marginX, margin)),
    boxScaleClass("my", boxAxisValue(marginY, margin)),
    boxScaleClass("mt", marginTop),
    boxScaleClass("mr", marginRight),
    boxScaleClass("mb", marginBottom),
    boxScaleClass("ml", marginLeft),
    height === "viewport"
      ? "h-screen supports-[height:100dvh]:h-dvh"
      : boxScaleClass("height", height),
    minHeight === "viewport"
      ? "min-h-screen supports-[height:100dvh]:min-h-dvh"
      : boxScaleClass("minHeight", minHeight),
    boxScaleClass("maxHeight", maxHeight),
    boxScaleClass("gap", gap),
    boxScaleClass("top", top, BOX_OFFSET_MINIMUM),
    boxScaleClass("bottom", bottom, BOX_OFFSET_MINIMUM),
    boxScaleClass("left", left, BOX_OFFSET_MINIMUM),
    boxScaleClass("right", right, BOX_OFFSET_MINIMUM),
    className,
  ]);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<svelte:element
  this={tag}
  bind:this={() => ref, (element) => (ref = toHTMLElement(element))}
  {...attributes}
  class={classes}
  style:width={boxCssLength(width)}
  style:max-width={boxCssLength(maxWidth)}
  style:min-width={boxCssLength(minWidth)}
  style:border-width={border && borderSide === "all"
    ? boxCssLength(borderWidth)
    : undefined}
  style:border-top-width={border && borderSide === "top"
    ? boxCssLength(borderWidth)
    : undefined}
  style:border-right-width={border && borderSide === "right"
    ? boxCssLength(borderWidth)
    : undefined}
  style:border-bottom-width={border && borderSide === "bottom"
    ? boxCssLength(borderWidth)
    : undefined}
  style:border-left-width={border && borderSide === "left"
    ? boxCssLength(borderWidth)
    : undefined}
  style:padding={paddingSplit ? undefined : boxScaleStyle(padding)}
  style:padding-top={boxSideStyle(paddingSplit, paddingTop, paddingY, padding)}
  style:padding-right={boxSideStyle(
    paddingSplit,
    paddingRight,
    paddingX,
    padding,
  )}
  style:padding-bottom={boxSideStyle(
    paddingSplit,
    paddingBottom,
    paddingY,
    padding,
  )}
  style:padding-left={boxSideStyle(
    paddingSplit,
    paddingLeft,
    paddingX,
    padding,
  )}
  style:margin={marginSplit ? undefined : boxScaleStyle(margin)}
  style:margin-top={boxSideStyle(marginSplit, marginTop, marginY, margin)}
  style:margin-right={boxSideStyle(marginSplit, marginRight, marginX, margin)}
  style:margin-bottom={boxSideStyle(marginSplit, marginBottom, marginY, margin)}
  style:margin-left={boxSideStyle(marginSplit, marginLeft, marginX, margin)}
  style:height={height === "viewport" ? undefined : boxScaleStyle(height)}
  style:min-height={minHeight === "viewport"
    ? undefined
    : boxScaleStyle(minHeight)}
  style:max-height={boxScaleStyle(maxHeight)}
  style:gap={boxScaleStyle(gap)}
  style:grid-template-columns={display === "grid"
    ? boxColumns(columns)
    : undefined}
  style:top={boxScaleStyle(top, BOX_OFFSET_MINIMUM)}
  style:bottom={boxScaleStyle(bottom, BOX_OFFSET_MINIMUM)}
  style:left={boxScaleStyle(left, BOX_OFFSET_MINIMUM)}
  style:right={boxScaleStyle(right, BOX_OFFSET_MINIMUM)}
>
  {@render children?.()}
</svelte:element>
