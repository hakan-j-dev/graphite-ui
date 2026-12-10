<script lang="ts">
  import { getContext, untrack } from "svelte";
  import {
    actionSheetContextKey,
    type ActionSheetContext,
    type ActionSheetHeaderProps,
  } from "./action-sheet.js";

  const id = $props.id();
  let {
    title,
    description,
    titleClass,
    descriptionClass,
    children,
    class: className,
    ...attributes
  }: ActionSheetHeaderProps = $props();

  const sheet = getContext<ActionSheetContext | undefined>(
    actionSheetContextKey,
  );
  const titleId = $derived(sheet?.headingIds?.title ?? `${id}-title`);
  const descriptionId = $derived(
    sheet?.headingIds?.description ?? `${id}-description`,
  );

  function registerHeading() {
    const heading = {
      title: title ? titleId : undefined,
      description: description ? descriptionId : undefined,
    };
    untrack(() => sheet?.registerHeading?.(heading));
  }

  // 서버에서는 효과가 실행되지 않으므로 초기 헤더도 렌더링 중에 등록한다.
  if (typeof document === "undefined") registerHeading();
  $effect(() => {
    registerHeading();
    return () => sheet?.registerHeading?.({});
  });
</script>

<div
  {...attributes}
  class={[
    "grid min-inline-0 gap-01 border-b border-border-subtle px-05 py-05 wrap-anywhere",
    className,
  ]}
>
  {#if title}
    <h2
      id={titleId}
      class={["type-heading-compact-02 text-text-primary", titleClass]}
    >
      {title}
    </h2>
  {/if}
  {#if description}
    <p
      id={descriptionId}
      class={["type-body-compact-01 text-text-secondary", descriptionClass]}
    >
      {description}
    </p>
  {/if}
  {@render children?.()}
</div>
