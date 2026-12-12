<script>
  import { SvelteSet, SvelteDate } from "svelte/reactivity";
  const MONTHS_PER_YEAR = 12,
    DAY_MILLISECONDS = 86_400_000,
    FIRST_DAY = 1,
    SINGLE_SELECTED_DATE = 1;
  import { isCompositionKey } from "../internal/composition.js";
  import { deepEqual } from "./deep-equal.js";
  import { calendarClasses } from "./date-picker-styles.js";

  function dateStrChanged(atOpen, atClose) {
    if (typeof atClose === "object") {
      return atOpen.from !== atClose.from || atOpen.to !== atClose.to;
    }
    return atOpen !== atClose;
  }
  function selectedDatesChanged(atOpen, dates) {
    const atClose = (dates || []).map((date) => date.getTime());
    return (
      atClose.length !== atOpen.length ||
      atClose.some((time, index) => time !== atOpen[index])
    );
  }
  function optionChanged(prev, next) {
    return !deepEqual(prev, next);
  }
  function monthValue(year, month) {
    return year * MONTHS_PER_YEAR + month;
  }
  function initialMonthChanged(a, b) {
    return !deepEqual(a, b);
  }

  /** @type {import("./date-picker.js").DatePickerProps} */
  let {
    datePickerType = "simple",
    value = $bindable(""),
    valueFrom = $bindable(""),
    valueTo = $bindable(""),
    dateFormat = "m/d/Y",
    displayFormat = undefined,
    maxDate = null,
    minDate = null,
    disabledDates = [],
    enabledDates = [],
    minRangeDays = undefined,
    maxRangeDays = undefined,
    initialMonth = null,
    locale = "en",
    inline = false,
    clearable = false,
    clearButtonLabelText = "Clear date",
    short = false,
    light = false,
    fluid = false,
    portalMenu = undefined,
    id = undefined,
    flatpickrProps = { static: true },
    calendar = $bindable(null),
    selectedDates = $bindable([]),
    open = $bindable(false),
    children,
    class: className,
    style,
    onchange,
    onclear,
    onclose,
    onerror,
    onopen,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    ...rest
  } = $props();
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  function dispatch(type, detail) {
    const callback = {
      change: onchange,
      clear: onclear,
      close: onclose,
      error: onerror,
      open: onopen,
    }[type];
    return callback?.(new CustomEvent(type, { detail }));
  }
  import { getContext, onMount, onDestroy, setContext, untrack } from "svelte";
  import { derived, writable } from "svelte/store";
  const FORM_CONTEXT_KEY = "carbon:Form",
    MODAL_CONTEXT_KEY = "carbon:Modal";
  import { dismiss, rafThrottle, addPooledListener } from "../portal/portal.js";
  import {
    createCalendar,
    resolveLocale,
    resolveOptionValue,
    setErrorHandler,
    updateMonthNode,
  } from "./create-calendar.js";
  import {
    getTopLayerAncestor,
    isEventTargetInsidePortaledCalendar,
    positionTopLayerCalendar,
  } from "./date-picker-top-layer.js";
  import { getUnsupportedOptionWarnings } from "./unsupported-options.js";
  const insideModal = getContext(MODAL_CONTEXT_KEY);
  const formContext = getContext(FORM_CONTEXT_KEY);
  const usesInline = $derived(inline || !!flatpickrProps.inline);
  const effectivePortalMenu = $derived(
    !usesInline && (portalMenu === undefined ? !!insideModal : portalMenu),
  );
  const isFluid = $derived(fluid || !!formContext?.isFluid);
  const inputs = writable([]);
  const inputIds = derived(inputs, (_) => _.map(({ id }) => id));

  const readonlyAny = derived(inputs, (_) =>
    _.some(({ readonly }) => readonly),
  );
  const disabledAny = derived(inputs, (_) =>
    _.some(({ disabled }) => disabled),
  );
  const invalidAny = derived(inputs, (_) => _.some(({ invalid }) => invalid));
  const warnAny = derived(inputs, (_) => _.some(({ warn }) => warn));
  const sharedFluid = writable(untrack(() => isFluid));
  $effect(() => sharedFluid.set(isFluid));
  const fluidReadonlyOnly = $derived(
    isFluid && $readonlyAny && !$invalidAny && !$warnAny,
  );
  const fluidNeutral = $derived(isFluid && !$invalidAny && !$warnAny);
  const inputValue = writable(untrack(() => value));
  const inputValueFrom = writable(untrack(() => valueFrom));
  const inputValueTo = writable(untrack(() => valueTo));
  const mode = writable(untrack(() => datePickerType));
  const sharedDateFormat = writable(untrack(() => dateFormat));
  const sharedClearable = writable(untrack(() => clearable));
  const sharedClearButtonLabelText = writable(
    untrack(() => clearButtonLabelText),
  );
  const range = derived(mode, (_) => _ === "range");
  const multiple = derived(mode, (_) => _ === "multiple");
  const hasCalendar = derived(
    mode,
    (_) =>
      _ === "single" ||
      _ === "range" ||
      _ === "month" ||
      _ === "year" ||
      _ === "week" ||
      _ === "multiple",
  );
  let datePickerRef = $state(null);
  let inputRef = $state(null);
  let inputRefTo = $state(null);
  let prevValue = untrack(() => value);
  let prevValueFrom = untrack(() => valueFrom);
  let prevValueTo = untrack(() => valueTo);
  let prevDisabledDates = untrack(() => disabledDates);
  let prevEnabledDates = untrack(() => enabledDates);
  let prevInitialMonth = untrack(() => initialMonth);
  let prevAppliedOptions = untrack(() => {});
  let changeDispatchedByCalendar = false;
  let creating = false;
  let creationFailed = false;
  let calendarEpoch = $state(0);
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let enterFocusTimer;
  let pendingOptions = null;
  const reportedWarnings = new SvelteSet();
  let prevDatePickerType = untrack(() => datePickerType);
  let prevUsesInline = untrack(() => inline || !!flatpickrProps.inline);
  let prevDisplayFormat = untrack(() => displayFormat);
  let prevUsesDisplayFormat = untrack(
    () => !!displayFormat && datePickerType !== "range",
  );
  let calendarUsesTopLayer = false;
  let onCalendarReposition = null;
  let unlistenReposition = null;
  let unlistenRepositionResize = null;
  const SCROLL_LISTENER_OPTIONS = { capture: true, passive: true };
  let multipleSelectAnchor = null;
  let calendarOpen = $state(false);
  let prevOpen = untrack(() => open);
  let prevSelectedDates = untrack(() => selectedDates);
  let prevMinRangeDays = untrack(() => minRangeDays);
  let prevMaxRangeDays = untrack(() => maxRangeDays);
  let closeTrigger;
  let dateStrAtOpen;
  let selectedDatesAtOpen = [];
  function formatSelectedDates() {
    const { dateFormat, conjunction } = calendar.config;
    return calendar.selectedDates
      .map((date) => calendar.formatDate(date, dateFormat))
      .join(conjunction);
  }
  function currentDateStr() {
    return $range
      ? { from: inputRef.value, to: inputRefTo.value }
      : inputRef.value;
  }
  function syncRangeValues() {
    if ($range) {
      valueFrom = inputRef.value;
      valueTo = inputRefTo.value;
    }
  }
  function snapshotCloseBaseline() {
    dateStrAtOpen = currentDateStr();
    selectedDatesAtOpen = (calendar?.selectedDates || []).map((date) =>
      date.getTime(),
    );
  }
  function refreshCloseBaselineOnOpen() {
    if (
      selectedDatesChanged(selectedDatesAtOpen, calendar?.selectedDates || [])
    ) {
      dateStrAtOpen = currentDateStr();
    } else {
      snapshotCloseBaseline();
    }
  }
  function buildCalendarDetail({ copySelectedDates = false } = {}) {
    const dates = calendar?.selectedDates || [];
    return {
      selectedDates: copySelectedDates ? [...dates] : dates,
      dateStr: currentDateStr(),
    };
  }
  function dispatchDeferredClose() {
    if (!calendar) return;
    const detail = buildCalendarDetail({ copySelectedDates: true });
    syncRangeValues();
    const selectionChanged =
      selectedDatesChanged(selectedDatesAtOpen, detail.selectedDates) ||
      dateStrChanged(dateStrAtOpen, detail.dateStr);
    const trigger =
      closeTrigger ?? (selectionChanged ? "select" : "outside-click");
    closeTrigger = undefined;
    dispatch("close", { ...detail, trigger });
  }
  function attachTopLayerRepositionListeners() {
    if (!calendar || onCalendarReposition) return;
    const reposition = rafThrottle(() => {
      if (calendar) positionTopLayerCalendar(calendar);
    });
    onCalendarReposition = reposition;
    unlistenReposition = addPooledListener(
      "scroll",
      reposition,
      SCROLL_LISTENER_OPTIONS,
    );
    unlistenRepositionResize = addPooledListener("resize", reposition, {
      passive: true,
    });
  }
  function detachTopLayerRepositionListeners() {
    if (!onCalendarReposition) return;
    unlistenReposition?.();
    unlistenReposition = null;
    unlistenRepositionResize?.();
    unlistenRepositionResize = null;
    onCalendarReposition.cancel();
    onCalendarReposition = null;
  }
  function add(data) {
    inputs.update((_) => [
      ..._,
      {
        readonly: false,
        disabled: false,
        invalid: false,
        warn: false,
        ...data,
      },
    ]);
  }
  function updateInput(id, patch) {
    inputs.update((_) =>
      _.map((input) => (input.id === id ? { ...input, ...patch } : input)),
    );
  }
  function setReadonly(id, readonly) {
    updateInput(id, { readonly });
  }
  function setDisabled(id, disabled) {
    updateInput(id, { disabled });
  }
  function setValidation(id, invalid, warn) {
    updateInput(id, { invalid, warn });
  }
  function declareRef({ id, ref }) {
    if ($inputIds.indexOf(id) === 0) {
      inputRef = ref;
    } else {
      inputRefTo = ref;
    }
  }
  function updateValue({ type, value }) {
    if ((!calendar && type === "input") || type === "change") {
      inputValue.set(value);
    }
    if (type === "change" && changeDispatchedByCalendar) {
      changeDispatchedByCalendar = false;
      return;
    }
    if (type === "change") {
      if (calendar) {
        dispatch("change", buildCalendarDetail());
      } else {
        dispatch("change", value);
      }
    }
  }
  function isOutsideRangeWindow(date, instance) {
    if (!$range || instance.selectedDates.length !== 1) return false;
    if (minRangeDays == null && maxRangeDays == null) return false;
    const [start] = instance.selectedDates;
    const span =
      Math.abs(
        Math.round((date.getTime() - start.getTime()) / DAY_MILLISECONDS),
      ) + 1;
    return (
      (maxRangeDays != null && span > maxRangeDays) ||
      (minRangeDays != null && span < minRangeDays)
    );
  }
  function syncSelectedDatesFromCalendar() {
    if (!calendar) return;
    const next = calendar.selectedDates.map((date) => new Date(date));
    if (!deepEqual(next, selectedDates)) selectedDates = next;
    prevSelectedDates = selectedDates;
  }
  function applySelectedDates() {
    prevSelectedDates = selectedDates;
    calendar.setDate([...selectedDates], false);
    if ($range) {
      const [from = "", to = ""] = calendar.selectedDates.map((date) =>
        calendar.formatDate(date, calendar.config.dateFormat),
      );
      prevValueFrom = from;
      prevValueTo = to;
      inputValueFrom.set(from);
      inputValueTo.set(to);
    } else {
      prevValue = formatSelectedDates();
      inputValue.set(prevValue);
    }
  }
  function applyOpenProp() {
    if (!calendar || usesInline || open === calendarOpen) return;
    if (open) {
      if ($readonlyAny || $disabledAny) return;
      calendar.open();
    } else {
      closeTrigger = "programmatic";
      calendar.close();
    }
  }
  function clear() {
    if ($readonlyAny || $disabledAny) return;
    if (calendar) {
      if ($range && inputRefTo) inputRefTo.value = "";
      calendar.clear();
      if ($range) {
        inputValueFrom.set("");
        inputValueTo.set("");
      } else {
        inputValue.set("");
      }
    } else {
      inputValue.set("");
      dispatch("change", "");
    }
    dispatch("clear");
    (calendar?.altInput ?? inputRef)?.focus();
  }
  function handleFormReset() {
    if ($range) {
      const nextFrom = inputRef?.value ?? "";
      const nextTo = inputRefTo?.value ?? "";
      inputValueFrom.set(nextFrom);
      inputValueTo.set(nextTo);
      prevValueFrom = nextFrom;
      prevValueTo = nextTo;
      if (calendar) calendar.setDate([nextFrom, nextTo]);
      if (inputRef) inputRef.value = nextFrom;
      if (inputRefTo) inputRefTo.value = nextTo;
      syncSelectedDatesFromCalendar();
      return;
    }
    const next = calendar?.altInput
      ? calendar.altInput.value
      : (inputRef?.value ?? "");
    inputValue.set(next);
    prevValue = next;
    if (calendar) calendar.setDate(next);
    syncSelectedDatesFromCalendar();
  }
  function isIgnoredFocusElement(target) {
    return (calendar?.config.ignoredFocusElements ?? []).some((element) =>
      element.contains(target),
    );
  }
  function dismissCalendar(trigger) {
    if (!calendarOpen) return;
    closeTrigger = trigger;
    if (calendar?.isOpen) calendar.close();
  }
  function blurInput(relatedTarget) {
    if (!calendar) return;
    if (relatedTarget == null) return;
    if (datePickerRef?.contains(relatedTarget)) return;
    if (calendar.calendarContainer.contains(relatedTarget)) return;
    if (isIgnoredFocusElement(relatedTarget)) return;
    dismissCalendar("outside-click");
  }
  function openCalendar() {
    calendar?.open();
  }
  function isFocusableDay(elem) {
    return (
      !!elem &&
      calendar.calendarContainer.contains(elem) &&
      !elem.classList.contains("hidden") &&
      !elem.classList.contains("flatpickr-disabled")
    );
  }
  function focusCalendar() {
    if (!calendar) return false;
    if (!calendar.isOpen) {
      calendar.open();
    }
    (
      [calendar.selectedDateElem, calendar.todayDateElem].find(
        isFocusableDay,
      ) ||
      calendar.calendarContainer.querySelector(".flatpickr-day[tabindex]") ||
      calendar.calendarContainer
    ).focus();
    return true;
  }
  function handleMultipleDayClick(event) {
    const dayElem = event.target.closest(".flatpickr-day");
    if (!dayElem || dayElem.classList.contains("flatpickr-disabled")) return;
    const clickedDate = dayElem.dateObj;
    if (!clickedDate) return;
    if (!event.shiftKey || !multipleSelectAnchor) {
      multipleSelectAnchor = clickedDate;
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const [start, end] =
      multipleSelectAnchor <= clickedDate
        ? [multipleSelectAnchor, clickedDate]
        : [clickedDate, multipleSelectAnchor];
    const rangeDates = [];
    const cursor = new SvelteDate(start);
    while (cursor.getTime() <= end.getTime()) {
      if (calendar.isEnabled(cursor)) rangeDates.push(new Date(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    const existingTimes = new Set(
      calendar.selectedDates.map((date) => date.getTime()),
    );
    const merged = [
      ...calendar.selectedDates,
      ...rangeDates.filter((date) => !existingTimes.has(date.getTime())),
    ];
    calendar.setDate(merged, true);
  }
  let previewedDayElems = untrack(() => []);
  function clearRangePreview() {
    for (const el of previewedDayElems) {
      el.classList.remove("inRange");
    }
    previewedDayElems = [];
  }
  function updateRangePreview(event) {
    if (!event.shiftKey || !multipleSelectAnchor || !calendar) {
      clearRangePreview();
      return;
    }
    const dayElem = event.target.closest(".flatpickr-day");
    if (!dayElem) return;
    const hoveredDate = dayElem.dateObj;
    if (!hoveredDate) return;
    clearRangePreview();
    const [start, end] =
      multipleSelectAnchor <= hoveredDate
        ? [multipleSelectAnchor, hoveredDate]
        : [hoveredDate, multipleSelectAnchor];
    for (const el of calendar.calendarContainer.querySelectorAll(
      ".flatpickr-day",
    )) {
      const date = el.dateObj;
      if (
        date &&
        date.getTime() >= start.getTime() &&
        date.getTime() <= end.getTime()
      ) {
        el.classList.add("inRange");
        previewedDayElems.push(el);
      }
    }
  }
  function handleShiftKeyUp(event) {
    if (event.key === "Shift") clearRangePreview();
  }
  setContext("carbon:DatePicker", {
    range,
    multiple,
    mode,
    short: () => short,
    light: () => light,
    remove: (id) =>
      inputs.update((items) => items.filter((item) => item.id !== id)),
    inputValue,
    inputValueFrom,
    inputValueTo,
    inputIds,
    hasCalendar,
    dateFormat: sharedDateFormat,
    clearable: sharedClearable,
    clearButtonLabelText: sharedClearButtonLabelText,
    clear,
    escape: handleRootEscape,
    isFluid: sharedFluid,
    add,
    setReadonly,
    setDisabled,
    setValidation,
    declareRef,
    updateValue,
    handleFormReset,
    blurInput,
    openCalendar,
    focusCalendar,
  });
  function applyOptionIfChanged(optionKey, value, appliedValue = value) {
    if (optionChanged(prevAppliedOptions[optionKey], value)) {
      calendar.set(optionKey, appliedValue);
      prevAppliedOptions[optionKey] = value;
    }
  }
  function clearCalendarEnable() {
    calendar.config._enable = undefined;
    calendar.redraw();
  }
  function applyDisabledDates() {
    if (disabledDates === prevDisabledDates) return;
    const hadOverride = prevDisabledDates.length > 0;
    prevDisabledDates = disabledDates;
    if (disabledDates.length > 0) {
      calendar.set("disable", disabledDates);
    } else if (hadOverride) {
      calendar.set("disable", flatpickrProps.disable ?? []);
    }
  }
  function applyEnabledDates() {
    if (enabledDates === prevEnabledDates) return;
    const hadOverride = prevEnabledDates.length > 0;
    prevEnabledDates = enabledDates;
    if (enabledDates.length > 0) {
      calendar.set("enable", enabledDates);
    } else if (hadOverride) {
      if (flatpickrProps.enable) {
        calendar.set("enable", flatpickrProps.enable);
      } else {
        clearCalendarEnable();
      }
    }
  }
  function resolveInitialMonth() {
    if (initialMonth == null) return null;
    const parsed = calendar.parseDate(initialMonth, dateFormat);
    if (!parsed) return null;
    let year = parsed.getFullYear();
    let month = parsed.getMonth();
    const { minDate: resolvedMinDate, maxDate: resolvedMaxDate } =
      calendar.config;
    if (
      resolvedMaxDate &&
      monthValue(year, month) >
        monthValue(resolvedMaxDate.getFullYear(), resolvedMaxDate.getMonth())
    ) {
      year = resolvedMaxDate.getFullYear();
      month = resolvedMaxDate.getMonth();
    }
    if (
      resolvedMinDate &&
      monthValue(year, month) <
        monthValue(resolvedMinDate.getFullYear(), resolvedMinDate.getMonth())
    ) {
      year = resolvedMinDate.getFullYear();
      month = resolvedMinDate.getMonth();
    }
    return new Date(year, month, FIRST_DAY);
  }
  function applyInitialMonth() {
    if (!calendar || calendar.selectedDates.length > 0) return;
    if ($mode === "month" || $mode === "year") return;
    const target = resolveInitialMonth();
    if (!target) return;
    calendar.jumpToDate(target, false);
    updateMonthNode(calendar, locale);
  }
  async function initCalendar(options) {
    if (calendar) {
      applyOptionIfChanged("minDate", minDate);
      applyOptionIfChanged("maxDate", maxDate);
      applyOptionIfChanged("locale", locale, resolveLocale(locale));
      applyOptionIfChanged("dateFormat", dateFormat);
      applyDisabledDates();
      applyEnabledDates();
      setErrorHandler(calendar, flatpickrProps.errorHandler);
      for (const [option, value] of Object.entries(flatpickrProps)) {
        if (option === "static" && effectivePortalMenu) continue;
        if (option === "wrap") continue;
        if (option === "clickOpens" || option === "allowInput") continue;
        if (option === "disable" && disabledDates.length > 0) continue;
        if (option === "enable" && enabledDates.length > 0) continue;
        if (option === "errorHandler") continue;
        if (option === "inline") continue;
        if (
          usesDisplayFormat &&
          (option === "altInput" || option === "altFormat")
        )
          continue;
        applyOptionIfChanged(
          option,
          value,
          resolveOptionValue(calendar, option, value),
        );
      }
      return;
    }
    if (creating) {
      pendingOptions = options;
      return;
    }
    if (creationFailed) return;
    creating = true;
    const epoch = calendarEpoch;
    const flatpickrPropsAtCreation = flatpickrProps;
    const topLayerAncestor = getTopLayerAncestor(datePickerRef);
    calendarUsesTopLayer = effectivePortalMenu && !!topLayerAncestor;
    let created = null;
    try {
      created = await createCalendar({
        options: {
          ...options,
          ...(effectivePortalMenu
            ? {
                static: false,
                ...(topLayerAncestor && {
                  appendTo: topLayerAncestor,
                  position: positionTopLayerCalendar,
                }),
              }
            : { appendTo: datePickerRef }),
          ...($inputValue !== "" && { defaultDate: $inputValue }),
          mode: $mode,
        },
        base: inputRef,
        input: inputRefTo,
        isDayBlocked: isOutsideRangeWindow,
        dispatch: (event, eventDetail) => {
          if (event === "error") {
            return dispatch(event, eventDetail);
          }
          if (usesInline && (event === "open" || event === "close")) return;
          if (event === "open") {
            calendarOpen = true;
            open = true;
            closeTrigger = undefined;
            refreshCloseBaselineOnOpen();
            applyInitialMonth();
          } else if (event === "close") {
            calendarOpen = false;
            open = false;
            if (calendarUsesTopLayer) {
              detachTopLayerRepositionListeners();
            }
            clearRangePreview();
            queueMicrotask(dispatchDeferredClose);
            return;
          }
          if (calendarUsesTopLayer && event === "open")
            attachTopLayerRepositionListeners();
          const detail = buildCalendarDetail();
          syncRangeValues();
          if (event === "change") {
            syncSelectedDatesFromCalendar();
            changeDispatchedByCalendar = true;
            queueMicrotask(() => {
              changeDispatchedByCalendar = false;
            });
          }
          return dispatch(event, detail);
        },
      });
    } finally {
      creating = false;
    }
    if (epoch !== calendarEpoch) {
      created?.destroy();
      const latestOptions = pendingOptions;
      pendingOptions = null;
      if (latestOptions) initCalendar(latestOptions);
      return;
    }
    pendingOptions = null;
    calendar = created;
    creationFailed = !calendar;
    if (!calendar) return;
    prevAppliedOptions = {
      minDate: options.minDate,
      maxDate: options.maxDate,
      locale: options.locale,
      dateFormat: options.dateFormat,
      ...flatpickrPropsAtCreation,
      clickOpens: options.clickOpens,
      allowInput: options.allowInput,
    };
    initCalendar(options);
    if (calendar && !$range && $inputValue === "" && inputRef.value !== "") {
      prevValue = inputRef.value;
      inputValue.set(inputRef.value);
    }
    const stringValueEmpty = $range
      ? $inputValueFrom === "" && $inputValueTo === ""
      : $inputValue === "";
    if (stringValueEmpty && selectedDates.length > 0) {
      applySelectedDates();
    } else {
      syncSelectedDatesFromCalendar();
    }
    snapshotCloseBaseline();
    applyInitialMonth();
    if (open) applyOpenProp();
    calendar?.calendarContainer?.classList.add(
      ...calendarClasses.split(/\s+/).filter(Boolean),
    );
    calendar?.calendarContainer?.setAttribute("role", "application");
    calendar?.calendarContainer?.setAttribute(
      "aria-label",
      "calendar-container",
    );
    calendar.calendarContainer?.addEventListener(
      "keydown",
      handleCalendarKeydown,
      { capture: true },
    );
    if (calendar.config.inline) {
      for (const type of BLOCKED_EVENTS) {
        calendar.calendarContainer?.addEventListener(
          type,
          handleBlockedInteraction,
          { capture: true },
        );
      }
    }
    if ($mode === "multiple") {
      calendar?.calendarContainer?.addEventListener(
        "click",
        handleMultipleDayClick,
        { capture: true },
      );
      calendar?.calendarContainer?.addEventListener(
        "mouseover",
        updateRangePreview,
      );
      calendar?.calendarContainer?.addEventListener(
        "mouseleave",
        clearRangePreview,
      );
      window.addEventListener("keyup", handleShiftKeyUp);
    }
  }
  function handleBlockedInteraction(event) {
    if (!interactionBlocked) return;
    event.stopImmediatePropagation();
    if (event.type !== "keydown" || event.key !== "Tab") {
      event.preventDefault();
    }
  }
  const BLOCKED_EVENTS = ["click", "mousedown", "keydown"];
  function handleCalendarKeydown(event) {
    if (event.key === "Escape") handleCalendarEscape(event);
    else if (event.key === "Enter") keepFocusAfterEnter(event);
    else if (
      !event.defaultPrevented &&
      !isCompositionKey(event) &&
      !interactionBlocked &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.shiftKey &&
      event.target?.classList.contains("flatpickr-day")
    ) {
      const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
      const step = steps[event.key];
      if (typeof step === "number") focusAdjacentMonthDay(event, step);
    }
  }
  function focusAdjacentMonthDay(event, step) {
    const target = new SvelteDate(event.target.dateObj);
    target.setDate(target.getDate() + step);
    const findDay = () =>
      [...calendar.calendarContainer.querySelectorAll(".flatpickr-day")].find(
        (node) =>
          node.dateObj?.getTime() === target.getTime() && isFocusableDay(node),
      );
    // 격자 밖으로 넘어갈 때 flatpickr는 앞뒤 달의 보조 칸까지 포함해 첫째·마지막 칸을 고른다.
    if (
      findDay() ||
      !calendar.isEnabled(target) ||
      isOutsideRangeWindow(target, calendar)
    )
      return;
    event.preventDefault();
    event.stopImmediatePropagation();
    calendar.jumpToDate(target, true);
    const day = findDay();
    if (day) {
      day.focus();
      if ($range)
        day.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    }
  }
  function keepFocusAfterEnter(event) {
    const instance = calendar;
    if (!instance?.isOpen) return;
    const time = event.target?.dateObj?.getTime();
    if (time === undefined) return;
    clearTimeout(enterFocusTimer);
    enterFocusTimer = setTimeout(() => {
      enterFocusTimer = undefined;
      if (instance !== calendar || !instance.isOpen) return;
      const { calendarContainer } = instance;
      if (calendarContainer.contains(document.activeElement)) return;
      const day = [
        ...calendarContainer.querySelectorAll(".flatpickr-day"),
      ].find((el) => el.dateObj?.getTime() === time && isFocusableDay(el));
      day?.focus();
    });
  }
  function handleCalendarEscape(event) {
    if (!calendar?.isOpen) return;
    event.stopImmediatePropagation();
    event.preventDefault();
    calendar._input.focus();
    dismissCalendar("escape-key");
  }
  function destroyCalendar() {
    clearTimeout(enterFocusTimer);
    enterFocusTimer = undefined;
    detachTopLayerRepositionListeners();
    if (!calendar) return;
    calendar.calendarContainer?.removeEventListener(
      "click",
      handleMultipleDayClick,
      { capture: true },
    );
    calendar.calendarContainer?.removeEventListener(
      "mouseover",
      updateRangePreview,
    );
    calendar.calendarContainer?.removeEventListener(
      "mouseleave",
      clearRangePreview,
    );
    window.removeEventListener("keyup", handleShiftKeyUp);
    calendar.calendarContainer?.removeEventListener(
      "keydown",
      handleCalendarKeydown,
      { capture: true },
    );
    for (const type of BLOCKED_EVENTS) {
      calendar.calendarContainer?.removeEventListener(
        type,
        handleBlockedInteraction,
        { capture: true },
      );
    }
    calendar.destroy();
    calendar = null;
    calendarOpen = false;
  }
  function recreateCalendar() {
    destroyCalendar();
    creationFailed = false;
    prevAppliedOptions = {};
    calendarEpoch += 1;
  }
  onMount(() => () => {
    calendarEpoch += 1;
    destroyCalendar();
  });
  $effect(() => {
    void calendar;
    void $inputValue;
    void $inputValueFrom;
    void $inputValueTo;
    untrack(() => {
      if (calendar) {
        if ($range) {
          if (
            $inputValueFrom !== prevValueFrom ||
            $inputValueTo !== prevValueTo
          ) {
            calendar.setDate([$inputValueFrom, $inputValueTo]);
            prevValueFrom = $inputValueFrom;
            prevValueTo = $inputValueTo;
            if ($inputValueFrom !== "") {
              inputRef.value = $inputValueFrom;
            }
            if ($inputValueTo !== "") {
              inputRefTo.value = $inputValueTo;
            }
            syncSelectedDatesFromCalendar();
          }
        } else if ($inputValue !== prevValue) {
          if ($inputValue !== formatSelectedDates()) {
            calendar.setDate($inputValue);
            syncSelectedDatesFromCalendar();
          }
          prevValue = $inputValue;
        }
      }
    });
  });
  $effect(() => sharedDateFormat.set(dateFormat));
  $effect(() => sharedClearable.set(clearable));
  $effect(() => sharedClearButtonLabelText.set(clearButtonLabelText));
  $effect(() => {
    const next = value;
    untrack(() => inputValue.set(next));
  });
  $effect(() => {
    const next = valueFrom;
    untrack(() => inputValueFrom.set(next));
  });
  $effect(() => {
    const next = valueTo;
    untrack(() => inputValueTo.set(next));
  });
  onDestroy(
    inputValue.subscribe((next) => {
      value = next;
    }),
  );
  onDestroy(
    inputValueFrom.subscribe((next) => {
      valueFrom = next;
    }),
  );
  onDestroy(
    inputValueTo.subscribe((next) => {
      valueTo = next;
    }),
  );
  const interactionBlocked = $derived($readonlyAny || $disabledAny);
  const usesDisplayFormat = $derived(
    !!displayFormat && datePickerType !== "range",
  );
  const interactive = $derived({
    clickOpens: !$readonlyAny && flatpickrProps.clickOpens !== false,
    allowInput: !$readonlyAny && flatpickrProps.allowInput !== false,
  });
  $effect(() => {
    void datePickerType;
    void usesInline;
    void usesDisplayFormat;
    void displayFormat;
    untrack(() => {
      if (
        datePickerType !== prevDatePickerType ||
        usesInline !== prevUsesInline ||
        usesDisplayFormat !== prevUsesDisplayFormat
      ) {
        prevDatePickerType = datePickerType;
        prevUsesInline = usesInline;
        prevUsesDisplayFormat = usesDisplayFormat;
        prevDisplayFormat = displayFormat;
        mode.set(datePickerType);
        recreateCalendar();
      } else if (usesDisplayFormat && displayFormat !== prevDisplayFormat) {
        prevDisplayFormat = displayFormat;
        if (calendar) {
          calendar.set("altFormat", displayFormat);
          calendar.setDate(calendar.selectedDates, false);
        }
      }
    });
    return undefined;
  });
  $effect(() => {
    const next = { minRangeDays, maxRangeDays };
    untrack(() => {
      if (
        next.minRangeDays !== prevMinRangeDays ||
        next.maxRangeDays !== prevMaxRangeDays
      ) {
        prevMinRangeDays = next.minRangeDays;
        prevMaxRangeDays = next.maxRangeDays;
        if (calendar?.selectedDates.length === SINGLE_SELECTED_DATE)
          calendar.redraw();
      }
    });
  });
  $effect(() => {
    const next = selectedDates;
    const instance = calendar;
    untrack(() => {
      if (instance && next !== prevSelectedDates) {
        if (deepEqual(next, instance.selectedDates)) prevSelectedDates = next;
        else applySelectedDates();
      }
    });
  });
  $effect(() => {
    const next = open;
    untrack(() => {
      if (next !== prevOpen) {
        prevOpen = next;
        applyOpenProp();
      }
    });
  });
  $effect(() => {
    const next = initialMonth;
    const instance = calendar;
    untrack(() => {
      if (instance && initialMonthChanged(next, prevInitialMonth)) {
        prevInitialMonth = next;
        applyInitialMonth();
      }
    });
  });
  $effect(() => {
    const blocked = interactionBlocked;
    const instance = calendar;
    untrack(() => {
      if (instance?.config.inline) {
        if (blocked)
          instance.calendarContainer.setAttribute("aria-disabled", "true");
        else instance.calendarContainer.removeAttribute("aria-disabled");
      }
    });
  });
  $effect(() => {
    const next = {
      datePickerType,
      portalled: effectivePortalMenu,
      displayFormat,
      disabledDates,
      enabledDates,
    };
    const props = flatpickrProps;
    if ($hasCalendar)
      untrack(() => {
        for (const message of getUnsupportedOptionWarnings(props, next)) {
          if (!reportedWarnings.has(message)) {
            reportedWarnings.add(message);
            console.warn(message);
          }
        }
      });
  });
  $effect(() => {
    const options = {
      dateFormat,
      locale,
      maxDate,
      minDate,
      static: true,
      ...flatpickrProps,
      ...interactive,
      ...(disabledDates.length > 0 && { disable: disabledDates }),
      ...(enabledDates.length > 0 && { enable: enabledDates }),
      ...(usesDisplayFormat && { altInput: true, altFormat: displayFormat }),
      ...(usesInline && { inline: true }),
    };
    const ready = $hasCalendar && inputRef && calendarEpoch >= 0;
    void disabledDates;
    void enabledDates;
    void effectivePortalMenu;
    if (ready)
      untrack(() => {
        initCalendar(options).catch((error) => console.error(error));
      });
  });
  $effect(() => {
    const instance = calendar;
    const next = interactive;
    const readonly = $readonlyAny;
    untrack(() => {
      if (instance) {
        applyOptionIfChanged("clickOpens", next.clickOpens);
        applyOptionIfChanged("allowInput", next.allowInput);
        if (readonly && instance.isOpen) instance.close();
      }
    });
  });
  function isOutsideCalendarTarget(event) {
    if (!calendarOpen || !calendar) return false;
    if (isIgnoredFocusElement(event.target)) return false;
    return !isEventTargetInsidePortaledCalendar(
      datePickerRef,
      calendar.calendarContainer,
      event.target,
    );
  }
  function handleRootEscape(event) {
    if (
      !event.defaultPrevented &&
      !isCompositionKey(event) &&
      event.key === "Escape" &&
      calendar?.isOpen &&
      datePickerRef?.contains(event.target)
    ) {
      event.stopPropagation();
      event.preventDefault();
      dismissCalendar("escape-key");
    }
  }
  function handleOutsidePointerDown(event) {
    if (isOutsideCalendarTarget(event)) closeTrigger = "outside-click";
  }
  function handleOutsideClick(event) {
    if (isOutsideCalendarTarget(event)) dismissCalendar("outside-click");
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...rest}
  {style}
  {onclick}
  {onmouseover}
  {onmouseenter}
  {onmouseleave}
  class={[
    "cf-date-picker-form flex min-inline-0 flex-col items-start",
    isFluid && [
      "min-inline-36 bg-field",
      formContext?.isFluid
        ? "inline-full"
        : "inline-(--cds-date-picker-calendar-width)",
      $invalidAny && "outline-2 -outline-offset-2 outline-support-error",
    ],
    className,
  ]}
>
  <div
    role="group"
    bind:this={datePickerRef}
    id={fieldId}
    use:dismiss={{
      enabled: calendarOpen,
      listeners: [
        {
          type: "pointerdown",
          handler: handleOutsidePointerDown,
          options: { capture: true },
        },
        { type: "click", handler: handleOutsideClick },
        { type: "keydown", handler: handleRootEscape },
      ],
    }}
    data-fluid={isFluid || undefined}
    data-short={short || undefined}
    data-type={datePickerType}
    data-light={light || undefined}
    class={[
      "cf-date-picker bx--date-picker flex min-inline-0",
      isFluid && [
        "relative inline-full block-full",
        $invalidAny && "border-b border-transparent",
        datePickerType === "range"
          ? [
              fluidNeutral && [
                "[&>.cf-date-picker-container]:border-b",
                fluidReadonlyOnly
                  ? "[&>.cf-date-picker-container]:border-border-subtle"
                  : "[&>.cf-date-picker-container]:border-border-strong",
              ],
              $warnAny &&
                "[&>.cf-date-picker-container]:border-b [&>.cf-date-picker-container]:border-transparent",
              !$invalidAny && [
                "[&>.cf-date-picker-container:last-child_.cf-date-picker-input]:border-s [&_.cf-date-picker-input:focus]:-outline-offset-1",
                fluidReadonlyOnly
                  ? "[&>.cf-date-picker-container:last-child_.cf-date-picker-input]:border-s-border-subtle"
                  : "[&>.cf-date-picker-container:last-child_.cf-date-picker-input]:border-s-border-strong",
              ],
            ]
          : [
              "[&_.cf-date-picker-input:not([data-invalid])]:border-b",
              fluidReadonlyOnly
                ? "[&_.cf-date-picker-input:not([data-invalid])]:border-border-subtle"
                : "[&_.cf-date-picker-input:not([data-invalid])]:border-border-strong",
            ],
      ],
      usesInline && $hasCalendar && "flex-col",
      datePickerType === "range" &&
        "[&>.cf-date-picker-container:first-child]:me-(--cds-date-picker-range-gap) data-fluid:[&>.cf-date-picker-container:first-child]:me-0",
    ]}
  >
    {@render children?.()}
  </div>
</div>
