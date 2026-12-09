// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// AI 모달의 표면·푸터·설명 조작 위치를 고정 SCSS에서 추출한다.
import { extractAIPopoverGradient } from "./ai-gradient-rules.mjs";

export function extractModalAIRules(modal, gradient) {
  const ai = modal
    .split("// AIlabel styles")[1]
    ?.split("// Windows HCM fix")[0];
  if (!ai) throw new Error("Modal 원본의 AI 규격이 없습니다.");
  const normalize = (value) =>
    value
      .replaceAll("theme.$", "$")
      .replaceAll(
        /convert\.to-rem\(([\d.]+)px\)/g,
        (_, px) => `${Number(px) / 16}rem`,
      )
      .replaceAll(/\$([\w-]+)/g, "var(--cds-$1)")
      .replaceAll(/\s+/g, " ")
      .trim();
  const offsets = [
    ...ai.matchAll(
      /@include ai-popover-gradient\('default',\s*([^,]+),\s*'layer'\);/g,
    ),
  ].map((match) => match[1]);
  const shadows = [...ai.matchAll(/box-shadow:\s*([^;]+);/g)].map((match) =>
    normalize(match[1]),
  );
  const labelOffset = ai.match(
    /inset-block-start:\s*(convert\.to-rem\([\d.]+px\));/,
  )?.[1];
  const revertOffset = ai.match(
    /--ai-label--revert\)[^}]*inset-block-start:\s*([^;]+);/,
  )?.[1];
  if (
    offsets.length !== 2 ||
    offsets[0] !== "0" ||
    shadows.length !== 2 ||
    !labelOffset ||
    !revertOffset
  )
    throw new Error("Modal AI 표면·푸터·설명 위치의 원본 구성이 바뀌었습니다.");
  return {
    "--cds-modal-ai-background": extractAIPopoverGradient(gradient, {
      background: "layer",
    }),
    "--cds-modal-ai-footer-background": extractAIPopoverGradient(gradient, {
      background: "layer",
      offset: `calc(0% + ${offsets[1]})`,
    }),
    "--cds-modal-ai-shadow": shadows[0],
    "--cds-modal-ai-footer-shadow": shadows[1],
    "--cds-modal-ai-label-block-offset": normalize(labelOffset),
    "--cds-modal-ai-revert-block-offset": normalize(revertOffset),
  };
}
