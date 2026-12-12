<script lang="ts">
  import { getContext, setContext, type Component, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Link from "../link/Link.svelte";
  import {
    breadcrumbContext,
    breadcrumbItemContext,
    breadcrumbItemClass,
    breadcrumbCustomLinkClass,
    type BreadcrumbContext,
    type BreadcrumbLinkProps,
  } from "./breadcrumb-context.js";

  type Props = Omit<HTMLAttributes<HTMLLIElement>, "children"> & {
    href?: string;
    isCurrentPage?: boolean;
    icon?: Component;
    iconContent?: Snippet;
    children?: Snippet<[{ props?: BreadcrumbLinkProps }]>;
  };
  let {
    href,
    isCurrentPage = false,
    icon: Icon,
    iconContent,
    children,
    "aria-current": ariaCurrent,
    class: className,
    ...rest
  }: Props = $props();
  const context = getContext<BreadcrumbContext>(breadcrumbContext);
  const itemContext = {};
  setContext(breadcrumbItemContext, itemContext);
  // 전환 중인 OverflowMenu의 기존 문맥 계약도 유지합니다.
  setContext("carbon:BreadcrumbItem", itemContext);
  const current = $derived(isCurrentPage || ariaCurrent === "page");
  const Separator = $derived(
    typeof context.separator === "string" ? null : context.separator,
  );
  const currentAttribute = $derived(
    ariaCurrent ?? (isCurrentPage ? "page" : undefined),
  );
  const customProps = $derived<BreadcrumbLinkProps>({
    "aria-current": currentAttribute,
    class: breadcrumbCustomLinkClass,
  });
  const classes = $derived([
    breadcrumbItemClass(context.size, !!Separator, context.noTrailingSlash),
    "[&_.cf-link]:whitespace-nowrap [&_.cf-link:visited]:text-link-primary [&_.cf-link:visited:hover]:text-link-primary-hover [&_.cf-link:active]:text-text-primary [&_.cf-link:visited:active:hover]:text-text-primary",
    context.size === "sm"
      ? "[&_.cf-link]:type-label-01 [&_.cf-link]:justify-center [&_.cf-link]:min-inline-04"
      : "[&_.cf-link]:type-body-compact-01",
    "[&.cf-breadcrumb-item_[aria-current=page]]:text-text-primary [&.cf-breadcrumb-item_[aria-current=page]]:cursor-auto [&_[aria-current=page]:hover]:no-underline",
    current &&
      "[&.cf-breadcrumb-item_.cf-link]:text-text-primary [&.cf-breadcrumb-item_.cf-link]:cursor-auto [&.cf-breadcrumb-item_.cf-link:hover]:text-text-primary [&.cf-breadcrumb-item_.cf-link:hover]:no-underline [&.cf-breadcrumb-item_.cf-link:visited]:text-text-primary [&.cf-breadcrumb-item_.cf-link:visited:hover]:text-text-primary",
    className,
  ]);
</script>

<!-- Copyright IBM Corp. 2018, 2026. Apache-2.0: LICENSE -->
{#snippet leadingIcon()}
  {#if iconContent || Icon}
    <div
      class={[
        "cf-breadcrumb-item__icon inline-flex shrink-0 self-center me-02 [&_svg]:fill-current",
        context.size === "sm" &&
          "[&_svg]:inline-(--cds-breadcrumb-small-icon-size) [&_svg]:block-(--cds-breadcrumb-small-icon-size)",
      ]}
    >
      {#if iconContent}{@render iconContent()}{:else if Icon}<Icon />{/if}
    </div>
  {/if}
{/snippet}

<li {...rest} class={classes} data-current={current || undefined}>
  {#if href && current}
    <span aria-current={currentAttribute} class="inline-flex items-center">
      {@render leadingIcon()}
      {@render children?.({})}
    </span>
  {:else if href}
    <Link {href} size={context.size} aria-current={currentAttribute}>
      {@render leadingIcon()}
      {@render children?.({})}
    </Link>
  {:else}
    {@render leadingIcon()}
    {@render children?.({ props: customProps })}
  {/if}
  {#if Separator}
    <span
      aria-hidden="true"
      class={[
        "cf-breadcrumb-item__separator inline-flex items-center text-text-primary",
        context.size === "sm" ? "ms-01" : "ms-02",
        context.noTrailingSlash && "group-last/breadcrumb-item:hidden",
      ]}><Separator /></span
    >
  {/if}
</li>
