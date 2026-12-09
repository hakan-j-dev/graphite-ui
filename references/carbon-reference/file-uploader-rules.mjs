// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 파일 업로더의 고유 치수는 고정 원본 선택자와 Skeleton에서 읽는다.
export function extractFileUploaderRules({
  fileUploader,
  button,
  skeleton,
  svelteCss,
}) {
  function read(source, pattern, name, pixels = true) {
    const value = source.match(pattern)?.[1];
    if (!value)
      throw new Error(`FileUploader 원본 치수 형식이 바뀌었습니다: ${name}`);
    return pixels ? `${Number(value) / 16}rem` : value;
  }
  return {
    "--cds-file-uploader-max-inline-size": read(
      fileUploader,
      /max-inline-size:\s*convert\.to-rem\(([\d.]+)px\)/,
      "최대 너비",
    ),
    "--cds-file-uploader-drop-block-size": read(
      fileUploader,
      /block-size:\s*convert\.to-rem\((96)px\)/,
      "드롭 높이",
    ),
    "--cds-file-uploader-error-padding-small": read(
      fileUploader,
      /padding-block-start:\s*convert\.to-rem\((7)px\)/,
      "작은 오류 여백",
    ),
    "--cds-file-uploader-error-padding-field": read(
      fileUploader,
      /padding-block-start:\s*convert\.to-rem\((11)px\)/,
      "중간 오류 여백",
    ),
    "--cds-file-uploader-skeleton-title-size": read(
      skeleton,
      /heading width="([\d.]+)px"/,
      "Skeleton 제목 너비",
    ),
    "--cds-file-uploader-skeleton-description-size": read(
      skeleton,
      /SkeletonText width="([\d.]+)px"/,
      "Skeleton 설명 너비",
    ),
    "--cds-file-uploader-skeleton-button-size": read(
      button,
      /overflow: hidden;\s*inline-size:\s*convert\.to-rem\(([\d.]+)px\)/,
      "Skeleton 버튼 너비",
    ),
    "--cds-file-uploader-tooltip-max-size": read(
      svelteCss,
      /max-width:(13rem);height:auto;color:var\(--cds-inverse-01\)/,
      "아이콘 설명 최대 너비",
      false,
    ),
    "--cds-file-uploader-tooltip-padding": read(
      svelteCss,
      /border-radius:\.125rem;padding:(\.1875rem) 1rem/,
      "아이콘 설명 세로 여백",
      false,
    ),
    "--cds-file-uploader-tooltip-offset": read(
      svelteCss,
      /--cds-tooltip-body-bottom:-(\.8125rem)/,
      "아이콘 설명 간격",
      false,
    ),
    "--cds-file-uploader-tooltip-caret-size": read(
      svelteCss,
      /--cds-tooltip-caret-bw:0 \.25rem (\.3125rem) \.25rem/,
      "아이콘 설명 화살표",
      false,
    ),
  };
}

// 말줄임 파일명과 기본 Tooltip은 고정 React가 사용하는 v11 SCSS에서 읽는다.
export function extractFileUploaderFilenameRules({
  fileUploader,
  tooltip,
  popover,
}) {
  const read = (source, pattern, name) => {
    const value = source.match(pattern)?.[1];
    if (!value)
      throw new Error(`FileUploader 파일명 원본 규격이 바뀌었습니다: ${name}`);
    return value;
  };
  const normal =
    fileUploader
      .split("--file-filename-container-wrap {")[1]
      ?.split("--file-filename-container-wrap-invalid")[0] ?? "";
  const invalid =
    fileUploader.split("--file-filename-container-wrap-invalid {")[1] ?? "";
  return {
    "--cds-file-uploader-filename-wrap-max-size": read(
      normal.split("@include")[0],
      /max-inline-size:\s*([\d.]+rem)/,
      "기본 파일명 너비",
    ),
    "--cds-file-uploader-filename-wrap-narrow-max-size": read(
      normal,
      /breakpoint-down\(\d+px\)\s*\{\s*max-inline-size:\s*([\d.]+rem)/,
      "좁은 파일명 너비",
    ),
    "--cds-file-uploader-filename-wrap-invalid-max-size": read(
      invalid.split(".#{$prefix}--file-filename-tooltip")[0],
      /max-inline-size:\s*([\d.]+rem)/,
      "오류 파일명 너비",
    ),
    "--cds-file-uploader-filename-wrap-offset": read(
      normal,
      /margin-block-start:\s*([\d.]+px)/,
      "기본 파일명 위치",
    ),
    "--cds-tooltip-default-offset": read(
      tooltip,
      /'popover-offset',\s*if\(enabled\('enable-v12-release'\),\s*convert\.to-rem\(4px\),\s*([\d.]+px)\)/,
      "기본 Tooltip 간격",
    ),
    "--cds-tooltip-default-caret-size": read(
      popover,
      /\$popover-caret-height:\s*custom-property\.get-var\(\s*'popover-caret-height',\s*convert\.to-rem\(([\d.]+px)\)/,
      "기본 Tooltip 화살표",
    ),
  };
}

export function extractFileUploaderFilenameVariants(fileUploader) {
  const normal = fileUploader
    .split("--file-filename-container-wrap {")[1]
    ?.split("--file-filename-container-wrap-invalid")[0];
  const breakpoint = normal?.match(/@include breakpoint-down\((\d+)px\)/)?.[1];
  if (!breakpoint)
    throw new Error("FileUploader 파일명 원본 전환점 형식이 바뀌었습니다.");
  return { "file-uploader-filename-narrow": `(width <= ${breakpoint}px)` };
}
