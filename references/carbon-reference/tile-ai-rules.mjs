// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 타일의 기본·호버·선택 표면과 두 그림자를 고정 SCSS에서 읽는다.
import { extractAIPopoverGradient } from "./ai-gradient-rules.mjs";

export function extractTileAIRules(tile, gradient) {
  const ai = tile
    .split("// AILabel styles")[1]
    ?.split("// Tile with slug and rounded corners")[0];
  if (!ai) throw new Error("Tile 원본의 AI 규격이 없습니다.");
  const calls = [
    ...ai.matchAll(
      /@include ai-popover-gradient\('([^']+)',\s*([^,]+),\s*'([^']+)'\);/g,
    ),
  ];
  const expected = [
    ["default", "0", "layer"],
    ["default", "0", "layer"],
    ["hover", "0", "layer"],
    ["selected", "0", "layer"],
  ];
  if (
    calls.length !== expected.length ||
    calls.some((call, index) =>
      expected[index].some((value, field) => call[field + 1] !== value),
    )
  )
    throw new Error(
      "Tile AI 기본·호버·선택 그라데이션의 원본 구성이 바뀌었습니다.",
    );
  const shadows = [...ai.matchAll(/box-shadow:\s*([^;]+);/g)].map((match) =>
    match[1]
      .replaceAll(/\$([\w-]+)/g, "var(--cds-$1)")
      .replaceAll(/\s+/g, " ")
      .trim(),
  );
  if (shadows.length !== 3 || shadows[0] !== shadows[2])
    throw new Error("Tile AI 기본·선택 그림자의 공유 규격이 바뀌었습니다.");
  return {
    "--cds-tile-ai-background": extractAIPopoverGradient(gradient, {
      background: "layer",
    }),
    "--cds-tile-ai-hover-background": extractAIPopoverGradient(gradient, {
      type: "hover",
      background: "layer",
    }),
    "--cds-tile-ai-selected-background": extractAIPopoverGradient(gradient, {
      type: "selected",
      background: "layer",
    }),
    "--cds-tile-ai-shadow": shadows[0],
    "--cds-tile-ai-hover-shadow": shadows[1],
  };
}
