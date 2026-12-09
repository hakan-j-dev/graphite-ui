<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLLabelAttributes } from "svelte/elements";
  export type StructuredListRowProps<Value extends string = string> = Omit<
    HTMLAttributes<HTMLElement>,
    "children"
  > &
    Pick<HTMLLabelAttributes, "for"> & {
      head?: boolean;
      label?: boolean;
      value?: Value;
      children?: Snippet;
    };
</script>

<script lang="ts" generics="Value extends string = string">
  import { getContext } from "svelte";
  import { readable, writable } from "svelte/store";
  import { motion, resolveDuration } from "@carbon/motion";
  import CheckmarkFilled from "carbon-icons-svelte/lib/CheckmarkFilled.svelte";
  import StructuredListCell from "./StructuredListCell.svelte";
  import {
    structuredListContext,
    type CarbonStructuredListWrapperContext,
    type StructuredListValue,
  } from "./structured-list-context.js";
  let {
    head = false,
    label = false,
    value,
    children,
    class: className,
    ...rest
  }: StructuredListRowProps<Value> = $props();
  // 원본에서 폐기한 인스턴스 export는 유지하고 실제 탭 정지는 input이 맡는다.
  export const tabindex = "0";
  const rowAttributes = $derived.by(() => {
    const attributes = { ...rest };
    delete attributes.tabindex;
    return attributes;
  });
  const context = getContext<CarbonStructuredListWrapperContext | undefined>(
    structuredListContext,
  );
  const selection = context?.selection ?? readable(false);
  const icon = context?.icon ?? readable(CheckmarkFilled);
  const multiple = context?.multiple ?? readable(false);
  const selectedValue =
    context?.selectedValue ?? writable<StructuredListValue>(undefined);
  const isSelected = $derived(
    value !== undefined &&
      ($multiple
        ? Array.isArray($selectedValue) && $selectedValue.includes(value)
        : $selectedValue === value),
  );
  const Icon = $derived($icon);
  const classes = $derived([
    "cf-structured-list-row table-row [transition:background-color_var(--cf-structured-list-duration)_var(--cf-structured-list-easing)] motion-reduce:transition-none",
    head
      ? "border-0 cursor-inherit"
      : "border-bs border-border-subtle [.cf-structured-list-tbody>&:last-child]:border-be",
    $selection && [
      "focus-within:outline-2 focus-within:outline-solid focus-within:outline-focus focus-within:-outline-offset-2 [@media_screen_and_(prefers-contrast)]:focus-within:outline-dotted",
      "[&>.cf-structured-list-input-wrapper[data-checked=true]+.cf-structured-list-td_.cf-structured-list-svg]:fill-icon-primary forced-colors:[&>.cf-structured-list-input-wrapper[data-checked=true]+.cf-structured-list-td_.cf-structured-list-svg]:fill-[ButtonText]",
      !head &&
        "[@media(any-hover:hover)]:[&:hover>.cf-structured-list-td]:text-text-primary",
      !head &&
        !isSelected &&
        "[@media(any-hover:hover)]:[&:hover]:border-layer-hover [@media(any-hover:hover)]:[&:hover]:bg-layer-hover [@media(any-hover:hover)]:[&:hover]:cursor-pointer [@media(any-hover:hover)]:[&:hover+.cf-structured-list-row]:border-layer-hover",
      isSelected &&
        "border-layer-selected bg-layer-selected [&+.cf-structured-list-row]:border-layer-selected [&_.cf-structured-list-td]:text-text-primary",
    ],
    className,
  ]);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if label}
  <label
    {...rowAttributes}
    class={classes}
    data-selected={isSelected}
    data-header={head}
    style:--cf-structured-list-duration={resolveDuration("fast-02")}
    style:--cf-structured-list-easing={motion("standard", "productive")}
  >
    {@render children?.()}
    {#if $selection}
      <StructuredListCell style="width: 1px; white-space: nowrap;">
        <Icon
          class="cf-structured-list-svg inline-block mt-01 align-top fill-transparent [transition:all_var(--cf-structured-list-duration)_var(--cf-structured-list-easing)] motion-reduce:transition-none"
        />
      </StructuredListCell>
    {/if}
  </label>
{:else}
  <div
    role={$selection ? undefined : "row"}
    {...rowAttributes}
    class={classes}
    data-selected={isSelected}
    data-header={head}
    style:--cf-structured-list-duration={resolveDuration("fast-02")}
    style:--cf-structured-list-easing={motion("standard", "productive")}
  >
    {@render children?.()}
    {#if $selection && head}
      <StructuredListCell head style="width: 1px;"
        ><span class="sr-only">Select row</span></StructuredListCell
      >
    {/if}
  </div>
{/if}
