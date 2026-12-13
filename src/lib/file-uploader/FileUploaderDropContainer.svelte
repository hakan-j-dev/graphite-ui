<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, AriaRole } from "svelte/elements";
  import type { FileValidationRejection as FileRejection } from "./file-uploader.js";

  export type FileUploaderDropContainerProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onchange" | "onadd" | "onclick" | "onkeydown" | "tabindex"
  > & {
    tabindex?: number | string;
    accept?: readonly string[] | string;
    files?: readonly File[];
    multiple?: boolean;
    maxFileSize?: number;
    preventDuplicate?: boolean;
    validateFiles?: (files: readonly File[]) => readonly File[];
    labelText?: string;
    disabled?: boolean;
    name?: string;
    ref?: HTMLInputElement | null;
    labelChildren?: Snippet;
    onadd?: (event: CustomEvent<readonly File[]>) => void;
    onchange?: (event: CustomEvent<readonly File[]>) => void;
    onrejected?: (event: CustomEvent<FileRejection[]>) => void;
    onclick?: (event: MouseEvent) => void;
    onkeydown?: (event: KeyboardEvent) => void;
  };
</script>

<script lang="ts">
  import { motion, resolveDuration } from "@carbon/motion";
  import { filterIncomingFiles, syncInputFiles } from "./file-uploader.js";

  const SINGLE_FILE_LIMIT = 1;
  const uid = $props.id();
  let {
    accept = [],
    files = $bindable([]),
    multiple = true,
    maxFileSize,
    preventDuplicate = false,
    validateFiles = (incoming) => incoming,
    labelText = "Add file",
    role = "button" as AriaRole,
    disabled = false,
    tabindex = "0",
    id = uid,
    name = "",
    ref = $bindable(null),
    labelChildren,
    onadd,
    onchange,
    onrejected,
    onclick,
    onkeydown,
    ondragover,
    ondragleave,
    ondrop,
    class: className,
    ...rest
  }: FileUploaderDropContainerProps = $props();
  let over = $state(false);
  $effect(() => {
    if (ref && files !== undefined) syncInputFiles(ref, files);
  });
  const transitionStyle = `--file-drop-duration:${resolveDuration("fast-02")};--file-drop-easing:${motion("standard", "productive")};`;
  function processIncoming(incoming: readonly File[]) {
    const { accepted, rejected: builtInRejected } = filterIncomingFiles(
      incoming,
      { maxFileSize, preventDuplicate, existingFiles: files },
    );
    const validated = validateFiles(accepted);
    const selected = new Set(validated);
    const rejected: FileRejection[] = [
      ...builtInRejected,
      ...accepted
        .filter((file) => !selected.has(file))
        .map((file) => ({ file, reason: "invalid" as const })),
    ];
    if (rejected.length)
      onrejected?.(new CustomEvent("rejected", { detail: rejected }));
    files = multiple
      ? [...files, ...validated]
      : validated.slice(0, SINGLE_FILE_LIMIT);
    onadd?.(new CustomEvent("add", { detail: files }));
    onchange?.(new CustomEvent("change", { detail: files }));
  }
</script>

<div
  role="presentation"
  {...rest}
  class={["cf-file inline-full", className]}
  ondragover={(event) => {
    ondragover?.(event);
    event.preventDefault();
    event.stopPropagation();
    if (!disabled) {
      over = true;
      if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    }
  }}
  ondragleave={(event) => {
    ondragleave?.(event);
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;
    if (
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    )
      return;
    over = false;
    if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
  }}
  ondrop={(event) => {
    ondrop?.(event);
    event.preventDefault();
    event.stopPropagation();
    if (!disabled) {
      over = false;
      processIncoming(Array.from(event.dataTransfer?.files ?? []));
    }
  }}
>
  <button
    type="button"
    id={`${id}-trigger`}
    onclick={() => ref?.click()}
    {role}
    tabindex={disabled ? -1 : Number(tabindex)}
    aria-disabled={disabled || undefined}
    class={[
      "cf-file-browse type-sans type-body-compact-01 p-0 border-0 bg-transparent text-start inline-block inline-full max-inline-(--cds-file-uploader-max-inline-size) outline-2 outline-solid outline-transparent -outline-offset-2 [transition:all_var(--file-drop-duration)_var(--file-drop-easing)] motion-reduce:transition-none",
      disabled
        ? "text-text-disabled cursor-no-drop no-underline transition-none hover:outline-none focus:outline-none"
        : "text-link-primary cursor-pointer [@media(any-hover:hover)]:hover:outline-focus [@media(any-hover:hover)]:hover:underline focus:outline-focus focus:underline active:underline active:text-text-primary",
    ]}
    style={transitionStyle}
    {onkeydown}
  >
    <div
      class={[
        "cf-file-drop-container type-sans type-body-compact-01 flex overflow-hidden items-start justify-between p-05 border border-dashed block-(--cds-file-uploader-drop-block-size)",
        disabled
          ? "border-button-disabled cursor-no-drop"
          : "border-border-strong",
        over &&
          "bg-transparent outline-2 outline-solid outline-focus -outline-offset-2",
      ]}
    >
      {#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}
    </div>
  </button>
  <input
    bind:this={ref}
    type="file"
    aria-labelledby={`${id}-trigger`}
    tabindex="-1"
    {id}
    {disabled}
    accept={typeof accept === "string" ? accept : accept.join(",")}
    {name}
    {multiple}
    class="sr-only"
    onchange={(event) =>
      processIncoming(Array.from(event.currentTarget.files ?? []))}
    onclick={(event) => {
      onclick?.(event);
      event.currentTarget.value = "";
    }}
    oncancel={() => {
      if (ref) syncInputFiles(ref, files);
    }}
  />
</div>
