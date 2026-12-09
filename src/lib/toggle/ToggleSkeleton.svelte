<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    skeletonBaseClass,
    skeletonShimmerClass,
    animateSkeleton,
  } from "../skeleton/skeleton.js";
  const generatedId = $props.id();
  let {
    size = "default",
    labelText = "",
    id = generatedId,
    labelChildren,
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    size?: "default" | "sm";
    labelText?: string;
    labelChildren?: Snippet;
  } = $props();
</script>

<div class={["inline-block", className]} {...rest}>
  <input type="checkbox" {id} class="carbon-visually-hidden" />
  <label
    for={id}
    aria-label={labelText
      ? undefined
      : (rest["aria-label"] ?? "Toggle is loading")}
    class="block type-label-01 text-text-secondary"
  >
    {#if labelText || labelChildren}
      <span class="block mb-05"
        >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</span
      >
    {/if}
    <span class="flex items-center gap-03" aria-hidden="true">
      <span
        class={[
          skeletonBaseClass,
          "block rounded-max overflow-hidden",
          size === "sm"
            ? "size-(--cds-toggle-small-knob-size)"
            : "size-(--cds-toggle-knob-size)",
        ]}
      >
        <span
          class={[skeletonShimmerClass, "inline-[200%]"]}
          use:animateSkeleton
        ></span>
      </span>
      <span
        class={[
          skeletonBaseClass,
          "block block-03",
          size === "sm" ? "inline-05" : "inline-06",
        ]}
      >
        <span class={skeletonShimmerClass} use:animateSkeleton></span>
      </span>
    </span>
  </label>
</div>
