<script lang="ts" module>
  import type { HTMLInputAttributes } from "svelte/elements";
  export type StructuredListInputProps<Value extends string = string> = Omit<
    HTMLInputAttributes,
    "value" | "children" | "tabindex"
  > & {
    checked?: boolean;
    value?: Value;
    tabindex?: number | string;
    ref?: HTMLInputElement | null;
  };
</script>

<script lang="ts" generics="Value extends string = string">
  import { getContext, untrack } from "svelte";
  import { readable, writable } from "svelte/store";
  import {
    structuredListContext,
    type CarbonStructuredListWrapperContext,
    type StructuredListValue,
  } from "./structured-list-context.js";
  let {
    checked = $bindable(false),
    value = "value" as Value,
    title,
    id,
    name = "",
    tabindex = "0",
    ref = $bindable<HTMLInputElement | null>(null),
    onclick,
    onchange,
    onkeydown,
    class: className,
    ...rest
  }: StructuredListInputProps<Value> = $props();
  const uniqueId = $props.id();
  const inputId = $derived(id ?? uniqueId);
  const initialChecked = untrack(() => checked);
  const context = getContext<CarbonStructuredListWrapperContext | undefined>(
    structuredListContext,
  );
  const multiple = context?.multiple ?? readable(false);
  const selectedValue =
    context?.selectedValue ??
    writable<StructuredListValue>(
      untrack(() => (initialChecked ? value : undefined)),
    );
  const update = context?.update ?? ((next: string) => selectedValue.set(next));
  const inputName = context?.inputName ?? writable("");
  if (initialChecked && context) untrack(() => update(value));
  const isChecked = $derived(
    $multiple
      ? Array.isArray($selectedValue) && $selectedValue.includes(value)
      : $selectedValue === value,
  );
  const groupName = $derived(name || $inputName);
  checked = untrack(() => isChecked);
  $effect.pre(() => {
    checked = isChecked;
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<span
  class="cf-structured-list-input-wrapper relative table-cell inline-px"
  data-checked={checked}
>
  <input
    type={$multiple ? "checkbox" : "radio"}
    tabindex={tabindex == null ? undefined : Number(tabindex)}
    {checked}
    id={inputId}
    name={groupName}
    {title}
    {value}
    {...rest}
    bind:this={ref}
    class={[
      "cf-structured-list-input sr-only inline-block [visibility:inherit]",
      className,
    ]}
    onclick={(event) => {
      onclick?.(event);
      if (!event.defaultPrevented && context && !$multiple && isChecked)
        selectedValue.set(undefined);
    }}
    onchange={(event) => {
      update(value);
      onchange?.(event);
    }}
    onkeydown={(event) => {
      onkeydown?.(event);
      if (event.defaultPrevented) return;
      if (context && !$multiple && isChecked && event.key === " ") {
        event.preventDefault();
      } else if (event.key === "Enter") {
        event.preventDefault();
        ref?.click();
      } else if (
        context &&
        !$multiple &&
        !event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        ["Tab", "ArrowDown", "ArrowUp"].includes(event.key)
      ) {
        // 단일 선택 라디오의 기본 이동과 달리 포커스만 옮긴다.
        const input = event.currentTarget;
        const list = input.closest(".cf-structured-list");
        if (!list) return;
        const inputs = Array.from(
          list.querySelectorAll<HTMLInputElement>(
            ".cf-structured-list-input:enabled",
          ),
        ).filter(
          (node) =>
            node.tabIndex >= 0 &&
            node.getClientRects().length &&
            node.closest(".cf-structured-list") === list,
        );
        const index = inputs.indexOf(input);
        if (index < 0) return;
        const backward =
          event.key === "ArrowUp" || (event.key === "Tab" && event.shiftKey);
        const next = index + (backward ? -1 : 1);
        if (event.key === "Tab" && !inputs[next]) return;
        event.preventDefault();
        inputs[(next + inputs.length) % inputs.length].focus();
      }
    }}
  />
</span>
