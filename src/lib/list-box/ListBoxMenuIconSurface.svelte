<script lang="ts" generics="Element extends HTMLElement = HTMLDivElement">
  import ChevronDown from "carbon-icons-svelte/lib/ChevronDown.svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    forwardListBoxEvents,
    type ListBoxNativeEvents,
  } from "./list-box-events.js";
  let {
    tag = "div",
    description,
    native = false,
    onclick,
    ...attributes
  }: HTMLAttributes<Element> & {
    tag?: "div" | "span";
    description: string;
    native?: boolean;
  } = $props();
  const renderedAttributes = $derived({
    ...attributes,
    onclick: native ? undefined : onclick,
  } as HTMLAttributes<HTMLElement>);
  function events(node: HTMLElement, callbacks: ListBoxNativeEvents<Element>) {
    return forwardListBoxEvents(node as Element, callbacks);
  }
</script>

<!-- 공개 메뉴 아이콘과 서비스의 기존 span이 같은 SVG 본체를 사용한다. -->
<svelte:element
  this={tag as "div"}
  {...renderedAttributes}
  use:events={{ click: native ? onclick : undefined }}
  ><ChevronDown
    size={16}
    aria-label={description}
    title={description}
  /></svelte:element
>
