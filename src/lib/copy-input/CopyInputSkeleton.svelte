<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  export type CopyInputSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & { hideLabel?: boolean };
</script>

<script lang="ts">
  import TextInputSkeleton from "../text-input/TextInputSkeleton.svelte";
  let { class: className, ...rest }: CopyInputSkeletonProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<TextInputSkeleton {...rest} class={["cf-copy-input-skeleton", className]} />
