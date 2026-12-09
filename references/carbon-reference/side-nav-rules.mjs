// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Svelte의 너비 조절 손잡이는 v11 SCSS 밖의 확장 규격이다.
export function extractSideNavRules(svelte) {
  const rule = svelte
    .split("}")
    .find((part) => part.startsWith(".bx--side-nav__resize-handle{"));
  const right = rule?.match(/(?:^|;)right:([^;{}]+)/)?.[1];
  if (!right || !right.startsWith("-"))
    throw new Error("SideNav 원본 손잡이의 바깥 위치를 찾을 수 없습니다.");
  const hover = svelte
    .split("}")
    .find((part) => part.includes(".bx--side-nav__resize-handle:hover:after{"));
  const delay = hover?.match(/transition-delay:([\d.]+)(ms|s)/);
  if (!delay)
    throw new Error("SideNav 원본 손잡이의 호버 지연을 찾을 수 없습니다.");
  return {
    "--cds-side-nav-resize-handle-offset": right.slice(1),
    "--cds-side-nav-resize-hover-delay":
      Number(delay[1]) * (delay[2] === "s" ? 1000 : 1) + "ms",
  };
}
