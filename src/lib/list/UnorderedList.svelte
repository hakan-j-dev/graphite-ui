<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = Omit<HTMLAttributes<HTMLUListElement>, "children"> & {
    nested?: boolean;
    expressive?: boolean;
    children?: Snippet;
  };
  let {
    nested = false,
    expressive = false,
    children,
    class: className,
    ...rest
  }: Props = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<ul
  {...rest}
  class={[
    "cf-list-unordered m-0 border-0 p-0 align-baseline list-none [&>.cf-list-item]:relative [&>.cf-list-item]:before:absolute",
    expressive
      ? "type-body-02 [&_.cf-list-nested]:type-body-02"
      : "type-body-01",
    nested
      ? "cf-list-nested ms-07 [&_.cf-list-item]:ps-02 [&>.cf-list-item]:before:content-['▪︎'] [&>.cf-list-item]:before:-inset-s-04"
      : "ms-05 [&>.cf-list-item]:before:content-['–'] [&>.cf-list-item]:before:-inset-s-05",
    className,
  ]}
>
  {@render children?.()}
</ul>
