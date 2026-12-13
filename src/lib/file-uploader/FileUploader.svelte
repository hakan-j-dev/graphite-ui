<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type {
    FileStatus,
    FileRejection,
    FileIconDescription,
    FileButtonKind,
    FileButtonSize,
  } from "./file-uploader.js";

  export type FileUploaderProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onchange" | "onkeydown"
  > & {
    status?: FileStatus;
    fileStatus?: (file: File, index: number) => FileStatus;
    fileInvalid?: (file: File, index: number) => boolean;
    fileErrorSubject?: (file: File, index: number) => string;
    fileErrorBody?: (file: File, index: number) => string;
    fileSize?:
      boolean | "decimal" | "binary" | ((file: File, index: number) => string);
    disabled?: boolean;
    accept?: readonly string[] | string;
    maxFileSize?: number;
    files?: readonly File[];
    multiple?: boolean;
    preventDuplicate?: boolean;
    orderFiles?:
      | "append"
      | "prepend"
      | ((
          existing: readonly File[],
          added: readonly File[],
        ) => readonly File[]);
    labelTitle?: string;
    labelDescription?: string;
    labelTitleChildren?: Snippet;
    labelDescriptionChildren?: Snippet;
    kind?: FileButtonKind;
    size?: FileButtonSize;
    buttonLabel?: string;
    iconDescription?: FileIconDescription;
    name?: string;
    ref?: HTMLInputElement | null;
    onadd?: (event: CustomEvent<readonly File[]>) => void;
    onremove?: (event: CustomEvent<readonly File[]>) => void;
    onchange?: (event: CustomEvent<readonly File[]>) => void;
    onclear?: (event: CustomEvent<void>) => void;
    onrejected?: (event: CustomEvent<FileRejection[]>) => void;
    onkeydown?: (event: KeyboardEvent) => void;
  };
</script>

<script lang="ts">
  import { tick, untrack } from "svelte";
  import { SvelteSet } from "svelte/reactivity";
  import FileUploaderButton from "./FileUploaderButton.svelte";
  import FileUploaderRow from "./FileUploaderRow.svelte";
  import { filterIncomingFiles, formatFileSize } from "./file-uploader.js";

  const FIRST_DUPLICATE_SUFFIX = 1;

  let {
    status = "uploading",
    fileStatus,
    fileInvalid,
    fileErrorSubject,
    fileErrorBody,
    fileSize = false,
    disabled = false,
    accept = [],
    maxFileSize,
    files = $bindable([]),
    multiple = false,
    preventDuplicate = false,
    orderFiles = "append",
    labelTitle = "",
    labelDescription = "",
    labelTitleChildren,
    labelDescriptionChildren,
    kind = "primary",
    size = "field",
    buttonLabel = "",
    iconDescription,
    name = "",
    ref = $bindable(null),
    onadd,
    onremove,
    onchange,
    onclear,
    onrejected,
    onkeydown,
    onclick,
    class: className,
    ...rest
  }: FileUploaderProps = $props();
  let prevFiles: readonly File[] = [];
  const fileKeys = new WeakMap<File, string>();
  const keyed = $derived.by(() => {
    const used = new SvelteSet(
      files
        .map((file) => fileKeys.get(file))
        .filter((key) => key !== undefined),
    );
    return files.map((file) => {
      let key = fileKeys.get(file);
      if (key === undefined) {
        const base = `${file.name}-${file.size}-${file.lastModified}`;
        key = base;
        let suffix = FIRST_DUPLICATE_SUFFIX;
        while (used.has(key)) key = `${base}#${suffix++}`;
        fileKeys.set(file, key);
        used.add(key);
      }
      return { file, key };
    });
  });
  export function clearFiles() {
    files = [];
  }
  $effect(() => {
    const current = [...files];
    untrack(() => {
      const previousSet = new Set(prevFiles);
      const currentSet = new Set(current);
      const added = current.filter((file) => !previousSet.has(file));
      const removed = prevFiles.filter((file) => !currentSet.has(file));
      if (!added.length && !removed.length) return;
      const cleared = prevFiles.length > 0 && current.length === 0;
      prevFiles = current;
      void tick().then(() => {
        if (added.length) onadd?.(new CustomEvent("add", { detail: added }));
        if (removed.length)
          onremove?.(new CustomEvent("remove", { detail: removed }));
        if (cleared) {
          onchange?.(new CustomEvent("change", { detail: [] }));
          onclear?.(new CustomEvent("clear"));
        }
      });
    });
  });
  function selected(event: CustomEvent<readonly File[]>) {
    const existingRefs = new Set(prevFiles);
    const { accepted, rejected } = filterIncomingFiles(event.detail, {
      maxFileSize,
      preventDuplicate,
      existingFiles: prevFiles,
      carryRefs: existingRefs,
    });
    if (rejected.length)
      onrejected?.(new CustomEvent("rejected", { detail: rejected }));
    const carried = accepted.filter((file) => existingRefs.has(file));
    const added = accepted.filter((file) => !existingRefs.has(file));
    files =
      typeof orderFiles === "function"
        ? orderFiles(carried, added)
        : orderFiles === "prepend"
          ? [...added, ...carried]
          : [...carried, ...added];
    onchange?.(new CustomEvent("change", { detail: files }));
  }
  function sizeText(file: File, index: number) {
    return typeof fileSize === "function"
      ? fileSize(file, index)
      : fileSize
        ? formatFileSize(file.size, {
            units: fileSize === "binary" ? "binary" : "decimal",
          })
        : "";
  }
</script>

<div
  {...rest}
  {onclick}
  class={[
    "cf-file-uploader cf-form-item type-body-compact-01 flex flex-auto flex-col items-start",
    className,
  ]}
>
  {#if labelTitle || labelTitleChildren}<p
      class={[
        "cf-file-label type-heading-compact-01 mb-03",
        disabled ? "text-text-disabled" : "text-text-primary",
      ]}
    >
      {#if labelTitleChildren}{@render labelTitleChildren()}{:else}{labelTitle}{/if}
    </p>{/if}
  {#if labelDescription || labelDescriptionChildren}<p
      class={[
        "cf-file-description type-body-compact-01 mb-05",
        disabled ? "text-text-disabled" : "text-text-secondary",
      ]}
    >
      {#if labelDescriptionChildren}{@render labelDescriptionChildren()}{:else}{labelDescription}{/if}
    </p>{/if}
  <FileUploaderButton
    {disabled}
    disableLabelChanges
    labelText={buttonLabel}
    {accept}
    {name}
    {multiple}
    {kind}
    {size}
    bind:ref
    bind:files
    onchange={selected}
  />
  <div class="cf-file-container mt-05">
    {#each keyed as { file, key }, index (key)}
      <FileUploaderRow
        size={size === "lg" || size === "xl" ? "default" : size}
        name={file.name}
        {file}
        status={fileStatus?.(file, index) ?? status}
        invalid={fileInvalid?.(file, index) ?? false}
        errorSubject={fileErrorSubject?.(file, index) ?? ""}
        errorBody={fileErrorBody?.(file, index) ?? ""}
        fileSizeText={sizeText(file, index)}
        {iconDescription}
        onfilekeydown={(event) => {
          onkeydown?.(event);
          if (event.key === " " || event.key === "Enter")
            files = files.filter((candidate) => candidate !== file);
        }}
        onfileclick={(event) => {
          onclick?.(
            event as MouseEvent & {
              currentTarget: EventTarget & HTMLDivElement;
            },
          );
          files = files.filter((candidate) => candidate !== file);
        }}
      />
    {/each}
  </div>
</div>
