<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type TabContentProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "id"
  > & {
    id?: string;
    lazy?: boolean;
    unmountOnHide?: boolean;
    flush?: boolean;
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { getContext, onDestroy, untrack } from "svelte";
  import { tabsContext, type TabsContext } from "./tabs.js";
  const uniqueId = $props.id();
  let {
    id = `tab-panel-${uniqueId}`,
    lazy = false,
    unmountOnHide = false,
    flush = false,
    children,
    class: className,
    ...rest
  }: TabContentProps = $props();
  const context = getContext<TabsContext>(tabsContext);
  const { selectedContent, addContent, removeContent, tabs, contentById } =
    context;
  const registration = Symbol();
  const register = () => addContent({ id }, registration);
  untrack(register);
  $effect.pre(register);
  onDestroy(() => removeContent(id, registration));
  const selected = $derived($selectedContent === id);
  let selectedOnce = $state(false);
  $effect.pre(() => {
    if (selected) selectedOnce = true;
  });
  const panel = $derived($contentById[id]);
  const tabId = $derived(panel ? $tabs[panel.index]?.id : undefined);
  const shouldMount = $derived(
    unmountOnHide ? selected : lazy ? selectedOnce : true,
  );
</script>

<div
  role="tabpanel"
  aria-labelledby={tabId}
  aria-hidden={!selected}
  hidden={!selected}
  {id}
  {...rest}
  class={[
    "cf-tab-content p-05",
    "focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 [@media_screen_and_(prefers-contrast)]:focus:outline-dotted",
    flush && "px-0",
    context.contained && "bg-layer",
    context.vertical && "min-inline-0 md:flex-auto md:overflow-y-auto",
    className,
  ]}
>
  {#if shouldMount}{@render children?.()}{/if}
</div>
