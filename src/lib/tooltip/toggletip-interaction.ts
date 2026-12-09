// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 원본별 이벤트 정책은 호출자에 남기고 닫기와 포커스 판단만 공유한다.
export function handleToggletipEscape(
  event: KeyboardEvent,
  options: {
    open: boolean;
    preventDefault: boolean;
    close: () => void;
    trigger?: HTMLElement | null;
  },
) {
  if (!options.open || event.key !== "Escape") return;
  if (options.preventDefault) event.preventDefault();
  event.stopPropagation();
  options.close();
  options.trigger?.focus();
}

export function handleToggletipFocusout(
  event: FocusEvent,
  options: {
    open: boolean;
    roots: (Node | null | undefined)[];
    close: () => void;
  },
) {
  if (options.open && event.relatedTarget === null) return;
  const next = event.relatedTarget;
  if (!(
    next instanceof Node && options.roots.some((root) => root?.contains(next))
  ))
    options.close();
}
