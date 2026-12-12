<script lang="ts" module>
  export type {
    ComboBoxProps,
    ComboBoxItem,
    ComboBoxSlot,
    ComboBoxClose,
  } from "./combo-box.js";
</script>

<script lang="ts" generics="Item extends ComboBoxItem">
  import { isCompositionKey } from "../internal/composition.js";
  import { getContext, onDestroy, tick, untrack } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import Checkmark from "carbon-icons-svelte/lib/Checkmark.svelte";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import ListBoxSurface from "../list-box/ListBoxSurface.svelte";
  import ListBoxFieldContainer from "../list-box/ListBoxFieldContainer.svelte";
  import ListBoxMenu from "../list-box/ListBoxMenu.svelte";
  import ListBoxMenuItem from "../list-box/ListBoxMenuItem.svelte";
  import ListBoxMenuIcon from "../list-box/ListBoxMenuIcon.svelte";
  import ListBoxSelection from "../list-box/ListBoxSelection.svelte";
  import ListBoxHighlightSlot from "../list-box/ListBoxHighlightSlot.svelte";
  import ListBoxDecorator from "../list-box/ListBoxDecorator.svelte";
  import {
    listBoxAIPositionClasses,
    listBoxAIContainerClasses,
    comboBoxAIInputClasses,
    listBoxAIStatusClass,
    type ListBoxAIState,
  } from "../list-box/list-box-ai-styles.js";
  import {
    defaultListBoxAppearance,
    type ListBoxAppearance,
  } from "../list-box/list-box.js";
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
  import { dismiss, isOutsideClick } from "../portal/portal.js";
  import {
    buildFieldIds,
    resolveStatusDescribedBy,
    resolveValidationVisibility,
  } from "../internal/field-status.js";
  import { formReset } from "../internal/form-reset.js";
  import { forwardListBoxEvents } from "../list-box/list-box-events.js";
  import {
    defaultShouldFilter,
    autocompleteCustomFilter,
    moveComboBoxIndex,
    type ComboBoxProps,
    type ComboBoxItem,
    type ComboBoxClose,
  } from "./combo-box.js";

  const NO_HIGHLIGHT = -1;
  const FILTER_ANNOUNCEMENT_DELAY = 800;
  const SINGLE_FILTER_RESULT = 1;
  const NEXT_ITEM = 1;
  const PREVIOUS_ITEM = -1;
  let {
    items = [],
    itemToString = (item) => item.text ?? String(item.id),
    selectedId = $bindable<Item["id"] | undefined>(undefined),
    value = $bindable(""),
    direction = "bottom",
    size,
    disabled = false,
    labelText = "",
    hideLabel = false,
    placeholder = "",
    helperText = "",
    invalidText = "",
    invalid = false,
    warn = false,
    warnText = "",
    light = false,
    open = $bindable(false),
    readonly = false,
    fluid = false,
    condensed = false,
    allowCustomValue = false,
    clearFilterOnOpen = false,
    selectTextOnFocus = false,
    openOnClear = false,
    typeahead = false,
    autoHighlight = "none",
    shouldFilterItem = defaultShouldFilter,
    filterMode = "remove",
    translateWithId,
    translateWithIdSelection,
    selectionClearedText = "Selection cleared",
    filterResultsText = (count) =>
      count === 0
        ? "No results"
        : `${count} result${count === SINGLE_FILTER_RESULT ? "" : "s"} available`,
    id,
    name,
    ref = $bindable<HTMLInputElement | null>(null),
    listRef = $bindable<HTMLDivElement | null>(null),
    virtualize,
    wrapOptions = false,
    portalMenu,
    children: itemChildren,
    icon,
    iconRight,
    labelChildren,
    decorator,
    slug,
    onselect,
    onclear,
    onclose,
    onscroll,
    onscrollend,
    oninput,
    onkeydown,
    onkeyup,
    onfocus,
    onblur,
    onpaste,
    onclick,
    class: className,
    ...attributes
  }: ComboBoxProps<Item> = $props();
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const form = getContext<{ isFluid?: boolean } | undefined>("carbon:Form");
  const insideModal = getContext<unknown>("carbon:Modal");
  const effectivePortalMenu = $derived(
    portalMenu === undefined ? !!insideModal : portalMenu,
  );
  const isFluid = $derived(fluid || !!form?.isFluid);
  const { helperId, errorId, warnId } = $derived(buildFieldIds(fieldId));
  const { showInvalid, showWarn } = $derived(
    resolveValidationVisibility({
      invalid,
      warn,
      disabled: !!disabled,
      readonly: !!readonly,
    }),
  );
  const statusDescribedById = $derived(
    resolveStatusDescribedBy({
      showInvalid,
      showWarn,
      helperText,
      warnText,
      isFluid,
      errorId,
      warnId,
      helperId,
      includeErrorId: false,
      requireWarnText: true,
    }),
  );
  const itemsById = $derived(new Map(items.map((item) => [item.id, item])));
  const ariaLabel = $derived(
    attributes["aria-label"] ?? (labelText || "Choose an item"),
  );
  const filterFn = $derived(
    typeahead && shouldFilterItem === defaultShouldFilter
      ? (item: Item, inputValue: string) =>
          autocompleteCustomFilter(item, inputValue, itemToString)
      : shouldFilterItem,
  );
  const shouldVirtualize = $derived(
    shouldVirtualizeMenu({ items, virtualize }),
  );
  const hideMode = $derived(filterMode === "hide" && !shouldVirtualize);
  const filteredItems = $derived(
    open ? items.filter((item) => filterFn(item, value)) : [],
  );
  const filteredIndexById = $derived(
    new Map(filteredItems.map((item, index) => [item.id, index])),
  );
  const menuItems = $derived(hideMode && open ? items : filteredItems);
  const hasFluidMenuItems = $derived(
    isFluid && !condensed && !effectivePortalMenu,
  );
  let fieldRef = $state<HTMLDivElement | null>(null);
  let fieldFocused = $state(false);
  let selectedItem = $state.raw<Item | undefined>(
    untrack(() =>
      selectedId === undefined ? undefined : itemsById.get(selectedId),
    ),
  );
  let highlightedIndex = $state(untrack(resolveAutoHighlight));
  let highlightOrigin = $state<"pointer" | "keyboard" | null>(
    untrack(() => (highlightedIndex >= 0 ? "keyboard" : null)),
  );
  let valueBeforeOpen = $state("");
  let listScrollTop = $state(0);
  let statusText = $state("");
  let measurementRevision = $state(0);
  let prevSelectedId: unknown = null;
  let prevInputLength = untrack(() => (typeahead ? value.length : 0));
  let prevOpen = false;
  let prevHighlightedIndex = NO_HIGHLIGHT;
  let announcedFilterCount: number | null = null;
  let filterTimer: ReturnType<typeof setTimeout> | undefined;
  const scrollEndTracker = createScrollEndTracker();
  const menuWindow = createMenuWindow<Item>({
    getContainer: () => listRef,
    onScrollTop: (next) => (listScrollTop = next),
    onState: () => measurementRevision++,
  });
  const menuState = $derived.by(() => {
    void measurementRevision;
    return menuWindow.update({
      items: menuItems,
      getKey: (item) => item.id,
      shouldVirtualize,
      virtualize,
      wrapOptions,
      size,
      fluid: hasFluidMenuItems,
      scrollTop: listScrollTop,
    });
  });
  const highlightedId = $derived(
    filteredItems[highlightedIndex] == null
      ? undefined
      : `${fieldId}-${filteredItems[highlightedIndex].id}`,
  );
  const showFieldFocus = $derived(isFluid && (fieldFocused || open));
  const normalizedDecorator = $derived(slug ?? decorator);
  const aiState: ListBoxAIState = $derived({
    slug: !!slug,
    fluid: isFluid,
    inline: false,
    status: showInvalid ? "invalid" : showWarn ? "warn" : false,
    filled: !!value,
    hasSelection: !!value,
  });
  const appearance: ListBoxAppearance = $derived({
    ...defaultListBoxAppearance,
    size: size ?? "md",
    open,
    disabled: !!disabled,
    invalid: showInvalid,
    warn: showWarn,
    light,
    fluid: isFluid,
    tallItems: hasFluidMenuItems,
    direction,
    combo: true,
    readonly: !!readonly,
  });
  const motionStyle = `--list-box-duration:${resolveDuration("fast-01")};--list-box-menu-duration:${resolveDuration("fast-02")};--list-box-easing:${motion("standard", "productive")}`;

  // 외부 상태 변경으로 닫을 때는 선택이나 사용자 조작에 의한 닫기 이벤트를 만들지 않는다.
  $effect.pre(() => {
    if ((disabled || readonly) && open) open = false;
  });
  function close(trigger: ComboBoxClose) {
    if (open) {
      open = false;
      onclose?.(new CustomEvent("close", { detail: { trigger } }));
    }
  }
  function cancelFilterAnnouncement() {
    clearTimeout(filterTimer);
  }
  const announceStatus = createStatusAnnouncer(
    (text: string) => (statusText = text),
  );
  function scheduleFilterAnnouncement(count: number) {
    cancelFilterAnnouncement();
    filterTimer = setTimeout(() => {
      if (count === announcedFilterCount) return;
      announcedFilterCount = count;
      void announceStatus(filterResultsText(count));
    }, FILTER_ANNOUNCEMENT_DELAY);
  }
  onDestroy(() => {
    cancelFilterAnnouncement();
    menuWindow.destroy();
  });
  function change(step: number) {
    const navigable = filteredItems.length ? filteredItems : items;
    highlightedIndex = moveComboBoxIndex(
      highlightedIndex,
      step,
      navigable.length,
    );
    highlightOrigin = "keyboard";
  }
  function resolveAutoHighlight() {
    if (
      autoHighlight !== "first-match" ||
      !open ||
      !value.length ||
      !filteredItems.length
    )
      return NO_HIGHLIGHT;
    const lower = value.toLowerCase();
    const first = filteredItems.findIndex(
      (item) =>
        !item.disabled &&
        (filterFn !== defaultShouldFilter ||
          itemToString(item).toLowerCase().includes(lower)),
    );
    return first >= 0 ? first : NO_HIGHLIGHT;
  }
  function selectItem(item: Item) {
    selectedId = item.id;
    close("select");
    valueBeforeOpen = "";
    value = itemToString(item);
  }
  function highlightItem(item: Item) {
    if (item.disabled) return;
    const matchIndex = filteredIndexById.get(item.id);
    if (matchIndex === undefined) return;
    highlightedIndex = matchIndex;
    highlightOrigin = "pointer";
  }
  export async function clear(
    options: { focus?: boolean; open?: boolean } = {},
  ) {
    await resetSelection(options, true);
  }
  async function resetSelection(
    options: { focus?: boolean; open?: boolean },
    announce: boolean,
  ) {
    if (readonly) return;
    prevSelectedId = null;
    highlightedIndex = NO_HIGHLIGHT;
    highlightOrigin = null;
    selectedId = undefined;
    selectedItem = undefined;
    open = false;
    value = "";
    if (announce) void announceStatus(selectionClearedText);
    await applyPostClearOptions(
      options,
      (next: boolean) => (open = next),
      () => ref,
    );
  }
  function labelMatchesInput(item: Item, inputValue: string) {
    return (
      String(itemToString(item) ?? "").toLowerCase() ===
      (inputValue ?? "").toLowerCase()
    );
  }
  function handleFormReset() {
    if (!ref) return;
    const nextValue = ref.defaultValue;
    const matched = items.find(
      (item) => !item.disabled && labelMatchesInput(item, nextValue),
    );
    const nextId = matched?.id;
    prevSelectedId = nextId;
    selectedId = nextId;
    selectedItem = matched;
    value = nextValue;
    ref.value = nextValue;
  }
  function acceptTypeaheadSuggestion() {
    if (!typeahead) return false;
    let item =
      highlightedIndex > NO_HIGHLIGHT
        ? filteredItems[highlightedIndex]
        : undefined;
    if (!item) {
      const inputValue = ref?.value ?? value;
      item = filteredItems.find(
        (candidate) =>
          labelMatchesInput(candidate, inputValue) && !candidate.disabled,
      );
    }
    if (!item || item.disabled) return false;
    valueBeforeOpen = "";
    value = itemToString(item);
    selectedId = item.id;
    return true;
  }
  function commitHighlightedItem() {
    const item = filteredItems[highlightedIndex];
    if (
      open &&
      highlightOrigin === "keyboard" &&
      highlightedIndex > NO_HIGHLIGHT &&
      item &&
      !item.disabled &&
      item.id !== selectedId
    ) {
      value = itemToString(item);
      selectedItem = item;
      selectedId = item.id;
      return true;
    }
    return false;
  }
  function normalizeValue() {
    const item =
      selectedId === undefined ? undefined : itemsById.get(selectedId);
    if (item) value = itemToString(item);
    else if (!allowCustomValue) value = "";
  }
  function handleOutsideClick(event: Event) {
    if (
      open &&
      isOutsideClick(event, [
        fieldRef ?? ref,
        ref,
        effectivePortalMenu ? listRef : undefined,
      ])
    ) {
      acceptTypeaheadSuggestion();
      close("outside-click");
    }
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
      itemCount: filteredItems.length,
    });
    if (detail) onscrollend?.(new CustomEvent("scrollend", { detail }));
  }

  $effect(() => {
    const currentId = selectedId;
    const map = itemsById;
    untrack(() => {
      if (currentId === undefined) {
        prevSelectedId = currentId;
        selectedItem = undefined;
      } else {
        const resolved = map.get(currentId);
        if (prevSelectedId !== currentId) {
          const initial = prevSelectedId === null;
          prevSelectedId = currentId;
          selectedItem = resolved;
          if (!initial)
            onselect?.(
              new CustomEvent("select", {
                detail: { selectedId: currentId, selectedItem: resolved },
              }),
            );
        } else if (resolved !== selectedItem) selectedItem = resolved;
      }
    });
  });
  $effect(() => {
    scrollEndTracker.noteItemCount(filteredItems.length);
  });
  $effect(() => {
    if (open && value.length > 0 && filterFn !== defaultShouldFilter)
      scheduleFilterAnnouncement(filteredItems.length);
    else cancelFilterAnnouncement();
  });
  $effect(() => {
    if (!open) {
      announcedFilterCount = null;
      statusText = "";
    }
  });
  $effect(() => {
    if (!typeahead) return;
    const top = filteredItems.find((item) => !item.disabled);
    const topText = top ? itemToString(top) : "";
    const prefix = topText.toLowerCase().startsWith(value.toLowerCase());
    const showNew =
      value.length > prevInputLength && filteredItems.length > 0 && prefix;
    prevInputLength = value.length;
    if (ref && showNew) {
      const input = ref;
      const suggestion = topText.slice(value.length);
      const start = value.length;
      const end = start + suggestion.length;
      void tick().then(() => {
        if (ref !== input) return;
        input.value = value + suggestion;
        input.setSelectionRange(start, end);
      });
    }
  });
  $effect(() => {
    if (autoHighlight !== "first-match" || !open) return;
    const next = resolveAutoHighlight();
    highlightedIndex = next;
    highlightOrigin = next >= 0 ? "keyboard" : null;
  });
  $effect(() => {
    void menuState;
    void value;
    void selectedItem;
    void listRef;
    void ref;
    void highlightedIndex;
    void highlightOrigin;
    void clearFilterOnOpen;
    void allowCustomValue;
    const currentOpen = open;
    untrack(() => {
      const justOpened = currentOpen && !prevOpen;
      prevHighlightedIndex = scheduleHighlightScroll({
        open: currentOpen,
        shouldVirtualize,
        highlightedIndex,
        prevHighlightedIndex,
        listRef,
        isMeasured: menuState.isMeasured,
        highlightOrigin,
        menuWindow,
      });
      if (justOpened && selectedId !== undefined && selectedItem) {
        const selected = filteredItems.findIndex(
          (item) => item.id === selectedId,
        );
        if (selected >= 0) {
          highlightedIndex = selected;
          highlightOrigin = "keyboard";
          prevHighlightedIndex = selected;
        }
      }
      if (justOpened && shouldVirtualize && listRef)
        void tick().then(() => {
          if (!listRef) return;
          const selected =
            selectedId !== undefined && selectedItem
              ? filteredItems.findIndex((item) => item.id === selectedId)
              : NO_HIGHLIGHT;
          menuWindow.scrollIntoView(selected, "top");
        });
      prevOpen = currentOpen;
      void menuWindow.sync();
      if (currentOpen) {
        ref?.focus();
        if (clearFilterOnOpen && value && selectedItem && !valueBeforeOpen) {
          valueBeforeOpen = value;
          value = "";
        }
      } else {
        if (shouldVirtualize) listScrollTop = 0;
        scrollEndTracker.reset();
        menuWindow.reset();
        highlightedIndex = NO_HIGHLIGHT;
        highlightOrigin = null;
        prevHighlightedIndex = NO_HIGHLIGHT;
        if (selectedItem) {
          if (clearFilterOnOpen && valueBeforeOpen) {
            value = valueBeforeOpen;
            valueBeforeOpen = "";
          } else if (ref && !ref.contains(document.activeElement))
            value = itemToString(selectedItem);
        } else if (
          ref &&
          !ref.contains(document.activeElement) &&
          !allowCustomValue
        )
          value = "";
      }
    });
  });

  function handleNativeInput(
    event: Event & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    oninput?.(event);
    if (!open && event.currentTarget.value.length > 0) open = true;
    if (!value.length) {
      highlightedIndex = NO_HIGHLIGHT;
      highlightOrigin = null;
      open = true;
    }
  }
  function handleNativeFocus(
    event: FocusEvent & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    onfocus?.(event);
    if (isFluid) fieldFocused = true;
    if (selectTextOnFocus && !disabled) void tick().then(() => ref?.select());
  }
  function handleNativeBlur(
    event: FocusEvent & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    onblur?.(event);
    if (isFluid) fieldFocused = false;
    if (!open || !event.relatedTarget) return;
    if (
      fieldRef?.contains(event.relatedTarget as Node) ||
      listRef?.contains(event.relatedTarget as Node)
    )
      ref?.focus();
  }

  function keydown(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    onkeydown?.(event);
    if (event.defaultPrevented || isCompositionKey(event)) return;
    if (event.key === "Escape" && open) event.preventDefault();
    event.stopPropagation();
    if (disabled || readonly) return;
    if (
      event.key === "Enter" ||
      event.key === "ArrowDown" ||
      event.key === "ArrowUp"
    )
      event.preventDefault();
    if (event.key === "Enter") {
      // 고정 원본은 핸들러 종료 후 필터를 갱신하므로 닫기 전 후보를 보존한다.
      const candidates = filteredItems;
      if (
        open &&
        highlightOrigin === "keyboard" &&
        highlightedIndex > NO_HIGHLIGHT &&
        candidates[highlightedIndex]?.disabled
      )
        return;
      const wasOpen = open;
      open = !open;
      if (
        highlightOrigin === "keyboard" &&
        highlightedIndex > NO_HIGHLIGHT &&
        candidates[highlightedIndex]?.id !== selectedId
      ) {
        open = false;
        valueBeforeOpen = "";
        if (candidates[highlightedIndex]) {
          value = itemToString(candidates[highlightedIndex]);
          selectedItem = candidates[highlightedIndex];
          selectedId = candidates[highlightedIndex].id;
          if (wasOpen)
            onclose?.(
              new CustomEvent("close", { detail: { trigger: "select" } }),
            );
        }
      } else {
        const inputValue = ref?.value ?? value;
        const matched = candidates.find(
          (item) => labelMatchesInput(item, inputValue) && !item.disabled,
        );
        if (matched) {
          open = false;
          valueBeforeOpen = "";
          selectedItem = matched;
          value = itemToString(matched);
          selectedId = matched.id;
          if (wasOpen)
            onclose?.(
              new CustomEvent("close", { detail: { trigger: "select" } }),
            );
        }
      }
      highlightedIndex = NO_HIGHLIGHT;
      highlightOrigin = null;
    } else if (event.key === "Tab") {
      const accepted = commitHighlightedItem() || acceptTypeaheadSuggestion();
      if (!accepted) normalizeValue();
      close(accepted ? "select" : "escape-key");
    } else if (
      typeahead &&
      (event.key === "ArrowRight" || event.key === "End") &&
      ref &&
      ref.selectionStart !== ref.selectionEnd &&
      ref.selectionEnd === ref.value.length
    ) {
      event.preventDefault();
      value = ref.value;
      void tick().then(() =>
        ref?.setSelectionRange(value.length, value.length),
      );
    } else if (open && (event.key === "Home" || event.key === "End")) {
      event.preventDefault();
      const navigable = filteredItems.length ? filteredItems : items;
      highlightedIndex = event.key === "Home" ? 0 : navigable.length - 1;
      highlightOrigin = "keyboard";
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const step = event.key === "ArrowDown" ? NEXT_ITEM : PREVIOUS_ITEM;
      if (event.altKey) {
        if (event.key === "ArrowDown" && !open) open = true;
        else if (event.key === "ArrowUp" && open) close("escape-key");
      } else if (open) change(step);
      else {
        open = true;
        void tick().then(() => {
          if (highlightedIndex === NO_HIGHLIGHT) change(step);
        });
      }
    } else if (event.key === "Escape") {
      const hadSelection = selectedId !== undefined;
      close("escape-key");
      void resetSelection({}, hadSelection);
    }
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  class={[
    "cf-combo-box-wrapper block",
    isFluid &&
      "relative bg-field block-full [transition:background-color_var(--list-box-duration)_var(--list-box-easing),outline_var(--list-box-duration)_var(--list-box-easing)] motion-reduce:transition-none",
    isFluid && !disabled && !readonly && "hover:bg-field-hover",
    isFluid &&
      showInvalid &&
      !showFieldFocus &&
      "z-2 outline-2 outline-support-error outline-offset-0",
    showFieldFocus && "z-2 outline-2 outline-focus outline-offset-0",
  ]}
  style={motionStyle}
  data-combo-fluid={isFluid || undefined}
  use:dismiss={{ enabled: open, type: "click", handler: handleOutsideClick }}
>
  {#if labelText || labelChildren}<label
      for={fieldId}
      class={[
        hideLabel
          ? "sr-only"
          : isFluid
            ? "type-label-01 absolute z-1 inset-bs-[calc(var(--cds-spacing-04)+1px)] inset-s-05 flex items-center block-05 inline-[calc(100%-2rem)] m-0 overflow-x-auto whitespace-nowrap scrollbar-none [&::-webkit-scrollbar]:hidden"
            : "type-label-01 inline-block align-baseline mb-03",
        disabled ? "text-text-disabled" : "text-text-secondary",
        isFluid && labelChildren && "gap-03 overflow-visible",
      ]}
      >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</label
    >{/if}
  <ListBoxSurface
    {appearance}
    tabindex={-1}
    id={`combo-${fieldId}`}
    class={[
      "cf-combo-box",
      normalizedDecorator && [
        listBoxAIPositionClasses(aiState),
        listBoxAIContainerClasses(!!slug),
      ],
      isFluid &&
        (showInvalid || showWarn || showFieldFocus) &&
        "border-transparent",
    ]}
  >
    <div
      style={isFluid ? undefined : "display:contents"}
      class={isFluid
        ? "relative inline-flex inline-full block-[calc(100%+1px)] min-inline-0 items-center bg-transparent"
        : undefined}
    >
      <ListBoxFieldContainer
        bind:ref={fieldRef}
        fullHeight={isFluid}
        class={isFluid ? "overflow-visible" : "overflow-hidden"}
      >
        <input
          bind:this={ref}
          bind:value
          use:formReset={handleFormReset}
          use:forwardListBoxEvents={{
            click: () => {
              if (!disabled && !readonly) open = true;
            },
            input: handleNativeInput,
            keydown,
            keyup: onkeyup,
            focus: handleNativeFocus,
            blur: handleNativeBlur,
            paste: onpaste,
          }}
          type="text"
          role="combobox"
          tabindex="0"
          autocomplete="off"
          aria-autocomplete={typeahead ? "both" : "list"}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-activedescendant={highlightedId ?? ""}
          aria-disabled={disabled || undefined}
          aria-readonly={readonly || undefined}
          aria-controls={open ? `menu-${fieldId}` : undefined}
          aria-describedby={statusDescribedById}
          {disabled}
          {readonly}
          {placeholder}
          id={fieldId}
          {name}
          {...attributes}
          aria-invalid={showInvalid ? true : attributes["aria-invalid"]}
          aria-errormessage={showInvalid && invalidText
            ? errorId
            : attributes["aria-errormessage"]}
          class={[
            "cf-combo-box-input type-body-compact-01 box-border inline-full block-full min-inline-0 rounded-00 border-0 border-be bg-inherit ps-05 text-text-primary text-ellipsis outline-2 outline-transparent -outline-offset-2 placeholder:text-text-placeholder focus:outline-focus forced-colors:[outline:1px_solid_ButtonText]",
            isFluid
              ? "pt-[calc(var(--cds-spacing-07)+1px)] pb-[calc(var(--cds-spacing-04)+1px)]"
              : "py-0",
            normalizedDecorator
              ? comboBoxAIInputClasses(aiState)
              : isFluid
                ? "pe-10"
                : value === ""
                  ? showInvalid || showWarn
                    ? "pe-10"
                    : "pe-09"
                  : showInvalid || showWarn
                    ? "pe-(--cds-list-box-filled-status-padding)"
                    : "pe-(--cds-list-box-filled-padding)",
            disabled
              ? "cursor-not-allowed text-text-disabled border-transparent"
              : readonly
                ? "border-border-subtle"
                : open
                  ? "border-border-subtle"
                  : "border-border-strong",
            !isFluid && showInvalid && "outline-support-error",
            open &&
              !!highlightedId &&
              "focus:outline-1 focus:-outline-offset-1",
            isFluid &&
              (showInvalid || showWarn || showFieldFocus) &&
              "border-transparent focus:outline-none",
            className,
          ]}
          {onclick}
        />
        {#if showInvalid || showWarn}<span
            data-list-box-status
            class={[
              "absolute inset-bs-1/2 -translate-y-1/2 pointer-events-none size-05",
              isFluid
                ? "inset-bs-[calc(var(--cds-spacing-11)+1px)]"
                : undefined,
              normalizedDecorator
                ? listBoxAIStatusClass(aiState)
                : isFluid
                  ? "inset-e-05"
                  : value === ""
                    ? "inset-e-08"
                    : "inset-e-(--cds-list-box-filled-status-offset)",
              showInvalid ? "text-support-error" : "text-support-warning",
            ]}
            >{#if showInvalid}<WarningFilled
                size={16}
                aria-hidden="true"
              />{:else}<WarningAltFilled
                size={16}
                aria-hidden="true"
                class="**:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail) **:data-[icon-path=inner-path]:opacity-100"
              />{/if}</span
          >{/if}
        {#if value}<ListBoxSelection
            {disabled}
            {readonly}
            {...{ open }}
            translateWithId={translateWithIdSelection
              ? () => translateWithIdSelection?.("clearSelection")
              : undefined}
            onclear={(event) => {
              onclear?.(event);
              void clear({ open: openOnClear });
            }}
          />{/if}
        <ListBoxMenuIcon
          {open}
          {translateWithId}
          aria-hidden={readonly || undefined}
          onclick={(event) => {
            if (disabled || readonly) return;
            event.stopPropagation();
            open = !open;
          }}
        />
      </ListBoxFieldContainer>
    </div>
    {#if normalizedDecorator}<ListBoxDecorator combo slug={!!slug}
        >{@render normalizedDecorator()}</ListBoxDecorator
      >{/if}
    {#if open}
      <ListBoxMenu
        id={fieldId}
        bind:ref={listRef}
        aria-label={ariaLabel}
        portal={effectivePortalMenu}
        {open}
        anchor={fieldRef}
        {direction}
        {highlightedId}
        {wrapOptions}
        highlightScroll={highlightOrigin !== "pointer"}
        onscroll={handleMenuScroll}
        onmouseleave={() => {
          highlightedIndex = NO_HIGHLIGHT;
          highlightOrigin = null;
        }}
        style={menuState.isWindowed
          ? `max-height:${menuState.menuMaxHeight};overflow-y:auto`
          : effectivePortalMenu
            ? `max-height:${menuState.menuMaxHeight}`
            : undefined}
      >
        {#if menuState.isVirtualized}<div
            style:height={`${menuState.totalHeight}px`}
            style:position="relative"
          >
            <div style:transform={`translateY(${menuState.offsetY}px)`}>
              {@render rows()}
            </div>
          </div>{:else}{@render rows()}{/if}
      </ListBoxMenu>
    {/if}
  </ListBoxSurface>
  {#if isFluid}<hr
      class={[
        "mx-05 my-0 border-0 border-be border-border-subtle",
        !(showInvalid || showWarn) && "hidden",
      ]}
    />{/if}
  {#if showInvalid && invalidText}<div
      id={errorId}
      class={[
        "type-helper-text-01 text-text-error",
        isFluid ? "m-0 py-03 ps-05 pe-10" : "mt-02",
      ]}
      role="alert"
    >
      {invalidText}
    </div>{/if}
  {#if showWarn && warnText}<div
      id={warnId}
      class={[
        "type-helper-text-01 text-text-primary",
        isFluid
          ? "m-0 border-be border-border-strong py-03 ps-05 pe-10"
          : "mt-02",
      ]}
    >
      {warnText}
    </div>{/if}
  {#if !isFluid && !showInvalid && !showWarn && helperText}<div
      id={helperId}
      class={[
        "type-helper-text-01 mt-02",
        disabled ? "text-text-disabled" : "text-text-helper",
      ]}
    >
      {helperText}
    </div>{/if}
  <span role="status" aria-live="polite" class="sr-only">{statusText}</span>
</div>

{#snippet rows()}
  {#each menuState.itemsToRender as item, index (item.id)}
    {@const matchIndex = filteredIndexById.get(item.id)}
    {@const actualIndex = menuState.isVirtualized
      ? menuState.startIndex + index
      : matchIndex}
    {@const slotIndex = actualIndex ?? index}
    {@const selected = selectedItem?.id === item.id}
    {@const optionId = `${fieldId}-${item.id}`}
    <ListBoxMenuItem
      id={optionId}
      active={selectedId === item.id}
      disabled={item.disabled}
      hasLeftIcon={!!(icon || item.icon)}
      hidden={hideMode && matchIndex === undefined}
      aria-setsize={filteredItems.length}
      aria-posinset={actualIndex === undefined ? undefined : actualIndex + 1}
      data-virtual-index={menuState.isMeasured ? actualIndex : undefined}
      onclick={(event) => {
        if (disabled || readonly || item.disabled) {
          event.stopPropagation();
          return;
        }
        selectItem(item);
      }}
      onmousedown={(event) => event.preventDefault()}
      onmouseenter={() => highlightItem(item)}
    >
      {#if icon}<span
          class="absolute inset-s-05 inset-bs-1/2 -translate-y-1/2 flex items-center [&_svg]:fill-current"
        >
          <ListBoxHighlightSlot {optionId}
            >{#snippet children({ highlighted })}{@render icon?.({
                item,
                index: slotIndex,
                selected,
                highlighted,
              })}{/snippet}</ListBoxHighlightSlot
          >
        </span>{:else if item.icon}{@const Icon = item.icon}<span
          class="absolute inset-s-05 inset-bs-1/2 -translate-y-1/2 flex items-center [&_svg]:fill-current"
          ><Icon /></span
        >{/if}
      {#if itemChildren}<ListBoxHighlightSlot {optionId}
          >{#snippet children({ highlighted })}{@render itemChildren?.({
              item,
              index: slotIndex,
              selected,
              highlighted,
            })}{/snippet}</ListBoxHighlightSlot
        >{:else}{itemToString(item)}{/if}
      {#if iconRight}<span
          class="absolute inset-e-05 inset-bs-1/2 -translate-y-1/2 flex items-center [&_svg]:fill-current"
          ><ListBoxHighlightSlot {optionId}
            >{#snippet children({ highlighted })}{@render iconRight?.({
                item,
                index: slotIndex,
                selected,
                highlighted,
              })}{/snippet}</ListBoxHighlightSlot
          ></span
        >{:else if selected}<Checkmark
          size={16}
          class="absolute inset-e-05 inset-bs-1/2 -translate-y-1/2 text-icon-primary"
          aria-hidden="true"
        />{/if}
    </ListBoxMenuItem>
  {/each}
{/snippet}
