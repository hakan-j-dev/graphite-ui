<script lang="ts" module>
  export type { PasswordInputProps } from "./text-input.js";
</script>

<script lang="ts">
  import TextInputRoot from "./TextInputRoot.svelte";
  import type { PasswordInputProps, TextInputValue } from "./text-input.js";
  let {
    value = $bindable<TextInputValue>(""),
    type = $bindable<"password" | "text">("password"),
    ref = $bindable<HTMLInputElement | null>(null),
    oninput,
    onchange,
    ...props
  }: PasswordInputProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<TextInputRoot
  {...props}
  password
  bind:value
  bind:ref
  bind:passwordType={type}
  onnativeinput={oninput}
  onnativechange={onchange}
/>
