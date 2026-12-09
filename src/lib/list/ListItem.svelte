<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLLiAttributes } from "svelte/elements";
  type Props = Omit<HTMLLiAttributes, "children"> & { children?: Snippet };
  let { children, class: className, ...rest }: Props = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<li {...rest} class={["cf-list-item text-text-primary", className]}>
  {@render children?.()}
</li>
