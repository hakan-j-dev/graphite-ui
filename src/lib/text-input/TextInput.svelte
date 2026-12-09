<script lang="ts" module>
  export type {
    TextInputProps,
    TextInputSize,
    TextInputValue,
  } from "./text-input.js";
</script>

<script lang="ts">
  import TextInputRoot from "./TextInputRoot.svelte";
  import type { TextInputProps, TextInputValue } from "./text-input.js";
  let {
    value = $bindable<TextInputValue>(""),
    ref = $bindable<HTMLInputElement | null>(null),
    ...props
  }: TextInputProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<TextInputRoot {...props} bind:value bind:ref />
