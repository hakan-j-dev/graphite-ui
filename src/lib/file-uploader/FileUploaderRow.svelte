<script lang="ts">
  import { untrack } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Filename from "./Filename.svelte";
  import IconButtonTooltip from "../tooltip/IconButtonTooltip.svelte";
  import {
    fileRowClass,
    fileErrorClass,
    fileStateClass,
    fileNameGroupClass,
    fileNameClass,
    fileNameButtonClass,
    fileSizeClass,
    type FileStatus,
    type FileIconDescription,
  } from "./file-uploader.js";
  type Props = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
    name: string;
    status: FileStatus;
    size?: "default" | "field" | "small";
    invalid: boolean;
    errorSubject: string;
    errorBody: string;
    fileSizeText: string;
    file?: File;
    iconDescription?: FileIconDescription;
    onfileclick?: (event: MouseEvent) => void;
    onfilekeydown?: (event: KeyboardEvent) => void;
  };
  let {
    name,
    status,
    size = "default",
    invalid,
    errorSubject,
    errorBody,
    fileSizeText,
    file,
    iconDescription,
    onfileclick,
    onfilekeydown,
    class: className,
    ...rest
  }: Props = $props();
  let textRef = $state<HTMLParagraphElement | undefined>();
  let isEllipsisApplied = $state(false);
  $effect(() => {
    // 고정 React처럼 최초 표시와 파일명이 바뀔 때만 실제 넘침을 측정한다.
    void name;
    untrack(() => {
      isEllipsisApplied =
        !!textRef && textRef.offsetWidth < textRef.scrollWidth;
    });
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<span
  {...rest}
  class={[
    fileRowClass,
    size === "small"
      ? "gap-y-02 min-block-size-sm"
      : size === "field"
        ? "gap-y-03 min-block-size-md"
        : "gap-y-04 min-block-09",
    invalid && [
      fileErrorClass,
      size === "small" ? "py-02" : size === "field" ? "py-03" : "py-04",
    ],
    className,
  ]}
>
  <span
    class={[
      fileNameGroupClass,
      !isEllipsisApplied && "ms-05",
      size === "small" ? "flex-row items-baseline gap-03" : "flex-col",
    ]}
  >
    {#if isEllipsisApplied}
      <div
        class={[
          "cf-file-filename-wrap type-body-compact-01 min-inline-0",
          invalid
            ? "max-inline-(--cds-file-uploader-filename-wrap-invalid-max-size)"
            : "mbs-(--cds-file-uploader-filename-wrap-offset) ps-05 max-inline-(--cds-file-uploader-filename-wrap-max-size) file-uploader-filename-narrow:max-inline-(--cds-file-uploader-filename-wrap-narrow-max-size)",
        ]}
      >
        <IconButtonTooltip
          variant="default"
          label={name}
          position="bottom"
          class={[
            "cf-file-filename-tooltip inline-[-webkit-fill-available] supports-[inline-size:-moz-available]:inline-[-moz-available]",
            invalid && "ps-05",
          ]}
        >
          {#snippet children(trigger)}
            <button {...trigger} type="button" class={fileNameButtonClass}>
              <p
                bind:this={textRef}
                title={name}
                dir="auto"
                class={fileNameButtonClass}
              >
                {name}
              </p>
            </button>
          {/snippet}
        </IconButtonTooltip>
      </div>
    {:else}
      <p bind:this={textRef} class={fileNameClass}>{name}</p>
    {/if}
    {#if fileSizeText}<p
        class={[
          fileSizeClass,
          isEllipsisApplied && size !== "small" && "ms-05",
        ]}
      >
        {fileSizeText}
      </p>{/if}
  </span>
  <span class={fileStateClass}
    ><Filename
      {file}
      fileName={name}
      {iconDescription}
      {status}
      {invalid}
      onclick={onfileclick}
      onkeydown={onfilekeydown}
    /></span
  >
  {#if invalid && errorSubject}
    <div
      class={[
        "cf-file-requirement block m-0 col-span-full max-block-none border-bs border-border-subtle",
        size === "small"
          ? "pt-(--cds-file-uploader-error-padding-small)"
          : size === "field"
            ? "pt-(--cds-file-uploader-error-padding-field)"
            : "pt-05",
      ]}
    >
      <div class="type-helper-text-01 px-05 text-text-error">
        {errorSubject}
      </div>
      {#if errorBody}<p class="type-helper-text-01 px-05 text-text-primary">
          {errorBody}
        </p>{/if}
    </div>
  {/if}
</span>
