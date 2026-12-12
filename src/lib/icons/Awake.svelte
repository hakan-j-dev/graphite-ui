<!--
  Copyright IBM Corp. 2016, 2023. Apache-2.0 (LICENSE).
  @carbon/icons-react 11.91.0 lib/Awake.js의 크기별 도형을 Svelte로 이식했다.
  생성 파일. scripts/component-reference/foundations/generate-icons.mjs로 갱신한다.
-->
<script lang="ts" module>
  const variants = {
    "16": [
      { d: "M7.5 1H8.5V3.5H7.5z" },
      { d: "M10.8 3.4H13.3V4.4H10.8z", transform: "rotate(-45 12.074 3.922)" },
      { d: "M12.5 7.5H15V8.5H12.5z" },
      {
        d: "M11.6 10.8H12.6V13.3H11.6z",
        transform: "rotate(-45 12.077 12.075)",
      },
      { d: "M7.5 12.5H8.5V15H7.5z" },
      { d: "M2.7 11.6H5.2V12.6H2.7z", transform: "rotate(-45 3.929 12.078)" },
      { d: "M1 7.5H3.5V8.5H1z" },
      { d: "M3.4 2.7H4.4V5.2H3.4z", transform: "rotate(-45 3.926 3.925)" },
      {
        d: "M8,6c1.1,0,2,0.9,2,2s-0.9,2-2,2S6,9.1,6,8S6.9,6,8,6 M8,5C6.3,5,5,6.3,5,8s1.3,3,3,3s3-1.3,3-3S9.7,5,8,5z",
      },
    ],
  } as const;
</script>

<script lang="ts">
  import type { CarbonIconProps } from "carbon-icons-svelte";
  import Base from "carbon-icons-svelte/lib/Awake.svelte";
  import CarbonGlyph from "./CarbonGlyph.svelte";
  let {
    size = $bindable(),
    title = $bindable(),
    ...rest
  }: CarbonIconProps = $props();
</script>

<CarbonGlyph base={Base} {variants} {size} {title} {rest} />
