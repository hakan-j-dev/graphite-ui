<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";

  export type ToggleProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onchange" | "onfocus" | "onblur" | "onkeyup" | "ontoggle"
  > & {
    id?: string;
    size?: "default" | "sm";
    toggled?: boolean;
    disabled?: boolean;
    labelA?: string | Snippet;
    labelB?: string | Snippet;
    labelText?: string;
    hideLabel?: boolean;
    readonly?: boolean;
    readonlyText?: string;
    warn?: boolean;
    warnText?: string;
    name?: string;
    value?: string;
    ref?: HTMLInputElement | null;
    labelChildren?: Snippet;
    ontoggle?: (event: CustomEvent<{ toggled: boolean }>) => void;
    onchange?: HTMLInputAttributes["onchange"];
    onfocus?: HTMLInputAttributes["onfocus"];
    onblur?: HTMLInputAttributes["onblur"];
    onkeyup?: HTMLInputAttributes["onkeyup"];
  };
</script>

<script lang="ts">
  import { motion, resolveDuration } from "@carbon/motion";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import { buildFieldIds, joinDescribedBy } from "../internal/field-status.js";
  import { formReset } from "../internal/form-reset.js";

  const generatedId = $props.id();
  let {
    size = "default",
    toggled = $bindable(false),
    disabled = false,
    labelA = "Off",
    labelB = "On",
    labelText = "",
    hideLabel = false,
    id = generatedId,
    readonly = false,
    readonlyText = "Read-only",
    warn = false,
    warnText = "",
    name,
    value = "on",
    ref = $bindable(null),
    labelChildren,
    ontoggle,
    onchange,
    onfocus,
    onblur,
    onkeyup,
    class: className,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    ...rest
  }: ToggleProps = $props();
  const showWarn = $derived(warn && !disabled && !readonly);
  const ids = $derived(buildFieldIds(id));

  function reset() {
    if (!ref) return;
    if (readonly) ref.checked = toggled;
    else toggled = ref.checked;
  }
</script>

<div class={["group/toggle inline-block select-none", className]} {...rest}>
  <input
    bind:this={ref}
    use:formReset={reset}
    type="checkbox"
    role="switch"
    class="peer carbon-visually-hidden focus:outline-none"
    checked={toggled}
    {disabled}
    {id}
    {name}
    {value}
    aria-label={labelText || labelChildren
      ? undefined
      : (ariaLabel ?? "Toggle")}
    aria-readonly={readonly || undefined}
    aria-describedby={joinDescribedBy(
      readonly ? ids.readonlyId : null,
      showWarn ? ids.warnId : null,
      ariaDescribedBy,
    )}
    onclick={(event) => {
      if (readonly) event.preventDefault();
    }}
    onchange={(event) => {
      if (!readonly) {
        toggled = event.currentTarget.checked;
        ontoggle?.(new CustomEvent("toggle", { detail: { toggled } }));
      }
      onchange?.(event);
    }}
    onkeydown={(event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        if (!readonly) ref?.click();
      }
    }}
    {onkeyup}
    {onfocus}
    {onblur}
  />
  <label
    for={id}
    class={[
      "block peer-focus:**:data-toggle-track:outline-2 peer-focus:**:data-toggle-track:outline-focus peer-focus:**:data-toggle-track:outline-offset-1 peer-focus:forced-colors:**:data-toggle-track:outline-1 peer-focus:forced-colors:**:data-toggle-track:outline-[Highlight] peer-disabled:cursor-not-allowed peer-disabled:**:data-toggle-label:text-text-disabled peer-disabled:**:data-toggle-text:text-text-disabled peer-disabled:**:data-toggle-appearance:cursor-not-allowed peer-disabled:**:data-toggle-track:outline-transparent",
      !readonly &&
        "peer-disabled:**:data-toggle-track:bg-button-disabled peer-disabled:**:data-toggle-knob:bg-icon-on-color-disabled peer-disabled:**:data-toggle-check:fill-button-disabled",
    ]}
  >
    {#if labelText || labelChildren}
      <span
        data-toggle-label
        class={[
          "type-label-01",
          hideLabel ? "carbon-visually-hidden" : "block mb-05",
          disabled ? "text-text-disabled" : "text-text-secondary",
        ]}
      >
        {#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}
      </span>
    {/if}
    <span
      data-toggle-appearance
      class={[
        "inline-grid inline-max items-center gap-x-03",
        labelA || labelB
          ? "grid-cols-[max-content_max-content]"
          : "grid-cols-[max-content]",
        disabled
          ? "cursor-not-allowed"
          : readonly
            ? "cursor-default"
            : "cursor-pointer",
      ]}
    >
      <span
        data-toggle-track
        style:transition-duration={resolveDuration("fast-01")}
        style:transition-timing-function={motion("exit", "productive")}
        class={[
          "relative rounded-(--cds-toggle-radius) transition-colors  forced-colors:outline forced-colors:outline-transparent motion-reduce:transition-none",
          size === "sm" ? "inline-07 block-05" : "inline-09 block-06",
          readonly
            ? "border border-icon-disabled bg-transparent"
            : disabled
              ? "bg-button-disabled"
              : toggled
                ? "bg-support-success forced-colors:bg-[Highlight]"
                : "bg-toggle-off",
          !disabled &&
            "group-active/toggle:outline-2 group-active/toggle:outline-focus group-active/toggle:outline-offset-1 group-active/toggle:forced-colors:outline-1 group-active/toggle:forced-colors:outline-[Highlight]",
        ]}
      >
        <span
          data-toggle-knob
          style:transition-duration={resolveDuration("fast-01")}
          style:transition-timing-function={motion("exit", "productive")}
          class={[
            "absolute rounded-max transition-transform  motion-reduce:transition-none forced-colors:outline forced-colors:outline-transparent",
            size === "sm"
              ? "size-(--cds-toggle-small-knob-size)"
              : "size-(--cds-toggle-knob-size)",
            readonly
              ? "inset-bs-(--cds-toggle-readonly-knob-inset) inset-s-(--cds-toggle-readonly-knob-inset) bg-icon-primary"
              : "inset-bs-(--cds-toggle-knob-inset) inset-s-(--cds-toggle-knob-inset)",
            !readonly &&
              (disabled ? "bg-icon-on-color-disabled" : "bg-icon-on-color"),
            toggled &&
              (size === "sm"
                ? "translate-x-05 rtl:-translate-x-05"
                : "translate-x-06 rtl:-translate-x-06"),
          ]}
        ></span>
        {#if size === "sm"}
          <svg
            data-toggle-check
            aria-hidden="true"
            viewBox="0 0 6 5"
            class={[
              "absolute inline-(--cds-toggle-check-width) block-(--cds-toggle-check-height)",
              !toggled && "invisible",
              readonly
                ? "inset-bs-(--cds-toggle-readonly-check-top) inset-e-(--cds-toggle-readonly-check-end) fill-background"
                : "inset-bs-(--cds-toggle-check-top) inset-e-(--cds-toggle-check-end)",
              !readonly &&
                (disabled ? "fill-button-disabled" : "fill-support-success"),
            ]}><path d="M2.2 2.7L5 0 6 1 2.2 5 0 2.7 1 1.5z"></path></svg
          >
        {/if}
      </span>
      {#if labelA || labelB}<span
          data-toggle-text
          class={[
            "grid type-body-01",
            disabled ? "text-text-disabled" : "text-text-primary",
            readonly && "cursor-text select-text",
          ]}
          aria-hidden="true"
        >
          <span class={["col-start-1 row-start-1", toggled && "invisible"]}>
            {#if typeof labelA === "function"}{@render labelA()}{:else}{labelA}{/if}
          </span>
          <span class={["col-start-1 row-start-1", !toggled && "invisible"]}>
            {#if typeof labelB === "function"}{@render labelB()}{:else}{labelB}{/if}
          </span>
        </span>{/if}
    </span>
  </label>
  {#if readonly}
    <span id={ids.readonlyId} class="carbon-visually-hidden"
      >{readonlyText}</span
    >
  {/if}
  {#if showWarn}
    <div class="mt-03 flex inline-full items-start">
      <WarningAltFilled
        size={16}
        class="shrink-0 fill-support-warning m-(--cds-toggle-warning-icon-margin) [&_path:first-of-type]:fill-(--cds-warning-icon-detail)"
      />
      <div id={ids.warnId} class="ms-03 type-label-01 text-text-primary">
        {warnText}
      </div>
    </div>
  {/if}
</div>
