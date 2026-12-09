<script lang="ts">
  import { getContext, onDestroy, untrack, type Snippet } from "svelte";
  import { writable } from "svelte/store";
  import type { HTMLAttributes, HTMLButtonAttributes } from "svelte/elements";
  import { motion, resolveDuration } from "@carbon/motion";
  import CheckmarkOutline from "carbon-icons-svelte/lib/CheckmarkOutline.svelte";
  import CircleDash from "carbon-icons-svelte/lib/CircleDash.svelte";
  import Incomplete from "carbon-icons-svelte/lib/Incomplete.svelte";
  import Warning from "carbon-icons-svelte/lib/Warning.svelte";
  import {
    progressIndicatorContext,
    progressStepClass,
    progressButtonClass,
    progressIconClass,
    progressLabelClass,
    progressLineClass,
    type ProgressIndicatorContext,
    type ProgressStepState,
  } from "./progress-indicator-context.js";

  type ButtonEvents = Pick<
    HTMLButtonAttributes,
    | "onclick"
    | "onmouseover"
    | "onmouseenter"
    | "onmouseleave"
    | "onkeydown"
    | "onfocus"
    | "onblur"
  >;
  type Props = Omit<
    HTMLAttributes<HTMLLIElement>,
    keyof ButtonEvents | "children" | "id"
  > &
    ButtonEvents & {
      id?: string;
      complete?: boolean;
      current?: boolean;
      disabled?: boolean;
      invalid?: boolean;
      description?: string;
      label?: string;
      secondaryLabel?: string;
      icon?: Snippet<
        [
          {
            complete: boolean;
            current: boolean;
            invalid: boolean;
            description: string;
          },
        ]
      >;
      children?: Snippet<[{ props: { class: string } }]>;
    };
  const uniqueId = $props.id();
  let {
    complete = false,
    current = $bindable(false),
    disabled = false,
    invalid = false,
    description = "",
    label = "",
    secondaryLabel = "",
    id = `progress-step-${uniqueId}`,
    icon,
    children,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    onkeydown,
    onfocus,
    onblur,
    class: className,
    ...rest
  }: Props = $props();
  const context = getContext<ProgressIndicatorContext | undefined>(
    progressIndicatorContext,
  );
  const stepsById =
    context?.stepsById ?? writable<Record<string, ProgressStepState>>({});
  const preventChange = context?.preventChangeOnClick ?? writable(false);
  const step = $derived($stepsById[id]);
  const vertical = $derived(context?.vertical ?? false);
  const spaceEqually = $derived(context?.spaceEqually ?? false);
  const allowIncompleteClick = $derived(context?.allowIncompleteClick ?? false);
  const unclickable = $derived(
    current || (!allowIncompleteClick && !complete) || $preventChange,
  );
  const stateSuffix = $derived(
    invalid ? ", invalid" : complete ? ", complete" : "",
  );
  const labelProps = $derived({
    class: progressLabelClass(vertical, spaceEqually),
  });
  $effect(() => {
    const entry = { id, complete, disabled };
    untrack(() => context?.add(entry));
  });
  $effect(() => {
    if (step) current = step.current;
  });
  onDestroy(() => context?.remove(id));
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<li
  {...rest}
  {id}
  data-current={current || undefined}
  data-complete={complete || undefined}
  data-disabled={disabled || undefined}
  data-invalid={invalid || undefined}
  class={[
    progressStepClass(vertical, spaceEqually),
    progressIconClass(vertical),
    disabled
      ? "pointer-events-none cursor-not-allowed [&_svg]:cursor-not-allowed [&_svg]:fill-icon-disabled"
      : complete || current
        ? "[&_svg]:fill-interactive"
        : "[&_svg]:fill-icon-primary",
    "[&_.cf-progress-warning>*]:fill-support-error",
    className,
  ]}
  style:--progress-indicator-duration={resolveDuration("fast-02")}
  style:--progress-indicator-easing={motion("standard", "productive")}
>
  <button
    type="button"
    {disabled}
    aria-disabled={disabled}
    aria-current={current ? "step" : undefined}
    tabindex={disabled ? -1 : 0}
    data-unclickable={unclickable || undefined}
    class={[
      progressButtonClass(vertical),
      "[&:focus-visible_.cf-progress-label]:text-focus [&:focus-visible_.cf-progress-label]:outline-1 [&:focus-visible_.cf-progress-label]:outline-solid [&:focus-visible_.cf-progress-label]:outline-focus",
      disabled
        ? "[&_.cf-progress-label]:text-text-disabled [&_.cf-progress-label]:cursor-not-allowed [&_.cf-progress-label]:shadow-none [@media(any-hover:hover)]:[&_.cf-progress-label:hover]:text-text-disabled [@media(any-hover:hover)]:[&_.cf-progress-label:hover]:cursor-not-allowed [@media(any-hover:hover)]:[&_.cf-progress-label:hover]:shadow-none"
        : unclickable
          ? "cursor-default outline-none [@media(any-hover:hover)]:[&_.cf-progress-label:hover]:shadow-none [@media(any-hover:hover)]:[&_.cf-progress-label:hover]:text-text-primary [@media(any-hover:hover)]:[&_.cf-progress-label:hover]:cursor-default"
          : "cursor-pointer [&.cf-progress-step-button_.cf-progress-label:active]:shadow-[0_1px_0_0_var(--cds-text-primary)] [&.cf-progress-step-button_.cf-progress-label:active]:text-text-primary",
    ]}
    onclick={(event) => {
      onclick?.(event);
      if (allowIncompleteClick) {
        if (step && !disabled) context?.change(step.index);
      } else if (step?.complete) context?.change(step.index);
    }}
    {onmouseover}
    {onmouseenter}
    {onmouseleave}
    {onkeydown}
    {onfocus}
    {onblur}
  >
    {#if icon}
      {@render icon({ complete, current, invalid, description })}
    {:else if invalid}
      <Warning size={16} title={description} class="cf-progress-warning" />
    {:else if current}
      <Incomplete size={16} title={description} />
    {:else if complete}
      <CheckmarkOutline size={16} title={description} />
    {:else}
      <CircleDash size={16} title={description} />
    {/if}
    <div
      class={[
        "cf-progress-text flex flex-col",
        spaceEqually && "overflow-hidden p-01 -m-01",
      ]}
    >
      {#if children}{@render children({ props: labelProps })}{:else}<span
          class={labelProps.class}>{label}</span
        >{/if}
      {#if secondaryLabel}
        <span
          class={[
            "cf-progress-optional block type-label-01 text-text-secondary text-start",
            vertical
              ? "static inline-full mt-0 mx-0 mb-auto"
              : "absolute inset-s-0 mt-(--cds-progress-indicator-optional-margin-top) ms-06",
          ]}>{secondaryLabel}</span
        >
      {/if}
    </div>
    {#if stateSuffix}<span class="sr-only">{stateSuffix}</span>{/if}
    <span
      class={[
        progressLineClass(vertical, spaceEqually),
        complete || current ? "bg-interactive" : "bg-border-subtle",
        disabled && "cursor-not-allowed",
      ]}
    ></span>
  </button>
</li>
