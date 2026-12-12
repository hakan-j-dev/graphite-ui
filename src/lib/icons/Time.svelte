<!--
  Copyright IBM Corp. 2016, 2023. Apache-2.0 (LICENSE).
  @carbon/icons-react 11.91.0 lib/Time.js의 크기별 도형을 Svelte로 이식했다.
  생성 파일. scripts/component-reference/foundations/generate-icons.mjs로 갱신한다.
-->
<script lang="ts" module>
  const variants = {
    "20": [
      {
        d: "M10,19c-5,0-9-4-9-9s4-9,9-9s9,4,9,9S15,19,10,19z M10,2.3c-4.3,0-7.7,3.5-7.7,7.7s3.5,7.7,7.7,7.7s7.7-3.5,7.7-7.7 S14.3,2.3,10,2.3z",
      },
      { d: "M13 13.9 9.4 10.3 9.4 4 10.6 4 10.6 9.7 13.9 13z" },
    ],
  } as const;
</script>

<script lang="ts">
  import type { CarbonIconProps } from "carbon-icons-svelte";
  import Base from "carbon-icons-svelte/lib/Time.svelte";
  import CarbonGlyph from "./CarbonGlyph.svelte";
  let {
    size = $bindable(),
    title = $bindable(),
    ...rest
  }: CarbonIconProps = $props();
</script>

<CarbonGlyph base={Base} {variants} {size} {title} {rest} />
