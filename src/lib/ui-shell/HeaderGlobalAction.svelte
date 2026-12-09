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
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#snippet control()}
  <Button
    layout="inline"
    {...props}
    bind:ref
    size={badge ? "lg" : props.size}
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
