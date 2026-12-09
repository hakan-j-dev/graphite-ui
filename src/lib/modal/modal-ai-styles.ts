// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// AI 표면은 명시한 장식과 실제 AI label의 조합에만 적용한다.
export const modalAIOverlayClasses =
  "data-modal-slug:bg-ai-overlay data-modal-decorator:has-[.cf-ai-label]:bg-ai-overlay";
export const modalAIBackdropClasses =
  "group-data-modal-slug/modal:backdrop:bg-ai-overlay group-[[data-modal-decorator]:has(.cf-ai-label)]/modal:backdrop:bg-ai-overlay";
export const modalAISurfaceClasses =
  "group-data-modal-slug/modal:border-transparent group-[[data-modal-decorator]:has(.cf-ai-label)]/modal:border-transparent group-data-modal-slug/modal:[background:var(--cds-modal-ai-background)_var(--cds-layer)] group-[[data-modal-decorator]:has(.cf-ai-label)]/modal:[background:var(--cds-modal-ai-background)_var(--cds-layer)] group-data-modal-slug/modal:shadow-(--cds-modal-ai-shadow) group-[[data-modal-decorator]:has(.cf-ai-label)]/modal:shadow-(--cds-modal-ai-shadow) group-data-modal-slug/modal:has-data-modal-footer:[background:var(--cds-modal-ai-footer-background)_var(--cds-layer)] group-[[data-modal-decorator]:has(.cf-ai-label)]/modal:has-data-modal-footer:[background:var(--cds-modal-ai-footer-background)_var(--cds-layer)] group-data-modal-slug/modal:has-data-modal-footer:shadow-(--cds-modal-ai-footer-shadow) group-[[data-modal-decorator]:has(.cf-ai-label)]/modal:has-data-modal-footer:shadow-(--cds-modal-ai-footer-shadow)";
