<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  let {
    children,
    class: className,
    ...rest
  }: HTMLAttributes<HTMLDivElement> & { children?: Snippet } = $props();
</script>

<div
  {...rest}
  class={[
    "cf-ui-header-utilities flex flex-1 has-[.cf-header-search:not([data-active])]:flex-none has-[.cf-header-search:not([data-active])]:ms-auto justify-end block-full",
    // 검색 아이콘, 입력, 지우기와 옆 아이콘에 각 한 칸을 남기고 긴 계정 이름만 줄인다.
    "mobile:has-[.cf-header-search]:[&>.cf-header-action]:max-inline-[calc(100dvw-4*var(--cds-size-lg))]",
    className,
  ]}
>
  {@render children?.()}
</div>
