<script lang="ts" module>
  export type { SideNavDividerProps } from "./side-nav.js";
</script>

<script lang="ts">
  import type { SideNavDividerProps } from "./side-nav.js";
  import SideNavDivider from "./SideNavDividerSurface.svelte";
  let { ...rest }: SideNavDividerProps = $props();
</script>

<!-- 고정 Svelte와 승인 서비스가 같은 구분자 본체를 사용한다. -->
<SideNavDivider source {...rest} />
