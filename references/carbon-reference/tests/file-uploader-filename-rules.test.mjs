import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  extractFileUploaderFilenameRules,
  extractFileUploaderFilenameVariants,
} from "../file-uploader-rules.mjs";

test("파일명 말줄임과 기본 Tooltip의 치수·전환점을 고정 v11에서 추출한다", async () => {
  const source = (path) =>
    readFile(
      new URL(
        "../node_modules/@carbon/styles/scss/components/" + path,
        import.meta.url,
      ),
      "utf8",
    );
  const [fileUploader, tooltip, popover] = await Promise.all([
    source("file-uploader/_file-uploader.scss"),
    source("tooltip/_tooltip.scss"),
    source("popover/_popover.scss"),
  ]);
  assert.deepEqual(
    extractFileUploaderFilenameRules({ fileUploader, tooltip, popover }),
    {
      "--cds-file-uploader-filename-wrap-max-size": "17.5rem",
      "--cds-file-uploader-filename-wrap-narrow-max-size": "13.5rem",
      "--cds-file-uploader-filename-wrap-invalid-max-size": "15.5rem",
      "--cds-file-uploader-filename-wrap-offset": "1px",
      "--cds-tooltip-default-offset": "12px",
      "--cds-tooltip-default-caret-size": "6px",
    },
  );
  assert.deepEqual(extractFileUploaderFilenameVariants(fileUploader), {
    "file-uploader-filename-narrow": "(width <= 410px)",
  });
  for (const changed of [
    fileUploader.replace("max-inline-size: 17.5rem", "max-inline-size: none"),
    fileUploader.replace("max-inline-size: 13.5rem", "max-inline-size: none"),
    fileUploader.replace("max-inline-size: 15.5rem", "max-inline-size: none"),
  ])
    assert.throws(
      () =>
        extractFileUploaderFilenameRules({
          fileUploader: changed,
          tooltip,
          popover,
        }),
      /파일명 원본/,
    );
  assert.throws(
    () =>
      extractFileUploaderFilenameVariants(
        fileUploader.replace("breakpoint-down(410px)", "breakpoint-down('sm')"),
      ),
    /파일명 원본 전환점/,
  );
  assert.throws(
    () =>
      extractFileUploaderFilenameRules({
        fileUploader,
        tooltip: tooltip.replace("12px)", "invalid)"),
        popover,
      }),
    /기본 Tooltip 간격/,
  );
  const css = await readFile(
    new URL("../node_modules/@carbon/styles/css/styles.css", import.meta.url),
    "utf8",
  );
  assert.match(
    css,
    /@media \(max-width: 410px\)\s*\{\s*\.cds--file__selected-file \.cds--file-filename-container-wrap/,
  );
});
