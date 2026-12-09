// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Carbon Svelte 0.113.1의 달력 동작을 보존한 이식이다.
const CALENDAR_GAP = 2;
export const TOP_LAYER_ANCESTOR_SELECTOR = "dialog,[popover]";
export function getTopLayerAncestor(root) {
  return root?.closest(TOP_LAYER_ANCESTOR_SELECTOR) ?? null;
}
export function positionTopLayerCalendar(instance, customPositionElement) {
  const anchor =
    customPositionElement || instance._positionElement || instance._input;
  const calendarContainer = instance.calendarContainer;
  if (!calendarContainer || !anchor) return;
  calendarContainer.style.position = "absolute";
  const containingBlock = calendarContainer.offsetParent;
  const bounds = containingBlock?.getBoundingClientRect();
  // 모달의 위치와 테두리를 빼서 뷰포트 좌표를 달력이 놓이는 영역의 좌표로 바꾼다.
  const originX = containingBlock
    ? bounds.left + containingBlock.clientLeft - containingBlock.scrollLeft
    : -window.scrollX;
  const originY = containingBlock
    ? bounds.top + containingBlock.clientTop - containingBlock.scrollTop
    : -window.scrollY;
  const calendarBounds = calendarContainer.getBoundingClientRect();
  const inputBounds = anchor.getBoundingClientRect();
  const distanceFromBottom = window.innerHeight - inputBounds.bottom;
  const showOnTop =
    distanceFromBottom < calendarBounds.height + CALENDAR_GAP &&
    inputBounds.top >= calendarBounds.height + CALENDAR_GAP;
  const top = showOnTop
    ? inputBounds.top - calendarBounds.height - CALENDAR_GAP
    : inputBounds.bottom + CALENDAR_GAP;
  const viewportWidth = document.documentElement.clientWidth;
  const rightMost = calendarBounds.width > viewportWidth - inputBounds.left;
  const left = rightMost
    ? Math.max(0, inputBounds.right - calendarBounds.width)
    : inputBounds.left;
  calendarContainer.classList.toggle("arrowTop", !showOnTop);
  calendarContainer.classList.toggle("arrowBottom", showOnTop);
  calendarContainer.classList.toggle("arrowLeft", !rightMost);
  calendarContainer.classList.toggle("arrowRight", rightMost);
  calendarContainer.classList.toggle("arrowCenter", false);
  calendarContainer.classList.toggle("rightMost", rightMost);
  calendarContainer.style.top = `${top - originY}px`;
  calendarContainer.style.left = `${left - originX}px`;
  calendarContainer.style.right = "auto";
}
export function isEventTargetInsidePortaledCalendar(
  datePickerRef,
  calendarContainer,
  target,
) {
  return (
    target instanceof Node &&
    (!!datePickerRef?.contains(target) || !!calendarContainer?.contains(target))
  );
}
