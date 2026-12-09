// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 강조 항목은 메뉴 내부만 스크롤하며 문서의 읽던 위치를 보존한다.
export function scrollIntoViewWithinMenu(
  node: HTMLElement,
  containerSelector = '[role="listbox"]',
) {
  const container = node.closest(containerSelector);
  if (!(container instanceof HTMLElement)) return;
  if (container.scrollHeight <= container.clientHeight) return;
  const itemRect = node.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();
  if (itemRect.top < containerRect.top) {
    container.scrollTop -= containerRect.top - itemRect.top;
  } else if (itemRect.bottom > containerRect.bottom) {
    container.scrollTop += itemRect.bottom - containerRect.bottom;
  }
}

export function overflowTitle(
  node: HTMLElement,
  options: { title?: string | null; measure?: HTMLElement } = {},
) {
  let latest = options;
  let scheduled = false;
  let destroyed = false;
  function measure() {
    scheduled = false;
    if (destroyed || latest.title != null) return;
    const measured = latest.measure ?? node;
    if (measured.offsetWidth < measured.scrollWidth) {
      node.setAttribute("title", measured.textContent?.trim() ?? "");
    } else node.removeAttribute("title");
  }
  function update(next = {}) {
    latest = next;
    if (latest.title != null) {
      node.setAttribute("title", latest.title);
      return;
    }
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(measure);
  }
  update(options);
  return {
    update,
    destroy() {
      destroyed = true;
    },
  };
}
