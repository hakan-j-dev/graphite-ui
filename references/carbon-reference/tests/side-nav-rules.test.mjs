import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractSideNavRules } from "../side-nav-rules.mjs";

test("SideNav Svelte 손잡이의 고유 위치를 원본에서 추출한다", async () => {
  const source = await readFile(
    new URL(
      "../node_modules/carbon-components-svelte/css/white.css",
      import.meta.url,
    ),
    "utf8",
  );
  assert.deepEqual(extractSideNavRules(source), {
    "--cds-side-nav-resize-handle-offset": ".375rem",
    "--cds-side-nav-resize-hover-delay": "150ms",
  });
  assert.throws(
    () => extractSideNavRules(source.replaceAll("right:-.375rem", "right:0")),
    /바깥 위치/,
  );
});
