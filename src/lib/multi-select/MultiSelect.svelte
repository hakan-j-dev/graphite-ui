<script lang="ts" module>
  export type {
    MultiSelectProps,
    MultiSelectItem,
    MultiSelectEntry,
    MultiSelectSlot,
    MultiSelectSelect,
    MultiSelectClearOptions,
    CarbonMultiSelectContext,
  } from "./multi-select.js";
</script>

<script lang="ts" generics="Item extends MultiSelectItem">
  import { isCompositionKey } from "../internal/composition.js";
  import { getContext, setContext, onDestroy, tick, untrack } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import Checkbox from "../checkbox/Checkbox.svelte";
  import ListBoxSurface from "../list-box/ListBoxSurface.svelte";
  import ListBoxField from "../list-box/ListBoxField.svelte";
  import ListBoxFieldContainer from "../list-box/ListBoxFieldContainer.svelte";
  import ListBoxMenu from "../list-box/ListBoxMenu.svelte";
  import ListBoxMenuItem from "../list-box/ListBoxMenuItem.svelte";
  import ListBoxMenuIcon from "../list-box/ListBoxMenuIcon.svelte";
  import ListBoxSelection from "../list-box/ListBoxSelection.svelte";
  import ListBoxMenuGroup from "../list-box/ListBoxMenuGroup.svelte";
  import ListBoxHighlightSlot from "../list-box/ListBoxHighlightSlot.svelte";
  import ListBoxDecorator from "../list-box/ListBoxDecorator.svelte";
  import {
    defaultListBoxAppearance,
    type ListBoxAppearance,
  } from "../list-box/list-box.js";
  import {
    listBoxAIPositionClasses,
    listBoxAIContainerClasses,
    comboBoxAIInputClasses,
    dropdownAIFieldClasses,
    listBoxAIStatusClass,
    type ListBoxAIState,
  } from "../list-box/list-box-ai-styles.js";
  import { shouldVirtualizeMenu } from "../list-box/list-box-utils.js";
  import {
    createMenuWindow,
    scheduleHighlightScroll,
  } from "../list-box/list-box-window.js";
  import {
    createStatusAnnouncer,
    applyPostClearOptions,
  } from "../list-box/list-box-status.js";
  import { createScrollEndTracker } from "../list-box/list-box-scroll-end.js";
  import { forwardListBoxEvents } from "../list-box/list-box-events.js";
  import {
    buildFieldIds,
    joinDescribedBy,
    resolveStatusDescribedBy,
    resolveValidationVisibility,
  } from "../internal/field-status.js";
  import { dismiss, isOutsideClick } from "../portal/portal.js";
  import { deepEqual } from "../date-picker/deep-equal.js";
  import {
    orderByGroup,
    hoistWithinGroups,
    createGroupRows,
    splitGroupRuns,
    type GroupHeader,
  } from "./multi-select-groups.js";
  import {
    multiSelectCheckboxClasses,
    multiSelectCompositionClasses,
    multiSelectInputClasses,
    multiSelectOptionClasses,
    multiSelectGroupHeaderClasses,
  } from "./multi-select-styles.js";
  import {
    NO_HIGHLIGHT,
    NEXT_ITEM,
    PREVIOUS_ITEM,
    ITEM_INDEX_STEP,
    TYPEAHEAD_RESET_MS,
    FILTER_ANNOUNCEMENT_DELAY,
    defaultFilterItem,
    defaultFilterResultsText,
    indexById,
    sameIdSet,
    sameSelectedIds,
    moveMultiSelectIndex,
    isTypeaheadKey,
    typeaheadIndex,
    rangeSlice,
    type MultiSelectItem,
    type MultiSelectEntry,
    type MultiSelectProps,
    type MultiSelectClose,
    type MultiSelectClearOptions,
    type CarbonMultiSelectContext,
  } from "./multi-select.js";

  const formContext = getContext<{ isFluid?: boolean } | undefined>(
    "carbon:Form",
  );
  const insideModal = getContext<unknown>("carbon:Modal");
  const generatedId = $props.id();
  let {
    items = [],
    itemToString = (item) => item.text ?? item.id,
    itemToInput = () => ({}),
    selectedIds = $bindable<readonly Item["id"][]>([]),
    value = $bindable(""),
    size,
    type = "default",
    direction = "bottom",
    selectionFeedback = "top-after-reopen",
    maxSelectedItems,
    disabled = false,
    filterable = false,
    filterItem = defaultFilterItem,
    selectTextOnFocus = false,
    open = $bindable(false),
    light = false,
    fluid = false,
    condensed = false,
    locale = "en",
    placeholder = "",
    sortItem = (a, b) => getSortCollator().compare(a.text, b.text),
    translateWithId,
    translateWithIdSelection,
    labelText = "",
    useTitleInItem = false,
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    helperText = "",
    label = "",
    hideLabel = false,
    id = generatedId,
    readonly = false,
    readonlyText = "Read-only",
    maxSelectedText = "Maximum items selected",
    clearSelectionText = "To clear the selection, press Delete or Backspace",
    selectionClearedText = "All items cleared",
    openOnClear = false,
    filterResultsText = defaultFilterResultsText,
    name,
    inputRef = $bindable<HTMLInputElement | null>(null),
    multiSelectRef = $bindable<HTMLDivElement | null>(null),
    fieldRef = $bindable<HTMLButtonElement | HTMLDivElement | null>(null),
    selectionRef = $bindable<HTMLDivElement | null>(null),
    highlightedId = $bindable<Item["id"] | null>(null),
    sortedItems = $bindable<readonly MultiSelectEntry<Item>[]>([]),
    virtualize,
    wrapOptions = false,
    portalMenu,
    listRef = $bindable<HTMLDivElement | null>(null),
    children: itemChildren,
    group: groupChildren,
    labelChildren,
    decorator,
    slug,
    onselect,
    onclear,
    onclose,
    onfocus,
    onblur,
    oninput,
    onkeydown,
    onkeyup,
    onpaste,
    onscroll,
    onscrollend,
    class: fieldClass,
    style: fieldStyle,
    ...attributes
  }: MultiSelectProps<Item> = $props();
  type Entry = MultiSelectEntry<Item>;
  type MenuRow = Entry | GroupHeader<Entry>;
  let sortCollatorLocale: string | undefined,
    sortCollator: Intl.Collator | undefined;
  function getSortCollator() {
    if (!sortCollator || sortCollatorLocale !== locale) {
      sortCollatorLocale = locale;
      sortCollator = new Intl.Collator(locale, { numeric: true });
    }
    return sortCollator;
  }
  let fieldFocused = $state(false),
    highlightedIndex = $state(NO_HIGHLIGHT);
  let highlightOrigin = $state<"pointer" | "keyboard" | null>(null);
  let listScrollTop = $state(0),
    statusText = $state(""),
    measurementRevision = $state(0);
  let buttonFieldRef = $state<HTMLButtonElement | null>(null);
  let prevHighlightedIndex = NO_HIGHLIGHT,
    prevChecked: readonly Entry[] = [],
    initialRender = true,
    prevOpen = false;
  let prevSelectedIds = untrack(() => selectedIds.slice()),
    prevSelectedItemId: Item["id"] | null = null;
  let typeaheadQuery = "",
    typeaheadTimer: ReturnType<typeof setTimeout> | undefined;
  let announcedFilterCount: number | null = null,
    filterTimer: ReturnType<typeof setTimeout> | undefined;
  let baseOrderItems: readonly Item[] | undefined;
  let baseOrderPairs: { item: Item; snapshot: Item | undefined }[] = [];
  let prevItemsSnapshot = untrack(() => items.map((item) => ({ ...item })));
  let prevItems = untrack(() => items);
  const buildGroupRows = createGroupRows<Entry>();
  const scrollEndTracker = createScrollEndTracker();
  const menuWindow = createMenuWindow<MenuRow>({
    getContainer: () => listRef,
    onScrollTop: (next) => (listScrollTop = next),
    onState: () => measurementRevision++,
  });
  function getBaseOrderPairs() {
    if (baseOrderItems === items) return baseOrderPairs;
    const regularItems = items.filter((item) => !item.isSelectAll);
    const snapshots = prevItemsSnapshot.filter((item) => !item.isSelectAll);
    const pairs = regularItems.map((item, index) => ({
      item,
      snapshot: snapshots[index],
    }));
    baseOrderItems = items;
    baseOrderPairs = orderByGroup(
      pairs,
      (pair) => pair.item.group,
      sortItem === false ? undefined : (a, b) => sortItem(a.item, b.item) ?? 0,
    );
    return baseOrderPairs;
  }
  function sort(): Entry[] {
    const selected = new Set(selectedIds),
      regularItems = items.filter((item) => !item.isSelectAll);
    const selectAllItems = items.filter((item) => item.isSelectAll),
      snapshots = prevItemsSnapshot.filter((item) => item.isSelectAll);
    const enabledItems = regularItems.filter((item) => !item.disabled);
    const allChecked =
      enabledItems.length > 0 &&
      enabledItems.every((item) => selected.has(item.id));
    const previous = indexById(sortedItems);
    const entry = (
      item: Item,
      snapshot: Item | undefined,
      checked: boolean,
    ): Entry => {
      const bucket = previous.get(item.id),
        previousEntry = bucket?.[0];
      if (
        previousEntry &&
        previousEntry.checked === checked &&
        snapshot !== undefined &&
        deepEqual(snapshot, item)
      ) {
        bucket?.shift();
        return previousEntry;
      }
      return { ...item, checked };
    };
    const allEntries = selectAllItems.map((item, index) =>
      entry(item, snapshots[index], allChecked),
    );
    const entries = getBaseOrderPairs().map(({ item, snapshot }) =>
      entry(item, snapshot, selected.has(item.id)),
    );
    return [
      ...allEntries,
      ...(selectionFeedback === "top" ||
      selectionFeedback === "top-after-reopen"
        ? hoistWithinGroups(entries, (item) => item.checked)
        : entries),
    ];
  }
  untrack(() => {
    sortedItems = sort();
    highlightedId = null;
  });
  function isAlreadySorted(
    nextItems: readonly Item[],
    nextIds: readonly Item["id"][],
  ) {
    if (!deepEqual(prevItemsSnapshot, nextItems)) return false;
    return sameIdSet(
      nextIds,
      new Set(
        sortedItems
          .filter((item) => item.checked && !item.isSelectAll)
          .map((item) => item.id),
      ),
    );
  }
  const inline = $derived(type === "inline");
  const isFluid = $derived(!inline && (fluid || !!formContext?.isFluid));
  const effectivePortalMenu = $derived(
    portalMenu === undefined ? !!insideModal : portalMenu,
  );
  const { helperId, errorId, warnId, readonlyId } = $derived(buildFieldIds(id));
  const menuId = $derived(`menu-${id}`),
    comboId = $derived(`combo-${id}`),
    selectionId = $derived(`selection-${id}`),
    maxSelectedId = $derived(`max-selected-${id}`);
  const { showInvalid, showWarn } = $derived(
    resolveValidationVisibility({ invalid, warn, disabled, readonly }),
  );
  const checked = $derived(sortedItems.filter((item) => item.checked));
  const unchecked = $derived(sortedItems.filter((item) => !item.checked));
  const hasSelectAll = $derived(items.some((item) => item.isSelectAll));
  const selectionCount = $derived(
    hasSelectAll
      ? checked.filter((item) => !item.isSelectAll).length
      : checked.length,
  );
  const selectedIdsSet = $derived(new Set(selectedIds));
  const formItems = $derived(
    items.filter(
      (item) =>
        !item.isSelectAll && !item.disabled && selectedIdsSet.has(item.id),
    ),
  );
  const filteredItems = $derived(
    filterable && open
      ? sortedItems.filter(
          (item) => item.isSelectAll || filterItem(item, value),
        )
      : [],
  );
  const selectAllScope = $derived(
    filterable && open ? filteredItems : sortedItems,
  );
  const selectAllScopeIds = $derived(
    new Set(selectAllScope.map((item) => item.id)),
  );
  const selectableItems = $derived(
    selectAllScope.filter((item) => !item.disabled && !item.isSelectAll),
  );
  const selectableCheckedCount = $derived(
    selectableItems.filter((item) => item.checked).length,
  );
  const allSelected = $derived(
    selectableItems.length > 0 &&
      selectableCheckedCount === selectableItems.length,
  );
  const selectAllIndeterminate = $derived(
    hasSelectAll && selectableCheckedCount > 0 && !allSelected,
  );
  const hasMaxSelectedItems = $derived(
    typeof maxSelectedItems === "number" && maxSelectedItems > 0,
  );
  const isAtSelectionCap = $derived(
    hasMaxSelectedItems && selectionCount >= maxSelectedItems!,
  );
  const itemsToUse = $derived(filterable ? filteredItems : sortedItems);
  const filterResultCount = $derived(
    filteredItems.filter((item) => !item.isSelectAll).length,
  );
  const grouped = $derived(items.some((item) => !!item.group));
  const groupRows = $derived(
    grouped && open ? buildGroupRows(itemsToUse) : null,
  );
  const menuRows = $derived(groupRows ? groupRows.rows : itemsToUse);
  const shouldVirtualize = $derived(
    shouldVirtualizeMenu({ items, virtualize }),
  );
  const hasFluidMenuItems = $derived(
    isFluid && !condensed && !effectivePortalMenu,
  );
  const menuState = $derived.by(() => {
    void measurementRevision;
    return menuWindow.update({
      items: menuRows,
      getKey: (row) => row.id,
      shouldVirtualize,
      virtualize,
      wrapOptions: wrapOptions || grouped,
      size,
      fluid: hasFluidMenuItems,
      scrollTop: listScrollTop,
    });
  });
  const menuRuns = $derived(
    splitGroupRuns(
      menuState.itemsToRender,
      menuState.isVirtualized ? menuState.startIndex : 0,
      groupRows,
    ),
  );
  const activeDescendantId = $derived(
    highlightedId == null ? null : `${id}-${highlightedId}`,
  );
  const statusDescribedById = $derived(
    resolveStatusDescribedBy({
      showInvalid,
      showWarn,
      helperText,
      invalidText,
      warnText,
      isFluid,
      errorId,
      warnId,
      helperId,
      requireInvalidText: true,
      requireWarnText: true,
    }),
  );
  const hasSelectionDescription = $derived(!readonly && selectionCount > 0);
  const fieldDescribedById = $derived(
    joinDescribedBy(
      readonly ? readonlyId : null,
      hasSelectionDescription ? selectionId : null,
      statusDescribedById,
    ),
  );
  const readonlyDescription = $derived(
    selectionCount > 0
      ? `${readonlyText}, ${selectionCount} selected`
      : readonlyText,
  );
  const showFieldFocus = $derived(fieldFocused || open);
  const ariaLabel = $derived(attributes["aria-label"] ?? "Choose an item");
  const normalizedDecorator = $derived(slug ?? decorator);
  const aiState: ListBoxAIState = $derived({
    slug: !!slug,
    fluid: isFluid,
    inline,
    status: showInvalid ? "invalid" : showWarn ? "warn" : false,
    filled: filterable && !!value,
    hasSelection: filterable && !!value,
  });
  const appearance: ListBoxAppearance = $derived({
    ...defaultListBoxAppearance,
    size: size ?? "md",
    inline: inline && !filterable,
    open,
    disabled,
    invalid: showInvalid,
    warn: showWarn,
    light,
    fluid: isFluid,
    tallItems: hasFluidMenuItems,
    direction,
    combo: filterable,
    readonly,
  });
  const motionStyle = `--list-box-duration:${resolveDuration("fast-01")};--list-box-menu-duration:${resolveDuration("fast-02")};--list-box-easing:${motion("standard", "productive")}`;

  function declareRef({
    key,
    ref,
  }: Parameters<CarbonMultiSelectContext["declareRef"]>[0]) {
    if (key === "field") fieldRef = ref;
    // 선택 수와 검색어 해제 조작이 서로의 ref 등록을 구독하지 않게 한다.
    else if (untrack(() => selectionRef) !== ref)
      selectionRef = ref as HTMLDivElement;
  }
  setContext<CarbonMultiSelectContext>("carbon:MultiSelect", { declareRef });
  $effect(() => {
    if (!filterable) fieldRef = buttonFieldRef;
  });
  // 읽기 전용일 때는 목록을 살펴볼 수 있다. 비활성으로 전환하면 포털도 함께 닫는다.
  $effect.pre(() => {
    if (disabled && open) open = false;
  });
  function isItemDisabled(item: Entry) {
    return !!(
      disabled ||
      item.disabled ||
      (hasMaxSelectedItems && item.isSelectAll) ||
      (isAtSelectionCap && !item.checked)
    );
  }
  function syncSelectAllItem() {
    if (!hasSelectAll) return;
    const scope =
      filterable && open
        ? sortedItems.filter(
            (item) => item.isSelectAll || filterItem(item, value),
          )
        : sortedItems;
    const selectable = scope.filter(
      (item) => !item.disabled && !item.isSelectAll,
    );
    const all =
      selectable.length > 0 &&
      selectable.filter((item) => item.checked).length === selectable.length;
    const index = sortedItems.findIndex((item) => item.isSelectAll);
    if (index !== NO_HIGHLIGHT && sortedItems[index].checked !== all)
      sortedItems = sortedItems.map((item, position) =>
        position === index ? { ...item, checked: all } : item,
      );
  }
  function syncCheckedFromSelectedIds() {
    const ids = new Set(selectedIds);
    sortedItems = sortedItems.map((item) =>
      item.isSelectAll || item.checked === ids.has(item.id)
        ? item
        : { ...item, checked: ids.has(item.id) },
    );
    syncSelectAllItem();
    prevChecked = sortedItems.filter((item) => item.checked);
  }
  function applyTopSelectionFeedback() {
    if (selectionFeedback !== "top") return;
    selectedIds = sortedItems
      .filter((item) => item.checked && !item.isSelectAll)
      .map((item) => item.id);
    prevSelectedIds = selectedIds.slice();
    sortedItems = sort();
  }
  function setSelectAllScopeChecked(checked: boolean) {
    sortedItems = sortedItems.map((item) =>
      !selectAllScopeIds.has(item.id) ||
      item.disabled ||
      item.checked === checked
        ? item
        : { ...item, checked },
    );
  }
  function selectItem(item: Entry) {
    if (readonly || isItemDisabled(item)) return;
    if (item.isSelectAll) setSelectAllScopeChecked(!allSelected);
    else {
      const index = sortedItems.indexOf(item);
      if (index !== NO_HIGHLIGHT)
        sortedItems = sortedItems.map((entry, position) =>
          position === index ? { ...item, checked: !item.checked } : entry,
        );
      syncSelectAllItem();
      sortedItems = [...sortedItems];
    }
    applyTopSelectionFeedback();
  }
  function selectItemRange(targetIndex: number, checked: boolean) {
    if (readonly) return false;
    const anchor = itemsToUse.findIndex(
      (item) => item.id === prevSelectedItemId,
    );
    const eligible = rangeSlice(
      itemsToUse,
      anchor,
      targetIndex,
      (item) => !item.isSelectAll && !isItemDisabled(item),
    );
    if (eligible === null) return false;
    const ids = new Set(eligible.map((item) => item.id));
    sortedItems = sortedItems.map((item) =>
      ids.has(item.id) && item.checked !== checked
        ? { ...item, checked }
        : item,
    );
    syncSelectAllItem();
    applyTopSelectionFeedback();
    return true;
  }
  function selectAllViaKeyboard() {
    if (readonly || hasMaxSelectedItems || !selectableItems.length) return;
    setSelectAllScopeChecked(!allSelected);
    applyTopSelectionFeedback();
  }
  function handleOptionClick(
    event: MouseEvent,
    item: Entry,
    index: number,
    itemDisabled: boolean,
  ) {
    if (disabled || itemDisabled) {
      event.stopPropagation();
      return;
    }
    event.preventDefault();
    const range =
      event.shiftKey &&
      prevSelectedItemId !== null &&
      !item.isSelectAll &&
      selectItemRange(index, !item.checked);
    if (!range) selectItem(item);
    prevSelectedItemId = item.id;
  }
  function selectHighlightedItem(index: number, shiftKey: boolean) {
    if (highlightOrigin !== "keyboard" || index < 0) return;
    const item = itemsToUse[index];
    if (!item) return;
    const range =
      shiftKey &&
      prevSelectedItemId !== null &&
      !item.isSelectAll &&
      selectItemRange(index, !item.checked);
    if (!range) selectItem(item);
    prevSelectedItemId = item.id;
  }
  function change(
    step: number,
    navigable: readonly Entry[] = filteredItems.length
      ? filteredItems
      : sortedItems,
  ) {
    highlightedIndex = moveMultiSelectIndex(
      highlightedIndex,
      step,
      navigable.length,
    );
    highlightOrigin = "keyboard";
  }
  function clearTypeahead() {
    typeaheadQuery = "";
    clearTimeout(typeaheadTimer);
  }
  function typeaheadSearch(character: string) {
    if (!itemsToUse.length) return;
    typeaheadQuery += character.toLowerCase();
    clearTimeout(typeaheadTimer);
    typeaheadTimer = setTimeout(() => {
      typeaheadQuery = "";
    }, TYPEAHEAD_RESET_MS);
    highlightedIndex = typeaheadIndex({
      items: itemsToUse,
      query: typeaheadQuery,
      itemToString: (item) => itemToString(item) as string,
      index: highlightedIndex,
    });
    highlightOrigin = "keyboard";
  }
  const announceStatus = createStatusAnnouncer(
    (text: string) => (statusText = text),
  );
  export async function clear(options: MultiSelectClearOptions = {}) {
    if (readonly || selectionCount === 0) return;
    selectedIds = [];
    prevSelectedIds = [];
    prevSelectedItemId = null;
    sortedItems = sortedItems.map((item) => ({ ...item, checked: false }));
    void announceStatus(selectionClearedText);
    await applyPostClearOptions(
      options,
      (next: boolean) => (open = next),
      () => (filterable ? inputRef : fieldRef),
    );
  }
  function close(trigger: MultiSelectClose) {
    if (!open) return;
    open = false;
    onclose?.(new CustomEvent("close", { detail: { trigger } }));
  }
  function outside(event: Event) {
    if (
      open &&
      isOutsideClick(event, [
        multiSelectRef,
        effectivePortalMenu ? listRef : null,
      ])
    )
      close("outside-click");
  }
  function toRowIndex(index: number) {
    return groupRows && index >= 0 ? groupRows.rowIndexByItem[index] : index;
  }
  function handleMenuScroll(event: Event) {
    onscroll?.(event);
    const target = event.target as HTMLDivElement;
    listScrollTop = target.scrollTop;
    menuWindow.noteScroll(target.scrollTop);
    const detail = scrollEndTracker.observe({
      scrollTop: target.scrollTop,
      scrollHeight: target.scrollHeight,
      clientHeight: target.clientHeight,
    });
    if (detail) onscrollend?.(new CustomEvent("scrollend", { detail }));
  }
  function openField() {
    open = true;
    const selected = itemsToUse.findIndex(
      (item) => item.checked && !item.isSelectAll,
    );
    if (selected >= 0) {
      highlightedIndex = selected;
      highlightOrigin = "keyboard";
    }
  }
  function handleFieldKeydown(
    event: KeyboardEvent & {
      currentTarget: EventTarget & HTMLButtonElement;
    },
  ) {
    onkeydown?.(event);
    if (event.defaultPrevented || isCompositionKey(event)) return;
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (disabled) return;
    if ([" ", "Enter", "ArrowUp", "ArrowDown"].includes(event.key))
      event.preventDefault();
    if (event.key === " " || event.key === "Enter") {
      if (open) selectHighlightedItem(highlightedIndex, event.shiftKey);
      else openField();
    } else if (event.key === "Tab") close("escape-key");
    else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (event.altKey) {
        if (event.key === "ArrowDown" && !open) open = true;
        else if (event.key === "ArrowUp" && open) close("escape-key");
      } else {
        if (!open) {
          openField();
          if (highlightedIndex >= 0) return;
        }
        change(event.key === "ArrowDown" ? NEXT_ITEM : PREVIOUS_ITEM);
      }
    } else if (event.key === "Escape") close("escape-key");
    else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      if (!open) open = true;
      highlightedIndex =
        event.key === "Home" ? 0 : itemsToUse.length - ITEM_INDEX_STEP;
      highlightOrigin = "keyboard";
    } else if (event.key === "Delete" || event.key === "Backspace") {
      if (readonly) return;
      event.preventDefault();
      void clear({ open: openOnClear });
    } else if (
      open &&
      (event.key === "a" || event.key === "A") &&
      (event.ctrlKey || event.metaKey)
    ) {
      event.preventDefault();
      selectAllViaKeyboard();
    } else if (open && isTypeaheadKey(event)) {
      event.preventDefault();
      typeaheadSearch(event.key);
    }
  }
  function handleInputKeydown(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    onkeydown?.(event);
    if (event.defaultPrevented || isCompositionKey(event)) return;
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
    }
    event.stopPropagation();
    if (
      disabled ||
      (readonly && (event.key === "Backspace" || event.key === "Delete"))
    )
      return;
    if (event.key === "Enter") {
      event.preventDefault();
      if (open) selectHighlightedItem(highlightedIndex, event.shiftKey);
    } else if (event.key === "Tab") close("escape-key");
    else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (event.altKey) {
        if (event.key === "ArrowDown" && !open) open = true;
        else if (event.key === "ArrowUp" && open) close("escape-key");
      } else {
        // 원본은 같은 키 이벤트에서 열기 전의 필터 후보 길이를 사용한다.
        const candidates = filteredItems.length ? filteredItems : sortedItems;
        if (!open) open = true;
        change(
          event.key === "ArrowDown" ? NEXT_ITEM : PREVIOUS_ITEM,
          candidates,
        );
      }
    } else if (event.key === "Escape") close("escape-key");
    else if (event.key === " ") {
      if (readonly) event.preventDefault();
      if (!open) open = true;
    } else if (event.key === "Backspace" && value === "")
      void clear({ open: openOnClear });
    else if (event.key === "Delete") {
      value = "";
      if (!open) void clear({ open: openOnClear });
    }
  }
  function clearSelection(event: CustomEvent<MouseEvent | KeyboardEvent>) {
    onclear?.(event);
    void clear({ open: openOnClear });
  }
  function clearFilter() {
    value = "";
    open = false;
    if (inputRef) {
      inputRef.value = "";
      inputRef.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }
  $effect.pre(() => {
    const nextItems = items,
      nextIds = selectedIds.slice(),
      feedback = selectionFeedback,
      showing = open;
    untrack(() => {
      if (nextItems !== prevItems) {
        prevItems = nextItems;
        if (!isAlreadySorted(nextItems, nextIds)) {
          sortedItems = sort();
          prevItemsSnapshot = nextItems.map((item) => ({ ...item }));
          prevChecked = sortedItems.filter((item) => item.checked);
        }
      }
      if (
        (feedback === "top" && !sameSelectedIds(nextIds, prevSelectedIds)) ||
        (feedback === "top-after-reopen" && !showing)
      ) {
        const external = !sameSelectedIds(nextIds, prevSelectedIds);
        prevSelectedIds = nextIds.slice();
        sortedItems = sort();
        if (external) prevChecked = sortedItems.filter((item) => item.checked);
      } else if (!sameSelectedIds(nextIds, prevSelectedIds)) {
        prevSelectedIds = nextIds.slice();
        syncCheckedFromSelectedIds();
      }
    });
  });
  $effect(() => {
    highlightedId =
      highlightedIndex > NO_HIGHLIGHT
        ? ((filterable ? filteredItems : sortedItems)[highlightedIndex]?.id ??
          null)
        : null;
  });
  $effect(() => {
    scrollEndTracker.noteItemCount(itemsToUse.length);
  });
  $effect(() => {
    clearTimeout(filterTimer);
    if (filterable && open && value?.length > 0) {
      const count = filterResultCount;
      filterTimer = setTimeout(() => {
        if (count !== announcedFilterCount) {
          announcedFilterCount = count;
          void announceStatus(filterResultsText(count));
        }
      }, FILTER_ANNOUNCEMENT_DELAY);
    }
  });
  $effect(() => {
    if (!open) {
      announcedFilterCount = null;
      statusText = "";
    }
  });
  $effect(() => {
    const currentChecked = checked,
      currentUnchecked = unchecked,
      showing = open;
    void menuState;
    void highlightedIndex;
    void highlightOrigin;
    void listRef;
    untrack(() => {
      if (currentChecked.length !== prevChecked.length) {
        prevChecked = currentChecked;
        selectedIds = currentChecked
          .filter((item) => !item.isSelectAll)
          .map((item) => item.id);
        prevSelectedIds = selectedIds.slice();
        if (!initialRender)
          onselect?.(
            new CustomEvent("select", {
              detail: {
                selectedIds: [...selectedIds],
                selected: currentChecked.filter((item) => !item.isSelectAll),
                unselected: currentUnchecked.filter(
                  (item) => !item.isSelectAll,
                ),
              },
            }),
          );
      }
      initialRender = false;
      if (!showing) {
        highlightedIndex = NO_HIGHLIGHT;
        highlightOrigin = null;
        prevHighlightedIndex = NO_HIGHLIGHT;
        clearTypeahead();
        if (prevOpen && filterable) value = "";
      }
      prevHighlightedIndex = scheduleHighlightScroll({
        open: showing,
        shouldVirtualize,
        highlightedIndex: toRowIndex(highlightedIndex),
        prevHighlightedIndex,
        listRef,
        isMeasured: menuState.isMeasured,
        highlightOrigin,
        menuWindow,
      });
      if (showing && !prevOpen && shouldVirtualize && listRef)
        void tick().then(() => {
          if (!listRef) return;
          const index = selectedIds.length
            ? itemsToUse.findIndex((item) => item.id === selectedIds[0])
            : NO_HIGHLIGHT;
          const row = toRowIndex(index);
          menuWindow.scrollIntoView(
            groupRows?.itemIndexByRow[row - ITEM_INDEX_STEP] === NO_HIGHLIGHT
              ? row - ITEM_INDEX_STEP
              : row,
            "top",
          );
        });
      prevOpen = showing;
      void menuWindow.sync();
      if (!showing) {
        scrollEndTracker.reset();
        menuWindow.reset();
      }
    });
  });
  onDestroy(() => {
    clearTimeout(filterTimer);
    clearTypeahead();
    menuWindow.destroy();
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  bind:this={multiSelectRef}
  use:dismiss={{ enabled: open, type: ["click", "focusin"], handler: outside }}
  data-multi-select-wrapper
  data-multi-select-fluid={isFluid || undefined}
  class={[
    "cf-multi-select-wrapper min-inline-0",
    inline
      ? "[display:inline-grid] grid-cols-[auto_auto] grid-rows-[auto_auto] items-center gap-y-02"
      : "cf-field block",
    !inline && !isFluid && "*:data-multi-select-message:mt-02",
    isFluid && [
      "relative block-full bg-field [transition:background-color_var(--list-box-duration)_var(--list-box-easing),outline_var(--list-box-duration)_var(--list-box-easing)] motion-reduce:transition-none",
      !disabled && !readonly && "hover:bg-field-hover",
      showInvalid &&
        !showFieldFocus &&
        "z-2 outline-2 outline-support-error outline-offset-0",
      showFieldFocus && "z-2 outline-2 outline-focus outline-offset-0",
      open && selectionCount > 0 && "outline-1",
    ],
  ]}
  style={motionStyle}
>
  {#each formItems as item (item.id)}
    {@const itemInput = itemToInput(item) ?? {}}
    <input
      type="hidden"
      name={itemInput.name ?? name ?? String(item.id)}
      value={itemInput.value ?? (name ? String(item.id) : "")}
      {disabled}
    />
  {/each}
  {#if labelText || labelChildren}<label
      for={id}
      class={[
        hideLabel
          ? "sr-only"
          : inline
            ? "type-body-compact-01 m-0 me-02 text-text-secondary"
            : isFluid
              ? "type-label-01 absolute z-1 inset-bs-[calc(var(--cds-spacing-04)+1px)] inset-s-05 flex items-center block-05 inline-[calc(100%-2rem)] m-0 overflow-x-auto whitespace-nowrap scrollbar-none [&::-webkit-scrollbar]:hidden"
              : "type-label-01 inline-block align-baseline mb-03 text-text-secondary",
        disabled && "text-text-disabled",
        isFluid && labelChildren && "gap-03 overflow-visible",
      ]}
      >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</label
    >{/if}
  <ListBoxSurface
    {appearance}
    tabindex={-1}
    id={comboId}
    class={[
      "cf-multi-select",
      inline && "[&]:border-be-0",
      multiSelectCompositionClasses({
        filterable,
        selected: selectionCount > 0,
        readonly,
        fluid: isFluid,
      }),
      filterable && normalizedDecorator && listBoxAIPositionClasses(aiState),
      normalizedDecorator && listBoxAIContainerClasses(!!slug, !filterable),
      filterable &&
        showFieldFocus &&
        "outline-2 outline-solid outline-focus -outline-offset-2",
      filterable && open && activeDescendantId && "outline-1 -outline-offset-1",
      isFluid &&
        (showInvalid || showWarn || showFieldFocus) &&
        "border-transparent",
    ]}
  >
    {#if showInvalid || showWarn}<span
        data-multi-select-status
        aria-hidden="true"
        class={[
          "pointer-events-none absolute block-05 inline-05 -translate-y-1/2",
          isFluid
            ? "inset-bs-[calc(var(--cds-spacing-11)+1px)]"
            : "inset-bs-1/2",
          normalizedDecorator
            ? listBoxAIStatusClass(aiState)
            : isFluid
              ? "inset-e-05"
              : filterable && value
                ? "inset-e-(--cds-list-box-filled-status-offset)"
                : inline && !filterable
                  ? "inset-e-07"
                  : "inset-e-08",
        ]}
        >{#if showInvalid}<WarningFilled
            size={16}
            class="fill-support-error"
          />{:else}<WarningAltFilled
            size={16}
            class="fill-support-warning **:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail) **:data-[icon-path=inner-path]:opacity-100"
          />{/if}</span
      >{/if}
    {#if filterable}
      <div
        class={isFluid
          ? [
              "relative inline-flex inline-full block-full items-center",
              showFieldFocus &&
                "outline-2 outline-solid outline-focus -outline-offset-2",
            ]
          : "contents"}
      >
        <ListBoxFieldContainer
          fullHeight
          bind:ref={
            () => fieldRef as HTMLDivElement | null,
            (node) => {
              fieldRef = node;
            }
          }
          class={[
            "cf-multi-select-filterable-field",
            isFluid ? "overflow-visible [&]:items-baseline" : "overflow-hidden",
            !isFluid &&
              showFieldFocus &&
              "outline-2 outline-solid outline-focus -outline-offset-2",
          ]}
        >
          {#if selectionCount > 0}<ListBoxSelection
              {selectionCount}
              onclear={clearSelection}
              translateWithId={translateWithIdSelection}
              {disabled}
              {readonly}
            />{/if}
          <input
            bind:this={inputRef}
            bind:value
            {...attributes}
            use:forwardListBoxEvents={{
              click: () => {
                if (!disabled) open = true;
              },
              keydown: handleInputKeydown,
              input: (event) => {
                oninput?.(event);
                if (!open) open = true;
              },
              keyup: onkeyup,
              paste: onpaste,
              focus: (event) => {
                onfocus?.(event);
                fieldFocused = true;
                if (selectTextOnFocus && !disabled)
                  void tick().then(() => inputRef?.select());
              },
              blur: (event) => {
                onblur?.(event);
                fieldFocused = false;
              },
            }}
            type="text"
            role="combobox"
            tabindex="0"
            autocomplete="off"
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-activedescendant={activeDescendantId}
            aria-disabled={disabled || undefined}
            aria-readonly={readonly || undefined}
            aria-controls={open ? menuId : undefined}
            aria-describedby={fieldDescribedById}
            aria-invalid={showInvalid ? true : attributes["aria-invalid"]}
            {disabled}
            {readonly}
            {placeholder}
            {id}
            class={[
              multiSelectInputClasses({
                fluid: isFluid,
                inline,
                selected: selectionCount > 0,
                disabled,
                readonly,
                invalid: showInvalid,
                warn: showWarn,
                light,
                filled: !!value,
              }),
              normalizedDecorator && comboBoxAIInputClasses(aiState),
              fieldClass,
            ]}
            style={fieldStyle}
          />
          {#if value}<ListBoxSelection
              onclear={clearFilter}
              translateWithId={translateWithIdSelection}
              {disabled}
              {readonly}
            />{/if}
          <ListBoxMenuIcon
            {translateWithId}
            {open}
            class={[
              isFluid &&
                "[&]:inset-be-[calc(var(--cds-spacing-05)-var(--cds-spacing-01))]",
              inline && "[&]:inset-e-04",
            ]}
            onclick={(event) => {
              if (disabled) return;
              event.stopPropagation();
              open = !open;
            }}
          />
        </ListBoxFieldContainer>
      </div>
      {#if normalizedDecorator}<ListBoxDecorator combo slug={!!slug}
          >{@render normalizedDecorator()}</ListBoxDecorator
        >{/if}
    {:else}
      <div
        class={[
          "cf-multi-select-field-wrapper inline-flex inline-full block-[calc(100%+1px)] items-center",
          !isFluid &&
            showFieldFocus &&
            "outline-2 outline-solid outline-focus -outline-offset-2",
          !isFluid &&
            open &&
            activeDescendantId &&
            "outline-1 -outline-offset-1",
          normalizedDecorator && listBoxAIPositionClasses(aiState),
        ]}
      >
        <ListBoxField
          bind:ref={buttonFieldRef}
          {...attributes}
          role="combobox"
          tabindex="0"
          aria-expanded={open}
          aria-activedescendant={activeDescendantId}
          aria-controls={open ? menuId : undefined}
          aria-describedby={fieldDescribedById}
          aria-invalid={showInvalid ? true : attributes["aria-invalid"]}
          onfocus={(event) => {
            fieldFocused = true;
            onfocus?.(event);
          }}
          onclick={(event) => {
            attributes.onclick?.(
              event as Parameters<NonNullable<typeof attributes.onclick>>[0],
            );
            if (!disabled) open = !open;
          }}
          onkeydown={handleFieldKeydown}
          {onkeyup}
          onblur={(event) => {
            fieldFocused = false;
            onblur?.(new CustomEvent("blur", { detail: event }));
          }}
          {id}
          {disabled}
          {readonly}
          class={[
            "[&]:block-full [&]:focus:outline-transparent",
            selectionCount > 0 && "[&]:ps-0",
            normalizedDecorator && !inline && dropdownAIFieldClasses(aiState),
            normalizedDecorator &&
              inline &&
              (showInvalid || showWarn
                ? "[&]:pe-12"
                : "[&]:pe-07 rtl:[&]:pe-03"),
            inline && "rtl:[&]:ps-07",
            fieldClass,
          ]}
          style={fieldStyle}
        >
          {#if selectionCount > 0}<ListBoxSelection
              {selectionCount}
              onclear={clearSelection}
              translateWithId={translateWithIdSelection}
              {disabled}
              {readonly}
            />{/if}
          <span
            class="min-inline-0 max-inline-full overflow-hidden text-ellipsis whitespace-nowrap select-none"
            >{label}</span
          >
          <ListBoxMenuIcon
            {open}
            {translateWithId}
            class={[isFluid && "[&]:inset-be-auto", inline && "[&]:inset-e-04"]}
          />
        </ListBoxField>
        {#if normalizedDecorator}<ListBoxDecorator slug={!!slug}
            >{@render normalizedDecorator()}</ListBoxDecorator
          >{/if}
      </div>
    {/if}
    {#if open}
      <ListBoxMenu
        aria-label={ariaLabel}
        {id}
        portal={effectivePortalMenu}
        portalHostClass="cf-multi-select-portal"
        {open}
        anchor={fieldRef}
        {direction}
        highlightedId={activeDescendantId}
        {wrapOptions}
        highlightScroll={highlightOrigin !== "pointer"}
        aria-multiselectable="true"
        aria-readonly={readonly || undefined}
        onscroll={handleMenuScroll}
        onmouseleave={() => {
          highlightedIndex = NO_HIGHLIGHT;
          highlightOrigin = null;
        }}
        bind:ref={listRef}
        class={[
          "min-inline-0",
          inline && "[&]:min-inline-0 [&]:max-inline-full",
          isFluid &&
            filterable &&
            direction !== "top" &&
            "inset-bs-[calc(100%+1px)]",
        ]}
        style={menuState.isWindowed
          ? `max-height:${menuState.menuMaxHeight};overflow-y:auto`
          : effectivePortalMenu
            ? `max-height:${menuState.menuMaxHeight}`
            : undefined}
      >
        {#if menuState.isVirtualized}<div
            style:height={`${menuState.totalHeight}px`}
            class="relative"
          >
            <div style:transform={`translateY(${menuState.offsetY}px)`}>
              {@render menuContent()}
            </div>
          </div>{:else}{@render menuContent()}{/if}
      </ListBoxMenu>
    {/if}
  </ListBoxSurface>
  {#if isFluid}<hr
      class="m-0 border-0 mx-05 border-be border-border-subtle"
    />{/if}
  {#if showInvalid && invalidText}<div
      id={errorId}
      data-multi-select-message
      class={[
        "type-helper-text-01 text-text-error",
        inline && "col-start-3",
        isFluid
          ? "flex items-center gap-03 mx-05 pt-[calc(var(--cds-spacing-04)+1px)] pb-[calc(var(--cds-spacing-04)+1px)]"
          : "m-0",
      ]}
    >
      {invalidText}
    </div>{:else if showWarn && warnText}<div
      id={warnId}
      data-multi-select-message
      class={[
        "type-helper-text-01 text-text-primary",
        inline && "col-start-3",
        isFluid
          ? "flex items-center gap-03 mx-05 pt-[calc(var(--cds-spacing-04)+1px)] pb-[calc(var(--cds-spacing-04)+1px)]"
          : "m-0",
      ]}
    >
      {warnText}
    </div>{/if}
  {#if !inline && !isFluid && !showInvalid && !showWarn && helperText}<div
      id={helperId}
      data-multi-select-message
      class={[
        "type-helper-text-01",
        disabled ? "text-text-disabled" : "text-text-helper",
      ]}
    >
      {helperText}
    </div>{/if}
  {#if groupRows}{#each groupRows.headers as header, groupIndex (header.id)}<span
        id={`group-${id}-${groupIndex}`}
        hidden>{header.group}</span
      >{/each}{/if}
  {#if hasMaxSelectedItems}<span id={maxSelectedId} class="sr-only"
      >{maxSelectedText}</span
    >{/if}
  {#if readonly}<span id={readonlyId} class="sr-only"
      >{readonlyDescription}</span
    >{/if}
  {#if hasSelectionDescription}<span id={selectionId} class="sr-only"
      >{selectionCount} selected. {clearSelectionText}</span
    >{/if}
  <span role="status" aria-live="polite" class="sr-only">{statusText}</span>
</div>

{#snippet menuContent()}
  {#each menuRuns as run (run.key)}
    <ListBoxMenuGroup
      labelledBy={run.groupIndex > NO_HIGHLIGHT
        ? `group-${id}-${run.groupIndex}`
        : undefined}
    >
      {#each run.rows as row, runIndex (row.id)}
        {@const rowIndex = run.start + runIndex}
        {@const actualIndex = groupRows
          ? groupRows.itemIndexByRow[rowIndex]
          : rowIndex}
        {#if actualIndex === NO_HIGHLIGHT}
          {@const header = row as GroupHeader<Entry>}
          <div
            role="presentation"
            aria-hidden="true"
            data-virtual-index={menuState.isMeasured ? rowIndex : undefined}
            class={multiSelectGroupHeaderClasses(inline)}
            onmousedown={(event) => event.preventDefault()}
          >
            {#if groupChildren}{@render groupChildren({
                group: header.group,
                items: header.items,
              })}{:else}{header.group}{/if}
          </div>
        {:else}
          {@const item = row as Entry}
          {@const optionId = `${id}-${item.id}`}
          {@const itemDisabled = isItemDisabled(item)}
          {@const capDisabled =
            isAtSelectionCap &&
            !item.checked &&
            !item.disabled &&
            !item.isSelectAll}
          <ListBoxMenuItem
            id={optionId}
            role="option"
            aria-labelledby={`checkbox-${id}-${item.id}`}
            aria-describedby={capDisabled ? maxSelectedId : undefined}
            aria-selected={item.isSelectAll ? allSelected : item.checked}
            aria-checked={item.isSelectAll
              ? selectAllIndeterminate
                ? "mixed"
                : allSelected
              : item.checked}
            aria-setsize={menuState.isVirtualized
              ? itemsToUse.length
              : undefined}
            aria-posinset={menuState.isVirtualized
              ? actualIndex + ITEM_INDEX_STEP
              : undefined}
            data-virtual-index={menuState.isMeasured ? rowIndex : undefined}
            active={item.isSelectAll ? false : item.checked}
            disabled={itemDisabled}
            class={multiSelectOptionClasses({
              selected: selectionCount > 0,
              selectAll: hasSelectAll,
              light: light && !effectivePortalMenu,
              groupHeaderBefore:
                !!groupRows &&
                groupRows.itemIndexByRow[rowIndex - ITEM_INDEX_STEP] ===
                  NO_HIGHLIGHT,
            })}
            onclick={(event) =>
              handleOptionClick(event, item, actualIndex, itemDisabled)}
            onmousedown={(event) => event.preventDefault()}
            onmouseenter={() => {
              if (!itemDisabled) {
                highlightedIndex = actualIndex;
                highlightOrigin = "pointer";
              }
            }}
          >
            <ListBoxHighlightSlot {optionId}>
              {#snippet children({ highlighted })}
                <div class="flex items-center block-full inline-full">
                  <Checkbox
                    title={useTitleInItem
                      ? String(itemToString(item))
                      : undefined}
                    {...itemToInput(item)}
                    name={undefined}
                    tabindex={-1}
                    decorative
                    noMargin
                    id={`checkbox-${id}-${item.id}`}
                    checked={item.isSelectAll ? allSelected : item.checked}
                    indeterminate={item.isSelectAll
                      ? selectAllIndeterminate
                      : false}
                    disabled={itemDisabled}
                    {readonly}
                    class={multiSelectCheckboxClasses(wrapOptions)}
                  >
                    {#snippet labelChildren()}{#if itemChildren}{@render itemChildren(
                          {
                            item,
                            index: actualIndex,
                            selected: item.isSelectAll
                              ? allSelected
                              : item.checked,
                            highlighted,
                          },
                        )}{:else}{itemToString(item)}{/if}{/snippet}
                  </Checkbox>
                </div>
              {/snippet}
            </ListBoxHighlightSlot>
          </ListBoxMenuItem>
        {/if}
      {/each}
    </ListBoxMenuGroup>
  {/each}
{/snippet}
