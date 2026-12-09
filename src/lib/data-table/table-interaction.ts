export function getTableEventTarget(
  event: Event,
  table: HTMLTableElement | null,
) {
  const target = event.target;
  return table && target instanceof Element && target.closest("table") === table
    ? target
    : null;
}

export function getTableEventRow(target: Element, table: HTMLTableElement) {
  const row = target.closest<HTMLTableRowElement>("tr[data-row-index]");
  return row?.closest("table") === table ? row : null;
}

export function observeExpandedRow(
  row: HTMLTableRowElement,
  callerInert: boolean,
) {
  let group: HTMLElement | null = null;
  let parent: Element | null = null;
  const observer = new MutationObserver(sync);

  function sync() {
    if (row.parentElement !== group || row.previousElementSibling !== parent) {
      observer.disconnect();
      group = row.parentElement;
      parent = row.previousElementSibling;
      if (group) observer.observe(group, { childList: true });
      if (parent)
        observer.observe(parent, {
          attributes: true,
          attributeFilter: ["data-parent-row", "data-table-expanded"],
        });
    }
    const collapsed = parent?.matches(
      "[data-parent-row]:not([data-table-expanded])",
    );
    if (collapsed && row.contains(row.ownerDocument.activeElement)) {
      parent
        ?.querySelector<HTMLButtonElement>(
          ":scope > [data-table-expand-cell] > button",
        )
        ?.focus({ preventScroll: true });
    }
    row.inert = callerInert || !!collapsed;
  }
  sync();

  return {
    update(inert: boolean) {
      callerInert = inert;
      sync();
    },
    destroy: () => observer.disconnect(),
  };
}
