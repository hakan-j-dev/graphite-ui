// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 원본의 내부·형제 장식 관계를 그대로 사용해 일반 콘텐츠와 AI 표면을 구분한다.
export const tileAISurface =
  "data-tile-slug:[&.cf-tile]:border data-tile-slug:[&.cf-tile]:border-transparent data-tile-slug:[&.cf-tile]:[background:var(--cds-tile-ai-background)] data-tile-slug:shadow-(--cds-tile-ai-shadow) data-tile-decorator:has-[.cf-ai-label]:[&.cf-tile]:border data-tile-decorator:has-[.cf-ai-label]:[&.cf-tile]:border-transparent data-tile-decorator:has-[.cf-ai-label]:[&.cf-tile]:[background:var(--cds-tile-ai-background)] data-tile-decorator:has-[.cf-ai-label]:shadow-(--cds-tile-ai-shadow) data-tile-decorator:has-[+.cf-tile-inner-decorator_.cf-ai-label]:[&.cf-tile]:border data-tile-decorator:has-[+.cf-tile-inner-decorator_.cf-ai-label]:[&.cf-tile]:border-transparent data-tile-decorator:has-[+.cf-tile-inner-decorator_.cf-ai-label]:[&.cf-tile]:[background:var(--cds-tile-ai-background)] data-tile-decorator:has-[+.cf-tile-inner-decorator_.cf-ai-label]:shadow-(--cds-tile-ai-shadow) data-tile-decorator:has-[.cf-tile-ai-label-icon]:[&.cf-tile]:border data-tile-decorator:has-[.cf-tile-ai-label-icon]:[&.cf-tile]:border-transparent data-tile-decorator:has-[.cf-tile-ai-label-icon]:[&.cf-tile]:[background:var(--cds-tile-ai-background)] data-tile-decorator:has-[.cf-tile-ai-label-icon]:shadow-(--cds-tile-ai-shadow)";

export const tileAISlugPosition =
  "[&>.cf-ai-label]:absolute [&>.cf-ai-label]:inset-bs-05 [&>.cf-ai-label]:inset-e-05";
export const tileAISelectableSlugPosition =
  "[&>.cf-ai-label]:absolute [&>.cf-ai-label]:inset-bs-05 [&>.cf-ai-label]:inset-e-08 [&>.cf-ai-label]:z-1 [&>.cf-ai-label:has(>.cf-ai-label-toggletip[data-open])]:z-2";

export const tileAIInteractive =
  "before:absolute before:inset-bs-0 before:inset-s-0 before:block before:inline-full before:block-full before:content-[''] before:opacity-0 before:[transition:opacity_var(--tile-icon-duration)_var(--tile-easing)] motion-reduce:before:transition-none hover:before:opacity-100 [&.cf-tile:focus]:-outline-offset-1 [.cf-tile-input:focus+&]:-outline-offset-1 data-tile-slug:before:[background:var(--cds-tile-ai-hover-background)] data-tile-slug:before:shadow-(--cds-tile-ai-hover-shadow) data-tile-decorator:has-[.cf-ai-label]:before:[background:var(--cds-tile-ai-hover-background)] data-tile-decorator:has-[.cf-ai-label]:before:shadow-(--cds-tile-ai-hover-shadow) data-tile-decorator:has-[+.cf-tile-inner-decorator_.cf-ai-label]:before:[background:var(--cds-tile-ai-hover-background)] data-tile-decorator:has-[+.cf-tile-inner-decorator_.cf-ai-label]:before:shadow-(--cds-tile-ai-hover-shadow)";

export const tileAIClickableIconHover =
  "data-tile-decorator:has-[.cf-tile-ai-label-icon]:before:[background:var(--cds-tile-ai-hover-background)] data-tile-decorator:has-[.cf-tile-ai-label-icon]:before:shadow-(--cds-tile-ai-hover-shadow)";

export const tileAISelectable =
  "after:absolute after:inset-bs-0 after:inset-s-0 after:block after:inline-full after:block-full after:content-[''] after:[transition:opacity_var(--tile-icon-duration)_var(--tile-easing)] motion-reduce:after:transition-none data-tile-slug:after:[background:var(--cds-tile-ai-selected-background)] data-tile-slug:after:shadow-(--cds-tile-ai-shadow) data-tile-decorator:has-[.cf-tile-inner-decorator_.cf-ai-label]:after:[background:var(--cds-tile-ai-selected-background)] data-tile-decorator:has-[.cf-tile-inner-decorator_.cf-ai-label]:after:shadow-(--cds-tile-ai-shadow) data-tile-decorator:has-[+.cf-tile-inner-decorator_.cf-ai-label]:after:[background:var(--cds-tile-ai-selected-background)] data-tile-decorator:has-[+.cf-tile-inner-decorator_.cf-ai-label]:after:shadow-(--cds-tile-ai-shadow)";

export const tileAISelected =
  "after:opacity-100 hover:after:opacity-0 data-tile-selected:data-tile-slug:[&.cf-tile]:border-border-inverse data-tile-selected:data-tile-decorator:has-[.cf-tile-inner-decorator]:[&.cf-tile]:border-border-inverse data-tile-selected:data-tile-decorator:has-[+.cf-tile-inner-decorator]:[&.cf-tile]:border-border-inverse";

export const tileAIOpenOverflow =
  "has-[.cf-tile-inner-decorator_*>.cf-ai-label-toggletip[data-open]]:overflow-visible has-[.cf-ai-label>.cf-ai-label-toggletip[data-open]]:overflow-visible";
