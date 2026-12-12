<!--
  Copyright IBM Corp. 2016, 2023. Apache-2.0 (LICENSE).
  @carbon/icons-react 11.91.0 lib/Save.js의 크기별 도형을 Svelte로 이식했다.
  생성 파일. scripts/component-reference/foundations/generate-icons.mjs로 갱신한다.
-->
<script lang="ts" module>
  const variants = {
    "16": [
      {
        d: "M13.9,4.6l-2.5-2.5C11.3,2.1,11.1,2,11,2H3C2.4,2,2,2.4,2,3v10c0,0.6,0.4,1,1,1h10c0.6,0,1-0.4,1-1V5 C14,4.9,13.9,4.7,13.9,4.6z M6,3h4v2H6V3z M10,13H6V9h4V13z M11,13V9c0-0.6-0.4-1-1-1H6C5.4,8,5,8.4,5,9v4H3V3h2v2c0,0.6,0.4,1,1,1 h4c0.6,0,1-0.4,1-1V3.2l2,2V13H11z",
      },
    ],
    "20": [
      {
        d: "M17.8,5.5l-3.3-3.3C14.3,2.1,14.2,2,14,2H3.3C2.6,2,2,2.6,2,3.3v13.3C2,17.4,2.6,18,3.3,18h13.3c0.7,0,1.4-0.5,1.4-1.2V6.1 C18,5.7,17.9,5.7,17.8,5.5z M7.3,3.3h5.3v3.3H7.3V3.3z M12.7,16.7H7.3v-5.3h5.3L12.7,16.7L12.7,16.7z M14,16.7v-5.3 c0-0.7-0.6-1.3-1.3-1.3H7.3C6.6,10,6,10.6,6,11.3v5.3H3.3V3.3H6v3.3C6,7.4,6.6,8,7.3,8h5.3C13.4,8,14,7.4,14,6.7v-3l2.7,2.7v10.4 L14,16.7L14,16.7z",
      },
    ],
  } as const;
</script>

<script lang="ts">
  import type { CarbonIconProps } from "carbon-icons-svelte";
  import Base from "carbon-icons-svelte/lib/Save.svelte";
  import CarbonGlyph from "./CarbonGlyph.svelte";
  let {
    size = $bindable(),
    title = $bindable(),
    ...rest
  }: CarbonIconProps = $props();
</script>

<CarbonGlyph base={Base} {variants} {size} {title} {rest} />
