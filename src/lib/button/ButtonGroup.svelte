<script lang="ts">
  import type { Snippet } from "svelte";
  import {
    provideButtonGroup,
    type ControlLayout,
  } from "../internal/control-layout.js";

  let {
    layout,
    connected = false,
    children,
    class: className,
  }: {
    layout: ControlLayout;
    connected?: boolean;
    children: Snippet;
    class?: string;
  } = $props();

  // 각 버튼은 묶음이 나눈 칸을 채우고, 묶음이 전용 행과 인라인 배치를 결정한다.
  provideButtonGroup();
</script>

<div
  data-control-layout={layout}
  class={[
    "cf-button-group min-inline-0 grid-flow-col auto-cols-fr items-stretch",
    layout === "block"
      ? "grid inline-full"
      : "inline-grid inline-max max-inline-full",
    connected ? "gap-0" : "gap-05",
    className,
  ]}
>
  {@render children()}
</div>
