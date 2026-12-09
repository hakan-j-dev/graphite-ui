<script lang="ts" module>
  export type CarbonFormContext = { isFluid: boolean };
  export type {
    FormProps as FluidFormProps,
    FormAction,
    FormActionEntry,
  } from "./Form.svelte";
</script>

<script lang="ts">
  import { setContext } from "svelte";
  import Form, { type FormProps } from "./Form.svelte";
  let {
    ref = $bindable<HTMLFormElement | null>(null),
    actions = [],
    children,
    class: className,
    ...rest
  }: FormProps = $props();
  setContext<CarbonFormContext>("carbon:Form", { isFluid: true });
</script>

<Form bind:ref {actions} {...rest} class={["cf-form-fluid", className]}>
  {@render children?.()}
</Form>
