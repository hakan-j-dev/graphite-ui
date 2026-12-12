<!--
  Copyright IBM Corp. 2016, 2023. Apache-2.0 (LICENSE).
  @carbon/icons-react 11.91.0 lib/WarningFilled.js의 크기별 도형을 Svelte로 이식했다.
  생성 파일. scripts/component-reference/foundations/generate-icons.mjs로 갱신한다.
-->
<script lang="ts" module>
  const variants = {
    "16": [
      {
        d: "M8,1C4.2,1,1,4.2,1,8s3.2,7,7,7s7-3.1,7-7S11.9,1,8,1z M7.5,4h1v5h-1C7.5,9,7.5,4,7.5,4z M8,12.2 c-0.4,0-0.8-0.4-0.8-0.8s0.3-0.8,0.8-0.8c0.4,0,0.8,0.4,0.8,0.8S8.4,12.2,8,12.2z",
      },
      {
        d: "M7.5,4h1v5h-1C7.5,9,7.5,4,7.5,4z M8,12.2c-0.4,0-0.8-0.4-0.8-0.8s0.3-0.8,0.8-0.8 c0.4,0,0.8,0.4,0.8,0.8S8.4,12.2,8,12.2z",
        "data-icon-path": "inner-path",
        opacity: "0",
      },
    ],
    "20": [
      {
        d: "M10,1c-5,0-9,4-9,9s4,9,9,9s9-4,9-9S15,1,10,1z M9.2,5h1.5v7H9.2V5z M10,16c-0.6,0-1-0.4-1-1s0.4-1,1-1 s1,0.4,1,1S10.6,16,10,16z",
      },
      {
        d: "M9.2,5h1.5v7H9.2V5z M10,16c-0.6,0-1-0.4-1-1s0.4-1,1-1s1,0.4,1,1S10.6,16,10,16z",
        "data-icon-path": "inner-path",
        opacity: "0",
      },
    ],
    "24": [
      {
        d: "M12,1C5.9,1,1,5.9,1,12s4.9,11,11,11s11-4.9,11-11C23,5.9,18.1,1,12,1z M11.1,6h1.8v8h-1.8V6z M12,19.2 c-0.7,0-1.2-0.6-1.2-1.2s0.6-1.2,1.2-1.2s1.2,0.6,1.2,1.2S12.7,19.2,12,19.2z",
      },
      {
        fill: "none",
        d: "M13.2,18c0,0.7-0.6,1.2-1.2,1.2s-1.2-0.6-1.2-1.2s0.6-1.2,1.2-1.2S13.2,17.3,13.2,18z M12.9,6 h-1.8v8h1.8V6z",
        "data-icon-path": "inner-path",
        opacity: "0",
      },
    ],
  } as const;
</script>

<script lang="ts">
  import type { CarbonIconProps } from "carbon-icons-svelte";
  import Base from "carbon-icons-svelte/lib/WarningFilled.svelte";
  import CarbonGlyph from "./CarbonGlyph.svelte";
  let {
    size = $bindable(),
    title = $bindable(),
    ...rest
  }: CarbonIconProps = $props();
</script>

<CarbonGlyph base={Base} {variants} {size} {title} {rest} />
