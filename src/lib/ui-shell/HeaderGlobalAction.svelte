<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { ButtonProps } from "../button/Button.svelte";
  export type HeaderGlobalActionProps = Omit<
    ButtonProps,
    "icon" | "children"
  > & {
    isActive?: boolean;
    icon?: Component<{ size?: number }>;
    badge?: Snippet;
  };
</script>

<script lang="ts">
  import Button from "../button/Button.svelte";
  import { headerActionClasses } from "./header-action.js";
  let {
    isActive = false,
    icon: Icon,
    ref = $bindable<HTMLButtonElement | HTMLAnchorElement | null>(null),
    badge,
    class: className,
    ...props
  }: HeaderGlobalActionProps = $props();

  // 원본의 전역 도구는 Ghost 아이콘 버튼이다. 패널 열림과 토글 버튼의 눌림은 구분한다.
  const pressed = $derived<Pick<ButtonProps, "aria-pressed">>(
    props.kind === undefined && props.isSelected === undefined
      ? { "aria-pressed": props["aria-pressed"] }
      : {},
  );
  const useIconTooltip = $derived(
    props.hasIconOnly ??
      (!props.portalTooltip &&
        !!(props.iconDescription || props["aria-label"])),
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#snippet control()}
  <Button
    layout="inline"
    {...props}
    bind:ref
    kind={props.kind ?? "ghost"}
    size={badge ? "lg" : (props.size ?? "default")}
    hasIconOnly={useIconTooltip}
    iconDescription={props.iconDescription ?? props["aria-label"] ?? undefined}
    {...pressed}
    data-header-action-active={isActive || undefined}
    class={[headerActionClasses, className]}
  >
    {#snippet iconChildren()}{#if Icon}<Icon size={20} />{/if}{/snippet}
  </Button>
{/snippet}
{#if badge}
  <div
    class="relative inline-flex **:data-badge-indicator:pointer-events-none"
    data-button-badge-wrapper
  >
    {@render control()}{@render badge()}
  </div>
{:else}
  {@render control()}
{/if}
