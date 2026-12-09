<script lang="ts" module>
  export type { SectionProps, SectionLevel } from "./text.js";
</script>

<script lang="ts">
  import { getContext, setContext, untrack } from "svelte";
  import {
    DEFAULT_SECTION_LEVEL,
    MAX_SECTION_LEVEL,
    type SectionProps,
    type SectionLevel,
  } from "./text.js";
  let { level = 1, tag = "section", children }: SectionProps = $props();
  const parent = getContext<SectionLevel | undefined>("carbon:Section");
  // 고정 원본은 최초 수준을 문맥에 넣으며 이후 level 변경으로 자식을 다시 정하지 않는다.
  const initialLevel = untrack(() =>
    level !== DEFAULT_SECTION_LEVEL
      ? level
      : typeof parent === "number"
        ? Math.min(parent + DEFAULT_SECTION_LEVEL, MAX_SECTION_LEVEL)
        : level,
  );
  setContext("carbon:Section", initialLevel);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<svelte:element this={tag}>{@render children?.()}</svelte:element>
