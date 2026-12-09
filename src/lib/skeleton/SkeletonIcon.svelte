<script lang="ts">
  import type { ComponentProps } from "svelte";
  import SkeletonPlaceholder from "./SkeletonPlaceholder.svelte";
  type Props = Omit<ComponentProps<typeof SkeletonPlaceholder>, "size"> & {
    size?: number;
  };
  let { size = 16, ...rest }: Props = $props();
</script>

<SkeletonPlaceholder {size} {...rest} />
