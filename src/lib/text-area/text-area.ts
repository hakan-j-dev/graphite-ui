// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Carbon Svelte의 사용자 인식 글자 단위와 높이 측정 동작을 옮긴다.
const segmenter =
  typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter()
    : null;

export function graphemeCount(value: string) {
  if (!segmenter) return [...value].length;
  let count = 0;
  for (const segment of segmenter.segment(value)) {
    if (segment.segment) count++;
  }
  return count;
}

export function truncateGraphemes(value: string, max: number) {
  if (!Number.isFinite(max) || max < 0) return value;
  if (!segmenter) return [...value].slice(0, max).join("");
  let result = "";
  let count = 0;
  for (const { segment } of segmenter.segment(value)) {
    if (count >= max) break;
    result += segment;
    count++;
  }
  return result;
}

export function resizeTextArea(node: HTMLTextAreaElement, maxRows?: number) {
  const computed = getComputedStyle(node);
  const paddingTop = Number.parseFloat(computed.paddingTop) || 0;
  const paddingBottom = Number.parseFloat(computed.paddingBottom) || 0;
  const borders =
    (Number.parseFloat(computed.borderTopWidth) || 0) +
    (Number.parseFloat(computed.borderBottomWidth) || 0);
  const borderBox = computed.boxSizing === "border-box";
  const toHeight = (height: number) =>
    borderBox ? height + borders : height - paddingTop - paddingBottom;

  node.style.height = "auto";
  let height = node.scrollHeight;
  let capped = false;
  if (typeof maxRows === "number" && maxRows > 0) {
    const lineHeight =
      Number.parseFloat(computed.lineHeight) ||
      Number.parseFloat(computed.fontSize);
    const maximum = maxRows * lineHeight + paddingTop + paddingBottom;
    if (height > maximum) {
      height = maximum;
      capped = true;
    }
  }
  node.style.height = `${toHeight(height)}px`;
  node.style.overflowY = capped ? "auto" : "hidden";
}
