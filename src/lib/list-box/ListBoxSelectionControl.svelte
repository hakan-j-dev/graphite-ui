<script lang="ts" generics="Element extends HTMLElement = HTMLDivElement">
  import { untrack, type Snippet } from "svelte";
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    forwardListBoxEvents,
    type ListBoxNativeEvents,
  } from "./list-box-events.js";
  let {
    tag = "div",
    onref,
    children,
    native = false,
    onclick,
    onkeydown,
    ...attributes
  }: Omit<HTMLAttributes<Element>, "children"> & {
    tag?: "div" | "button";
    disabled?: boolean | null;
    type?: "button";
    onref?: (node: HTMLElement | null) => void;
    children?: Snippet;
    native?: boolean;
  } = $props();
  const renderedAttributes = $derived({
    ...attributes,
    onclick: native ? undefined : onclick,
    onkeydown: native ? undefined : onkeydown,
  } as HTMLAttributes<HTMLElement>);
  function events(node: HTMLElement, callbacks: ListBoxNativeEvents<Element>) {
    return forwardListBoxEvents(node as Element, callbacks);
  }
  let node = $state<HTMLElement | null>(null);
  $effect(() => {
    const current = node;
    untrack(() => onref?.(current));
    return () => untrack(() => onref?.(null));
  });
</script>

<!-- 공용 선택 해제의 네이티브 요소와 SVG를 한 본체에서 렌더한다. -->
<svelte:element
  this={tag as "div"}
  bind:this={node}
  {...renderedAttributes}
  use:events={{
    click: native ? onclick : undefined,
    keydown: native ? onkeydown : undefined,
  }}
  >{#if children}{@render children()}{:else}<Close
      size={16}
    />{/if}</svelte:element
>
