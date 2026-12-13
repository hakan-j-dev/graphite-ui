<script lang="ts" generics="Parameter = undefined">
  import { getContext, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { Action } from "svelte/action";
  import {
    defaultListBoxAppearance,
    LIST_BOX_APPEARANCE,
    listBoxHeights,
    listBoxMaximums,
    listBoxMotionStyle,
    type ListBoxAppearance,
  } from "./list-box.js";
  let {
    ref = $bindable<HTMLDivElement | null>(null),
    source = true,
    align = "start",
    wrapOptions = false,
    action,
    actionParameter,
    children,
    class: className,
    style,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    ref?: HTMLDivElement | null;
    source?: boolean;
    align?: "start" | "end";
    wrapOptions?: boolean;
    action?: Action<HTMLDivElement, Parameter>;
    actionParameter?: Parameter;
    children?: Snippet;
  } = $props();
  const appearance =
    getContext<ListBoxAppearance>(LIST_BOX_APPEARANCE) ??
    defaultListBoxAppearance;
  function mount(
    node: HTMLDivElement,
    options: {
      action?: Action<HTMLDivElement, Parameter>;
      parameter?: Parameter;
    },
  ) {
    let current = options.action?.(node, options.parameter as Parameter);
    let currentAction = options.action;
    return {
      update(next: typeof options) {
        if (currentAction === next.action) {
          current?.update?.(next.parameter as Parameter);
          return;
        }
        current?.destroy?.();
        currentAction = next.action;
        current = next.action?.(node, next.parameter as Parameter);
      },
      destroy() {
        current?.destroy?.();
      },
    };
  }
</script>

<!-- 공용 메뉴 본체의 표시 위치 수명은 공개 포털과 기존 서비스가 각각 소유한다. -->
<div
  bind:this={ref}
  role="listbox"
  data-list-box-menu
  data-list-box-wrap={wrapOptions || undefined}
  use:mount={{ action, parameter: actionParameter }}
  class={[
    source && [
      "cf-list-box-menu absolute z-6000 box-border min-inline-0 inline-full overflow-y-auto bg-layer shadow-[0_2px_6px_var(--cds-shadow)] outline outline-transparent [transition:max-height_var(--list-box-menu-duration)_var(--list-box-easing)] motion-reduce:transition-none focus:outline-focus forced-colors:[outline:1px_solid_ButtonText]",
      listBoxHeights[appearance.size],
      align === "end" ? "inset-s-auto inset-e-0" : "inset-x-0",
      appearance.direction === "top" && "inset-be-full",
      appearance.open &&
        (appearance.tallItems
          ? "max-block-[calc(var(--cds-size-xl)*5.5)]"
          : listBoxMaximums[appearance.size]),
      appearance.inline &&
        "min-inline-[calc(4*var(--cds-spacing-10)+var(--cds-spacing-07))] max-inline-[calc(3*var(--cds-spacing-13))]",
    ],
    className,
  ]}
  {...attributes}
  style={source ? `${listBoxMotionStyle};${style ?? ""}` : style}
>
  {@render children?.()}
</div>
