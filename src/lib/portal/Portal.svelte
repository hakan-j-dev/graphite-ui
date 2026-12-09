<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type PortalProps = HTMLAttributes<HTMLElement> & {
    tag?: keyof HTMLElementTagNameMap;
    target?: HTMLElement | null;
    ref?: HTMLElement | null;
    children?: Snippet;
    [key: `data-${string}`]: unknown;
  };
</script>

<script lang="ts">
  import { onMount } from "svelte";
  let {
    tag = "div",
    target = null,
    ref = $bindable(null),
    children,
    ...attributes
  }: PortalProps = $props();
  let mounted = $state(false);
  function bindRef(
    node: HTMLElementTagNameMap[keyof HTMLElementTagNameMap] | null,
  ) {
    // Workers의 전역 Element.remove 서명이 네이티브 select.remove와 충돌하므로 공통 DOM 기반 타입을 복원한다.
    ref = node as HTMLElement | null;
  }
  onMount(() => {
    mounted = true;
    return () => {
      mounted = false;
      if (ref?.parentNode) ref.parentNode.removeChild(ref);
    };
  });
  $effect(() => {
    if (!mounted || !ref) return;
    const destination = target ?? document.body;
    if (ref.parentNode === destination) return;
    const focused = document.activeElement;
    const restore = ref.contains(focused);
    destination.appendChild(ref);
    if (restore && focused instanceof HTMLElement) focused.focus();
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<svelte:element
  this={tag}
  bind:this={() => ref, bindRef}
  data-portal
  {...attributes}
>
  {@render children?.()}
</svelte:element>
