<!--
  Copyright IBM Corp. 2016, 2023. Apache-2.0 (LICENSE).
  @carbon/icons-react 11.91.0 lib/Asleep.js의 크기별 도형을 Svelte로 이식했다.
  생성 파일. scripts/component-reference/foundations/generate-icons.mjs로 갱신한다.
-->
<script lang="ts" module>
  const variants = {
    "16": [
      {
        d: "M7.2,2.3c-1,4.4,1.7,8.7,6.1,9.8c0.1,0,0.1,0,0.2,0c-1.1,1.2-2.7,1.8-4.3,1.8c-0.1,0-0.2,0-0.2,0C5.6,13.8,3,11,3.2,7.7 C3.2,5.3,4.8,3.1,7.2,2.3 M8,1L8,1C4.1,1.6,1.5,5.3,2.1,9.1c0.6,3.3,3.4,5.8,6.8,5.9c0.1,0,0.2,0,0.3,0c2.3,0,4.4-1.1,5.8-3 c0.2-0.2,0.1-0.6-0.1-0.7c-0.1-0.1-0.2-0.1-0.3-0.1c-3.9-0.3-6.7-3.8-6.4-7.6C8.3,3,8.4,2.4,8.6,1.8c0.1-0.3,0-0.6-0.3-0.7 C8.1,1,8.1,1,8,1z",
      },
    ],
  } as const;
</script>

<script lang="ts">
  import type { CarbonIconProps } from "carbon-icons-svelte";
  import Base from "carbon-icons-svelte/lib/Asleep.svelte";
  import CarbonGlyph from "./CarbonGlyph.svelte";
  let {
    size = $bindable(),
    title = $bindable(),
    ...rest
  }: CarbonIconProps = $props();
</script>

<CarbonGlyph base={Base} {variants} {size} {title} {rest} />
