<script lang="ts" module>
  export type SelectItemProps<Value extends string | number = string | number> =
    {
      value?: Value;
      text?: string;
      hidden?: boolean;
      disabled?: boolean;
      class?: string;
      style?: string;
    };
</script>

<script lang="ts" generics="Value extends string | number = string | number">
  import { getContext, onDestroy, untrack } from "svelte";
  import type { CarbonSelectContext } from "./select-context.js";
  let {
    value = "" as Value,
    text,
    hidden = false,
    disabled = false,
    class: className,
    style,
  }: SelectItemProps<Value> = $props();
  const id = $props.id();
  const context =
    getContext<CarbonSelectContext | undefined>("carbon:Select") ??
    getContext<CarbonSelectContext | undefined>("carbon:TimePickerSelect");
  if (!context)
    throw new Error(
      "SelectItem은 Select 또는 TimePickerSelect 안에서 사용해야 합니다.",
    );
  const selectedValue = context.selectedValue;
  const selected = $derived($selectedValue === value);

  $effect.pre(() => {
    const next = value;
    untrack(() => {
      context.setDefaultValue(id, next);
      context.syncNativeSelectValue?.();
    });
  });
  onDestroy(() => context.syncNativeSelectValue?.());

  // 폼 reset이 현재 선택을 유지하도록 원본처럼 defaultSelected도 반영한다.
  function reflectSelected(node: HTMLOptionElement, next: boolean) {
    node.defaultSelected = next;
    return {
      update(value: boolean) {
        node.defaultSelected = value;
      },
    };
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<option
  use:reflectSelected={selected}
  {value}
  {disabled}
  {hidden}
  {selected}
  class={[
    "cf-select-option bg-layer-hover text-text-primary disabled:text-text-disabled",
    className,
  ]}
  {style}>{text ?? value}</option
>
