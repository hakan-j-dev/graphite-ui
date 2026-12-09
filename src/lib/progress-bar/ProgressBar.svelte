<script lang="ts">
  import { untrack, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { motion, resolveDuration } from "@carbon/motion";
  import CheckmarkFilled from "carbon-icons-svelte/lib/CheckmarkFilled.svelte";
  import ErrorFilled from "carbon-icons-svelte/lib/ErrorFilled.svelte";
  import { progressBarAnimation } from "./progress-bar-animation.js";

  const FULL_RATIO = 1;

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    value?: number;
    max?: number;
    kind?: "default" | "inline" | "indented";
    status?: "active" | "finished" | "error";
    size?: "sm" | "md";
    labelText?: string;
    hideLabel?: boolean;
    helperText?: string;
    valueText?: string;
    errorText?: string;
    finishedText?: string;
    labelChildren?: Snippet;
    valueChildren?: Snippet;
  };
  const uniqueId = $props.id();
  let {
    value,
    max = 100,
    kind = "default",
    status = "active",
    size = "md",
    labelText = "",
    hideLabel = false,
    helperText = "",
    valueText = "",
    errorText = "Error",
    finishedText = "Complete",
    id = `progress-${uniqueId}`,
    labelChildren,
    valueChildren,
    class: className,
    style,
    ...rest
  }: Props = $props();
  const helperId = `progress-helper-${uniqueId}`;
  const statusId = `progress-status-${uniqueId}`;
  const indeterminate = $derived(value === undefined && status === "active");
  const upper = $derived(Number.isFinite(max) && max > 0 ? max : 0);
  const capped = $derived.by(() => {
    const current = Number(value);
    if (status === "finished") return upper;
    return !Number.isFinite(current) || current < 0 || upper === 0
      ? 0
      : Math.min(current, upper);
  });
  const ratio = $derived(
    max > 0 && Number.isFinite(capped)
      ? Math.min(Math.max(capped / max, 0), FULL_RATIO)
      : 0,
  );
  const statusText = $derived(
    status === "error" ? errorText : status === "finished" ? finishedText : "",
  );
  const describedBy = $derived(
    [helperText && helperId, statusText && statusId]
      .filter(Boolean)
      .join(" ") || undefined,
  );
  const complete = $derived(status !== "active");
  let previousStatus = untrack(() => status);
  let announcement = $state("");
  $effect(() => {
    if (status !== previousStatus) {
      announcement = statusText;
      previousStatus = status;
    }
  });
</script>

<!-- Copyright IBM Corp. 2021, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  class={[
    "cf-progress-bar",
    kind === "inline" && "flex items-center",
    className,
  ]}
  data-kind={kind}
  data-size={size}
  data-status={status}
  data-indeterminate={indeterminate || undefined}
  {style}
  style:--progress-duration={resolveDuration("fast-02")}
  style:--progress-easing={motion("standard", "productive")}
>
  <div
    class={[
      "cf-progress-bar__label flex min-inline-size-lg type-body-compact-01 text-text-primary",
      kind === "inline"
        ? complete
          ? "shrink justify-start mb-0 me-0"
          : "shrink-0 justify-between mb-0 me-05"
        : "justify-between mb-03",
      kind === "indented" && "px-05",
    ]}
  >
    <span
      id={`${id}-label`}
      class={[
        "cf-progress-bar__label-text overflow-hidden text-ellipsis whitespace-nowrap",
        hideLabel && "sr-only",
      ]}
    >
      {#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}
    </span>
    {#if status === "error"}
      <ErrorFilled
        size={16}
        aria-hidden="true"
        class="cf-progress-bar__status-icon shrink-0 ms-05 fill-current text-support-error"
      />
    {:else if status === "finished"}
      <CheckmarkFilled
        size={16}
        aria-hidden="true"
        class="cf-progress-bar__status-icon shrink-0 ms-05 fill-current text-support-success"
      />
    {/if}
    {#if valueText.trim() || valueChildren}
      <span class="cf-progress-bar__value-text ml-auto text-text-secondary">
        {#if valueChildren}{@render valueChildren()}{:else}{valueText}{/if}
      </span>
    {/if}
  </div>
  <div
    {id}
    role="progressbar"
    aria-busy={status === "active"}
    aria-labelledby={`${id}-label`}
    aria-valuemin={indeterminate ? undefined : 0}
    aria-valuemax={indeterminate ? undefined : upper}
    aria-valuenow={indeterminate ? undefined : capped}
    aria-valuetext={valueText.trim() ? valueText : undefined}
    aria-describedby={describedBy}
    class={[
      "cf-progress-bar__track relative inline-full min-inline-size-lg bg-border-subtle forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none forced-colors:outline-2 forced-colors:outline-transparent forced-colors:-outline-offset-2",
      size === "sm" ? "block-02" : "block-03",
      kind === "inline" && "basis-0 grow",
      kind === "inline" && complete && "sr-only",
    ]}
  >
    <div
      class={[
        "cf-progress-bar__bar block inline-full block-full origin-left bg-current [transition:transform_var(--progress-duration)_var(--progress-easing)] rtl:origin-right motion-reduce:transition-none forced-colors:bg-[CanvasText]",
        status === "error"
          ? "text-support-error"
          : status === "finished"
            ? "text-support-success"
            : "text-interactive",
      ]}
      style:transform={`scaleX(${complete ? FULL_RATIO : ratio})`}
    ></div>
    {#if indeterminate}
      <span
        aria-hidden="true"
        use:progressBarAnimation
        class="cf-progress-bar__indeterminate absolute inset-0 text-interactive bg-[linear-gradient(90deg,currentColor_12.5%,transparent_12.5%)] bg-size-[200%_100%] [background-position-x:0%]"
      ></span>
    {/if}
  </div>
  {#if statusText}<div id={statusId} class="sr-only">{statusText}</div>{/if}
  <div class="sr-only" aria-live="polite" aria-atomic="true">
    {announcement}
  </div>
  {#if helperText}
    <div
      id={helperId}
      class={[
        "cf-progress-bar__helper-text type-helper-text-01 mt-03",
        status === "error" ? "text-text-error" : "text-text-secondary",
        kind === "inline" && "sr-only",
        kind === "indented" && "px-05",
      ]}
    >
      {helperText}
    </div>
  {/if}
</div>
