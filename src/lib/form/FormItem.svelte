<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type FormItemProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & { children?: Snippet };
</script>

<script lang="ts">
  let { children, class: className, ...rest }: FormItemProps = $props();
</script>

<div
  {...rest}
  class={[
    "cf-form-item flex flex-auto flex-col items-start type-body-compact-01",
    className,
  ]}
>
  {@render children?.()}
</div>
