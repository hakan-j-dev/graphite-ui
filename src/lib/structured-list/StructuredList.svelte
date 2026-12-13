<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { StructuredListIcon } from "./structured-list-context.js";
  export type { CarbonStructuredListWrapperContext } from "./structured-list-context.js";
  export type StructuredListProps<Value extends string = string> = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onchange"
  > & {
    selected?: Value;
    condensed?: boolean;
    flush?: boolean;
    selection?: boolean;
    icon?: StructuredListIcon;
    children?: Snippet;
    onclear?: (event: CustomEvent<null>) => void;
    onchange?: (event: CustomEvent<Value>) => void;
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
    selected = $bindable<Value | undefined>(undefined),
    condensed = false,
    flush = false,
    selection = false,
    icon = CheckmarkFilled,
    children,
    onclear,
    onchange,
    class: className,
    ...rest
  }: StructuredListProps<Value> = $props();
  const id = $props.id();
  const groupName = `structured-list-${id}`;
  const selectedValue = writable<StructuredListValue>(untrack(() => selected));
  const selectionValue = writable(untrack(() => selection));
  const iconValue = writable<StructuredListIcon>(untrack(() => icon));
  const inputName = writable(untrack(() => (selection ? groupName : "")));
  const condensedValue = writable(untrack(() => condensed));
  const flushValue = writable(untrack(() => flush && !selection));
  let previousSelected = get(selectedValue);
  let mounted = false;
  let fromProp = false;

  function update(value: string) {
    selectedValue.set(value);
  }

  setContext<CarbonStructuredListWrapperContext>(structuredListContext, {
    selectedValue,
    update,
    resetSelection,
    selection: readonly(selectionValue),
    icon: readonly(iconValue),
    inputName,
    condensed: readonly(condensedValue),
    flush: readonly(flushValue),
  });

  let initialSelection: StructuredListValue = untrack(() => selected);
  function resetSelection() {
    fromProp = true;
    selectedValue.set(initialSelection);
    fromProp = false;
  }
  const unsubscribe = selectedValue.subscribe((next) => {
    selected = next as Value | undefined;
    const bound = selected;
    const changed = previousSelected !== bound;
    previousSelected = bound;
    if (changed && mounted && !fromProp) {
      if (bound === undefined)
        onclear?.(new CustomEvent("clear", { detail: null }));
      else onchange?.(new CustomEvent("change", { detail: bound }));
    }
    fromProp = false;
  });
  onDestroy(unsubscribe);
  onMount(() => {
    initialSelection = get(selectedValue);
    mounted = true;
  });

  $effect.pre(() => {
    const next = selected;
    selectionValue.set(selection);
    iconValue.set(icon);
    inputName.set(selection ? groupName : "");
    condensedValue.set(condensed);
    flushValue.set(flush && !selection);

    untrack(() => {
      if (next !== get(selectedValue)) {
        fromProp = true;
        selectedValue.set(next);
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
    data-flush={flush && !selection}
  >
    {@render children?.()}
  </div>
</div>
