<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  type OverlayOptions = {
    class: string;
    expanded?: boolean;
    role?: "presentation";
    onclick?: (event: MouseEvent) => void;
  };
  let {
    overlay,
    ref = $bindable<HTMLElement | undefined>(),
    children,
    resizeHandle,
    class: className,
    ...rest
  }: HTMLAttributes<HTMLElement> & {
    overlay?: OverlayOptions;
    ref?: HTMLElement;
    children?: Snippet;
    resizeHandle?: Snippet;
  } = $props();
  function overlayClick(node: HTMLDivElement, initial?: OverlayOptions) {
    let options = initial;
    const click = (event: MouseEvent) => options?.onclick?.(event);
    node.addEventListener("click", click);
    return {
      update(next?: OverlayOptions) {
        options = next;
      },
      destroy() {
        node.removeEventListener("click", click);
      },
    };
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if overlay}
  <div
    use:overlayClick={overlay}
    class={[
      "fixed z-6000 block-0 inline-0 inset-bs-size-lg inset-s-0 opacity-0 data-expanded:bg-overlay data-expanded:block-screen data-expanded:inline-screen data-expanded:opacity-100 motion-reduce:[transition:none]",
      overlay.class,
    ]}
    data-expanded={overlay.expanded || undefined}
    role={overlay.role}
  ></div>
{/if}
<nav
  bind:this={ref}
  {...rest}
  class={[
    "fixed z-8000 flex flex-col bg-background text-text-secondary inset-s-0 motion-reduce:[transition:none]",
    className,
  ]}
>
  {@render children?.()}
  {@render resizeHandle?.()}
</nav>
