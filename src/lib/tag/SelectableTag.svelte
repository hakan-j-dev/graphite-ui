<script lang="ts" module>
  export type { SelectableTagProps } from "./tag.js";
</script>

<script lang="ts">
  import { tagBase, tagColors, tagSizes } from "./tag-styles.js";
  import type { SelectableTagProps } from "./tag.js";
  let {
    selected = $bindable(false),
    type,
    size = "default",
    disabled = false,
    icon: Icon,
    id,
    iconChildren,
    children,
    onchange,
    onclick,
    class: className,
    ...rest
  }: SelectableTagProps = $props();
  const showIcon = $derived(size !== "sm" && (Icon || iconChildren));
  const generatedId = $props.id();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<button
  type="button"
  aria-pressed={selected}
  id={id ?? generatedId}
  {disabled}
  aria-disabled={disabled}
  tabindex={disabled ? -1 : undefined}
  {...rest}
  class={[
    tagBase,
    tagSizes[size],
    size === "lg" ? "px-04" : "px-03",
    "cf-selectable-tag border cursor-pointer focus:outline-2 focus:outline-solid focus:outline-focus focus:outline-offset-1 [@media(any-hover:hover)]:enabled:hover:outline-none",
    disabled
      ? "border-border-disabled bg-layer text-text-disabled cursor-not-allowed shadow-none"
      : [
          "border-border-inverse",
          type
            ? tagColors[type]
            : selected
              ? "bg-layer-selected-inverse text-text-inverse"
              : "bg-layer text-text-primary",
          selected
            ? "[@media(any-hover:hover)]:enabled:hover:bg-layer-selected-inverse"
            : "[@media(any-hover:hover)]:enabled:hover:bg-layer-hover",
        ],
    showIcon && (size === "lg" ? "ps-03" : "ps-02"),
    className,
  ]}
  onclick={(event) => {
    onclick?.(event);
    if (disabled) return;
    selected = !selected;
    onchange?.(new CustomEvent("change", { detail: { selected } }));
  }}
>
  {#if showIcon}<div
      class="cf-tag-custom-icon [&_svg]:fill-current me-02 flex size-05 shrink-0 items-center justify-center"
    >
      {#if iconChildren}{@render iconChildren()}{:else if Icon}<Icon />{/if}
    </div>{/if}
  <span class="block overflow-hidden text-ellipsis whitespace-nowrap"
    >{@render children?.()}</span
  >
</button>
