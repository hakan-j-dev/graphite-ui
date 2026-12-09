<script lang="ts" module>
  export type { CarbonProgressIndicatorContext } from "./progress-indicator-context.js";
</script>

<script lang="ts">
  import { setContext, untrack, type Snippet } from "svelte";
  import { derived, writable } from "svelte/store";
  import type { HTMLAttributes } from "svelte/elements";
  import { motion, resolveDuration } from "@carbon/motion";
  import {
    progressIndicatorContext,
    progressRootClass,
    progressKeydown,
    type ProgressIndicatorContext,
    type ProgressStepRegistration,
    type ProgressStepState,
  } from "./progress-indicator-context.js";

  const FIRST_STEP_INDEX = 0;

  type Props = Omit<
    HTMLAttributes<HTMLUListElement>,
    "children" | "onchange"
  > & {
    currentIndex?: number;
    selectedId?: string;
    vertical?: boolean;
    spaceEqually?: boolean;
    preventChangeOnClick?: boolean;
    allowIncompleteClick?: boolean;
    children?: Snippet;
    onchange?: (event: CustomEvent<number>) => void;
  };
  let {
    currentIndex = $bindable(FIRST_STEP_INDEX),
    selectedId = $bindable<string | undefined>(undefined),
    vertical = false,
    spaceEqually = false,
    preventChangeOnClick = false,
    allowIncompleteClick = false,
    children,
    onchange,
    onkeydown,
    class: className,
    ...rest
  }: Props = $props();
  const steps = writable<readonly ProgressStepState[]>([]);
  const stepsById = derived(steps, (items) =>
    Object.fromEntries(items.map((item) => [item.id, item])),
  );
  const preventChange = writable(untrack(() => preventChangeOnClick));
  let pending: ((
    items: readonly ProgressStepState[],
  ) => readonly ProgressStepState[])[] = [];
  let scheduled = false;

  function update(
    callback: (
      items: readonly ProgressStepState[],
    ) => readonly ProgressStepState[],
  ) {
    pending.push(callback);
    if (scheduled) return;
    scheduled = true;
    void Promise.resolve().then(() => {
      scheduled = false;
      const operations = pending;
      pending = [];
      steps.update((items) =>
        operations.reduce((value, operation) => operation(value), items),
      );
    });
  }
  function add(step: ProgressStepRegistration) {
    update((items) => {
      const index = items.findIndex((item) => item.id === step.id);
      if (index >= 0)
        return items.map((item, position) =>
          position === index ? { ...item, ...step } : item,
        );
      return [
        ...items,
        {
          ...step,
          index: items.length,
          current: items.length === currentIndex,
        },
      ];
    });
  }
  function remove(id: string) {
    update((items) =>
      items
        .filter((step) => step.id !== id)
        .map((step, index) => ({ ...step, index })),
    );
  }
  function change(index: number) {
    if (preventChangeOnClick) return;
    if (selectedId === undefined) currentIndex = index;
    else {
      const step = $steps[index];
      if (!step) return;
      selectedId = step.id;
    }
    onchange?.(new CustomEvent("change", { detail: index }));
  }
  const context: ProgressIndicatorContext = {
    steps,
    stepsById,
    preventChangeOnClick: { subscribe: preventChange.subscribe },
    add,
    remove,
    change,
    get vertical() {
      return vertical;
    },
    get spaceEqually() {
      return spaceEqually && !vertical;
    },
    get allowIncompleteClick() {
      return allowIncompleteClick;
    },
  };
  setContext(progressIndicatorContext, context);
  setContext("carbon:ProgressIndicator", context);

  $effect(() => {
    const items = $steps;
    let index = currentIndex;
    if (selectedId !== undefined && items.length) {
      const selected = items.findIndex((item) => item.id === selectedId);
      index =
        selected >= 0
          ? selected
          : index < 0
            ? 0
            : Math.min(Math.max(index, 0), items.length - 1);
      if (currentIndex !== index) currentIndex = index;
      if (selectedId !== items[index]?.id) selectedId = items[index]?.id;
    }
    if (items.some((step, position) => step.current !== (position === index)))
      steps.set(
        items.map((step, position) => ({
          ...step,
          current: position === index,
        })),
      );
  });
  $effect(() => {
    preventChange.set(preventChangeOnClick);
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<ul
  {...rest}
  class={[progressRootClass(vertical), className]}
  data-vertical={vertical || undefined}
  data-space-equally={(spaceEqually && !vertical) || undefined}
  style:--progress-indicator-duration={resolveDuration("fast-02")}
  style:--progress-indicator-easing={motion("standard", "productive")}
  onkeydown={(event) => {
    onkeydown?.(event);
    progressKeydown(event.currentTarget, event, vertical);
  }}
>
  {@render children?.()}
</ul>
