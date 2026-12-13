<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import type Add from "carbon-icons-svelte/lib/Add.svelte";
  import type {
    FileButtonKind,
    FileButtonSize,
    FileRejection,
  } from "./file-uploader.js";

  export type FileUploaderButtonProps = Omit<
    HTMLInputAttributes,
    "children" | "size" | "accept" | "onchange" | "onkeydown" | "files"
  > & {
    accept?: readonly string[] | string;
    files?: readonly File[];
    multiple?: boolean;
    maxFileSize?: number;
    preventDuplicate?: boolean;
    disabled?: boolean;
    disableLabelChanges?: boolean;
    kind?: FileButtonKind;
    size?: FileButtonSize;
    labelText?: string;
    ref?: HTMLInputElement | null;
    icon?:
      | typeof Add
      | Component<{
          class?: string;
          "aria-hidden"?: "true" | "false";
          "aria-label"?: string;
        }>;
    iconDescription?: string;
    tooltipAlignment?: "start" | "center" | "end";
    tooltipPosition?: "top" | "right" | "bottom" | "left";
    hideTooltip?: boolean;
    labelChildren?: Snippet;
    onchange?: (event: CustomEvent<readonly File[]>) => void;
    onrejected?: (event: CustomEvent<FileRejection[]>) => void;
    onkeydown?: (event: KeyboardEvent) => void;
  };
</script>

<script lang="ts">
  import { untrack } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import {
    animateFileTooltip,
    filterIncomingFiles,
    syncInputFiles,
    fileButtonSizeClass,
    fileButtonKindClass,
  } from "./file-uploader.js";

  const uid = $props.id();
  let {
    accept = [],
    files = $bindable([]),
    multiple = false,
    maxFileSize,
    preventDuplicate = false,
    disabled = false,
    disableLabelChanges = false,
    kind = "primary",
    size = "field",
    labelText = $bindable("Add file"),
    id = uid,
    name = "",
    ref = $bindable(null),
    icon: Icon,
    iconDescription,
    tooltipAlignment = "center",
    tooltipPosition = "bottom",
    hideTooltip = false,
    labelChildren,
    onchange,
    onrejected,
    onclick,
    onkeydown,
    ...rest
  }: FileUploaderButtonProps = $props();
  let hovered = $state(false);
  let focused = $state(false);
  const initialLabelText = untrack(() => labelText);
  const iconOnly = $derived(!!Icon && !labelChildren && !labelText);
  const tooltipOpen = $derived(
    iconOnly && !hideTooltip && !disabled && (hovered || focused),
  );
  const ghost = $derived(kind === "ghost" || kind === "danger-ghost");
  const outlined = $derived(kind === "tertiary" || kind === "danger-tertiary");
  const buttonMotion = `--file-button-duration:${resolveDuration("fast-01")};--file-button-easing:${motion("entrance", "productive")};`;
  $effect(() => {
    if (ref && files !== undefined) {
      if (files.length === 0) labelText = initialLabelText;
      syncInputFiles(ref, files);
    }
  });
  function processIncoming(incoming: readonly File[]) {
    const { accepted, rejected } = filterIncomingFiles(incoming, {
      maxFileSize,
      preventDuplicate: preventDuplicate && multiple,
      existingFiles: files,
    });
    if (rejected.length)
      onrejected?.(new CustomEvent("rejected", { detail: rejected }));
    files = multiple ? [...files, ...accepted] : accepted;
    if (files.length > 0 && !disableLabelChanges)
      labelText = files.length > 1 ? `${files.length} files` : files[0].name;
    onchange?.(new CustomEvent("change", { detail: files }));
  }
  const tooltipPositionClass = $derived(
    tooltipPosition === "top"
      ? "bottom-[calc(100%+var(--cds-file-uploader-tooltip-offset))] before:top-full before:border-t-(length:--cds-file-uploader-tooltip-caret-size) before:border-x-(length:--cds-spacing-02) before:border-x-transparent before:border-t-background-inverse"
      : tooltipPosition === "bottom"
        ? "top-[calc(100%+var(--cds-file-uploader-tooltip-offset))] before:bottom-full before:border-b-(length:--cds-file-uploader-tooltip-caret-size) before:border-x-(length:--cds-spacing-02) before:border-x-transparent before:border-b-background-inverse"
        : tooltipPosition === "right"
          ? "left-[calc(100%+var(--cds-file-uploader-tooltip-offset))] top-1/2 -translate-y-1/2 before:right-full before:top-1/2 before:-translate-y-1/2 before:border-r-(length:--cds-file-uploader-tooltip-caret-size) before:border-y-(length:--cds-spacing-02) before:border-y-transparent before:border-r-background-inverse"
          : "right-[calc(100%+var(--cds-file-uploader-tooltip-offset))] top-1/2 -translate-y-1/2 before:left-full before:top-1/2 before:-translate-y-1/2 before:border-l-(length:--cds-file-uploader-tooltip-caret-size) before:border-y-(length:--cds-spacing-02) before:border-y-transparent before:border-l-background-inverse",
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<button
  type="button"
  onmouseenter={() => (hovered = true)}
  onmouseleave={() => (hovered = false)}
  onfocus={() => (focused = true)}
  onblur={() => (focused = false)}
  {disabled}
  aria-label={iconOnly ? iconDescription : undefined}
  onclick={() => ref?.click()}
  {onkeydown}
  class={[
    "cf-file-uploader-button group/file-button type-sans type-body-compact-01 relative inline-flex shrink-0 box-border m-0 border border-solid rounded-00 cursor-pointer max-inline-(--cds-file-uploader-max-inline-size) min-block-(--file-button-height) outline-none text-start no-underline align-top [transition:background_var(--file-button-duration)_var(--file-button-easing),box-shadow_var(--file-button-duration)_var(--file-button-easing),border-color_var(--file-button-duration)_var(--file-button-easing),outline_var(--file-button-duration)_var(--file-button-easing)] motion-reduce:transition-none enabled:focus:border-focus enabled:focus:shadow-[inset_0_0_0_1px_var(--cds-focus),inset_0_0_0_2px_var(--cds-background)] disabled:cursor-not-allowed disabled:shadow-none forced-colors:border-[ButtonText]",
    fileButtonSizeClass[size],
    fileButtonKindClass[kind],
    iconOnly
      ? "items-center justify-center p-0 inline-(--file-button-height) block-(--file-button-height)"
      : [
          "inline-max justify-between ps-[calc(var(--cds-spacing-05)-1px)] py-[min(calc((var(--file-button-height)-var(--cds-body-compact-01-font-size)*var(--cds-body-compact-01-line-height))/2-1px),calc((var(--cds-size-lg)-var(--cds-body-compact-01-font-size)*var(--cds-body-compact-01-line-height))/2-1px))]",
          ghost
            ? "pe-[calc(var(--cds-spacing-05)-1px)]"
            : "pe-[calc(var(--cds-spacing-10)-1px)]",
        ],
    ghost || outlined
      ? "disabled:bg-transparent disabled:text-text-disabled"
      : "disabled:bg-button-disabled disabled:text-text-on-color-disabled",
    ghost ? "disabled:border-transparent" : "disabled:border-button-disabled",
    iconOnly &&
      kind === "ghost" &&
      "enabled:focus:shadow-[inset_0_0_0_1px_var(--cds-focus)]",
  ]}
  style={buttonMotion}
>
  {#if !iconOnly}{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}{/if}
  {#if Icon}
    <Icon
      aria-hidden="true"
      aria-label={iconDescription}
      class={[
        "cf-file-button-icon shrink-0 inline-05 block-05 fill-current [&_path[data-icon-path=inner-path]]:fill-none",
        iconOnly
          ? ghost
            ? "static m-0"
            : "static mt-px"
          : ghost
            ? "static self-center ms-03"
            : "absolute inset-e-05 top-[min(calc((var(--file-button-height)-var(--cds-spacing-05))/2-1px),calc((var(--cds-size-lg)-var(--cds-body-compact-01-font-size)*var(--cds-body-compact-01-line-height))/2-1px))]",
        !iconOnly && (size === "small" || size === "field" ? "mt-0" : "mt-px"),
        iconOnly &&
          !hideTooltip &&
          "group-focus/file-button:outline group-focus/file-button:outline-solid group-focus/file-button:outline-focus [@media_screen_and_(prefers-contrast)]:group-focus/file-button:outline-dotted",
        kind === "ghost" &&
          (disabled
            ? iconOnly
              ? "fill-icon-on-color-disabled"
              : "fill-text-disabled"
            : "fill-icon-primary"),
      ]
        .filter(Boolean)
        .join(" ")}
    />
  {/if}
  {#if iconOnly && !hideTooltip}
    <span
      aria-hidden="true"
      use:animateFileTooltip={tooltipOpen}
      class={[
        "cf-file-button-tooltip pointer-events-auto absolute z-6000 items-center box-content inline-max min-inline-06 max-inline-(--cds-file-uploader-tooltip-max-size) block-auto bg-background-inverse text-text-inverse text-left type-body-compact-01 whitespace-normal wrap-break-word rounded-02 px-05 py-(--cds-file-uploader-tooltip-padding) shadow-[0_2px_6px_var(--cds-shadow)] after:absolute after:content-[''] before:absolute before:content-[''] before:size-0 before:border-solid",
        tooltipOpen ? "flex" : "hidden",
        tooltipPositionClass,
        tooltipPosition === "top"
          ? "after:top-full after:left-0 after:inline-full after:block-04"
          : tooltipPosition === "bottom"
            ? "after:bottom-full after:left-0 after:inline-full after:block-04"
            : tooltipPosition === "right"
              ? "after:right-full after:top-0 after:block-full after:inline-04"
              : "after:left-full after:top-0 after:block-full after:inline-04",
        (tooltipPosition === "top" || tooltipPosition === "bottom") &&
          (tooltipAlignment === "start"
            ? "left-0 before:left-[calc(var(--file-button-height)/2-var(--cds-spacing-02))]"
            : tooltipAlignment === "end"
              ? "right-0 before:right-[calc(var(--file-button-height)/2-var(--cds-spacing-02))]"
              : "left-1/2 -translate-x-1/2 before:left-1/2 before:-translate-x-1/2"),
      ]}>{iconDescription}</span
    >
  {/if}
</button>
<input
  bind:this={ref}
  type="file"
  tabindex="-1"
  accept={typeof accept === "string" ? accept : accept.join(",")}
  {disabled}
  {id}
  {multiple}
  {name}
  aria-label={iconOnly ? iconDescription : labelText}
  class="sr-only"
  {...rest}
  onchange={(event) => {
    event.stopPropagation();
    processIncoming(Array.from(event.currentTarget.files ?? []));
  }}
  onclick={(event) => {
    onclick?.(event);
    event.currentTarget.value = "";
  }}
  oncancel={() => {
    if (ref) syncInputFiles(ref, files);
  }}
/>
