<script lang="ts">
  import { getContext } from "svelte";
  import type { TagSetContext } from "graphite-ui/tag-context.js";
  const { items } = getContext<TagSetContext>("carbon:TagSet");
</script>

<span hidden data-testid="tag-set-items"
  >{JSON.stringify(
    $items.map(({ label, size, disabled, filter }) => ({
      label,
      size,
      disabled,
      filter,
    })),
  )}</span
>
