<!--
  Copyright IBM Corp. 2016, 2023. Apache-2.0 (LICENSE).
  @carbon/icons-react 11.91.0 lib/UserAvatar.js의 크기별 도형을 Svelte로 이식했다.
  생성 파일. scripts/component-reference/foundations/generate-icons.mjs로 갱신한다.
-->
<script lang="ts" module>
  const variants = {
    "16": [
      {
        d: "M8,1C4.1,1,1,4.1,1,8s3.1,7,7,7s7-3.1,7-7S11.9,1,8,1z M5,13.2v-1.5c0-0.9,0.6-1.6,1.5-1.7h3c0.9,0.1,1.5,0.8,1.5,1.7v1.5 C9.1,14.3,6.9,14.3,5,13.2L5,13.2z M12,12l0-0.8c0-0.9-1.1-2.1-2.5-2.2h-3C5.1,9.1,4,10.3,4,11.7l0,0.5v0.3c-2.5-2.2-2.7-6-0.5-8.5 s6-2.7,8.5-0.5s2.7,6,0.5,8.5c-0.1,0.2-0.3,0.3-0.5,0.5V12z",
      },
      {
        d: "M8,3C6.6,3,5.5,4.1,5.5,5.5S6.6,8,8,8s2.5-1.1,2.5-2.5S9.4,3,8,3z M8,7C7.2,7,6.5,6.3,6.5,5.5S7.2,4,8,4s1.5,0.7,1.5,1.5 S8.8,7,8,7z",
      },
    ],
  } as const;
</script>

<script lang="ts">
  import type { CarbonIconProps } from "carbon-icons-svelte";
  import Base from "carbon-icons-svelte/lib/UserAvatar.svelte";
  import CarbonGlyph from "./CarbonGlyph.svelte";
  let {
    size = $bindable(),
    title = $bindable(),
    ...rest
  }: CarbonIconProps = $props();
</script>

<CarbonGlyph base={Base} {variants} {size} {title} {rest} />
