import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractTextInputAIRules } from "../text-input-ai-rules.mjs";

test("TextInput AI의 Fluid 위치는 실제 고정 SCSS에서 추출한다", async () => {
  const names = {
    text: "text-input/_text-input.scss",
    fluid: "fluid-text-input/_fluid-text-input.scss",
    textArea: "text-area/_text-area.scss",
    fluidTextArea: "fluid-text-area/_fluid-text-area.scss",
  };
  const source = Object.fromEntries(
    await Promise.all(
      Object.entries(names).map(async ([key, path]) => [
        key,
        await readFile(
          new URL(
            "../node_modules/@carbon/styles/scss/components/" + path,
            import.meta.url,
          ),
          "utf8",
        ),
      ]),
    ),
  );
  assert.deepEqual(extractTextInputAIRules(source), {
    properties: { "--cds-fluid-text-input-ai-label-block-offset": "2.625rem" },
  });
  assert.throws(() =>
    extractTextInputAIRules({
      ...source,
      fluid: source.fluid.replace("// AILabel styles", "// changed"),
    }),
  );
  assert.throws(() =>
    extractTextInputAIRules({
      ...source,
      fluid: source.fluid.replace("convert.to-rem(42px)", "changed"),
    }),
  );
});
