// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 토글의 고유 치수를 v11 SCSS와 Svelte 경고 상태에서 읽는다.
export function extractToggleRules(source, svelteCss) {
  const read = (block, property, name) => {
    const value = block?.match(
      new RegExp(`${property}:\\s*convert\\.to-rem\\(([\\d.]+)px\\)`),
    )?.[1];
    if (!value)
      throw new Error(`Toggle 원본 치수 형식이 바뀌었습니다: ${name}`);
    return `${Number(value) / 16}rem`;
  };
  const switchBlock = source.split(".#{$prefix}--toggle__switch {")[1];
  const knob = switchBlock?.split("&::before {")[1];
  const small = source
    .split(
      ".#{$prefix}--toggle__appearance--sm .#{$prefix}--toggle__switch {",
    )[1]
    ?.split("&::before {")[1];
  const check = source.split(".#{$prefix}--toggle__check {")[1];
  const readonly = source
    .split(".#{$prefix}--toggle--readonly .#{$prefix}--toggle__switch {")[1]
    ?.split("&::before {")[1];
  const readonlyCheck = source.split(
    ".#{$prefix}--toggle--readonly .#{$prefix}--toggle__check {",
  )[1];
  const warningMargin = svelteCss.match(
    /\.bx--toggle__invalid-icon\{[^}]*margin:([^;}]*)/,
  )?.[1];
  if (!warningMargin)
    throw new Error("Toggle 원본 경고 아이콘 여백이 바뀌었습니다.");
  return {
    "--cds-toggle-radius": read(switchBlock, "border-radius", "트랙 반경"),
    "--cds-toggle-knob-size": read(knob, "block-size", "손잡이 크기"),
    "--cds-toggle-small-knob-size": read(
      small,
      "block-size",
      "작은 손잡이 크기",
    ),
    "--cds-toggle-knob-inset": read(knob, "inset-block-start", "손잡이 위치"),
    "--cds-toggle-readonly-knob-inset": read(
      readonly,
      "inset-block-start",
      "읽기 전용 손잡이 위치",
    ),
    "--cds-toggle-check-height": read(check, "block-size", "체크 높이"),
    "--cds-toggle-check-width": read(check, "inline-size", "체크 너비"),
    "--cds-toggle-check-top": read(check, "inset-block-start", "체크 위 위치"),
    "--cds-toggle-check-end": read(check, "inset-inline-end", "체크 끝 위치"),
    "--cds-toggle-readonly-check-top": read(
      readonlyCheck,
      "inset-block-start",
      "읽기 전용 체크 위 위치",
    ),
    "--cds-toggle-readonly-check-end": read(
      readonlyCheck,
      "inset-inline-end",
      "읽기 전용 체크 끝 위치",
    ),
    "--cds-toggle-warning-icon-margin": warningMargin,
  };
}
