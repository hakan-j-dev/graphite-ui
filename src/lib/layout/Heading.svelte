<script lang="ts" module>
  export type { HeadingProps, HeadingType, SectionLevel } from "./text.js";
</script>

<script lang="ts">
  import { getContext } from "svelte";
  import {
    textTypes,
    defaultHeadingTypes,
    DEFAULT_SECTION_LEVEL,
    type HeadingProps,
    type SectionLevel,
  } from "./text.js";
  let {
    type,
    children,
    class: className,
    ...attributes
  }: HeadingProps = $props();
  const level =
    getContext<SectionLevel | undefined>("carbon:Section") ??
    DEFAULT_SECTION_LEVEL;
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<svelte:element
  this={`h${level}`}
  {...attributes}
  class={[
    "cf-heading",
    type ? textTypes[type] : defaultHeadingTypes[level],
    className,
  ]}>{@render children?.()}</svelte:element
>
