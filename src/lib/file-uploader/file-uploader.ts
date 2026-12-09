import { motion, resolveDuration } from "@carbon/motion";

// 파일 크기를 소수 첫째 자리까지 반올림한다.
const SIZE_ROUNDING_SCALE = 10;
// Copyright IBM Corp. 2025, 2026. Apache-2.0.
// 고정 Carbon Svelte의 파일 검증·표시·네이티브 입력 동기화를 유지한다.
export type FileStatus = "uploading" | "edit" | "complete";
export type FileRejection = {
  file: File;
  reason: "size" | "duplicate";
};
export type FileValidationRejection = {
  file: File;
  reason: "size" | "duplicate" | "invalid";
};
export type FileIconDescription =
  | string
  | ((context: {
      file?: File;
      fileName: string;
      status: FileStatus;
      invalid: boolean;
    }) => string | undefined);
export type FileButtonKind =
  | "primary"
  | "secondary"
  | "tertiary"
  | "ghost"
  | "danger"
  | "danger-tertiary"
  | "danger-ghost";
export type FileButtonSize = "default" | "field" | "small" | "lg" | "xl";
export function fileIdentityKey(file: File) {
  return `${file.name}\0${file.size}\0${file.lastModified}`;
}
export function filterIncomingFiles(
  incoming: readonly File[],
  options: {
    maxFileSize?: number;
    preventDuplicate?: boolean;
    existingFiles?: readonly File[];
    carryRefs?: Set<File>;
  } = {},
) {
  const {
    maxFileSize,
    preventDuplicate = false,
    existingFiles = [],
    carryRefs,
  } = options;
  let accepted = [...incoming];
  const rejected: FileRejection[] = [];
  if (maxFileSize !== undefined) {
    const oversized = accepted.filter((file) => file.size > maxFileSize);
    accepted = accepted.filter((file) => file.size <= maxFileSize);
    for (const file of oversized) rejected.push({ file, reason: "size" });
  }
  if (preventDuplicate) {
    const keys = new Set(existingFiles.map(fileIdentityKey));
    const duplicate = (file: File) =>
      !(carryRefs?.has(file) ?? false) && keys.has(fileIdentityKey(file));
    const duplicates = accepted.filter(duplicate);
    accepted = accepted.filter((file) => !duplicate(file));
    for (const file of duplicates) rejected.push({ file, reason: "duplicate" });
  }
  return { accepted, rejected };
}
const units = {
  decimal: { base: 1000, symbols: ["B", "kB", "MB", "GB", "TB"] },
  binary: { base: 1024, symbols: ["B", "KiB", "MiB", "GiB", "TiB"] },
};
const formatters = new Map<string, Intl.NumberFormat>();
export function formatFileSize(
  bytes: number,
  options: { units?: "decimal" | "binary"; locale?: string } = {},
) {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  const { base, symbols } = units[options.units ?? "decimal"];
  let value = Math.round(bytes * SIZE_ROUNDING_SCALE) / SIZE_ROUNDING_SCALE;
  let index = 0;
  while (value >= base && index < symbols.length - 1) {
    value =
      Math.round((value / base) * SIZE_ROUNDING_SCALE) / SIZE_ROUNDING_SCALE;
    index++;
  }
  let text = String(value);
  if (options.locale) {
    let formatter = formatters.get(options.locale);
    if (!formatter) {
      formatter = new Intl.NumberFormat(options.locale, {
        maximumFractionDigits: 1,
        useGrouping: false,
      });
      formatters.set(options.locale, formatter);
    }
    text = formatter.format(value);
  }
  return `${text} ${symbols[index]}`;
}
export function syncInputFiles(
  input: HTMLInputElement,
  files: readonly File[],
) {
  if (files.length === 0) input.value = "";
  try {
    const transfer = new DataTransfer();
    for (const file of files) transfer.items.add(file);
    input.files = transfer.files;
  } catch {
    /* DataTransfer를 지원하지 않는 브라우저에서도 파일 목록은 유지한다. */
  }
}
export const fileRowClass =
  "cf-file-selected grid items-center bg-layer grid-rows-[auto] grid-cols-[1fr_auto] mb-03 last:mb-0 max-inline-(--cds-file-uploader-max-inline-size) wrap-break-word forced-colors:outline forced-colors:outline-solid forced-colors:outline-[CanvasText]";
export const fileErrorClass =
  "outline-2 outline-solid outline-support-error -outline-offset-2 [@media_screen_and_(prefers-contrast)]:outline-dotted";
export const fileStateClass =
  "cf-file-state flex items-center justify-center min-inline-06 pe-04";
export const fileNameGroupClass = "cf-file-filename-group flex min-inline-0";
export const fileNameClass =
  "cf-file-filename type-body-compact-01 overflow-hidden text-ellipsis whitespace-nowrap";
export const fileNameButtonClass =
  "cf-file-filename-button type-body-compact-01 overflow-hidden p-0 border-0 [background:none] text-inherit cursor-pointer [font:inherit] inline-[-webkit-fill-available] supports-[inline-size:-moz-available]:inline-[-moz-available] [outline:inherit] text-ellipsis whitespace-nowrap focus:[outline:revert]";
export const fileSizeClass =
  "cf-file-size type-label-01 text-text-secondary whitespace-nowrap shrink-0";
export const fileButtonSizeClass: Record<FileButtonSize, string> = {
  small: "[--file-button-height:var(--cds-size-sm)]",
  field: "[--file-button-height:var(--cds-size-md)]",
  default: "[--file-button-height:var(--cds-size-lg)]",
  lg: "[--file-button-height:var(--cds-size-xl)]",
  xl: "[--file-button-height:var(--cds-size-2xl)]",
};
export const fileButtonKindClass: Record<FileButtonKind, string> = {
  primary:
    "border-transparent bg-button-primary text-text-on-color [@media(any-hover:hover)]:[&:enabled:hover:not(:active)]:bg-button-primary-hover enabled:active:bg-button-primary-active",
  secondary:
    "border-transparent bg-button-secondary text-text-on-color [@media(any-hover:hover)]:[&:enabled:hover:not(:active)]:bg-button-secondary-hover enabled:active:bg-button-secondary-active",
  tertiary:
    "border-button-tertiary bg-transparent text-button-tertiary [@media(any-hover:hover)]:[&:enabled:hover:not(:active):not(:focus)]:bg-button-tertiary-hover [@media(any-hover:hover)]:[&:enabled:hover:not(:active):not(:focus)]:text-text-inverse enabled:focus:bg-button-tertiary enabled:focus:text-text-inverse enabled:active:border-transparent enabled:active:bg-button-tertiary-active enabled:active:text-text-inverse",
  ghost:
    "border-transparent bg-transparent text-link-primary [@media(any-hover:hover)]:[&:enabled:hover:not(:active)]:bg-background-hover [@media(hover:hover)]:[&:enabled:hover:not(:active)]:text-link-primary-hover enabled:active:bg-background-active enabled:active:text-link-primary-hover",
  danger:
    "border-transparent bg-button-danger-primary text-text-on-color [@media(any-hover:hover)]:[&:enabled:hover:not(:active)]:bg-button-danger-hover enabled:active:bg-button-danger-active",
  "danger-tertiary":
    "border-button-danger-secondary bg-transparent text-button-danger-secondary [@media(any-hover:hover)]:[&:enabled:hover:not(:active):not(:focus)]:bg-button-danger-hover [@media(hover:hover)]:[&:enabled:hover:not(:active):not(:focus)]:text-text-on-color [@media(hover:hover)]:[&:enabled:hover:not(:active)]:border-button-danger-hover enabled:focus:bg-button-danger-primary enabled:focus:text-text-on-color enabled:active:border-button-danger-active enabled:active:bg-button-danger-active enabled:active:text-text-on-color",
  "danger-ghost":
    "border-transparent bg-transparent text-button-danger-secondary [@media(any-hover:hover)]:[&:enabled:hover:not(:active)]:bg-button-danger-hover [@media(hover:hover)]:[&:enabled:hover:not(:active)]:text-text-on-color enabled:active:bg-button-danger-active enabled:active:text-text-on-color",
};

// 고정 Svelte 아이콘 설명은 나타날 때만 빠른 표준 페이드 모션을 사용한다.
export function animateFileTooltip(node: HTMLElement, visible: boolean) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let animation: Animation | undefined;
  let current = visible;
  function update(next: boolean) {
    const entering = next && !current;
    current = next;
    animation?.cancel();
    if ((entering || next) && !reduced.matches)
      animation = node.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: Number.parseFloat(resolveDuration("fast-01")),
        easing: motion("standard", "productive"),
      });
  }
  const preference = () => {
    if (reduced.matches) animation?.cancel();
  };
  update(visible);
  reduced.addEventListener("change", preference);
  return {
    update,
    destroy() {
      animation?.cancel();
      reduced.removeEventListener("change", preference);
    },
  };
}
