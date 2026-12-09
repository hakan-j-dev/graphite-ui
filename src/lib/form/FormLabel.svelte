<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLLabelAttributes } from "svelte/elements";
  export type FormLabelProps = Omit<HTMLLabelAttributes, "children"> & {
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { getContext } from "svelte";
  import { formLabelClasses } from "./form.js";
  let { id, children, class: className, ...rest }: FormLabelProps = $props();
  const generatedId = $props.id();
  const context = getContext<{ isFluid?: boolean } | undefined>("carbon:Form");
</script>

<label
  for={id ?? generatedId}
  {...rest}
  class={["cf-form-label", ...formLabelClasses(!!context?.isFluid), className]}
>
  {@render children?.()}
</label>
