<script lang="ts" module>
  import type {
    HTMLAttributes,
    HTMLButtonAttributes,
    SVGAttributes,
  } from "svelte/elements";
  import type { FileStatus, FileIconDescription } from "./file-uploader.js";
  export type FilenameIconDescriptionContext = Parameters<
    Exclude<FileIconDescription, string>
  >[0];
  export type FilenameProps = Omit<
    HTMLAttributes<HTMLDivElement> &
      HTMLButtonAttributes &
      SVGAttributes<SVGSVGElement>,
    "children" | "onclick" | "onkeydown"
  > & {
    onclick?: (event: MouseEvent) => void;
    onkeydown?: (event: KeyboardEvent) => void;
    status?: FileStatus;
    iconDescription?: FileIconDescription;
    file?: File;
    fileName?: string;
    invalid?: boolean;
  };
</script>

<script lang="ts">
  import CheckmarkFilled from "../icons/CheckmarkFilled.svelte";
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import Loading from "../loading/Loading.svelte";

  let {
    status = "uploading",
    iconDescription,
    file,
    fileName = "",
    invalid = false,
    class: className,
    ...rest
  }: FilenameProps = $props();
  const resolved = $derived.by(() => {
    const raw =
      typeof iconDescription === "function"
        ? iconDescription({ file, fileName, status, invalid })
        : iconDescription;
    return raw != null && String(raw).trim() !== ""
      ? String(raw).trim()
      : undefined;
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#if status === "uploading"}
  <Loading
    description={resolved ?? "uploading"}
    {...rest as HTMLAttributes<HTMLDivElement>}
    class={className}
    small
    withOverlay={false}
  />
{:else if status === "edit"}
  {#if invalid}<WarningFilled
      class="cf-file-invalid in-[.cf-file-state]:inline-05 in-[.cf-file-state]:block-05 in-[.cf-file-state]:fill-support-error"
    />{/if}
  <button
    aria-label={fileName && !resolved?.includes(fileName)
      ? `${resolved ?? "Remove file"} ${fileName}`
      : (resolved ?? "Remove file")}
    type="button"
    tabindex="0"
    {...rest}
    class={[
      "cf-file-close in-[.cf-file-state]:flex in-[.cf-file-state]:items-center in-[.cf-file-state]:justify-center in-[.cf-file-state]:p-0 in-[.cf-file-state]:border-0 in-[.cf-file-state]:bg-transparent in-[.cf-file-state]:inline-06 in-[.cf-file-state]:block-06 in-[.cf-file-state]:cursor-pointer in-[.cf-file-state]:disabled:cursor-not-allowed in-[.cf-file-state]:[&>svg]:fill-icon-primary in-[.cf-file-state]:disabled:[&>svg]:fill-icon-disabled in-[.cf-file-state]:focus:outline-2 in-[.cf-file-state]:focus:outline-solid in-[.cf-file-state]:focus:outline-focus in-[.cf-file-state]:focus:-outline-offset-2 in-[.cf-file-state]:[@media_screen_and_(prefers-contrast)]:focus:outline-dotted",
      className,
    ]}><Close /></button
  >
{:else if status === "complete"}
  <CheckmarkFilled
    aria-label={resolved ?? "Upload complete"}
    title={resolved ?? "Upload complete"}
    {...rest as SVGAttributes<SVGSVGElement>}
    class={[
      "cf-file-complete in-[.cf-file-state]:inline-06 in-[.cf-file-state]:fill-interactive in-[.cf-file-state]:focus:outline in-[.cf-file-state]:focus:outline-solid in-[.cf-file-state]:focus:outline-focus in-[.cf-file-state]:[@media_screen_and_(prefers-contrast)]:focus:outline-dotted in-[.cf-file-state]:**:data-[icon-path=inner-path]:fill-icon-inverse in-[.cf-file-state]:**:data-[icon-path=inner-path]:opacity-100",
      className,
    ]
      .filter(Boolean)
      .join(" ")}
  />
{/if}
