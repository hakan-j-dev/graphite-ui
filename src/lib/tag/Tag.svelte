<script lang="ts" module>
  export type { TagProps } from "./tag.js";
</script>

<script lang="ts">
  import { getContext, onMount, tick, untrack } from "svelte";
  import { readable } from "svelte/store";
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import TooltipDefinition from "../tooltip/TooltipDefinition.svelte";
  import TagSkeleton, { type TagSkeletonProps } from "./TagSkeleton.svelte";
  import TagDecorator from "./TagDecorator.svelte";
  import { resolveLinkRel, type TagSetContext } from "./tag-context.js";
  import { motion, resolveDuration } from "@carbon/motion";
  import { tagColors, tagSizes, tagBase } from "./tag-styles.js";
  import { isInteractiveTagClass, type TagProps } from "./tag.js";
  let {
    type,
    size,
    filter = false,
    disabled = false,
    interactive = false,
    href,
    skeleton = false,
    inline = false,
    title = "Clear filter",
    maxWidth,
    icon: Icon,
    id,
    ref = $bindable<
      HTMLAnchorElement | HTMLButtonElement | HTMLDivElement | null
    >(null),
    children,
    iconChildren,
    decorator,
    slug,
    onclose,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    class: className,
    style,
    ...rest
  }: TagProps = $props();
  const skeletonProps = $derived({
    ...rest,
    class: className,
    style,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
  } as unknown as TagSkeletonProps);
  // 공용 링크는 호출자가 완성한 URL을 그대로 전달한다.
  const linkAttributes = $derived({
    href: disabled ? undefined : href,
    role: disabled ? ("link" as const) : undefined,
    rel: resolveLinkRel(rest.target ?? undefined),
    ...rest,
  });
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const tagSet = getContext<TagSetContext | undefined>("carbon:TagSet");
  const groupItemId = `${generatedId}-ctag`;
  const groupOverflowIds = tagSet?.overflowIds ?? readable(new Set<string>());
  const groupSize = tagSet?.size ?? readable(undefined);
  let labelRef: HTMLSpanElement | null = $state(null);
  let truncation = $state({ truncated: false, label: "" });
  let measureToken = 0;
  const resolvedSize = $derived(size ?? $groupSize ?? "default");
  const showIcon = $derived(resolvedSize !== "sm" && (iconChildren || Icon));
  const normalizedDecorator = $derived(
    !interactive && !href && !isInteractiveTagClass(className)
      ? (slug ?? decorator)
      : undefined,
  );
  const showTruncationTooltip = $derived(
    truncation.truncated && !interactive && !href,
  );
  const nativeTitle = $derived(
    truncation.truncated && (interactive || href)
      ? truncation.label
      : undefined,
  );
  async function measureTruncation() {
    const token = ++measureToken;
    await tick();
    if (token !== measureToken) return;
    if (!labelRef) {
      truncation = { truncated: false, label: "" };
      return;
    }
    const text = labelRef.textContent?.trim() ?? "";
    const overflowing = labelRef.scrollWidth > labelRef.clientWidth;
    truncation = { truncated: overflowing, label: overflowing ? text : "" };
  }
  // v11의 기본 최대 너비도 잘린 문구의 설명을 제공한다.
  $effect(() => {
    void maxWidth;
    void filter;
    void interactive;
    void href;
    void type;
    void resolvedSize;
    if (!skeleton) untrack(() => void measureTruncation());
    else truncation = { truncated: false, label: "" };
  });
  if (tagSet)
    onMount(() => {
      tagSet.register({
        id: groupItemId,
        node: ref!,
        label: labelRef?.textContent?.trim() ?? "",
        type,
        size: resolvedSize,
        disabled,
        filter,
      });
      return () => tagSet.unregister(groupItemId);
    });
  $effect(() => {
    if (tagSet)
      tagSet.update(groupItemId, {
        type,
        size: resolvedSize,
        disabled,
        filter,
      });
  });
  const groupOverflow = $derived(
    !!tagSet && $groupOverflowIds.has(groupItemId),
  );
  const motionStyle = `--tag-transition-duration: ${resolveDuration("fast-01")}; --tag-transition-easing: ${motion("entrance", "productive")}`;
  const classes = $derived([
    tagBase,
    "[&_.cf-ai-label_[data-ai-label-kind=inline]]:text-current [&_.cf-ai-label_[data-ai-label-kind=inline]]:ms-(--cds-tag-ai-inline-margin-start) [&_.cf-ai-label_[data-ai-label-kind=inline]>span:first-child]:before:bg-current [@media(any-hover:hover)]:[&_.cf-ai-label_[data-ai-label-kind=inline]:hover]:border-current",
    filter &&
      "[&_.cf-ai-label]:min-inline-(--cds-tag-ai-filter-min-inline-size)",
    "border-0",
    tagSizes[resolvedSize],
    inline && "cf-tag--inline",
    type === "high-contrast" && !disabled
      ? "[--tag-focus:var(--cds-focus-inverse)]"
      : "[--tag-focus:var(--cds-focus)]",
    disabled
      ? "bg-layer text-text-disabled [--tag-hover:transparent]"
      : tagColors[type ?? "gray"],
    !filter && showIcon
      ? resolvedSize === "lg"
        ? "ps-03"
        : "ps-02"
      : resolvedSize === "lg"
        ? "ps-04"
        : "ps-03",
    filter ? "pe-0" : resolvedSize === "lg" ? "pe-04" : "pe-03",
    maxWidth != null && "min-inline-0",
    (interactive || href) &&
      !filter &&
      "no-underline cursor-pointer [transition:background-color_var(--tag-transition-duration)_var(--tag-transition-easing)] [@media(any-hover:hover)]:enabled:hover:bg-(--tag-hover) [@media(any-hover:hover)]:[&:not([aria-disabled=true])]:hover:bg-(--tag-hover) focus:outline-2 focus:outline-focus focus:outline-offset-1 motion-reduce:transition-none",
    disabled && "cursor-not-allowed",
    className,
  ]);
  function blockDisabledLink(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
  }
  function handleClose() {
    onclose?.(new CustomEvent("close", { detail: null }));
    tagSet?.notifyClose(groupItemId);
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->

{#if skeleton}
  <TagSkeleton size={resolvedSize} {...skeletonProps} />
{:else if filter}
  <div
    bind:this={ref}
    aria-label={title}
    id={fieldId}
    data-overflow={groupOverflow ? "true" : undefined}
    {...rest}
    class={classes}
    style={`${motionStyle};${style ?? ""}`}
    style:max-width={maxWidth}
    {onclick}
    {onmouseover}
    {onmouseenter}
    {onmouseleave}
  >
    {#if showTruncationTooltip}
      <TooltipDefinition
        class="cf-tag__label-tooltip min-inline-0 max-inline-full block"
        tooltipText={truncation.label}
        portalTooltip
      >
        <span
          bind:this={labelRef}
          class="cf-tag__label block max-inline-full truncate"
        >
          {#if children}{@render children({
              props: { class: "bx--tag__label" },
            })}{:else}{type}{/if}
        </span>
      </TooltipDefinition>
    {:else}
      <span
        bind:this={labelRef}
        class="cf-tag__label block max-inline-full truncate"
      >
        {#if children}{@render children({
            props: { class: "bx--tag__label" },
          })}{:else}{type}{/if}
      </span>
    {/if}
    {#if normalizedDecorator}
      <TagDecorator wrap={false}>{@render normalizedDecorator()}</TagDecorator>
    {/if}
    <button
      type="button"
      aria-labelledby={fieldId}
      class={[
        "cf-tag__close flex shrink-0 inline-(--tag-height) block-(--tag-height) items-center justify-center border-0 rounded-max bg-transparent ms-(--tag-close-spacing) text-inherit cursor-pointer [@media(any-hover:hover)]:hover:bg-(--tag-hover) focus:z-99999 focus:[box-shadow:inset_0_0_0_1px_var(--tag-focus)] focus:outline-none [transition:background-color_var(--tag-transition-duration)_var(--tag-transition-easing),box-shadow_var(--tag-transition-duration)_var(--tag-transition-easing)] motion-reduce:transition-none disabled:cursor-not-allowed disabled:text-icon-disabled forced-colors:focus:[outline:1px_solid_Highlight] forced-colors:focus:text-[Highlight]",
        type === "outline"
          ? "box-border p-(--cds-tag-close-outline-padding) bg-clip-content"
          : "p-0",
      ].join(" ")}
      {disabled}
      {title}
      onclick={(event) => {
        event.stopPropagation();
        handleClose();
      }}
      style:--tag-transition-easing={motion("standard", "productive")}
    >
      <Close size={16} />
    </button>
  </div>
{:else if href}
  <a
    bind:this={ref}
    id={fieldId}
    aria-disabled={disabled || undefined}
    data-overflow={groupOverflow ? "true" : undefined}
    title={nativeTitle}
    {...linkAttributes}
    class={classes}
    style={`${motionStyle};${style ?? ""}`}
    style:max-width={maxWidth}
    onclick={disabled ? blockDisabledLink : onclick}
    {onmouseover}
    {onmouseenter}
    {onmouseleave}
  >
    {#if showIcon}
      <div
        class="cf-tag__custom-icon [&_svg]:fill-current me-02 flex size-05 shrink-0 items-center justify-center"
      >
        {#if iconChildren}{@render iconChildren()}{:else if Icon}<Icon />{/if}
      </div>
    {/if}
    <span
      bind:this={labelRef}
      class="cf-tag__label block max-inline-full truncate"
    >
      {@render children?.({ props: { class: "bx--tag__label" } })}
    </span>
  </a>
{:else if interactive}
  <button
    bind:this={ref}
    type="button"
    id={fieldId}
    {disabled}
    aria-disabled={disabled}
    tabindex={disabled ? -1 : undefined}
    title={nativeTitle}
    data-overflow={groupOverflow ? "true" : undefined}
    {...rest}
    class={classes}
    style={`${motionStyle};${style ?? ""}`}
    style:max-width={maxWidth}
    {onclick}
    {onmouseover}
    {onmouseenter}
    {onmouseleave}
  >
    {#if showIcon}
      <div
        class="cf-tag__custom-icon [&_svg]:fill-current me-02 flex size-05 shrink-0 items-center justify-center"
      >
        {#if iconChildren}{@render iconChildren()}{:else if Icon}<Icon />{/if}
      </div>
    {/if}
    <span
      bind:this={labelRef}
      class="cf-tag__label block max-inline-full truncate"
    >
      {@render children?.({ props: { class: "bx--tag__label" } })}
    </span>
  </button>
{:else}
  <div
    bind:this={ref}
    id={fieldId}
    data-overflow={groupOverflow ? "true" : undefined}
    {...rest}
    class={classes}
    style={`${motionStyle};${style ?? ""}`}
    style:max-width={maxWidth}
    {onmouseover}
    {onmouseenter}
    {onmouseleave}
  >
    {#if showIcon}
      <div
        class="cf-tag__custom-icon [&_svg]:fill-current me-02 flex size-05 shrink-0 items-center justify-center"
      >
        {#if iconChildren}{@render iconChildren()}{:else if Icon}<Icon />{/if}
      </div>
    {/if}
    {#if showTruncationTooltip}
      <TooltipDefinition
        class="cf-tag__label-tooltip min-inline-0 max-inline-full block"
        tooltipText={truncation.label}
        portalTooltip
      >
        <span
          bind:this={labelRef}
          class="cf-tag__label block max-inline-full truncate"
        >
          {@render children?.({ props: { class: "bx--tag__label" } })}
        </span>
      </TooltipDefinition>
    {:else}
      <span
        bind:this={labelRef}
        class="cf-tag__label block max-inline-full truncate"
      >
        {@render children?.({ props: { class: "bx--tag__label" } })}
      </span>
    {/if}
    {#if normalizedDecorator}
      <TagDecorator wrap={!slug}>{@render normalizedDecorator()}</TagDecorator>
    {/if}
  </div>
{/if}
