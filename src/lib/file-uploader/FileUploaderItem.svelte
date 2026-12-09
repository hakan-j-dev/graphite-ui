<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  import type { FileStatus, FileIconDescription } from "./file-uploader.js";

  export type FileUploaderItemProps = Omit<
    HTMLAttributes<HTMLSpanElement>,
    "children" | "id"
  > & {
    id?: string;
    status?: FileStatus;
    size?: "default" | "field" | "small";
    iconDescription?: FileIconDescription;
    invalid?: boolean;
    errorSubject?: string;
    errorBody?: string;
    name?: string;
    fileSize?: number | string;
    ondelete?: (event: CustomEvent<string>) => void;
  };
</script>

<script lang="ts">
  import FileUploaderRow from "./FileUploaderRow.svelte";
  import { formatFileSize } from "./file-uploader.js";

  const uid = $props.id();
  let {
    status = "uploading",
    size = "default",
    iconDescription,
    invalid = false,
    errorSubject = "",
    errorBody = "",
    id = uid,
    name = "",
    fileSize,
    ondelete,
    ...rest
  }: FileUploaderItemProps = $props();
  const fileSizeText = $derived(
    typeof fileSize === "number" ? formatFileSize(fileSize) : (fileSize ?? ""),
  );
</script>

<FileUploaderRow
  {...rest}
  {id}
  {status}
  {size}
  {iconDescription}
  {invalid}
  {errorSubject}
  {errorBody}
  {name}
  {fileSizeText}
  onfileclick={() => ondelete?.(new CustomEvent("delete", { detail: id }))}
  onfilekeydown={(event) => {
    if (event.key === " " || event.key === "Enter")
      ondelete?.(new CustomEvent("delete", { detail: id }));
  }}
/>
