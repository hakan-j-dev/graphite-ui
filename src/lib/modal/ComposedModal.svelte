<script lang="ts" module>
  export type {
    ComposedModalProps,
    CarbonModalContext,
    CarbonComposedModalContext,
  } from "./modal.js";
</script>

<script lang="ts">
  import ModalRoot from "./ModalRoot.svelte";
  import type { ComposedModalProps } from "./modal.js";
  let {
    open = $bindable(false),
    ref = $bindable<HTMLDivElement | null>(null),
    ...props
  }: ComposedModalProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<ModalRoot {...props} bind:open bind:ref />
