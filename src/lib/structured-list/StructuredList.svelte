<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { StructuredListIcon } from "./structured-list-context.js";
  export type { CarbonStructuredListWrapperContext } from "./structured-list-context.js";
  export type StructuredListProps<Value extends string = string> = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onchange"
  > & {
    selected?: Value | Value[];
    condensed?: boolean;
    flush?: boolean;
    selection?: boolean;
    multiple?: boolean;
    icon?: StructuredListIcon;
    children?: Snippet;
    onclear?: (event: CustomEvent<null>) => void;
    onchange?: (event: CustomEvent<Value | Value[]>) => void;
  };
</script>

<script lang="ts" generics="Value extends string = string">
  import { onDestroy, onMount, setContext, untrack } from "svelte";
  import { get, readonly, writable } from "svelte/store";
  import CheckmarkFilled from "../icons/CheckmarkFilled.svelte";
  import {
    structuredListBase,
    structuredListContext,
    type CarbonStructuredListWrapperContext,
    type StructuredListValue,
  } from "./structured-list-context.js";

  let {
    selected = $bindable<Value | Value[] | undefined>(undefined),
    condensed = false,
    flush = false,
    selection = false,
    multiple = false,
    icon = CheckmarkFilled,
    children,
    onclear,
    onchange,
    class: className,
    ...rest
  }: StructuredListProps<Value> = $props();
  const id = $props.id();
  const groupName = `structured-list-${id}`;
  const selectedValue = writable<StructuredListValue>(
    untrack(() => {
      if (multiple && !Array.isArray(selected)) selected = [];
      return selected;
    }),
  );
  const multipleValue = writable(untrack(() => multiple));
  const selectionValue = writable(untrack(() => selection));
  const iconValue = writable<StructuredListIcon>(untrack(() => icon));
  const inputName = writable(
    untrack(() => (selection && !multiple ? groupName : "")),
  );
  const condensedValue = writable(untrack(() => condensed));
  const flushValue = writable(untrack(() => flush));
  let previousMultiple = untrack(() => multiple);
  let previousSelected = get(selectedValue);
  let mounted = false;
  let fromProp = false;

  function update(value: string) {
    const current = get(selectedValue);
    const values = Array.isArray(current) ? current : [];
    const next = multiple
      ? values.includes(value)
        ? values.filter((entry) => entry !== value)
        : [...values, value]
      : value;
    // 바인딩이 만든 proxy를 문맥에도 저장해 원본과 출력의 참조를 일치시킨다.
    selected = next as Value | Value[];
    selectedValue.set(selected);
  }

  setContext<CarbonStructuredListWrapperContext>(structuredListContext, {
    selectedValue,
    update,
    multiple: readonly(multipleValue),
    selection: readonly(selectionValue),
    icon: readonly(iconValue),
    inputName,
    condensed: readonly(condensedValue),
    flush: readonly(flushValue),
  });

  const unsubscribe = selectedValue.subscribe((next) => {
    selected = next as Value | Value[] | undefined;
    const bound = selected;
    const changed = previousSelected !== bound;
    previousSelected = bound;
    // 공개 store를 직접 갱신해도 바인딩이 만든 같은 proxy로 정규화한다.
    if (!Object.is(next, bound)) selectedValue.set(bound);
    if (changed && mounted && !fromProp) {
      if (bound === undefined)
        onclear?.(new CustomEvent("clear", { detail: null }));
      else onchange?.(new CustomEvent("change", { detail: bound }));
    }
    fromProp = false;
  });
  onDestroy(unsubscribe);
  onMount(() => {
    mounted = true;
  });

  $effect.pre(() => {
    const modeChanged = previousMultiple !== multiple;
    const next = modeChanged
      ? multiple
        ? Array.isArray(selected)
          ? selected
          : selected === undefined
            ? []
            : [selected]
        : Array.isArray(selected)
          ? selected[0]
          : selected
      : multiple
        ? Array.isArray(selected)
          ? selected
          : []
        : selected;
    previousMultiple = multiple;
    multipleValue.set(multiple);
    selectionValue.set(selection);
    iconValue.set(icon);
    inputName.set(selection && !multiple ? groupName : "");
    condensedValue.set(condensed);
    flushValue.set(flush);
    selected = next;
    untrack(() => {
      if (selected !== get(selectedValue)) {
        fromProp = true;
        selectedValue.set(selected);
      }
    });
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  class="cf-structured-list-scroll relative min-inline-0 max-inline-full overflow-x-auto"
>
  <div
    role={selection ? undefined : "table"}
    {...rest}
    class={[structuredListBase, className]}
    data-selection={selection}
    data-condensed={condensed}
    data-flush={flush}
  >
    {@render children?.()}
  </div>
</div>
