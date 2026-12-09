<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLOlAttributes } from "svelte/elements";

  type Props = Omit<HTMLOlAttributes, "children"> & {
    nested?: boolean;
    native?: boolean;
    expressive?: boolean;
    children?: Snippet;
  };
  let {
    nested = false,
    native = false,
    expressive = false,
    children,
    class: className,
    ...rest
  }: Props = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<ol
  {...rest}
  class={[
    "cf-list-ordered m-0 border-0 p-0 align-baseline",
    expressive
      ? "type-body-02 [&_.cf-list-nested]:type-body-02"
      : "type-body-01",
    nested
      ? "cf-list-nested ms-07 list-[lower-latin] [&_.cf-list-item]:ps-02"
      : [
          "ps-06",
          native
            ? "list-decimal"
            : "list-none [counter-reset:item] [&>.cf-list-item]:relative [&>.cf-list-item]:before:absolute [&>.cf-list-item]:before:[counter-increment:item] [&>.cf-list-item]:before:content-[counter(item)'.'] [&>.cf-list-item]:before:-inset-s-06",
        ],
    className,
  ]}
>
  {@render children?.()}
</ol>
